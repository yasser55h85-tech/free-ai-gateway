import test from 'node:test';
import assert from 'node:assert/strict';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const workerMod = await import(resolve(rootDir, 'dist', 'worker.js'));
const worker = workerMod.default;
const { resetMemoryStoreForTests } = workerMod;
const { classifyIntent, extractArabicOverlayText } = await import(resolve(rootDir, 'src', 'core', 'classifier.js'));
const { encodePcmToWav, parseSampleRateFromMime } = await import(resolve(rootDir, 'src', 'core', 'wav.js'));
const { sanitizeErrorMessage } = await import(resolve(rootDir, 'src', 'core', 'security.js'));
const { normalizeMessagesForModel } = await import(resolve(rootDir, 'src', 'core', 'providers.js'));
const { isWithinRpmLimit, recordRpmUsage, resetRpmWindows } = await import(resolve(rootDir, 'src', 'core', 'rpm.js'));
const { hashPassword, verifyPassword, encryptSecret, decryptSecret } = await import(
  resolve(rootDir, 'src', 'core', 'crypto.js')
);

const MASTER_KEY = 'owner-master-gateway-key-2026';
const ENC_KEY = 'dedicated-aes-256-gcm-encryption-secret-2026';

function createMockR2() {
  const store = new Map();
  return {
    async put(key, value, opts = {}) {
      const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
      store.set(key, { bytes, size: bytes.byteLength, httpMetadata: opts.httpMetadata || {}, httpEtag: '"e2"' });
    },
    async head(key) {
      const o = store.get(key);
      return o ? { size: o.size, httpMetadata: o.httpMetadata, httpEtag: o.httpEtag } : null;
    },
    async get(key, opts = {}) {
      const o = store.get(key);
      if (!o) return null;
      const body = opts.range ? o.bytes.subarray(opts.range.offset, opts.range.offset + opts.range.length) : o.bytes;
      return { size: o.size, httpMetadata: o.httpMetadata, httpEtag: o.httpEtag, body };
    },
    keys() {
      return Array.from(store.keys());
    },
  };
}

function makeReq(path, { method = 'GET', body, headers = {}, bearer = MASTER_KEY, cookie } = {}) {
  const h = { ...headers };
  if (bearer) h.Authorization = `Bearer ${bearer}`;
  if (cookie) h.Cookie = cookie;
  if (body !== undefined && !h['Content-Type']) h['Content-Type'] = 'application/json';
  return new Request(`https://gateway.example.workers.dev${path}`, {
    method,
    headers: h,
    body: body !== undefined ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
  });
}

function extractCookiePair(res) {
  const setCookie = res.headers.get('Set-Cookie') || '';
  return setCookie.split(';')[0];
}

test('1. Health, PWA manifest, PNG icons, Windows installer, Service Worker, CSP & Studio JS syntax', async () => {
  const env = { GATEWAY_KEY: MASTER_KEY, ENCRYPTION_KEY: ENC_KEY };

  const health = await (await worker.fetch(makeReq('/api/health', { bearer: null }), env, {})).json();
  assert.equal(health.ok, true);
  assert.equal(health.multiTenant, true);
  assert.equal(health.author, 'Yasser Abbas Haroon');

  // Verify real raster PNG icons for Windows, Android, and iPhone (PNG magic signature 89 50 4E 47)
  for (const iconPath of ['/icon-192.png', '/icon-512.png', '/apple-touch-icon.png']) {
    const iconRes = await worker.fetch(makeReq(iconPath, { bearer: null }), env, {});
    assert.equal(iconRes.status, 200, `${iconPath} must return 200`);
    assert.equal(iconRes.headers.get('Content-Type'), 'image/png');
    const bytes = new Uint8Array(await iconRes.arrayBuffer());
    assert.equal(bytes[0], 0x89);
    assert.equal(bytes[1], 0x50);
    assert.equal(bytes[2], 0x4e);
    assert.equal(bytes[3], 0x47);
  }

  // Verify Windows 1-click desktop installer (.bat)
  const winBatRes = await worker.fetch(makeReq('/install/windows.bat', { bearer: null }), env, {});
  assert.equal(winBatRes.status, 200);
  const batText = await winBatRes.text();
  assert.match(batText, /Yasser Abbas Haroon/);
  assert.match(batText, /https:\/\/gateway\.example\.workers\.dev/);
  assert.match(batText, /--app=/);

  const manifestRes = await worker.fetch(makeReq('/manifest.webmanifest', { bearer: null }), env, {});
  assert.equal(manifestRes.status, 200);
  const manifest = await manifestRes.json();
  assert.match(manifest.name, /Yasser Abbas Haroon/);
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.display_override.includes('window-controls-overlay'));
  assert.ok(manifest.icons.some((i) => i.src === '/icon-192.png' && i.type === 'image/png'));
  assert.ok(manifest.icons.some((i) => i.src === '/icon-512.png' && i.type === 'image/png'));
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 3);

  const swRes = await worker.fetch(makeReq('/sw.js', { bearer: null }), env, {});
  assert.equal(swRes.status, 200);
  assert.match(await swRes.text(), /CACHE_NAME/);

  const htmlRes = await worker.fetch(makeReq('/', { bearer: null }), env, {});
  assert.equal(htmlRes.status, 200);
  const csp = htmlRes.headers.get('Content-Security-Policy') || '';
  assert.ok(csp.includes("default-src 'self'"));
  assert.ok(!csp.includes('challenges.cloudflare.com'), 'Turnstile CSP should only open when TURNSTILE_SITE_KEY is set');
  assert.equal(htmlRes.headers.get('X-Author'), 'Yasser Abbas Haroon');
  const html = await htmlRes.text();
  assert.match(html, /dir="rtl"/);
  assert.match(html, /apple-mobile-web-app-capable/);
  assert.match(html, /\/apple-touch-icon\.png/);
  assert.match(html, /settingsInstallGroup/);
  assert.match(html, /themeModePicker/);
  assert.match(html, /data-theme="light"/);
  assert.match(html, /Yasser Abbas Haroon/);

  // Verify conditional Turnstile CSP & script injection when TURNSTILE_SITE_KEY is configured
  const tsRes = await worker.fetch(
    makeReq('/', { bearer: null }),
    { ...env, TURNSTILE_SITE_KEY: '0x4AAAAAAATestKey' },
    {}
  );
  assert.ok((tsRes.headers.get('Content-Security-Policy') || '').includes('challenges.cloudflare.com'));
  const tsHtml = await tsRes.text();
  assert.match(tsHtml, /challenges\.cloudflare\.com\/turnstile\/v0\/api\.js/);

  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch && scriptMatch[1]);
  assert.doesNotThrow(() => new Function(scriptMatch[1]), 'Studio v2.0 JS must compile with zero syntax errors');
});

