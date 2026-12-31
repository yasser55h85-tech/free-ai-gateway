/**
 * Bundles src/index.js into a single, copy-paste-ready Cloudflare Worker file: dist/worker.js
 */
import { build } from 'esbuild';
import { mkdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const outFile = resolve(rootDir, 'dist', 'worker.js');

mkdirSync(resolve(rootDir, 'dist'), { recursive: true });

await build({
  entryPoints: [resolve(rootDir, 'src', 'index.js')],
  outfile: outFile,
  bundle: true,
  format: 'esm',
  target: 'es2022',
  platform: 'neutral',
  charset: 'utf8',
  minify: false,
  keepNames: true,
  banner: {
    js: [
      '// ============================================================================',
      '// FREE AI GATEWAY — SINGLE-FILE CLOUDFLARE WORKER BUNDLE (dist/worker.js)',
      '// Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.',
      '// ============================================================================',
      '// Copy & paste directly into Cloudflare Workers Dashboard -> Edit Code -> Deploy',
      '// Bindings required:  DB (D1 Database), AI (Workers AI), MEDIA (R2 Bucket)',
      '// Secrets required:   GATEWAY_KEY, GEMINI_KEY, GROQ_KEY, OPENROUTER_KEY, NVIDIA_KEY',
      '// ============================================================================',
      '',
    ].join('\n'),
  },
});

const sizeKb = (statSync(outFile).size / 1024).toFixed(1);
console.log(`Built dist/worker.js successfully (${sizeKb} KB)`);
