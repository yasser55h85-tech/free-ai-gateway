/**
 * Local Node 22 Preview & Demo Server for Free AI Gateway
 * Runs the REAL bundled dist/worker.js with full D1/R2/AI bindings simulation
 * (or live upstream calls if real API keys are provided via environment variables).
 */
import http from 'node:http';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

// Import the real built worker
const workerMod = await import(resolve(rootDir, 'dist', 'worker.js'));
const worker = workerMod.default;

const PORT = Number(process.env.PORT || 8787);
const DEMO_MODE = process.env.DEMO_MODE !== 'false';
const GATEWAY_KEY = process.env.GATEWAY_KEY || 'demo-gateway-2026';

// In-memory R2 bucket simulator with Range support
const r2Objects = new Map();
const mockR2 = {
  async put(key, value, opts = {}) {
    const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
    r2Objects.set(key, {
      bytes,
      size: bytes.byteLength,
      httpMetadata: opts.httpMetadata || {},
      httpEtag: `"${Date.now()}"`,
    });
  },
  async head(key) {
    const item = r2Objects.get(key);
    return item ? { size: item.size, httpMetadata: item.httpMetadata, httpEtag: item.httpEtag } : null;
  },
  async get(key, opts = {}) {
    const item = r2Objects.get(key);
    if (!item) return null;
    let slice = item.bytes;
    if (opts.range) {
      slice = item.bytes.subarray(opts.range.offset, opts.range.offset + opts.range.length);
    }
    return {
      size: item.size,
      httpMetadata: item.httpMetadata,
      httpEtag: item.httpEtag,
      body: slice,
    };
  },
};

// Minimal valid 1x1-upscaled crisp PNG generator for local FLUX demo mode
function createDemoPngBase64() {
  // 1x1 golden amber PNG (for lightweight test; real Cloudflare Workers AI returns 1024x1024 FLUX)
  return 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
}