test('2. PBKDF2-SHA256 hashing & AES-256-GCM BYOK encryption integrity', async () => {
  const hash = await hashPassword('StrongPass#2026');
  assert.ok(hash.startsWith('pbkdf2$100000$'));
  assert.equal(await verifyPassword('StrongPass#2026', hash), true);
  assert.equal(await verifyPassword('WrongPass#2026', hash), false);

  const secret = 'gsk_super_secret_user_groq_key_12345';
  const enc = await encryptSecret(secret, ENC_KEY);
  assert.ok(enc.startsWith('v2:'));
  assert.ok(!enc.includes(secret));
  assert.equal(await decryptSecret(enc, ENC_KEY), secret);
  await assert.rejects(() => decryptSecret(enc, 'wrong-master-key'));
});

test('3. Multi-tenant accounts, HttpOnly sessions & STRICT cross-tenant isolation', async () => {
  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    AI: { async run() { return { response: 'رد خاص بالمستخدم' }; } },
  };

  // Register User A
  const regA = await worker.fetch(
    makeReq('/api/auth/register', {
      bearer: null,
      method: 'POST',
      body: { displayName: 'علي', email: 'ali@example.com', password: 'Password123!' },
    }),
    env,
    {}
  );
  assert.equal(regA.status, 201);
  const setCookieA = regA.headers.get('Set-Cookie') || '';
  assert.ok(setCookieA.includes('HttpOnly') && setCookieA.includes('Secure'), 'Session cookie must be HttpOnly + Secure');
  const cookieA = extractCookiePair(regA);

  // Register User B
  const regB = await worker.fetch(
    makeReq('/api/auth/register', {
      bearer: null,
      method: 'POST',
      body: { displayName: 'سارة', email: 'sara@example.com', password: 'Password456!' },
    }),
    env,
    {}
  );
  assert.equal(regB.status, 201);
  const cookieB = extractCookiePair(regB);

  // User A creates a private project
  const projARes = await worker.fetch(
    makeReq('/api/projects', { bearer: null, cookie: cookieA, method: 'POST', body: { title: 'مشروع علي السري' } }),
    env,
    {}
  );
  assert.equal(projARes.status, 201);
  const projA = (await projARes.json()).project;

  // User B MUST NOT see, read, rename, export, or delete User A's project!
  const listB = await (await worker.fetch(makeReq('/api/projects', { bearer: null, cookie: cookieB }), env, {})).json();
  assert.equal(listB.projects.some((p) => p.id === projA.id), false, 'User B must not see User A projects');

  const readCross = await worker.fetch(makeReq(`/api/projects/${projA.id}/messages`, { bearer: null, cookie: cookieB }), env, {});
  assert.equal(readCross.status, 404);

  const patchCross = await worker.fetch(
    makeReq(`/api/projects/${projA.id}`, { bearer: null, cookie: cookieB, method: 'PATCH', body: { title: 'Hacked' } }),
    env,
    {}
  );
  assert.equal(patchCross.status, 404);

  const delCross = await worker.fetch(makeReq(`/api/projects/${projA.id}`, { bearer: null, cookie: cookieB, method: 'DELETE' }), env, {});
  assert.equal(delCross.status, 404);

  // User B MUST NOT access Admin Control Panel (403 Forbidden)
  const adminDenied = await worker.fetch(makeReq('/api/admin/overview', { bearer: null, cookie: cookieB }), env, {});
  assert.equal(adminDenied.status, 403);
});

