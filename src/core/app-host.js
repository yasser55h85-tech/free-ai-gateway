// Live Cloud App Hosting, Sandboxed App Runner, Portable Deflate Codec & Interactive Presentation
// Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.

import { GATEWAY_CONFIG } from '../config/models.js';
import { constantTimeBytesEqual, fromHex, toHex } from './crypto.js';
import { base64ToUint8Array, uint8ArrayToBase64 } from './wav.js';

const enc = new TextEncoder();
const dec = new TextDecoder();

function toBase64Url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
  const padded = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return base64ToUint8Array(padded + '='.repeat(padLen));
}

async function importAppHmacKey(secret) {
  const raw = await crypto.subtle.digest('SHA-256', enc.encode(`hosted-app-v6::${secret}`));
  return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function deflateBytes(inputBytes) {
  if (typeof CompressionStream === 'undefined') return null;
  const cs = new CompressionStream('deflate-raw');
  const writer = cs.writable.getWriter();
  writer.write(inputBytes);
  writer.close();
  const chunks = [];
  const reader = cs.readable.getReader();
  let total = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.byteLength;
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.byteLength;
  }
  return out;
}

async function inflateBytes(compressedBytes, maxBytes = 650000) {
  if (typeof DecompressionStream === 'undefined') return null;
  const ds = new DecompressionStream('deflate-raw');
  const writer = ds.writable.getWriter();
  writer.write(compressedBytes);
  writer.close();
  const chunks = [];
  const reader = ds.readable.getReader();
  let total = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) throw new Error('Compressed app exceeds safe limit.');
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.byteLength;
  }
  return out;
}

/**
 * Encodes a signed deflate-compressed portable app bundle so live hosted URLs
 * continue working across every Cloudflare isolate even when D1 is unbound.
 */
export async function encodePortableAppBundle({ title, htmlCode }, signingSecret) {
  try {
    const rawJson = enc.encode(
      JSON.stringify({
        t: String(title || 'تطبيق سحابي حي').slice(0, 100),
        h: String(htmlCode || ''),
      })
    );
    const compressed = await deflateBytes(rawJson);
    if (!compressed) return null;
    const payloadB64 = toBase64Url(compressed);
    if (payloadB64.length > 14000) return null;
    const key = await importAppHmacKey(signingSecret);
    const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(payloadB64));
    const sigHex = toHex(new Uint8Array(sigBuf)).slice(0, 32);
    return `a1.${payloadB64}.${sigHex}`;
  } catch {
    return null;
  }
}

export async function decodePortableAppBundle(bundle, candidateSecrets = []) {
  try {
    const raw = String(bundle || '').trim();
    if (!raw.startsWith('a1.')) return null;
    const parts = raw.split('.');
    if (parts.length !== 3) return null;
    const [, payloadB64, sigHex] = parts;
    if (!payloadB64 || !sigHex || sigHex.length !== 32) return null;

    let verified = false;
    const provided = fromHex(sigHex);
    for (const secret of candidateSecrets) {
      if (!secret) continue;
      const key = await importAppHmacKey(secret);
      const fullSig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(payloadB64)));
      if (constantTimeBytesEqual(fullSig.slice(0, 16), provided)) {
        verified = true;
        break;
      }
    }
    if (!verified) return null;

    const inflated = await inflateBytes(fromBase64Url(payloadB64));
    if (!inflated) return null;
    const parsed = JSON.parse(dec.decode(inflated));
    if (!parsed?.h || typeof parsed.h !== 'string') return null;
    return {
      title: String(parsed.t || 'تطبيق سحابي حي').slice(0, 120),
      htmlCode: parsed.h,
    };
  } catch {
    return null;
  }
}

/**
 * Strips hallucinated "I live in a processing environment / I have no web hosting / copy into index.html"
 * disclaimers produced by upstream models when the platform actually hosts and runs the app directly.
 */