const mockAI = {
  async run(model, input) {
    if (model.includes('flux')) {
      return { image: createDemoPngBase64() };
    }
    const lastUser = [...(input.messages || [])].reverse().find((m) => m.role === 'user')?.content || '';
    if (/حاسبة|calculator|html/i.test(lastUser)) {
      return {
        response:
          'إليك صفحة HTML متكاملة لآلة حاسبة احترافية تدعم لوحة المفاتيح:\n\n```html\n<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head><meta charset="UTF-8"><title>آلة حاسبة احترافية</title>\n<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1220;font-family:system-ui;color:#f8fafc}.calc{width:300px;background:#131f33;padding:20px;border-radius:18px;box-shadow:0 16px 40px rgba(0,0,0,.45)}.disp{background:#080d16;padding:18px;border-radius:12px;text-align:left;font-size:32px;font-family:monospace;margin-bottom:14px;overflow:hidden}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}button{height:54px;border:none;border-radius:12px;font-size:20px;font-weight:700;cursor:pointer;background:#1e293b;color:#f8fafc}button.op{background:#e67e22}button.eq{background:#10b981;grid-column:span 2}button.clr{background:#ef4444}</style></head>\n<body><div class="calc"><div id="d" class="disp">0</div><div class="grid"><button class="clr" onclick="clr()">C</button><button onclick="add(\'(\')">(</button><button onclick="add(\')\')">)</button><button class="op" onclick="add(\'/\')">÷</button><button onclick="add(\'7\')">7</button><button onclick="add(\'8\')">8</button><button onclick="add(\'9\')">9</button><button class="op" onclick="add(\'*\')">×</button><button onclick="add(\'4\')">4</button><button onclick="add(\'5\')">5</button><button onclick="add(\'6\')">6</button><button class="op" onclick="add(\'-\')">−</button><button onclick="add(\'1\')">1</button><button onclick="add(\'2\')">2</button><button onclick="add(\'3\')">3</button><button class="op" onclick="add(\'+\')">+</button><button onclick="add(\'0\')">0</button><button onclick="add(\'.\')">.</button><button class="eq" onclick="ev()">=</button></div></div>\n<script>let expr="";const d=document.getElementById("d");function add(v){expr+=v;d.textContent=expr}function clr(){expr="";d.textContent="0"}function ev(){try{expr=String(Function("return "+expr)());d.textContent=expr}catch{d.textContent="Error";expr=""}}</script></body></html>\n```',
      };
    }
    if (/سيرة|cv|سامي/i.test(lastUser)) {
      return {
        response:
          'تم إعداد السيرة الذاتية الاحترافية الجاهزة للتصدير كملف PDF:\n\n```html\n<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>السيرة الذاتية — سامي</title><style>body{font-family:Cairo,system-ui,sans-serif;background:#f8fafc;color:#0f172a;margin:0;padding:32px}.sheet{max-width:760px;margin:auto;background:#fff;padding:36px;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.08)}h1{margin:0 0 4px;color:#0f172a}h2{border-bottom:2px solid #e67e22;padding-bottom:6px;margin-top:24px;font-size:17px}.skills{display:flex;flex-wrap:wrap;gap:8px}.tag{background:#fff7ed;color:#c2410c;padding:5px 12px;border-radius:8px;font-weight:700;font-size:13px}@media print{body{background:#fff;padding:0}.sheet{box-shadow:none}}</style></head><body><div class="sheet"><h1>سامي أحمد</h1><p style="color:#64748b;margin:0">مصمم جرافيك وهوية بصرية · خبرة 5 سنوات</p><h2>نبذة مهنية</h2><p>مصمم جرافيك متخصص في بناء الهويات البصرية والحملات الإعلانية الرقمية بخبرة عملية تتجاوز 5 سنوات.</p><h2>المهارات التقنية</h2><div class="skills"><span class="tag">Adobe Photoshop</span><span class="tag">Illustrator</span><span class="tag">Figma</span><span class="tag">InDesign</span><span class="tag">Motion Graphics</span></div></div></body></html>\n```',
      };
    }
    return {
      response:
        'أهلاً بك! هذه استجابة تجريبية محلية من **Free AI Gateway** عبر Workers AI (Cloudflare). عند النشر على Cloudflare Workers وإضافة مفاتيح Google / Groq / NVIDIA / OpenRouter ستعمل جميع النماذج الحقيقية تلقائياً مع تبديل فوري عند الضغط.',
    };
  },
};

const env = {
  GATEWAY_KEY,
  GEMINI_KEY: process.env.GEMINI_KEY || '',
  GROQ_KEY: process.env.GROQ_KEY || '',
  OPENROUTER_KEY: process.env.OPENROUTER_KEY || '',
  NVIDIA_KEY: process.env.NVIDIA_KEY || '',
  HF_TOKEN: process.env.HF_TOKEN || '',
  AI: mockAI,
  MEDIA: mockR2,
  DB: null, // Uses built-in graceful memory fallback in local preview
};

const server = http.createServer(async (req, res) => {
  try {
    const fullUrl = `http://localhost:${PORT}${req.url || '/'}`;
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const bodyBuf = chunks.length ? Buffer.concat(chunks) : undefined;

    const webReq = new Request(fullUrl, {
      method: req.method,
      headers: req.headers,
      body: ['GET', 'HEAD'].includes(req.method || 'GET') ? undefined : bodyBuf,
    });

    const webRes = await worker.fetch(webReq, env, {
      waitUntil: (p) => Promise.resolve(p).catch(() => {}),
    });

    console.log(`[local] ${req.method} ${req.url} -> ${webRes.status}`);
    res.statusCode = webRes.status;
    webRes.headers.forEach((v, k) => res.setHeader(k, v));
    const arr = new Uint8Array(await webRes.arrayBuffer());
    res.end(Buffer.from(arr));
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: { message: err?.message || 'Local server error' } }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Free AI Gateway local preview running on http://localhost:${PORT}`);
  console.log(`Demo GATEWAY_KEY: ${GATEWAY_KEY} (DEMO_MODE=${DEMO_MODE})`);
});
