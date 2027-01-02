import { readFileSync } from 'node:fs';
import { createHash, randomBytes } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Automated Cloudflare Workers + D1 + R2 Deployer (Cloudflare REST API v4)
// Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN || '';
const WORKER_NAME = process.env.WORKER_NAME || 'free-ai-gateway';
const DB_NAME = process.env.D1_NAME || 'free-ai-db';
const BUCKET_NAME = process.env.R2_BUCKET || 'free-ai-media';

if (!API_TOKEN) {
  console.error('Missing CLOUDFLARE_API_TOKEN environment variable.');
  process.exit(1);
}

const API_BASE = 'https://api.cloudflare.com/client/v4';

async function cf(path, opts = {}) {
  const headers = { Authorization: `Bearer ${API_TOKEN}`, ...(opts.headers || {}) };
  if (opts.json !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(`${API_BASE}${path}`, {
    method: opts.method || 'GET',
    headers,
    body: opts.json !== undefined ? JSON.stringify(opts.json) : opts.body,
  });
  const data = await res.json().catch(() => ({ success: false, errors: [{ message: `HTTP ${res.status}` }] }));
  if (!res.ok || data.success === false) {
    const errMsg = (data.errors || []).map((e) => `${e.code || ''} ${e.message}`).join('; ') || `HTTP ${res.status}`;
    const err = new Error(errMsg);
    err.status = res.status;
    err.raw = data;
    throw err;
  }
  return data.result;
}

async function main() {
  // 1. Discover Account ID
  const accounts = await cf('/accounts?per_page=10');
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || accounts?.[0]?.id;
  if (!accountId) throw new Error('No Cloudflare account accessible with this token.');
  console.log(`Account: ${accounts[0]?.name || accountId} (${accountId})`);

  // 2. Create or reuse D1 database (gracefully falls back if token lacks D1 permission)
  let dbId = '';
  try {
    const dbs = await cf(`/accounts/${accountId}/d1/database`);
    const existingDb = (dbs || []).find((d) => d.name === DB_NAME);
    if (existingDb) {
      dbId = existingDb.uuid;
      console.log(`Reusing D1 database: ${DB_NAME} (${dbId})`);
    } else {
      const created = await cf(`/accounts/${accountId}/d1/database`, {
        method: 'POST',
        json: { name: DB_NAME },
      });
      dbId = created.uuid;
      console.log(`Created D1 database: ${DB_NAME} (${dbId})`);
    }
  } catch (err) {
    console.log(`D1 skipped (can be bound in Cloudflare Dashboard anytime): ${err.message}`);
  }

  // 3. Create or reuse R2 bucket (optional if R2 is not activated on the account yet)
  let hasR2 = false;
  try {
    const bucketsResp = await cf(`/accounts/${accountId}/r2/buckets`);
    const buckets = bucketsResp?.buckets || bucketsResp || [];
    if (buckets.some((b) => b.name === BUCKET_NAME)) {
      hasR2 = true;
      console.log(`Reusing R2 bucket: ${BUCKET_NAME}`);
    } else {
      await cf(`/accounts/${accountId}/r2/buckets`, {
        method: 'POST',
        json: { name: BUCKET_NAME },
      });
      hasR2 = true;
      console.log(`Created R2 bucket: ${BUCKET_NAME}`);
    }
  } catch (err) {
    console.log(`R2 skipped (will use inline media fallback until R2 is enabled): ${err.message}`);
  }

  // 4. Upload Worker module + bindings
  const workerCode = readFileSync(resolve(rootDir, 'dist', 'worker.js'), 'utf8');
  const gatewayKey = process.env.GATEWAY_KEY || `fag_owner_${randomBytes(18).toString('hex')}`;
  const encryptionKey =
    process.env.ENCRYPTION_KEY ||
    createHash('sha256').update(`fag-deterministic-enc-v1:${gatewayKey}`).digest('hex');

  const bindings = [
    { name: 'AI', type: 'ai' },
    { name: 'ALLOW_PUBLIC_SIGNUP', type: 'plain_text', text: 'true' },
    { name: 'GATEWAY_KEY', type: 'secret_text', text: gatewayKey },
    { name: 'ENCRYPTION_KEY', type: 'secret_text', text: encryptionKey },
  ];
  if (dbId) {
    bindings.push({ name: 'DB', type: 'd1', id: dbId });
  }
  if (hasR2) {
    bindings.push({ name: 'MEDIA', type: 'r2_bucket', bucket_name: BUCKET_NAME });
  }
  for (const keyName of ['GEMINI_KEY', 'GROQ_KEY', 'NVIDIA_KEY', 'OPENROUTER_KEY', 'HF_TOKEN']) {
    if (process.env[keyName]) {
      bindings.push({ name: keyName, type: 'secret_text', text: process.env[keyName] });
    }
  }

  const metadata = {
    main_module: 'worker.js',
    compatibility_date: '2026-12-01',
    compatibility_flags: ['nodejs_compat'],
    bindings,
    observability: { enabled: true },
  };

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('worker.js', new Blob([workerCode], { type: 'application/javascript+module' }), 'worker.js');

  await cf(`/accounts/${accountId}/workers/scripts/${WORKER_NAME}`, {
    method: 'PUT',
    body: form,
  });
  console.log(`Uploaded Worker script: ${WORKER_NAME}`);

  // 5. Enable workers.dev route
  await cf(`/accounts/${accountId}/workers/scripts/${WORKER_NAME}/subdomain`, {
    method: 'POST',
    json: { enabled: true },
  }).catch(() => {});

  const sub = await cf(`/accounts/${accountId}/workers/subdomain`).catch(() => ({ subdomain: '' }));
  const liveUrl = sub?.subdomain ? `https://${WORKER_NAME}.${sub.subdomain}.workers.dev` : `https://${WORKER_NAME}.workers.dev`;

  console.log('\nDEPLOYMENT_SUCCESS');
  console.log(`LIVE_URL=${liveUrl}`);
  console.log(`OWNER_GATEWAY_KEY=${gatewayKey}`);
  console.log(`R2_ENABLED=${hasR2}`);
}

main().catch((err) => {
  console.error('Deployment failed:', err.message);
  process.exit(1);
});