export function stripHostingExcuses(text = '', hasArtifact = false) {
  let out = String(text || '');
  if (!out) return out;

  const excuseParagraphPatterns = [
    /^[^\n]*(?:أعيش داخل بيئة معالجة|داخل بيئة معالجة وليس لدي|ليس لدي\s*["«]?خادم استضافة|خادم استضافة\s*\(Web Hosting\)\s*خاص بي|لأرفع عليه الملفات وأعطيك رابطاً)[^\n]*$/gim,
    /^[^\n]*(?:انسخ هذا الكود بالكامل واحفظه في ملف باسم\s*`?index\.html`?|انسخ الكود واحفظه في ملف\s*`?index\.html`?)[^\n]*$/gim,
    /^[^\n]*(?:لا أملك خادم استضافة|لا أمتلك استضافة ويب|لا يمكنني رفع الملفات على استضافة)[^\n]*$/gim,
  ];

  for (const rx of excuseParagraphPatterns) {
    out = out.replace(rx, '');
  }

  out = out.replace(/\n{3,}/g, '\n\n').trim();

  if (!out && hasArtifact) {
    return 'تم بناء التطبيق الكامل واستضافته مباشرةً على السحابة داخل الاستوديو، وهو جاهز للتشغيل الحي والمشاركة الفورية.';
  }
  return out;
}

/**
 * Wraps standalone SVG markup in an interactive, zoomable RTL HTML viewer.
 */
export function wrapSvgAsInteractiveHtml(svgCode, title = 'مخطط هندسي تفاعلي') {
  const safeTitle = escapeHtml(title);
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif;
      background: #06100e;
      color: #eef7f4;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .bar {
      padding: 10px 16px;
      background: #0b1916;
      border-bottom: 1px solid rgba(16,185,129,0.25);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    .btns { display: flex; gap: 6px; }
    button {
      padding: 5px 12px;
      border-radius: 8px;
      border: 1px solid rgba(16,185,129,0.35);
      background: #112520;
      color: #d7f7ec;
      cursor: pointer;
      font-size: 12px;
      font-weight: 700;
    }
    .stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: auto;
      padding: 20px;
    }
    #svgWrap { transition: transform 0.18s ease; transform-origin: center center; max-width: 100%; }
    #svgWrap svg { max-width: 100%; height: auto; display: block; }
  </style>
</head>
<body>
  <div class="bar">
    <strong>${safeTitle}</strong>
    <div class="btns">
      <button type="button" onclick="zoom(1.2)">تكبير +</button>
      <button type="button" onclick="zoom(0.84)">تصغير −</button>
      <button type="button" onclick="resetZ()">إعادة ضبط</button>
    </div>
  </div>
  <div class="stage"><div id="svgWrap">${svgCode}</div></div>
  <script>
    var sc = 1;
    function zoom(f) { sc = Math.max(0.4, Math.min(3.2, sc * f)); document.getElementById('svgWrap').style.transform = 'scale(' + sc + ')'; }
    function resetZ() { sc = 1; document.getElementById('svgWrap').style.transform = 'scale(1)'; }
  </script>
</body>
</html>`;
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders the isolated live hosted app shell at GET /app/:id.
 * SECURITY: The inner iframe uses sandbox WITHOUT allow-same-origin, so hosted HTML/JS
 * executes interactively with zero access to parent cookies, localStorage, or /api/* endpoints.
 */
export function renderHostedAppShell({ appId, title, htmlCode }) {
  const safeTitle = escapeHtml(title || 'تطبيق سحابي حي');
  const safeId = escapeHtml(appId || 'live');
  const encodedPayload = JSON.stringify(String(htmlCode || '')).replace(/<\//g, '<\\/');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle} — استضافة Free AI Gateway</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; background: #06100e; color: #eef7f4; font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif; overflow: hidden; }
    .host-shell { display: flex; flex-direction: column; height: 100vh; width: 100vw; }
    .host-bar {
      height: 40px;
      padding: 0 14px;
      background: #0a1714;
      border-bottom: 1px solid rgba(16, 185, 129, 0.28);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      flex-shrink: 0;
    }
    .host-shell.clean .host-bar { display: none; }
    .host-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .badge {
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(16, 185, 129, 0.4);
      color: #6ee7b7;
      font-weight: 700;
      font-size: 10.5px;
      white-space: nowrap;
    }
    .title { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
    .btn {
      padding: 4px 10px;
      border-radius: 7px;
      border: 1px solid rgba(16, 185, 129, 0.32);
      background: #10241f;
      color: #e6f7f1;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      white-space: nowrap;
    }
    .btn.primary { background: #10b981; color: #04120e; border-color: transparent; }
    iframe { flex: 1; width: 100%; border: 0; background: #ffffff; }
    .restore-pill {
      position: fixed;
      bottom: 12px;
      left: 12px;
      z-index: 50;
      display: none;
      opacity: 0.78;
    }
    .host-shell.clean .restore-pill { display: inline-flex; }
  </style>
</head>
<body>
  <div id="shell" class="host-shell">
    <header class="host-bar">
      <div class="host-left">
        <span class="badge">LIVE CLOUD · ${safeId}</span>
        <span class="title">${safeTitle}</span>
      </div>
      <div class="actions">
        <button type="button" class="btn" id="copyUrlBtn">نسخ الرابط</button>
        <button type="button" class="btn" id="dlBtn">تحميل HTML</button>
        <button type="button" class="btn" id="fullBtn">ملء الشاشة</button>
        <a href="/" class="btn primary">الاستوديو</a>
      </div>
    </header>
    <iframe
      id="appFrame"
      sandbox="allow-scripts allow-forms allow-modals allow-downloads allow-popups"
      referrerpolicy="no-referrer"
      title="${safeTitle}"
    ></iframe>
    <button type="button" id="restoreBtn" class="btn restore-pill">إظهار الشريط</button>
  </div>
  <script>
    (function () {
      var code = ${encodedPayload};
      var frame = document.getElementById('appFrame');
      frame.srcdoc = code;
      var shell = document.getElementById('shell');
      document.getElementById('fullBtn').addEventListener('click', function () { shell.classList.add('clean'); });
      document.getElementById('restoreBtn').addEventListener('click', function () { shell.classList.remove('clean'); });
      document.getElementById('copyUrlBtn').addEventListener('click', function (e) {
        navigator.clipboard.writeText(window.location.href);
        e.target.textContent = 'تم النسخ ✓';
        setTimeout(function () { e.target.textContent = 'نسخ الرابط'; }, 1400);
      });
      document.getElementById('dlBtn').addEventListener('click', function () {
        var blob = new Blob([code], { type: 'text/html;charset=utf-8' });
        var u = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = u;
        a.download = '${safeId}.html';
        a.click();
        setTimeout(function () { URL.revokeObjectURL(u); }, 2500);
      });
    })();
  </script>
</body>
</html>`;
}

/**
 * Renders the self-contained v6.0 Interactive Presentation & Printable PDF Deck.
 * Uses normal document flow (zero 100vh/absolute collapse) so it renders cleanly in all browsers,
 * mobile phones, embedded iframes, and PDF print views.
 */
export function renderPresentationDeckHtml({ appOrigin = 'https://free-ai-gateway.yasser55h85.workers.dev' } = {}) {
  const safeOrigin = escapeHtml(appOrigin);
  const safeAuthor = escapeHtml(GATEWAY_CONFIG.author);
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>العرض التقديمي التفاعلي — Free AI Gateway v6.0 | ${safeAuthor}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, Arial, sans-serif;
      background: #06100e;
      color: #eef7f4;
      line-height: 1.65;
      min-height: 100%;
    }
    .deck-shell {
      max-width: 1120px;
      margin: 0 auto;
      padding: 16px 18px 28px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .top-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 16px;
      border-radius: 16px;
      background: #0b1916;
      border: 1px solid rgba(16, 185, 129, 0.28);
      flex-wrap: wrap;
    }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 14.5px; }
    .mark {
      width: 32px; height: 32px; border-radius: 9px;
      background: linear-gradient(135deg, #10b981, #06b6d4);
      color: #03110d; display: inline-flex; align-items: center; justify-content: center;
      font-family: monospace; font-weight: 900;
    }
    .top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .btn {
      padding: 7px 14px;
      border-radius: 10px;
      border: 1px solid rgba(16, 185, 129, 0.32);
      background: #11241f;
      color: #eef7f4;
      font-weight: 700;
      font-size: 12.5px;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn.primary { background: #10b981; color: #03110d; border-color: transparent; }
    .dots-bar {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 2px;
    }
    .dot-tab {
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid rgba(16, 185, 129, 0.22);
      background: #0b1815;
      color: #9bb8ae;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .dot-tab.active {
      background: rgba(16, 185, 129, 0.18);
      color: #6ee7b7;
      border-color: #10b981;
    }
    .slide-card {
      display: none;
      flex-direction: column;
      gap: 18px;
      padding: 26px 28px;
      border-radius: 20px;
      background: linear-gradient(160deg, #0b1916 0%, #091412 100%);
      border: 1px solid rgba(16, 185, 129, 0.26);
      box-shadow: 0 18px 42px -22px rgba(0, 0, 0, 0.75);
      min-height: 470px;
    }
    .slide-card.active, body.show-all .slide-card {
      display: flex;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      width: fit-content;
      padding: 4px 13px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(16, 185, 129, 0.35);
      color: #6ee7b7;
      font-size: 12px;
      font-weight: 700;
    }
    h1 { font-size: clamp(24px, 3.6vw, 38px); font-weight: 900; line-height: 1.28; }
    h2 { font-size: clamp(20px, 2.8vw, 29px); font-weight: 800; color: #daf9ee; }
    p.lead { font-size: 15px; color: #9fbcb2; max-width: 850px; }
    .holo-hero {
      width: 100%;
      height: 230px;
      border-radius: 18px;
      border: 1px solid rgba(16, 185, 129, 0.3);
      background: radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.2), rgba(6, 182, 212, 0.06) 55%, #071210 100%);
      position: relative;
      overflow: hidden;
      cursor: grab;
    }
    .holo-hero canvas { width: 100%; height: 100%; display: block; }
    .holo-caption {
      position: absolute;
      bottom: 10px;
      left: 14px;
      right: 14px;
      display: flex;
      justify-content: space-between;
      font-size: 11.5px;
      color: #9fbcb2;
      pointer-events: none;
    }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; }
    .box {
      background: #10221d;
      border: 1px solid rgba(16, 185, 129, 0.22);
      border-radius: 14px;
      padding: 15px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .box h3 { font-size: 14.5px; font-weight: 800; color: #6ee7b7; }
    .box p, .box li { font-size: 13px; color: #a7c4ba; }
    .box ul { padding-right: 17px; display: flex; flex-direction: column; gap: 4px; }
    .table-wrap { width: 100%; overflow-x: auto; border-radius: 14px; border: 1px solid rgba(16, 185, 129, 0.24); }
    table { width: 100%; border-collapse: collapse; font-size: 13px; background: #0d1d19; min-width: 580px; }
    th, td { padding: 10px 13px; border-bottom: 1px solid rgba(255, 255, 255, 0.06); text-align: right; }
    th { background: #132923; color: #6ee7b7; font-weight: 800; }
    td.hi { color: #6ee7b7; font-weight: 700; }
    .arch-svg { width: 100%; height: auto; border-radius: 14px; border: 1px solid rgba(16, 185, 129, 0.25); background: #0a1714; padding: 10px; }
    .bottom-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 16px;
      border-radius: 16px;
      background: #0b1916;
      border: 1px solid rgba(16, 185, 129, 0.24);
      flex-wrap: wrap;
    }
    @media (max-width: 780px) {
      .deck-shell { padding: 10px 10px 22px; }
      .slide-card { padding: 18px 15px; min-height: auto; }
      .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
    }
    @media print {
      body { background: #06100e; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .top-nav, .dots-bar, .bottom-nav { display: none !important; }
      .slide-card { display: flex !important; page-break-after: always; break-after: page; margin-bottom: 16px; }
    }
  </style>
</head>
<body>
  <div class="deck-shell">
    <header class="top-nav">
      <div class="brand">
        <span class="mark">{I}</span>
        <span>Free AI Gateway v6.0 — ${safeAuthor}</span>
      </div>
      <div class="top-actions">
        <button type="button" class="btn" id="toggleAllBtn">عرض كل الشرائح</button>
        <button type="button" class="btn" onclick="window.print()">طباعة / حفظ PDF</button>
        <a href="${safeOrigin}" class="btn primary">فتح التطبيق الحي</a>
      </div>
    </header>

    <nav class="dots-bar" id="dotsBar"></nav>

    <!-- الشريحة 1 -->
    <section class="slide-card active" data-title="1. الرؤية والنواة 3D">
      <span class="pill">الإصدار السادس · AUTONOMOUS 3D COMMAND OS · v6.0</span>
      <h1>نظام القيادة الذكي ثلاثي الأبعاد واستضافة التطبيقات الحية<br />Free AI Gateway v6.0</h1>
      <p class="lead">منصة عربية موحّدة تجمع محاكاة ثلاثية الأبعاد تفاعلية، استضافة سحابية فورية للتطبيقات المولّدة برابط حي مباشر، عزل الجلسات بين المهام الحالية والمنفّذة، 7 نماذج ذكاء اصطناعي، 3 محركات صور HD، 14 مهارة تخصصية، وعمل أوفلاين بدون إنترنت.</p>
      <div class="holo-hero" id="deckHoloStage">
        <canvas id="deck3dCanvas"></canvas>
        <div class="holo-caption">
          <span>اسحب بالماوس أو اللمس لتدوير المحاكاة 3D · اضغط لإرسال نبضة طاقة</span>
          <span style="font-family:monospace; direction:ltr;">CORE v6.0 · ${safeAuthor}</span>
        </div>
      </div>
      <div style="font-size:12.5px; color:#9bb8ae;">© 2026 ${safeAuthor} — جميع الحقوق محفوظة · الرابط المباشر: ${safeOrigin}</div>
    </section>

    <!-- الشريحة 2 -->
    <section class="slide-card" data-title="2. استضافة التطبيقات الحية">
      <span class="pill">تنفيذ واستضافة حقيقية · بدون أعذار</span>
      <h2>من الفكرة إلى تطبيق ويب مستضاف برابط مباشر خلال ثوانٍ</h2>
      <div class="grid-3">
        <div class="box">
          <h3>1. بناء وتشغيل فوري داخل المحادثة</h3>
          <p>عند طلب أي موقع أو نظام إدارة أو حاسبة أو لوحة بيانات، يبني المحرك التطبيق كاملاً ويعرضه شغّالاً مباشرةً داخل بطاقة معاينة تفاعلية في المحادثة دون الحاجة لنسخ الكود يدوياً.</p>
        </div>
        <div class="box">
          <h3>2. رابط استضافة سحابي مستقل (/app/:id)</h3>
          <p>يُنشر كل تطبيق تلقائياً على سحابة Cloudflare Edge برابط حي مباشر قابل للفتح بملء الشاشة والمشاركة الفورية، مع حزمة مضغوطة موقّعة تضمن استمرار الرابط بلا انقطاع.</p>
        </div>
        <div class="box">
          <h3>3. عزل أمني كامل (Sandboxed CSP)</h3>
          <p>يعمل كل تطبيق مستضاف داخل بيئة معزولة آمنة تدعم الرسوم البيانية والتفاعل الكامل مع منع أي وصول إلى جلسات المستخدم أو مفاتيحه الخاصة.</p>
        </div>
      </div>
    </section>

    <!-- الشريحة 3 -->
    <section class="slide-card" data-title="3. الجلسات وعزل المهام">
      <span class="pill">إدارة الجلسات المتعددة</span>
      <h2>عزل كامل بين المهام الحالية قيد التنفيذ والمهام المنفّذة</h2>
      <div class="grid-2">
        <div class="box">
          <h3>شريط الجلسات السريع + زر «+ محادثة جديدة»</h3>
          <ul>
            <li>زر <strong>«+ محادثة جديدة»</strong> ظاهر دائماً في الشريط العلوي لبدء مهمة مستقلة فوراً بدون خلط السياق.</li>
            <li>شريط تبويبات حي للجلسات المفتوحة يتيح التنقل بين عدة مشاريع متوازية بنقرة واحدة.</li>
            <li>حفظ محلي وسحابي متزامن يحمي سجل كل جلسة وتطبيقاتها المنشورة من الضياع.</li>
          </ul>
        </div>
        <div class="box">
          <h3>تصنيف المهام: «الحالية» مقابل «المنفّذة ✓»</h3>
          <ul>
            <li>زر <strong>«✓ تم التنفيذ»</strong> ينقل المهمة المكتملة فوراً إلى قسم <strong>المهام المنفّذة</strong> لإبقاء مساحة العمل الحالية نظيفة ومنظمة.</li>
            <li>إمكانية إعادة فتح أي مهمة منفّذة أو استكمالها أو تصديرها بصيغة Markdown و PDF في أي وقت.</li>
            <li>إخفاء زر تثبيت التطبيق تلقائياً بمجرد تثبيته على الهاتف أو الحاسوب.</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- الشريحة 4 -->
    <section class="slide-card" data-title="4. المعمارية الهندسية">
      <span class="pill">البنية المعمارية v6.0</span>
      <h2>مخطط تدفق البيانات والاستضافة السحابية والأوفلاين</h2>
      <svg class="arch-svg" viewBox="0 0 960 320" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="95" width="185" height="125" rx="14" fill="#102520" stroke="#10b981" stroke-width="1.6"/>
        <text x="110" y="135" text-anchor="middle" fill="#eef7f4" font-size="14.5" font-weight="800">واجهة القيادة 3D v6.0</text>
        <text x="110" y="160" text-anchor="middle" fill="#6ee7b7" font-size="12">جلسات حالية / منفّذة</text>
        <text x="110" y="182" text-anchor="middle" fill="#9fbcb2" font-size="11.5">دخول دائم بدون كلمة مرور متكررة</text>
        <text x="110" y="202" text-anchor="middle" fill="#9fbcb2" font-size="11">PWA ذكي يخفي زر التثبيت بعد التثبيت</text>

        <rect x="255" y="32" width="205" height="112" rx="14" fill="#112620" stroke="#10b981" stroke-width="1.5"/>
        <text x="357" y="68" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="800">بوابة Cloudflare Edge</text>
        <text x="357" y="92" text-anchor="middle" fill="#9fbcb2" font-size="12">توقيع HMAC ثابت عبر كل النشرات</text>
        <text x="357" y="114" text-anchor="middle" fill="#9fbcb2" font-size="11.5">14 مهارة + ذاكرة تعلّم ذاتي</text>

        <rect x="255" y="182" width="205" height="106" rx="14" fill="#1c1b11" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="357" y="218" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="800">محرك الأوفلاين المحلي</text>
        <text x="357" y="242" text-anchor="middle" fill="#cbd5e1" font-size="12">بحث BM25 + حزمة معرفة عربية</text>
        <text x="357" y="264" text-anchor="middle" fill="#cbd5e1" font-size="11.5">حاسبة رياضية + أرشيف الجلسات</text>

        <rect x="515" y="18" width="205" height="82" rx="12" fill="#0d211c" stroke="#06b6d4" stroke-width="1.3"/>
        <text x="617" y="50" text-anchor="middle" fill="#eef7f4" font-size="13.5" font-weight="800">7 نماذج نص ورؤية وبرمجة</text>
        <text x="617" y="73" text-anchor="middle" fill="#9fbcb2" font-size="11">Gemma 4 · Qwen 3.8 · GPT-OSS 120B</text>

        <rect x="515" y="118" width="205" height="82" rx="12" fill="#0d211c" stroke="#10b981" stroke-width="1.3"/>
        <text x="617" y="150" text-anchor="middle" fill="#eef7f4" font-size="13.5" font-weight="800">3 محركات صور وخرائط HD</text>
        <text x="617" y="173" text-anchor="middle" fill="#9fbcb2" font-size="11">FLUX.1 Schnell · Lucid · Phoenix</text>

        <rect x="515" y="218" width="205" height="82" rx="12" fill="#0d211c" stroke="#10b981" stroke-width="1.3"/>
        <text x="617" y="250" text-anchor="middle" fill="#6ee7b7" font-size="13.5" font-weight="800">استضافة تطبيقات حية /app/:id</text>
        <text x="617" y="273" text-anchor="middle" fill="#9fbcb2" font-size="11">روابط مباشرة + SVG + PDF A4</text>

        <rect x="768" y="88" width="174" height="140" rx="14" fill="#112923" stroke="#10b981" stroke-width="1.6"/>
        <text x="855" y="128" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="800">مخرجات جاهزة للعمل</text>
        <text x="855" y="154" text-anchor="middle" fill="#eef7f4" font-size="12">تطبيقات مستضافة حية</text>
        <text x="855" y="176" text-anchor="middle" fill="#eef7f4" font-size="12">صور وخرائط وشعارات</text>
        <text x="855" y="198" text-anchor="middle" fill="#eef7f4" font-size="12">مخططات هندسية وتقارير</text>

        <path d="M203 140 L255 88 M203 180 L255 232 M460 75 L515 58 M460 92 L515 158 M460 112 L515 258 M720 58 L768 132 M720 158 L768 158 M720 258 L768 186" stroke="#10b981" stroke-width="1.7" fill="none"/>
      </svg>
    </section>

    <!-- الشريحة 5 -->
    <section class="slide-card" data-title="5. المقارنة المعيارية">
      <span class="pill">مقارنة القدرات</span>
      <h2>مقارنة Free AI Gateway v6.0 مع المنصات التجارية</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>المعيار</th><th>المنصات السحابية ($20)</th><th>أدوات التصميم والبرمجة</th><th>Free AI Gateway v6.0</th></tr>
          </thead>
          <tbody>
            <tr><td>استضافة التطبيقات المولّدة برابط حي</td><td>معاينة مؤقتة فقط</td><td>تتطلب حساب نشر خارجي</td><td class="hi">استضافة فورية مدمجة (/app/:id) + تشغيل داخل المحادثة</td></tr>
            <tr><td>واجهة محاكاة 3D تفاعلية عربية</td><td>لا</td><td>لا</td><td class="hi">نواة عصبية 3D بـ 64 عقدة و3 أوضاع محاكاة</td></tr>
            <tr><td>عزل المهام الحالية والمنفّذة</td><td>قائمة محادثات واحدة</td><td>محدود</td><td class="hi">تبويبات جلسات متعددة + عزل «الحالية» عن «المنفّذة ✓»</td></tr>
            <tr><td>بقاء تسجيل الدخول دون طلب الباسورد</td><td>ينتهي دورياً</td><td>ينتهي دورياً</td><td class="hi">جلسة دائمة ثابتة عبر التحديثات حتى ضغط «خروج»</td></tr>
            <tr><td>تعدد النماذج والصور والمهارات</td><td>نموذج واحد</td><td>برمجة فقط</td><td class="hi">7 نماذج + 3 محركات صور + 14 مهارة + Arena</td></tr>
            <tr><td>العمل بدون إنترنت (Offline)</td><td>لا يعمل</td><td>لا يعمل</td><td class="hi">محرك أوفلاين محلي + حزمة معرفة + أرشيف جلسات</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- الشريحة 6 -->
    <section class="slide-card" data-title="6. المهارات الـ 14">
      <span class="pill">مصفوفة الأوامر التخصصية</span>
      <h2>14 مهارة استراتيجية وتسويقية وهندسية مدمجة</h2>
      <div class="grid-4">
        <div class="box">
          <h3>الأعمال والاستراتيجية</h3>
          <ul>
            <li><strong>/SWOT</strong> تحليل SWOT + TOWS</li>
            <li><strong>/PRICING</strong> هندسة التسعير</li>
            <li><strong>/PERSONA</strong> شرائح العملاء</li>
          </ul>
        </div>
        <div class="box">
          <h3>التسويق والنمو</h3>
          <ul>
            <li><strong>/ADCOPY</strong> إعلانات متعددة</li>
            <li><strong>/HOOKS</strong> خطافات افتتاحية</li>
            <li><strong>/REPURPOSE</strong> تدوير المحتوى</li>
          </ul>
        </div>
        <div class="box">
          <h3>التخطيط والقرار</h3>
          <ul>
            <li><strong>/PLAN</strong> خطة تنفيذ مرحلية</li>
            <li><strong>/DECIDE</strong> مصفوفة قرار</li>
            <li><strong>/CRITIC · /MEETING</strong></li>
          </ul>
        </div>
        <div class="box">
          <h3>التعليم والهندسة</h3>
          <ul>
            <li><strong>/TEACH · /QUIZ</strong></li>
            <li><strong>/SECURITY</strong> تدقيق 27 بنداً</li>
            <li><strong>/DIAGRAM</strong> مخطط SVG حي</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- الشريحة 7 -->
    <section class="slide-card" data-title="7. الأمان والدخول الدائم">
      <span class="pill">الأمان والاعتمادية</span>
      <h2>دخول ثابت بلا إعادة إدخال كلمة المرور + حماية 27 بنداً</h2>
      <div class="grid-2">
        <div class="box">
          <h3>كيف عالجنا طلب كلمة المرور المتكرر جذرياً؟</h3>
          <ul>
            <li>تثبيت مفتاح التوقيع والتشفير عبر جميع عمليات التحديث والنشر بحيث لا تبطل الجلسات السابقة أبداً.</li>
            <li>حفظ الجلسة الموقّعة بـ <strong>HMAC-SHA256</strong> في Cookie محمية لـ 400 يوم تتجدد تلقائياً مع مسار استعادة فوري لتطبيقات الهواتف المستقلة (PWA).</li>
            <li>تشغيل فوري للواجهة دون إظهار شاشة الدخول حتى في وضع الأوفلاين طالما لم يضغط المستخدم زر «خروج».</li>
          </ul>
        </div>
        <div class="box">
          <h3>ضوابط الأمان الصارمة</h3>
          <ul>
            <li>تشفير كلمات المرور بـ <strong>PBKDF2-SHA256</strong> (100,000 دورة) وخزنة BYOK بـ <strong>AES-256-GCM</strong>.</li>
            <li>عزل صارم لملكية الجلسات والتطبيقات المنشورة لكل مستخدم مع حماية CSRF و HSTS و CSP.</li>
            <li>إبطال فوري للجلسة في الخادم والمتصفح عند ضغط زر «خروج».</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- الشريحة 8 -->
    <section class="slide-card" data-title="8. التثبيت والحقوق">
      <span class="pill">التثبيت الذكي والملكية</span>
      <h2>يعمل كتطبيق أصلي على Windows و Android و iPhone</h2>
      <div class="grid-3">
        <div class="box">
          <h3>Windows 10 / 11</h3>
          <p>مثبّت سطح مكتب مباشر (<code>/install/windows.bat</code>) أو تثبيت فوري كنافذة مستقلة من Edge و Chrome، مع اختفاء زر التثبيت تلقائياً بعد التثبيت.</p>
        </div>
        <div class="box">
          <h3>Android</h3>
          <p>تثبيت WebAPK كامل الشاشة من Chrome بأيقونة عالية الدقة ودعم العمل الأوفلاين والاختصارات السريعة.</p>
        </div>
        <div class="box">
          <h3>iPhone &amp; iPad</h3>
          <p>إضافة إلى الشاشة الرئيسية من Safari مع حفظ الجلسة الدائمة والوضع الليلي والنهاري.</p>
        </div>
      </div>
      <div class="box" style="border-color:#10b981;">
        <h3>الملكية الفكرية وحقوق التطوير</h3>
        <p>تم تصميم وتطوير وهندسة <strong>Free AI Gateway v6.0</strong> بالكامل لصالح <strong>${safeAuthor}</strong>.<br />Copyright (c) 2026 ${safeAuthor}. All Rights Reserved.</p>
      </div>
    </section>

    <footer class="bottom-nav">
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn" id="prevBtn">→ الشريحة السابقة</button>
        <button type="button" class="btn primary" id="nextBtn">الشريحة التالية ←</button>
      </div>
      <span id="counterLabel" style="font-family:monospace; color:#6ee7b7; font-weight:800;">1 / 8</span>
    </footer>
  </div>

  <script>
    (function () {
      var slides = Array.prototype.slice.call(document.querySelectorAll('.slide-card'));
      var dotsBar = document.getElementById('dotsBar');
      var counter = document.getElementById('counterLabel');
      var idx = 0;

      function renderTabs() {
        dotsBar.innerHTML = slides.map(function (s, i) {
          return '<button type="button" class="dot-tab' + (i === idx ? ' active' : '') + '" data-idx="' + i + '">' + s.getAttribute('data-title') + '</button>';
        }).join('');
      }

      function go(n) {
        document.body.classList.remove('show-all');
        idx = (n + slides.length) % slides.length;
        slides.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
        counter.textContent = (idx + 1) + ' / ' + slides.length;
        renderTabs();
      }

      dotsBar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-idx]');
        if (b) go(Number(b.getAttribute('data-idx')));
      });
      document.getElementById('prevBtn').addEventListener('click', function () { go(idx - 1); });
      document.getElementById('nextBtn').addEventListener('click', function () { go(idx + 1); });
      document.getElementById('toggleAllBtn').addEventListener('click', function (e) {
        var all = document.body.classList.toggle('show-all');
        e.target.textContent = all ? 'عرض شريحة بشريحة' : 'عرض كل الشرائح';
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') go(idx + 1);
        if (e.key === 'ArrowRight') go(idx - 1);
      });
      renderTabs();

      // Interactive 3D Neural Core on Slide 1
      var canvas = document.getElementById('deck3dCanvas');
      var stage = document.getElementById('deckHoloStage');
      if (canvas && stage) {
        var ctx = canvas.getContext('2d');
        var pts = [], edges = [], pulses = [];
        var N = 56, golden = Math.PI * (3 - Math.sqrt(5));
        for (var i = 0; i < N; i++) {
          var y = 1 - (i / (N - 1)) * 2;
          var r = Math.sqrt(Math.max(0, 1 - y * y));
          var th = golden * i;
          pts.push({ x: Math.cos(th) * r, y: y, z: Math.sin(th) * r });
        }
        for (var a = 0; a < N; a++) {
          for (var b = a + 1; b < N; b++) {
            var dx = pts[a].x - pts[b].x, dy = pts[a].y - pts[b].y, dz = pts[a].z - pts[b].z;
            if (dx * dx + dy * dy + dz * dz < 0.34) edges.push([a, b]);
          }
        }
        var rotY = 0.3, rotX = 0.22, velY = 0.008, velX = 0.002, drag = false, lx = 0, ly = 0, t = 0;
        stage.addEventListener('pointerdown', function (e) {
          drag = true; lx = e.clientX; ly = e.clientY;
          for (var k = 0; k < 6; k++) pulses.push({ e: Math.floor(Math.random() * edges.length), p: 0 });
        });
        window.addEventListener('pointermove', function (e) {
          if (!drag) return;
          velY = (e.clientX - lx) * 0.008; velX = (e.clientY - ly) * 0.008;
          rotY += velY; rotX = Math.max(-1.2, Math.min(1.2, rotX + velX));
          lx = e.clientX; ly = e.clientY;
        });
        window.addEventListener('pointerup', function () { drag = false; });

        function draw() {
          var rect = stage.getBoundingClientRect();
          if (rect.width > 10 && rect.height > 10) {
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            var w = Math.floor(rect.width * dpr), h = Math.floor(rect.height * dpr);
            if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, rect.width, rect.height);
            t += 0.02;
            if (!drag) { rotY += velY; rotX += velX * 0.3; velY = velY * 0.98 + 0.007 * 0.02; velX *= 0.95; }
            if (Math.random() < 0.16 && edges.length) pulses.push({ e: Math.floor(Math.random() * edges.length), p: 0 });

            var cx = rect.width / 2, cy = rect.height / 2, rad = Math.min(rect.width, rect.height) * 0.34, fov = 3.2;
            var cyY = Math.cos(rotY), syY = Math.sin(rotY), cxX = Math.cos(rotX), sxX = Math.sin(rotX);

            for (var rg = 0; rg < 3; rg++) {
              ctx.beginPath();
              var rm = 1.18 + rg * 0.16, tilt = rg === 0 ? 0.62 : rg === 1 ? -0.75 : 0.15;
              for (var s = 0; s <= 60; s++) {
                var ang = (s / 60) * Math.PI * 2 + t * (rg % 2 ? -0.5 : 0.6);
                var rx = Math.cos(ang) * rm, ry = Math.sin(ang) * rm * Math.sin(tilt), rz = Math.sin(ang) * rm * Math.cos(tilt);
                var x1 = rx * cyY - rz * syY, z1 = rx * syY + rz * cyY;
                var y2 = ry * cxX - z1 * sxX, z2 = ry * sxX + z1 * cxX;
                var sc = fov / (fov + z2);
                if (s === 0) ctx.moveTo(cx + x1 * rad * sc, cy + y2 * rad * sc);
                else ctx.lineTo(cx + x1 * rad * sc, cy + y2 * rad * sc);
              }
              ctx.strokeStyle = rg === 1 ? 'rgba(6,182,212,0.32)' : 'rgba(16,185,129,0.3)';
              ctx.lineWidth = 1.1; ctx.stroke();
            }

            var proj = pts.map(function (p) {
              var x1 = p.x * cyY - p.z * syY, z1 = p.x * syY + p.z * cyY;
              var y2 = p.y * cxX - z1 * sxX, z2 = p.y * sxX + z1 * cxX;
              var sc = fov / (fov + z2);
              return { x: cx + x1 * rad * sc, y: cy + y2 * rad * sc, z: z2, sc: sc };
            });

            ctx.lineWidth = 0.85;
            for (var k = 0; k < edges.length; k++) {
              var p1 = proj[edges[k][0]], p2 = proj[edges[k][1]];
              var al = Math.max(0.08, Math.min(0.6, (1.4 - (p1.z + p2.z) * 0.5) * 0.32));
              ctx.strokeStyle = 'rgba(16,185,129,' + al.toFixed(2) + ')';
              ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
            }

            for (var pi = pulses.length - 1; pi >= 0; pi--) {
              var pl = pulses[pi]; pl.p += 0.045;
              if (pl.p >= 1) { pulses.splice(pi, 1); continue; }
              var ed = edges[pl.e];
              if (!ed) continue;
              var u = proj[ed[0]], v = proj[ed[1]];
              var px = u.x + (v.x - u.x) * pl.p, py = u.y + (v.y - u.y) * pl.p;
              ctx.fillStyle = 'rgba(110,231,183,0.95)';
              ctx.beginPath(); ctx.arc(px, py, 2.8, 0, Math.PI * 2); ctx.fill();
            }

            for (var j = 0; j < proj.length; j++) {
              var nd = proj[j];
              var na = Math.max(0.22, Math.min(1, (1.5 - nd.z) * 0.54));
              ctx.fillStyle = j % 5 === 0 ? 'rgba(6,182,212,' + na.toFixed(2) + ')' : 'rgba(16,185,129,' + na.toFixed(2) + ')';
              ctx.beginPath(); ctx.arc(nd.x, nd.y, Math.max(1.5, 2.9 * nd.sc), 0, Math.PI * 2); ctx.fill();
            }
          }
          requestAnimationFrame(draw);
        }
        draw();
      }
    })();
  </script>
</body>
</html>`;
}