test('4. Personal OpenAI API Keys (fag_sk_*), BYOK Vault & per-user key isolation', async () => {
  const originalFetch = globalThis.fetch;
  let capturedAuthHeader = '';

  globalThis.fetch = async (url, init) => {
    if (String(url).includes('api.groq.com')) {
      capturedAuthHeader = init?.headers?.Authorization || '';
      return new Response(
        JSON.stringify({
          id: 'byok-1',
          choices: [{ message: { role: 'assistant', content: 'إجابة بمفتاحك الخاص BYOK!' }, finish_reason: 'stop' }],
          usage: { prompt_tokens: 10, completion_tokens: 12, total_tokens: 22 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }
    return new Response('Fail', { status: 500 });
  };

  try {
    const env = { GATEWAY_KEY: MASTER_KEY, ENCRYPTION_KEY: ENC_KEY };
    const reg = await worker.fetch(
      makeReq('/api/auth/register', {
        bearer: null,
        method: 'POST',
        body: { displayName: 'زينب', email: 'zainab@example.com', password: 'Password789!' },
      }),
      env,
      {}
    );
    const cookie = extractCookiePair(reg);

    // User generates a personal OpenAI API key
    const keyRes = await worker.fetch(
      makeReq('/api/user/keys', { bearer: null, cookie, method: 'POST', body: { name: 'Python SDK' } }),
      env,
      {}
    );
    assert.equal(keyRes.status, 201);
    const personalKey = (await keyRes.json()).key;
    assert.ok(personalKey.rawKey.startsWith('fag_sk_'));

    // User saves personal Groq key into AES-256-GCM BYOK vault
    const byokSave = await worker.fetch(
      makeReq('/api/user/byok', {
        bearer: null,
        cookie,
        method: 'PUT',
        body: { provider: 'groq', apiKey: 'gsk_zainab_private_byok_999' },
      }),
      env,
      {}
    );
    assert.equal(byokSave.status, 200);

    // Call /v1/chat/completions using ONLY User's personal fag_sk_* key (no platform GROQ_KEY configured!)
    const oaiRes = await worker.fetch(
      makeReq('/v1/chat/completions', {
        bearer: personalKey.rawKey,
        method: 'POST',
        body: { model: 'auto', messages: [{ role: 'user', content: 'اختبار مفتاحي الشخصي' }] },
      }),
      env,
      {}
    );
    assert.equal(oaiRes.status, 200);
    const oaiData = await oaiRes.json();
    assert.equal(oaiData.choices[0].message.content, 'إجابة بمفتاحك الخاص BYOK!');
    assert.equal(oaiData.gateway_meta.used_byok, true);
    assert.equal(capturedAuthHeader, 'Bearer gsk_zainab_private_byok_999');

    // Revoke key -> subsequent request must return 401
    await worker.fetch(makeReq(`/api/user/keys/${personalKey.id}`, { bearer: null, cookie, method: 'DELETE' }), env, {});
    const afterRevoke = await worker.fetch(makeReq('/v1/models', { bearer: personalKey.rawKey }), env, {});
    assert.equal(afterRevoke.status, 401);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('5. Admin Control Panel: per-user quota cap (429) & account suspension (403)', async () => {
  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    AI: { async run() { return { response: 'ممتاز' }; } },
  };

  const reg = await worker.fetch(
    makeReq('/api/auth/register', {
      bearer: null,
      method: 'POST',
      body: { displayName: 'كريم', email: 'karim@example.com', password: 'Password123!' },
    }),
    env,
    {}
  );
  const regData = await reg.json();
  const userId = regData.user.id;
  const userCookie = extractCookiePair(reg);

  // Admin lowers Karim's daily text limit to 1 via Admin API
  const patchLim = await worker.fetch(
    makeReq(`/api/admin/users/${userId}`, { method: 'PATCH', body: { dailyTextLimit: 1 } }),
    env,
    {}
  );
  assert.equal(patchLim.status, 200);

  // Request 1 succeeds
  const r1 = await worker.fetch(
    makeReq('/api/chat', { bearer: null, cookie: userCookie, method: 'POST', body: { message: 'سؤال أول مميز 101' } }),
    env,
    {}
  );
  assert.equal(r1.status, 200);

  // Request 2 hits per-user daily quota (429)
  const r2 = await worker.fetch(
    makeReq('/api/chat', { bearer: null, cookie: userCookie, method: 'POST', body: { message: 'سؤال ثاني مميز 202' } }),
    env,
    {}
  );
  assert.equal(r2.status, 429);

  // Admin suspends Karim -> 403 Forbidden
  await worker.fetch(makeReq(`/api/admin/users/${userId}`, { method: 'PATCH', body: { status: 'suspended' } }), env, {});
  const r3 = await worker.fetch(makeReq('/api/projects', { bearer: null, cookie: userCookie }), env, {});
  assert.equal(r3.status, 403);
});

test('6. HMAC-SHA256 Signed Media URLs (zero token in URL), 206 Range & strict SVG blocking', async () => {
  const mockR2 = createMockR2();
  const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4, 5, 6, 7, 8]);
  const pngB64 = Buffer.from(pngBytes).toString('base64');

  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    MEDIA: mockR2,
    AI: {
      async run(model) {
        if (model.includes('flux')) return { image: pngB64 };
        return { response: 'تم تحليل الصورة بنجاح' };
      },
    },
  };

  // Block SVG XSS image upload
  const svgRes = await worker.fetch(
    makeReq('/api/chat', {
      method: 'POST',
      body: { message: 'حلل', imageDataUrl: 'data:image/svg+xml;base64,PHN2Zy8+' },
    }),
    env,
    {}
  );
  assert.equal(svgRes.status, 400);

  // Valid PNG Vision upload -> stored in R2 (vision/...) with signed URL
  const visRes = await worker.fetch(
    makeReq('/api/chat', {
      method: 'POST',
      body: { message: 'صف الصورة', imageDataUrl: `data:image/png;base64,${pngB64}` },
    }),
    env,
    {}
  );
  assert.equal(visRes.status, 200);
  const visData = await visRes.json();
  assert.ok(visData.userMessage.mediaMeta.imageUrl.includes('sig='));
  assert.ok(!visData.userMessage.mediaMeta.imageUrl.includes(MASTER_KEY), 'GATEWAY_KEY must NEVER appear in media URLs');

  // Fetch signed URL with HTTP 206 Range (no Authorization header needed!)
  const rangeRes = await worker.fetch(
    makeReq(visData.userMessage.mediaMeta.imageUrl, { bearer: null, headers: { Range: 'bytes=0-7' } }),
    env,
    {}
  );
  assert.equal(rangeRes.status, 206);
  assert.equal((await rangeRes.arrayBuffer()).byteLength, 8);

  // Tampered HMAC signature MUST be rejected with 401
  const tamperedUrl = visData.userMessage.mediaMeta.imageUrl.replace(/sig=[0-9a-f]+/, 'sig=deadbeef');
  const tamperedRes = await worker.fetch(makeReq(tamperedUrl, { bearer: null }), env, {});
  assert.equal(tamperedRes.status, 401);
});

test('7. True Upstream SSE Token Streaming (/v1/chat/completions & /api/chat/stream) + Smart Cache', async () => {
  const originalFetch = globalThis.fetch;
  let groqCalls = 0;

  globalThis.fetch = async (url, init) => {
    if (String(url).includes('api.groq.com')) {
      groqCalls += 1;
      const body = JSON.parse(init.body);
      if (body.stream) {
        const enc = new TextEncoder();
        const stream = new ReadableStream({
          start(controller) {
            controller.enqueue(enc.encode('data: {"choices":[{"delta":{"content":"مرحباً "}}]}\n\n'));
            controller.enqueue(enc.encode('data: {"choices":[{"delta":{"content":"بالعالم!"}}]}\n\n'));
            controller.enqueue(enc.encode('data: [DONE]\n\n'));
            controller.close();
          },
        });
        return new Response(stream, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
      }
      return new Response(
        JSON.stringify({
          id: 'c1',
          choices: [{ message: { role: 'assistant', content: 'إجابة مخبأة ذكياً' }, finish_reason: 'stop' }],
          usage: { prompt_tokens: 8, completion_tokens: 10, total_tokens: 18 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }
    return new Response('Rate limited', { status: 429 });
  };

  try {
    const env = { GATEWAY_KEY: MASTER_KEY, ENCRYPTION_KEY: ENC_KEY, GROQ_KEY: 'test-groq' };

    // A) Studio True SSE Streaming (/api/chat/stream)
    const studioSse = await worker.fetch(
      makeReq('/api/chat/stream', { method: 'POST', body: { message: 'اختبار البث الحي' } }),
      env,
      {}
    );
    assert.equal(studioSse.status, 200);
    const sseText = await studioSse.text();
    assert.ok(sseText.includes('event: meta'));
    assert.ok(sseText.includes('event: token'));
    assert.ok(sseText.includes('مرحباً '));
    assert.ok(sseText.includes('event: done'));

    // B) OpenAI True SSE Streaming (/v1/chat/completions stream: true)
    const oaiSse = await worker.fetch(
      makeReq('/v1/chat/completions', {
        method: 'POST',
        body: { model: 'auto', stream: true, messages: [{ role: 'user', content: 'بث مباشر' }] },
      }),
      env,
      {}
    );
    assert.equal(oaiSse.status, 200);
    const oaiSseText = await oaiSse.text();
    assert.ok(oaiSseText.includes('chat.completion.chunk'));
    assert.ok(oaiSseText.includes('data: [DONE]'));

    // C) Smart Cache Hit on repeated identical single-turn query
    const beforeCacheCalls = groqCalls;
    const c1 = await (
      await worker.fetch(
        makeReq('/v1/chat/completions', {
          method: 'POST',
          body: { model: 'auto', messages: [{ role: 'user', content: 'ما هو قانون أوم في الفيزياء؟' }] },
        }),
        env,
        {}
      )
    ).json();
    assert.equal(c1.gateway_meta.cache_hit, false);
    assert.equal(groqCalls, beforeCacheCalls + 1);

    const c2 = await (
      await worker.fetch(
        makeReq('/v1/chat/completions', {
          method: 'POST',
          body: { model: 'auto', messages: [{ role: 'user', content: 'ما هو قانون أوم في الفيزياء؟' }] },
        }),
        env,
        {}
      )
    ).json();
    assert.equal(c2.gateway_meta.cache_hit, true);
    assert.equal(c2.choices[0].message.content, 'إجابة مخبأة ذكياً');
    assert.equal(groqCalls, beforeCacheCalls + 1, 'Second identical call must hit D1 cache without calling upstream');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('8. Gemma system folding, Vision flattening, File attachment, Classifier, WAV & Brute-Force 429', async () => {
  // Classifier & Arabic overlay
  assert.equal(classifyIntent('اكتب صفحة HTML فيها آلة حاسبة').intent, 'code');
  assert.equal(classifyIntent('اعمل سيرة ذاتية لمصمم جرافيك').intent, 'document');
  assert.equal(extractArabicOverlayText('شعار مقهى باسم "نجمة"'), 'نجمة');
  assert.equal(classifyIntent('اعمل فيديو جمل بالصحراء مع تعليق صوتي').wantsVoiceover, true);

  // Secret redaction
  const redacted = sanitizeErrorMessage('Leak gsk_secret_12345678', { GROQ_KEY: 'gsk_secret_12345678' });
  assert.ok(!redacted.includes('gsk_secret_12345678'));

  // Gemma folding & Vision flattening
  const gemmaOut = normalizeMessagesForModel(
    [{ role: 'system', content: 'نظام' }, { role: 'user', content: 'مرحباً' }],
    { supportsVision: true, supportsSystemRole: false }
  );
  assert.equal(gemmaOut.some((m) => m.role === 'system'), false);

  // WAV PCM16 header
  const wav = encodePcmToWav(new Uint8Array(2400), parseSampleRateFromMime('audio/L16;rate=24000'), 1, 16);
  assert.equal(wav.byteLength, 2444);
  assert.equal(String.fromCharCode(...wav.subarray(0, 4)), 'RIFF');

  // RPM sliding window
  resetRpmWindows();
  for (let i = 0; i < 4; i++) recordRpmUsage('rpm-x', 10000);
  assert.equal(isWithinRpmLimit('rpm-x', 4, 10500), false);
  assert.equal(isWithinRpmLimit('rpm-x', 4, 75000), true);

  // Document attachment & Regenerate
  let n = 0;
  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    AI: { async run() { return { response: `تحليل ملف #${++n}` }; } },
  };
  const docRes = await (
    await worker.fetch(
      makeReq('/api/chat', {
        method: 'POST',
        body: { message: 'لخّص البيانات', fileAttachment: { name: 'sales.csv', content: 'month,rev\nJan,1000' } },
      }),
      env,
      {}
    )
  ).json();
  assert.equal(docRes.userMessage.mediaMeta.fileName, 'sales.csv');

  // Per-IP brute-force lockout (429 after 10 failures)
  const badHeaders = { Authorization: 'Bearer wrong', 'CF-Connecting-IP': '203.0.113.99' };
  for (let i = 0; i < 10; i++) {
    assert.equal((await worker.fetch(makeReq('/api/status', { bearer: null, headers: badHeaders }), env, {})).status, 401);
  }
  const locked = await worker.fetch(makeReq('/api/status', { bearer: null, headers: badHeaders }), env, {});
  assert.equal(locked.status, 429);
});

test('9. Pre-Launch Security 27: HSTS, HTTPS redirect, strict Studio CORS, CSRF guard, magic bytes & cookie safety', async () => {
  const env = { GATEWAY_KEY: MASTER_KEY, ENCRYPTION_KEY: ENC_KEY };

  // HSTS on HTTPS responses
  const htmlRes = await worker.fetch(makeReq('/', { bearer: null }), env, {});
  assert.match(htmlRes.headers.get('Strict-Transport-Security') || '', /max-age=31536000/);

  // Plaintext HTTP on non-localhost redirects to HTTPS (308)
  const httpRes = await worker.fetch(new Request('http://gateway.example.workers.dev/api/health'), env, {});
  assert.equal(httpRes.status, 308);
  assert.equal(httpRes.headers.get('Location'), 'https://gateway.example.workers.dev/api/health');

  // Strict Studio CORS: untrusted Origin must not receive Access-Control-Allow-Origin
  const evilCorsRes = await worker.fetch(
    makeReq('/api/health', { bearer: null, headers: { Origin: 'https://evil.example' } }),
    env,
    {}
  );
  assert.equal(evilCorsRes.headers.get('Access-Control-Allow-Origin'), null);

  // Trusted same-origin receives matching CORS header with credentials
  const okCorsRes = await worker.fetch(
    makeReq('/api/health', { bearer: null, headers: { Origin: 'https://gateway.example.workers.dev' } }),
    env,
    {}
  );
  assert.equal(okCorsRes.headers.get('Access-Control-Allow-Origin'), 'https://gateway.example.workers.dev');
  assert.equal(okCorsRes.headers.get('Access-Control-Allow-Credentials'), 'true');

  // Cross-site POST to /api/* blocked by CSRF Origin check (403)
  const csrfBlocked = await worker.fetch(
    makeReq('/api/projects', {
      method: 'POST',
      headers: { Origin: 'https://evil.example' },
      body: { title: 'Cross-site attempt' },
    }),
    env,
    {}
  );
  assert.equal(csrfBlocked.status, 403);

  // Malformed percent-encoded cookie does not crash request handler
  const badCookieRes = await worker.fetch(
    makeReq('/api/status', { bearer: null, cookie: 'fag_session=%E0%A4%A' }),
    env,
    {}
  );
  assert.equal(badCookieRes.status, 401);

  // Spoofed PNG header with non-PNG payload rejected by magic-byte check
  const fakePng = 'data:image/png;base64,' + Buffer.from('<svg onload=alert(1)>').toString('base64');
  const spoofRes = await worker.fetch(
    makeReq('/api/chat', {
      method: 'POST',
      body: { message: 'analyze', imageDataUrl: fakePng },
    }),
    env,
    {}
  );
  assert.equal(spoofRes.status, 400);

  // Primary owner-admin cannot be suspended or demoted
  const demoteRes = await worker.fetch(
    makeReq('/api/admin/users/owner-admin', {
      method: 'PATCH',
      body: { status: 'suspended' },
    }),
    env,
    {}
  );
  assert.equal(demoteRes.status, 400);
});

test('10. v3.0 Pro Image Studio (FLUX steps fix + Leonardo fallback), Cloudflare Vision preservation, and Dual-Model Arena', async () => {
  const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4, 5, 6, 7, 8]);
  const pngB64 = Buffer.from(pngBytes).toString('base64');

  // Verify v7.0 UI markers & health version
  const envBase = { GATEWAY_KEY: MASTER_KEY, ENCRYPTION_KEY: ENC_KEY };
  const health = await (await worker.fetch(makeReq('/api/health', { bearer: null }), envBase, {})).json();
  assert.equal(health.version, '7.0.0');

  const html = await (await worker.fetch(makeReq('/', { bearer: null }), envBase, {})).text();
  for (const marker of ['sidebarNav', 'viewImageStudio', 'viewArena', 'webSearchToggle', 'intelModeSelect', 'accept="image/*"']) {
    assert.ok(html.includes(marker), `v7.0 Studio HTML must include ${marker}`);
  }

  // Track exact AI.run payloads to verify FLUX uses steps (never num_steps) and Vision keeps image_url
  const calls = [];
  let failFluxOnce = false;
  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    AI: {
      async run(model, input) {
        calls.push({ model, input });
        if (model.includes('flux-1-schnell')) {
          assert.equal('num_steps' in input, false, 'FLUX.1-schnell must NEVER send num_steps (causes HTTP 5006)');
          assert.ok(typeof input.steps === 'number' && input.steps >= 1 && input.steps <= 8);
          if (failFluxOnce) throw new Error('Simulated FLUX transient error');
          return { image: pngB64 };
        }
        if (model.includes('leonardo')) {
          return { image: pngB64 };
        }
        return {
          choices: [
            {
              message: {
                role: 'assistant',
                content: `إجابة من ${model}`,
                reasoning_content: 'تحليل منطقي سريع',
              },
            },
          ],
        };
      },
    },
  };

  // A) FLUX.1-schnell direct generation via /api/media/image
  const imgRes1 = await worker.fetch(
    makeReq('/api/media/image', {
      method: 'POST',
      body: { prompt: 'شعار أسد ذهبي', engine: 'flux-1-schnell', style: 'logo', aspectRatio: '1:1' },
    }),
    env,
    {}
  );
  assert.equal(imgRes1.status, 200);
  const imgData1 = await imgRes1.json();
  assert.equal(imgData1.model, 'flux-1-schnell');
  assert.ok(imgData1.imageUrl.startsWith('data:image/png;base64,'));

  // B) Automatic fallback from FLUX to Leonardo Lucid when FLUX errors
  failFluxOnce = true;
  const imgRes2 = await worker.fetch(
    makeReq('/api/media/image', {
      method: 'POST',
      body: { prompt: 'منظر جبلي سينمائي', engine: 'flux-1-schnell', style: 'photo', aspectRatio: '16:9' },
    }),
    env,
    {}
  );
  assert.equal(imgRes2.status, 200);
  const imgData2 = await imgRes2.json();
  assert.equal(imgData2.model, 'leonardo-lucid');
  failFluxOnce = false;

  // C) Vision analysis routes to a native Cloudflare Vision model AND preserves image_url in messages!
  calls.length = 0;
  const visRes = await worker.fetch(
    makeReq('/api/chat', {
      method: 'POST',
      body: { message: 'ماذا ترى في هذه الصورة؟', imageDataUrl: `data:image/png;base64,${pngB64}` },
    }),
    env,
    {}
  );
  assert.equal(visRes.status, 200);
  const visCall = calls.find((c) => c.input && Array.isArray(c.input.messages));
  assert.ok(visCall, 'Cloudflare Vision model must be invoked');
  assert.ok(
    visCall.model.includes('gemma-4') || visCall.model.includes('qwen3.8') || visCall.model.includes('llama-4-scout'),
    `Expected native Vision model, got ${visCall.model}`
  );
  const userMsg = visCall.input.messages.find((m) => m.role === 'user');
  assert.ok(Array.isArray(userMsg?.content) && userMsg.content.some((p) => p.type === 'image_url'), 'image_url must be preserved for Vision model');

  // D) Dual-Model Battle Arena (/api/arena) runs two models in parallel
  const arenaRes = await worker.fetch(
    makeReq('/api/arena', {
      method: 'POST',
      body: {
        prompt: 'قارن بين Rust و Go',
        modelA: 'cf-gemma-4-26b',
        modelB: 'cf-qwen-3.8-27b',
        deepThinking: true,
      },
    }),
    env,
    {}
  );
  assert.equal(arenaRes.status, 200);
  const arenaData = await arenaRes.json();
  assert.equal(arenaData.left.ok, true);
  assert.equal(arenaData.right.ok, true);
  assert.equal(arenaData.left.model, 'cf-gemma-4-26b');
  assert.equal(arenaData.right.model, 'cf-qwen-3.8-27b');
});

test('11. Owner Login Reliability: cross-isolate HMAC signed cookie, 30-day one-time login, email preservation & invisible-char cleanup', async () => {
  const env = { GATEWAY_KEY: MASTER_KEY, ENCRYPTION_KEY: ENC_KEY };

  // A) Owner login with invisible RTL/LTR marks & spaces + real email + rememberMe=true (30 days)
  const dirtyKey = `\u200f  ${MASTER_KEY}\u200e\n`;
  const ownerLogin = await worker.fetch(
    makeReq('/api/auth/login', {
      bearer: null,
      method: 'POST',
      body: { gatewayKey: dirtyKey, email: 'yasser55h85@gmail.com', rememberMe: true },
    }),
    env,
    {}
  );
  assert.equal(ownerLogin.status, 200);
  const setCookie = ownerLogin.headers.get('Set-Cookie') || '';
  assert.ok(setCookie.includes('HttpOnly') && setCookie.includes('Secure'), 'Cookie must be HttpOnly + Secure');
  assert.ok(setCookie.includes('Max-Age=34560000'), 'Indefinite login must set browser-max 400-day rolling Max-Age=34560000');
  const ownerCookie = extractCookiePair(ownerLogin);
  assert.ok(ownerCookie.includes('fag_s1.'), 'Cookie must be HMAC-signed fag_s1 token');

  const loginBody = await ownerLogin.json();
  assert.equal(loginBody.authenticated, true);
  assert.equal(loginBody.user.role, 'admin');
  assert.equal(loginBody.user.email, 'yasser55h85@gmail.com');

  // B) Simulate Cloudflare routing next request to a BRAND NEW isolate (wipe in-memory store!)
  resetMemoryStoreForTests();
  const meAfterIsolateSwitch = await worker.fetch(
    makeReq('/api/auth/me', { bearer: null, cookie: ownerCookie }),
    env,
    {}
  );
  assert.equal(meAfterIsolateSwitch.status, 200, 'Signed session cookie MUST survive Cloudflare isolate switches!');
  assert.ok(
    (meAfterIsolateSwitch.headers.get('Set-Cookie') || '').includes('Max-Age=34560000'),
    '/api/auth/me must automatically renew persistent cookie on each visit so login never expires until logout'
  );
  const meData = await meAfterIsolateSwitch.json();
  assert.equal(meData.user.role, 'admin');
  assert.equal(meData.user.email, 'yasser55h85@gmail.com');

  // C) Tampered signed cookie MUST be rejected with 401
  const tamperedCookie = ownerCookie.slice(0, -4) + 'dead';
  const tamperedRes = await worker.fetch(
    makeReq('/api/auth/me', { bearer: null, cookie: tamperedCookie }),
    env,
    {}
  );
  assert.equal(tamperedRes.status, 401);

  // D) Owner pasting GATEWAY_KEY into regular Login tab (email + password) logs in cleanly as Owner Admin!
  const unifiedLogin = await worker.fetch(
    makeReq('/api/auth/login', {
      bearer: null,
      method: 'POST',
      body: { email: 'yasser55h85@gmail.com', password: MASTER_KEY, rememberMe: false },
    }),
    env,
    {}
  );
  assert.equal(unifiedLogin.status, 200);
  const sessOnlyCookie = unifiedLogin.headers.get('Set-Cookie') || '';
  assert.equal(sessOnlyCookie.includes('Max-Age='), false, 'rememberMe=false must issue browser-session cookie');
  const unifiedData = await unifiedLogin.json();
  assert.equal(unifiedData.user.role, 'admin');
  assert.equal(unifiedData.user.email, 'yasser55h85@gmail.com');
});

test('12. v4.0 Autonomous Agent: map/follow-up image classification, [[TOOL:IMAGE]] auto-execution, userMemory & /api/offline-pack', async () => {
  const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4, 5, 6, 7, 8]);
  const pngB64 = Buffer.from(pngBytes).toString('base64');

  // A) Arabic map & follow-up requests MUST classify as image (never excuses!)
  assert.equal(classifyIntent('ارسم خارطة العراق الجغرافية').intent, 'image');
  assert.equal(classifyIntent('أين صورة الخارطة؟').intent, 'image');
  assert.equal(classifyIntent('سويلي تصميم شعار احترافي').intent, 'image');
  assert.equal(classifyIntent('ما هي آخر أخبار الذكاء الاصطناعي في 2027؟').autoWebSearch, true);

  // B) /api/offline-pack returns curated knowledge pack for offline PWA
  const envBase = { GATEWAY_KEY: MASTER_KEY, ENCRYPTION_KEY: ENC_KEY };
  const packRes = await worker.fetch(makeReq('/api/offline-pack', { bearer: null }), envBase, {});
  assert.equal(packRes.status, 200);
  const pack = await packRes.json();
  assert.equal(pack.version, '4.0.0');
  assert.ok(Array.isArray(pack.entries) && pack.entries.length >= 8);

  // C) Autonomous [[TOOL:IMAGE|prompt_en=...]] emitted by a text model triggers real image generation + userMemory injection
  let seenSystemPrompt = '';
  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    AI: {
      async run(model, input) {
        if (model.includes('flux-1-schnell') || model.includes('leonardo')) {
          return { image: pngB64 };
        }
        const sys = (input?.messages || []).find((m) => m.role === 'system');
        if (sys && !seenSystemPrompt) seenSystemPrompt = sys.content;
        return {
          choices: [
            {
              message: {
                role: 'assistant',
                content: 'إليك الخارطة الجغرافية المطلوبة.\n[[TOOL:IMAGE|prompt_en=Detailed emerald and gold geographic map of Iraq]]',
              },
            },
          ],
        };
      },
    },
  };

  const toolRes = await worker.fetch(
    makeReq('/api/chat', {
      method: 'POST',
      body: {
        message: 'أشرح لي جغرافية بلاد الرافدين مع توضيح بصري',
        userMemory: ['اجعل الشرح موجزاً ومنظماً بالعربية الفصحى'],
      },
    }),
    env,
    {}
  );
  assert.equal(toolRes.status, 200);
  const toolData = await toolRes.json();
  assert.ok(seenSystemPrompt.includes('اجعل الشرح موجزاً ومنظماً بالعربية الفصحى'), 'Self-learning userMemory must be injected');
  assert.equal(toolData.assistantMessage.mediaType, 'image', '[[TOOL:IMAGE]] directive must auto-generate and attach a real image');
  assert.ok(toolData.assistantMessage.mediaMeta?.imageUrl?.startsWith('data:image/png;base64,'));
  assert.equal(toolData.assistantMessage.content.includes('[[TOOL:IMAGE'), false, 'Tool directive tag must be stripped from visible text');
});

test('13. v7.0 Spatial 3D Command Deck & 18-Skill Engine (/api/skills, /SWOT, /DIAGRAM, /MOA)', async () => {
  const envBase = { GATEWAY_KEY: MASTER_KEY, ENCRYPTION_KEY: ENC_KEY };

  // A) /api/skills returns all 18 structured executive & engineering skills
  const skillsRes = await worker.fetch(makeReq('/api/skills', { bearer: null }), envBase, {});
  assert.equal(skillsRes.status, 200);
  const skillsData = await skillsRes.json();
  assert.equal(skillsData.version, '7.0.0');
  assert.equal(skillsData.skills.length, 18);
  for (const cmd of ['/SWOT', '/PRICING', '/PERSONA', '/ADCOPY', '/HOOKS', '/REPURPOSE', '/PLAN', '/DECIDE', '/CRITIC', '/TEACH', '/QUIZ', '/MEETING', '/SECURITY', '/DIAGRAM', '/BLUEPRINT', '/ARCHITECTURE', '/SQL', '/MOA']) {
    assert.ok(skillsData.skills.some((s) => s.cmd === cmd), `Missing skill ${cmd}`);
  }

  // B) Studio HTML includes 3D Neural Core canvas, 3D Orbital Sidebar canvas, ordered 3D deck buttons, and 18-Skill modal
  const html = await (await worker.fetch(makeReq('/', { bearer: null }), envBase, {})).text();
  for (const marker of ['neural3dCanvas', 'sidebar3dCanvas', 'deck-grid-3d', 'skillsModal', 'openSkillsToolbarBtn', 'تسجيل دخول دائم']) {
    assert.ok(html.includes(marker), `v7.0 Studio HTML must include ${marker}`);
  }

  // C) Invoking /SWOT injects the SWOT + TOWS framework into the model system prompt
  let capturedSys = '';
  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    AI: {
      async run(_model, input) {
        capturedSys = (input?.messages || []).find((m) => m.role === 'system')?.content || '';
        return { choices: [{ message: { role: 'assistant', content: 'تحليل SWOT جاهز.' } }] };
      },
    },
  };
  const swotRes = await worker.fetch(
    makeReq('/api/chat', { method: 'POST', body: { message: '/SWOT منصة ذكاء اصطناعي عربية' } }),
    env,
    {}
  );
  assert.equal(swotRes.status, 200);
  assert.ok(capturedSys.includes('/SWOT') && capturedSys.includes('TOWS'), '/SWOT command must inject SWOT + TOWS framework');
});

test('14. v6.0/v7.0 Live Cloud App Hosting (/app/:id), Excuse Sanitizer, OWNER 403, PWA Session Replant & Logout Revocation, Multi-Session Isolation, and /presentation', async () => {
  resetMemoryStoreForTests();
  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    AI: {
      async run() {
        return {
          choices: [
            {
              message: {
                role: 'assistant',
                content:
                  'لقد أنجزت لك النظام بالكامل.\n' +
                  'بما أنني ذكاء اصطناعي، أنا أعيش داخل بيئة معالجة وليس لدي "خادم استضافة" (Web Hosting) خاص بي لأرفع عليه الملفات وأعطيك رابطاً.\n' +
                  'انسخ هذا الكود بالكامل واحفظه في ملف باسم index.html\n' +
                  '```html\n<!DOCTYPE html><html lang="ar" dir="rtl"><head><title>نظام المهام الذكي</title></head><body><h1>تطبيق حي مستضاف</h1><button>إضافة مهمة</button></body></html>\n```',
              },
            },
          ],
        };
      },
    },
  };

  // A) Register User A & User B, verify sessionRecoveryToken + PWA X-Session-Token cookie replanting
  const regA = await worker.fetch(
    makeReq('/api/auth/register', {
      bearer: null,
      method: 'POST',
      body: { displayName: 'ياسر', email: 'yasser-v6@example.com', password: 'StrongPassword123!', rememberMe: true },
    }),
    env,
    {}
  );
  assert.equal(regA.status, 201);
  const origCookieA = extractCookiePair(regA);
  const regAData = await regA.json();
  assert.ok(regAData.sessionRecoveryToken?.startsWith('fag_s1.'), 'Must return signed sessionRecoveryToken for PWA persistence');

  const regB = await worker.fetch(
    makeReq('/api/auth/register', {
      bearer: null,
      method: 'POST',
      body: { displayName: 'مستخدم آخر', email: 'other-v6@example.com', password: 'StrongPassword456!', rememberMe: true },
    }),
    env,
    {}
  );
  const cookieB = extractCookiePair(regB);

  // Simulate Standalone PWA where browser cookie jar was dropped, authenticating via X-Session-Token across isolate + rotated ENCRYPTION_KEY!
  resetMemoryStoreForTests();
  const envWithRotatedEnc = { ...env, ENCRYPTION_KEY: 'new_rotated_enc_key_after_redeploy_999999', GATEWAY_KEY: ENC_KEY };
  const replantMe = await worker.fetch(
    makeReq('/api/auth/me', {
      bearer: null,
      headers: { 'X-Session-Token': regAData.sessionRecoveryToken },
    }),
    envWithRotatedEnc,
    {}
  );
  assert.equal(replantMe.status, 200, 'Signed session token must survive isolate switches and key fallbacks');
  assert.ok(
    (replantMe.headers.get('Set-Cookie') || '').includes('Max-Age=34560000'),
    'Server must replant 400-day HttpOnly cookie automatically'
  );

  // B) Chat response with HTML app strips hosting excuses AND auto-publishes live /app/:id URL
  const chatRes = await worker.fetch(
    makeReq('/api/chat', {
      bearer: null,
      cookie: origCookieA,
      method: 'POST',
      body: { message: 'ابنِ لي تطبيق إدارة مهام متكامل واستضفه' },
    }),
    env,
    {}
  );
  assert.equal(chatRes.status, 200);
  const chatData = await chatRes.json();
  assert.equal(
    chatData.assistantMessage.content.includes('أعيش داخل بيئة معالجة'),
    false,
    'Hallucinated hosting excuse MUST be stripped'
  );
  assert.equal(
    chatData.assistantMessage.content.includes('انسخ هذا الكود بالكامل'),
    false,
    'Manual copy-to-index.html excuse MUST be stripped'
  );
  assert.ok(chatData.artifact?.appId, 'Generated HTML app must receive a hosted appId');
  assert.ok(chatData.artifact?.liveUrl?.includes(`/app/${chatData.artifact.appId}`), 'Must include live hosted URL');

  // C) Enforce strict OWNER 403 check on /api/apps/:id
  const crossDelete = await worker.fetch(
    makeReq(`/api/apps/${chatData.artifact.appId}`, { bearer: null, cookie: cookieB, method: 'DELETE' }),
    env,
    {}
  );
  assert.equal(crossDelete.status, 403, 'Non-owner deleting another user app MUST receive 403 Forbidden');

  // D) Portable deflate liveUrl continues serving the sandboxed hosted app even after isolate memory wipe!
  resetMemoryStoreForTests();
  const liveUrlObj = new URL(chatData.artifact.liveUrl);
  const appPageRes = await worker.fetch(
    makeReq(`${liveUrlObj.pathname}${liveUrlObj.search}`, { bearer: null }),
    env,
    {}
  );
  assert.equal(appPageRes.status, 200, 'Portable hosted app URL must render 200 across all edge isolates');
  const appPageHtml = await appPageRes.text();
  assert.ok(appPageHtml.includes('نظام المهام الذكي'));
  assert.ok(
    appPageHtml.includes('sandbox="allow-scripts allow-forms allow-modals allow-downloads allow-popups"'),
    'Hosted app iframe MUST omit allow-same-origin for strict cookie/API isolation'
  );

  // E) Multi-session isolation (active vs done) & sessionSnapshot hydration
  const ownerLogin = await worker.fetch(
    makeReq('/api/auth/login', { bearer: null, method: 'POST', body: { gatewayKey: MASTER_KEY, rememberMe: true } }),
    env,
    {}
  );
  const ownerCookie = extractCookiePair(ownerLogin);
  const ownerData = await ownerLogin.json();

  const p1 = await (
    await worker.fetch(
      makeReq('/api/projects', { bearer: null, cookie: ownerCookie, method: 'POST', body: { title: 'مهمة حالية 1' } }),
      env,
      {}
    )
  ).json();
  assert.equal(p1.project.session_status, 'active');

  const markDone = await (
    await worker.fetch(
      makeReq(`/api/projects/${p1.project.id}`, {
        bearer: null,
        cookie: ownerCookie,
        method: 'PATCH',
        body: { sessionStatus: 'done' },
      }),
      env,
      {}
    )
  ).json();
  assert.equal(markDone.project.session_status, 'done', 'Completed task must be isolated as done');

  // F) Explicit Logout permanently revokes the signed session token!
  const logoutRes = await worker.fetch(
    makeReq('/api/auth/logout', {
      bearer: null,
      cookie: ownerCookie,
      method: 'POST',
      headers: { 'X-Session-Token': ownerData.sessionRecoveryToken },
    }),
    env,
    {}
  );
  assert.equal(logoutRes.status, 200);

  const replayAfterLogout = await worker.fetch(
    makeReq('/api/auth/me', {
      bearer: null,
      cookie: ownerCookie,
      headers: { 'X-Session-Token': ownerData.sessionRecoveryToken },
    }),
    env,
    {}
  );
  assert.equal(replayAfterLogout.status, 401, 'Logged-out session token MUST be rejected immediately');

  // G) Live /presentation deck & v7.0 UI markers
  const presRes = await worker.fetch(makeReq('/presentation', { bearer: null }), env, {});
  assert.equal(presRes.status, 200);
  const presHtml = await presRes.text();
  assert.ok(presHtml.includes('Free AI Gateway v7.0') && presHtml.includes('8. التثبيت والحقوق'), '/presentation must serve full 8-slide deck');

  const studioHtml = await (await worker.fetch(makeReq('/', { bearer: null }), env, {})).text();
  for (const marker of ['topNewChatBtn', 'sessionTabsBar', 'sessionFilterTabs', 'pwa-install-trigger', 'data-holo-mode="matrix"']) {
    assert.ok(studioHtml.includes(marker), `v7.0 Studio HTML missing marker: ${marker}`);
  }
});

test('15. v7.0 Minimalist 3D Spatial UI, Single-Place Sidebar Copyright, Unified Settings Account Profile/Password API, HTML Auto-Healing & Parallel Mixture-of-Agents (MoA) Council', async () => {
  resetMemoryStoreForTests();
  const invokedModels = [];
  let synthesisPromptSeen = '';

  const env = {
    GATEWAY_KEY: MASTER_KEY,
    ENCRYPTION_KEY: ENC_KEY,
    AI: {
      async run(apiModel, input) {
        invokedModels.push(apiModel);
        const sys = (input?.messages || []).map((m) => m.content || '').join('\n');
        if (sys.includes('Mixture-of-Agents Synthesis')) {
          synthesisPromptSeen = sys;
          return {
            choices: [
              {
                message: {
                  role: 'assistant',
                  content:
                    '<think>تمت مقارنة المسودات الثلاث وتوحيد الحل الأمثل.</think>\n' +
                    'النتيجة الموحّدة بعد تحكيم 3 نماذج:\n' +
                    '```html\n<div id="healedApp"><h1>حاسبة هندسية محكّمة</h1><button>احسب</button></div>\n```',
                },
              },
            ],
          };
        }
        return {
          choices: [
            {
              message: {
                role: 'assistant',
                content: `حل مقترح من النموذج ${apiModel}: خطوات هندسية دقيقة.`,
              },
            },
          ],
        };
      },
    },
  };

  // A) Verify Minimalist 3D Spatial UI & SINGLE-PLACE copyright strictly at bottom of sidebar
  const studioHtml = await (await worker.fetch(makeReq('/', { bearer: null }), env, {})).text();
  const bodyOnly = studioHtml.split('<body>')[1] || '';
  const visibleMarkupBeforeScript = bodyOnly.split('<script>')[0] || '';
  const copyrightMatches = visibleMarkupBeforeScript.match(/© 2026 Yasser Abbas Haroon/g) || [];
  assert.equal(
    copyrightMatches.length,
    1,
    'Copyright notice in visible Studio UI MUST appear in exactly ONE place (bottom of sidebar)'
  );
  assert.ok(visibleMarkupBeforeScript.includes('id="sidebarCopyright"'), 'Single copyright must live in #sidebarCopyright');

  for (const id of ['sidebar3dCanvas', 'openSettingsBtn', 'settingsModal', 'setPane-account', 'setPane-appearance', 'setPane-language', 'setPane-intelligence', 'intelModeSelect', 'viewApps']) {
    assert.ok(studioHtml.includes(id), `v7.0 Studio UI must include ${id}`);
  }

  // B) Verify User Account Profile Update (PATCH /api/user/profile) & Password Change (POST /api/user/password)
  const regRes = await worker.fetch(
    makeReq('/api/auth/register', {
      bearer: null,
      method: 'POST',
      body: { displayName: 'مهندس أول', email: 'eng-v7@example.com', password: 'InitialPass123!', rememberMe: true },
    }),
    env,
    {}
  );
  assert.equal(regRes.status, 201);
  let userCookie = extractCookiePair(regRes);

  const profRes = await worker.fetch(
    makeReq('/api/user/profile', {
      bearer: null,
      cookie: userCookie,
      method: 'PATCH',
      body: { displayName: 'ياسر المهندس', email: 'yasser-v7-updated@example.com' },
    }),
    env,
    {}
  );
  assert.equal(profRes.status, 200);
  const profData = await profRes.json();
  assert.equal(profData.user.displayName, 'ياسر المهندس');
  assert.equal(profData.user.email, 'yasser-v7-updated@example.com');
  assert.ok(profData.sessionRecoveryToken?.startsWith('fag_s1.'));
  userCookie = extractCookiePair(profRes);

  const passRes = await worker.fetch(
    makeReq('/api/user/password', {
      bearer: null,
      cookie: userCookie,
      method: 'POST',
      body: { currentPassword: 'InitialPass123!', newPassword: 'UpdatedStrongPass777!' },
    }),
    env,
    {}
  );
  assert.equal(passRes.status, 200);

  const reloginRes = await worker.fetch(
    makeReq('/api/auth/login', {
      bearer: null,
      method: 'POST',
      body: { email: 'yasser-v7-updated@example.com', password: 'UpdatedStrongPass777!' },
    }),
    env,
    {}
  );
  assert.equal(reloginRes.status, 200, 'User must be able to sign in with updated email and password');

  // C) Verify Parallel Mixture-of-Agents (MoA) Council Synthesis + HTML Fragment Auto-Healing
  const moaRes = await worker.fetch(
    makeReq('/api/chat', {
      bearer: null,
      cookie: userCookie,
      method: 'POST',
      body: {
        message: 'ابنِ حاسبة هندسية محكّمة عبر ائتلاف النماذج',
        intelligenceMode: 'moa',
        responseLang: 'ar',
      },
    }),
    env,
    {}
  );
  assert.equal(moaRes.status, 200);
  const moaData = await moaRes.json();
  assert.ok(invokedModels.length >= 4, 'MoA Council must invoke 3 parallel proposer models + 1 lead judge model');
  assert.ok(synthesisPromptSeen.includes('مسودة الوكيل 1') && synthesisPromptSeen.includes('مسودة الوكيل 3'), 'Judge must receive all 3 parallel drafts');
  assert.equal(moaData.assistantMessage.failover?.moaCouncil?.proposers?.length, 3);
  assert.ok(moaData.artifact?.code?.includes('<!DOCTYPE html>') && moaData.artifact?.code?.includes('</html>'), 'HTML fragment must be auto-healed into complete valid HTML5 document');
  assert.ok(moaData.artifact?.liveUrl?.includes(`/app/${moaData.artifact.appId}`), 'Auto-healed MoA app must be live hosted');
});




