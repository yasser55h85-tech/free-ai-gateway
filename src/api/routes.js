/**
 * Enterprise Multi-Tenant HTTP, Streaming, Admin, BYOK & PWA Router
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 */

import {
  AGENT_PERSONAS,
  GATEWAY_CONFIG,
  IMAGE_ASPECT_RATIOS,
  IMAGE_ENGINES,
  IMAGE_STYLE_PRESETS,
  MEDIA_MODELS,
  TEXT_MODELS,
  getTotalDailyTextQuota,
} from '../config/models.js';
import { classifyIntent, isModelConfigured } from '../core/classifier.js';
import {
  hashPassword,
  sha256Hex,
  signMediaUrl,
  verifyMediaSignature,
  verifyPassword,
} from '../core/crypto.js';
import { BYOK_PROVIDER_MAP, createRepository, getUtcDayString } from '../core/db.js';
import { createMediaStore } from '../core/media.js';
import { invokeFluxImage, invokeGeminiTts } from '../core/providers.js';
import {
  extractInteractiveArtifact,
  extractToolImageDirective,
  generateArabicVoiceover,
  generateSmartImage,
  generateSmartVideo,
  routeChatCompletion,
  routeChatCompletionStream,
  runArenaComparison,
  splitReasoningTags,
} from '../core/router.js';
import {
  decodePortableAppBundle,
  encodePortableAppBundle,
  renderHostedAppShell,
  renderPresentationDeckHtml,
  stripHostingExcuses,
} from '../core/app-host.js';
import { OFFLINE_KNOWLEDGE_PACK } from '../core/offline-pack.js';
import { BUILTIN_SKILLS, resolveSlashSkill } from '../core/skills-engine.js';
import { performLiveWebSearch } from '../core/websearch.js';
import {
  checkAuthLockout,
  clearAuthFailures,
  getClientIp,
  getCurrentRpmCount,
  recordAuthFailure,
  resetRpmWindows,
} from '../core/rpm.js';
import {
  PERSISTENT_COOKIE_MAX_AGE_SEC,
  SECURITY_HEADERS,
  SESSION_COOKIE_NAME,
  authenticateRequest,
  buildClearSessionCookie,
  buildCorsHeaders,
  buildHtmlCsp,
  buildSecurityHeaders,
  buildSessionCookie,
  cleanCredentialInput,
  errorResponse,
  getCandidateSigningSecrets,
  getMasterSigningSecret,
  jsonResponse,
  parseCookies,
  sanitizeErrorMessage,
  timingSafeEqual,
  validateVisionDataUrl,
  verifyCsrfOrigin,
  verifyTurnstileIfConfigured,
} from '../core/security.js';
import { base64ToUint8Array, uint8ArrayToBase64 } from '../core/wav.js';
import { ICON_180_PNG_B64, ICON_192_PNG_B64, ICON_512_PNG_B64 } from '../ui/icons.js';
import { renderStudioHtml } from '../ui/studio.js';

export async function handleRequest(request, env, ctx) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const method = request.method.toUpperCase();
  const isLocalHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]';
  if (url.protocol === 'http:' && !isLocalHost && env?.ENFORCE_HTTPS !== 'false') {
    const httpsUrl = new URL(request.url);
    httpsUrl.protocol = 'https:';
    return new Response(null, {
      status: 308,
      headers: {
        Location: httpsUrl.toString(),
        ...SECURITY_HEADERS,
      },
    });
  }

  const isOpenAiApi = path.startsWith('/v1/');
  const secHeaders = buildSecurityHeaders(request);
  const corsHeaders = { ...secHeaders, ...buildCorsHeaders(request, env, isOpenAiApi) };

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  // Payload size guard (5 MB max)
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > GATEWAY_CONFIG.maxRequestBytes) {
    return errorResponse('Request payload exceeds 5 MB limit.', 413, 'payload_too_large', corsHeaders);
  }

  const db = createRepository(env);
  const media = createMediaStore(env);
  const signingSecret = getMasterSigningSecret(env);

  // 1. PUBLIC STUDIO HTML, REAL PNG/SVG PWA ICONS, WINDOWS INSTALLER & SW

  if (method === 'GET' && (path === '/apple-touch-icon.png' || path === '/icon-192.png' || path === '/icon-512.png')) {
    const b64 =
      path === '/apple-touch-icon.png'
        ? ICON_180_PNG_B64
        : path === '/icon-192.png'
        ? ICON_192_PNG_B64
        : ICON_512_PNG_B64;
    return new Response(base64ToUint8Array(b64), {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=604800',
        ...secHeaders,
      },
    });
  }

  if (method === 'GET' && (path === '/favicon.ico' || path === '/icon-192.svg' || path === '/icon-512.svg')) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f1f1a"/><stop offset="100%" stop-color="#07100e"/></linearGradient></defs>' +
      '<rect width="128" height="128" rx="28" fill="url(#g)" stroke="#10b981" stroke-width="4"/>' +
      '<text x="64" y="80" text-anchor="middle" font-family="monospace" font-weight="800" font-size="52" fill="#34d399">{I}</text>' +
      '</svg>';
    return new Response(svg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=86400',
        ...SECURITY_HEADERS,
      },
    });
  }

  // 1-Click Windows 10/11 Desktop Standalone App Installer (.bat)
  if (method === 'GET' && path === '/install/windows.bat') {
    const appUrl = url.origin;
    const batLines = [
      '@echo off',
      'chcp 65001 >nul',
      'title Free AI Gateway — Windows Installer (Yasser Abbas Haroon)',
      'echo ------------------------------------------------------------------------',
      'echo   Free AI Gateway v7.0 — Windows Desktop App Installer',
      'echo   Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.',
      'echo ------------------------------------------------------------------------',
      'echo.',
      `set "APP_URL=${appUrl}"`,
      'set "BROWSER="',
      'if exist "%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe" set "BROWSER=%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe"',
      'if not defined BROWSER if exist "%ProgramFiles%\\Microsoft\\Edge\\Application\\msedge.exe" set "BROWSER=%ProgramFiles%\\Microsoft\\Edge\\Application\\msedge.exe"',
      'if not defined BROWSER if exist "%ProgramFiles%\\Google\\Chrome\\Application\\chrome.exe" set "BROWSER=%ProgramFiles%\\Google\\Chrome\\Application\\chrome.exe"',
      'if not defined BROWSER if exist "%LocalAppData%\\Google\\Chrome\\Application\\chrome.exe" set "BROWSER=%LocalAppData%\\Google\\Chrome\\Application\\chrome.exe"',
      'if not defined BROWSER (',
      '  echo Opening in default browser...',
      '  start "" "%APP_URL%"',
      '  exit /b 0',
      ')',
      'echo Creating Desktop and Start Menu shortcuts for standalone app mode...',
      'powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws = New-Object -ComObject WScript.Shell; $d = [Environment]::GetFolderPath(\'Desktop\'); $s = $ws.CreateShortcut(\"$d\\Free AI Gateway.lnk\"); $s.TargetPath = \'%BROWSER%\'; $s.Arguments = \'--app=%APP_URL%\'; $s.Description = \'Free AI Gateway - Yasser Abbas Haroon\'; $s.Save(); $sm = [Environment]::GetFolderPath(\'Programs\'); $s2 = $ws.CreateShortcut(\"$sm\\Free AI Gateway.lnk\"); $s2.TargetPath = \'%BROWSER%\'; $s2.Arguments = \'--app=%APP_URL%\'; $s2.Description = \'Free AI Gateway - Yasser Abbas Haroon\'; $s2.Save()"',
      'echo.',
      'echo Done! Launching Free AI Gateway as a standalone Windows App...',
      'start "" "%BROWSER%" --app="%APP_URL%"',
      'timeout /t 2 >nul',
    ].join('\r\n');
    return new Response(batLines, {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': 'attachment; filename="Install-FreeAI-Gateway-Windows.bat"',
        ...SECURITY_HEADERS,
      },
    });
  }

  if (method === 'GET' && path === '/manifest.webmanifest') {
    const manifest = {
      id: '/',
      name: 'Free AI Gateway — Yasser Abbas Haroon',
      short_name: 'Free AI',
      description: 'بوابة واستوديو الذكاء الاصطناعي الموحّد (Windows · Android · iPhone) — © 2026 Yasser Abbas Haroon',
      start_url: '/?source=pwa',
      scope: '/',
      display: 'standalone',
      display_override: ['window-controls-overlay', 'standalone', 'minimal-ui'],
      orientation: 'any',
      dir: 'rtl',
      lang: 'ar',
      background_color: '#07100e',
      theme_color: '#07100e',
      categories: ['productivity', 'utilities', 'developer'],
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        { src: '/icon-192.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      ],
      shortcuts: [
        { name: 'محادثة جديدة', short_name: 'جديد', url: '/?mode=auto', icons: [{ src: '/icon-192.png', sizes: '192x192' }] },
        { name: 'توليد صورة FLUX', short_name: 'صورة', url: '/?mode=image', icons: [{ src: '/icon-192.png', sizes: '192x192' }] },
        { name: 'سيرة ذاتية PDF', short_name: 'CV PDF', url: '/?mode=document', icons: [{ src: '/icon-192.png', sizes: '192x192' }] },
      ],
    };
    return new Response(JSON.stringify(manifest), {
      status: 200,
      headers: {
        'Content-Type': 'application/manifest+json; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
        ...SECURITY_HEADERS,
      },
    });
  }

  if (method === 'GET' && path === '/api/offline-pack') {
    return jsonResponse(OFFLINE_KNOWLEDGE_PACK, 200, {
      ...corsHeaders,
      'Cache-Control': 'public, max-age=3600',
    });
  }

  if (method === 'GET' && path === '/api/skills') {
    return jsonResponse({ version: GATEWAY_CONFIG.version, skills: BUILTIN_SKILLS }, 200, {
      ...corsHeaders,
      'Cache-Control': 'public, max-age=3600',
    });
  }

  if (method === 'GET' && path === '/presentation') {
    return new Response(renderPresentationDeckHtml({ appOrigin: url.origin }), {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Security-Policy': buildHtmlCsp(false),
        'Cache-Control': 'public, max-age=300',
        ...secHeaders,
      },
    });
  }

  const hostedAppMatch = path.match(/^\/app\/([A-Za-z0-9_-]{3,48})$/);
  if (method === 'GET' && hostedAppMatch) {
    await db.init();
    const appId = hostedAppMatch[1];
    const portableParam = url.searchParams.get('p') || '';
    let appRecord = await db.getPublishedApp(appId);
    if (!appRecord && portableParam) {
      const decoded = await decodePortableAppBundle(portableParam, getCandidateSigningSecrets(env));
      if (decoded) {
        appRecord = { id: appId, title: decoded.title, html_code: decoded.htmlCode };
      }
    }
    if (!appRecord) {
      return errorResponse('التطبيق المطلوب غير موجود أو انتهت صلاحية الرابط المؤقت.', 404, 'app_not_found', corsHeaders);
    }
    const appShellCsp = [
      "default-src 'none'",
      "script-src 'unsafe-inline'",
      "style-src 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "frame-src 'self' blob: data:",
      "base-uri 'none'",
      "frame-ancestors 'self'",
    ].join('; ');
    const { 'X-Frame-Options': _omitXfo, ...appSecHeaders } = secHeaders;
    return new Response(
      renderHostedAppShell({
        appId: appRecord.id,
        title: appRecord.title,
        htmlCode: appRecord.html_code,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Security-Policy': appShellCsp,
          'Referrer-Policy': 'no-referrer',
          'Cache-Control': 'no-store',
          ...appSecHeaders,
        },
      }
    );
  }

  if (method === 'GET' && path === '/sw.js') {
    const swCode = `
const CACHE_NAME = 'fag-shell-v7.0';
const SHELL_URLS = ['/', '/presentation', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png', '/favicon.ico', '/api/offline-pack', '/api/skills'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(SHELL_URLS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.pathname === '/api/offline-pack' || url.pathname === '/api/skills') {
    e.respondWith(fetch(e.request).then((res) => { const clone = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)); return res; }).catch(() => caches.match(e.request)));
    return;
  }
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/v1/') || url.pathname.startsWith('/install/')) return;
  e.respondWith(fetch(e.request).then((res) => { if (res.ok && url.origin === self.location.origin) { const clone = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)); } return res; }).catch(() => caches.match(e.request).then((m) => m || caches.match('/'))));
});`;
    return new Response(swCode.trim(), {
      status: 200,
      headers: {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Cache-Control': 'no-cache',
        ...SECURITY_HEADERS,
      },
    });
  }

  if (method === 'GET' && (path === '/' || path === '/index.html')) {
    const tsSiteKey = String(env?.TURNSTILE_SITE_KEY || '').trim();
    return new Response(
      renderStudioHtml({
        turnstileSiteKey: tsSiteKey,
        allowPublicSignup: env?.ALLOW_PUBLIC_SIGNUP !== 'false',
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Security-Policy': buildHtmlCsp(Boolean(tsSiteKey)),
          'Cache-Control': 'no-store',
          ...secHeaders,
        },
      }
    );
  }

  // 2. PUBLIC HEALTH CHECK

  if (method === 'GET' && path === '/api/health') {
    return jsonResponse(
      {
        ok: true,
        service: GATEWAY_CONFIG.brandName,
        author: GATEWAY_CONFIG.author,
        copyright: GATEWAY_CONFIG.copyright,
        version: GATEWAY_CONFIG.version,
        utcDay: getUtcDayString(),
        multiTenant: true,
        allowPublicSignup: env?.ALLOW_PUBLIC_SIGNUP !== 'false',
        turnstileEnabled: Boolean(env?.TURNSTILE_SECRET_KEY),
        gatewayKeyConfigured: Boolean(env?.GATEWAY_KEY && env.GATEWAY_KEY.trim().length > 0),
        bindings: {
          db: db.isPersistent,
          ai: Boolean(env?.AI && typeof env.AI.run === 'function'),
          media: media.isPersistent,
        },
        configuredProviders: {
          google: Boolean(env?.GEMINI_KEY),
          groq: Boolean(env?.GROQ_KEY),
          nvidia: Boolean(env?.NVIDIA_KEY),
          openrouter: Boolean(env?.OPENROUTER_KEY),
          kilo: Boolean(env?.KILO_KEY),
          cloudflare: Boolean(env?.AI && typeof env.AI.run === 'function'),
          huggingface: true,
        },
      },
      200,
      corsHeaders
    );
  }

  // 3. HMAC-SHA256 SIGNED MEDIA STREAMING (ZERO API KEY IN URL!)

  if (method === 'GET' && path.startsWith('/api/media/')) {
    const rawKey = decodeURIComponent(path.slice('/api/media/'.length));
    const sigCheck = await verifyMediaSignature(rawKey, url, signingSecret);

    if (!sigCheck.ok) {
      // Allow authenticated session/bearer fallback only if user owns the key path or is admin
      await db.init();
      const auth = await authenticateRequest(request, env, db);
      if (!auth.ok) {
        return errorResponse(sigCheck.reason || 'Unauthorized media access.', 401, 'authentication_error', corsHeaders);
      }
      if (auth.user.role !== 'admin' && !rawKey.includes(`/${auth.user.id}/`)) {
        return errorResponse('Forbidden media resource.', 403, 'forbidden', corsHeaders);
      }
    }
    return media.serve(rawKey, request);
  }

  // Initialize D1 tables lazily once per isolate
  await db.init();

  // CSRF origin guard for browser state-changing /api/* routes
  if (path.startsWith('/api/') && !['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const csrfCheck = verifyCsrfOrigin(request, env);
    if (!csrfCheck.ok) {
      await db.logRequest({
        endpoint: path,
        taskType: 'security_csrf_blocked',
        status: 403,
      });
      return errorResponse(csrfCheck.error, 403, 'csrf_error', corsHeaders);
    }
  }

  // 4. PUBLIC AUTHENTICATION ENDPOINTS (REGISTER, LOGIN, LOGOUT)

  const clientIp = getClientIp(request);

  if (method === 'POST' && path === '/api/auth/register') {
    if (env?.ALLOW_PUBLIC_SIGNUP === 'false') {
      return errorResponse('التسجيل العام مغلق حالياً من قبل الإدارة.', 403, 'signup_disabled', corsHeaders);
    }
    const rl = await db.checkDistributedRateLimit(`signup:${clientIp}`, 10, 60 * 60 * 1000);
    if (!rl.allowed) {
      await db.logRequest({ endpoint: path, taskType: 'security_signup_ratelimit', status: 429 });
      return errorResponse('تم تجاوز حد محاولات التسجيل. حاول لاحقاً.', 429, 'rate_limit_error', {
        ...corsHeaders,
        'Retry-After': String(rl.retryAfterSec),
      });
    }

    const body = await parseJsonBody(request);
    const tsCheck = await verifyTurnstileIfConfigured(body?.turnstileToken, clientIp, env);
    if (!tsCheck.ok) return errorResponse(tsCheck.error, 400, 'turnstile_failed', corsHeaders);

    const email = cleanCredentialInput(body?.email).toLowerCase();
    const password = String(body?.password || '');
    const displayName = String(body?.displayName || '').trim();
    const rememberMe = body?.rememberMe !== false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return errorResponse('يرجى إدخال بريد إلكتروني صحيح.', 400, 'invalid_email', corsHeaders);
    }
    if (password.length < 8) {
      return errorResponse('يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.', 400, 'weak_password', corsHeaders);
    }

    try {
      const passwordHash = await hashPassword(password);
      const user = await db.createUser({ email, displayName, passwordHash, role: 'user' });
      const ttlMs = rememberMe ? 3650 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
      const sess = await db.createSession(user, {
        ip: clientIp,
        userAgent: request.headers.get('User-Agent') || '',
        ttlMs,
        persistent: rememberMe,
      });
      const todayUsage = await db.getUserUsageToday(user.id);

      return jsonResponse(
        {
          authenticated: true,
          user,
          todayUsage,
          hasByok: false,
          persistentDb: db.isPersistent,
          sessionRecoveryToken: rememberMe ? sess.rawToken : null,
          copyright: GATEWAY_CONFIG.copyright,
        },
        201,
        {
          ...corsHeaders,
          'Set-Cookie': buildSessionCookie(sess.rawToken, request, rememberMe ? PERSISTENT_COOKIE_MAX_AGE_SEC : 0),
        }
      );
    } catch (err) {
      return errorResponse(err?.message || 'Registration failed.', err?.status || 400, 'registration_error', corsHeaders);
    }
  }

  if (method === 'POST' && path === '/api/auth/login') {
    const lockout = checkAuthLockout(clientIp);
    if (lockout.locked) {
      await db.logRequest({ endpoint: path, taskType: 'security_auth_lockout', status: 429 });
      return errorResponse(`تم إيقاف المحاولات مؤقتاً لمدة ${lockout.retryAfterSec} ثانية.`, 429, 'rate_limit_error', {
        ...corsHeaders,
        'Retry-After': String(lockout.retryAfterSec),
      });
    }
    const distRl = await db.checkDistributedRateLimit(`login:${clientIp}`, 25, 15 * 60 * 1000);
    if (!distRl.allowed) {
      await db.logRequest({ endpoint: path, taskType: 'security_auth_ratelimit', status: 429 });
      return errorResponse('تم تجاوز عدد محاولات تسجيل الدخول. حاول بعد قليل.', 429, 'rate_limit_error', {
        ...corsHeaders,
        'Retry-After': String(distRl.retryAfterSec),
      });
    }

    const body = await parseJsonBody(request);
    const tsCheck = await verifyTurnstileIfConfigured(body?.turnstileToken, clientIp, env);
    if (!tsCheck.ok) return errorResponse(tsCheck.error, 400, 'turnstile_failed', corsHeaders);

    const rememberMe = body?.rememberMe !== false;
    const expectedMasterKey = cleanCredentialInput(env?.GATEWAY_KEY);
    const cleanGatewayKey = cleanCredentialInput(body?.gatewayKey);
    const cleanEmail = cleanCredentialInput(body?.email).toLowerCase();
    const rawPassword = String(body?.password || '');
    const cleanPasswordKey = cleanCredentialInput(rawPassword);

    let authedUser = null;

    // Mode A: Owner Master GATEWAY_KEY login (accepted on Owner tab OR seamlessly in Login password field)
    if (cleanGatewayKey) {
      if (!expectedMasterKey) {
        return errorResponse('GATEWAY_KEY غير مضبوط في إعدادات Worker Secrets.', 503, 'config_error', corsHeaders);
      }
      if (await timingSafeEqual(cleanGatewayKey, expectedMasterKey)) {
        authedUser = await db.ensureOwnerAdmin(cleanEmail);
      }
    } else if (cleanPasswordKey && expectedMasterKey && (await timingSafeEqual(cleanPasswordKey, expectedMasterKey))) {
      authedUser = await db.ensureOwnerAdmin(cleanEmail);
    } else if (cleanEmail && rawPassword) {
      // Mode B: Standard Multi-User Email + Password login (PBKDF2-SHA256)
      const userRow = await db.findUserByEmail(cleanEmail);
      if (userRow && (await verifyPassword(rawPassword, userRow.password_hash))) {
        if (userRow.status !== 'active') {
          await db.logRequest({ userId: userRow.id, endpoint: path, taskType: 'security_suspended_login', status: 403 });
          return errorResponse('هذا الحساب معلّق من قبل الإدارة.', 403, 'account_suspended', corsHeaders);
        }
        authedUser = await db.findUserById(userRow.id);
      }
    }

    if (!authedUser) {
      recordAuthFailure(clientIp);
      await db.logRequest({ endpoint: path, taskType: 'security_auth_failure', status: 401 });
      const hintMsg = cleanGatewayKey
        ? 'مفتاح المالك غير مطابق. تأكد من نسخه كاملاً بدون أحرف ناقصة.'
        : 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
      return errorResponse(hintMsg, 401, 'authentication_error', corsHeaders);
    }

    clearAuthFailures(clientIp);
    await db.touchUserLogin(authedUser.id);
    const ttlMs = rememberMe ? 3650 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
    const sess = await db.createSession(authedUser, {
      ip: clientIp,
      userAgent: request.headers.get('User-Agent') || '',
      ttlMs,
      persistent: rememberMe,
    });
    const [todayUsage, eff] = await Promise.all([
      db.getUserUsageToday(authedUser.id),
      db.getEffectiveUserEnv(authedUser.id),
    ]);

    return jsonResponse(
      {
        authenticated: true,
        user: authedUser,
        todayUsage,
        hasByok: Boolean(eff?.hasByok),
        persistentDb: db.isPersistent,
        sessionRecoveryToken: rememberMe ? sess.rawToken : null,
        copyright: GATEWAY_CONFIG.copyright,
      },
      200,
      {
        ...corsHeaders,
        'Set-Cookie': buildSessionCookie(sess.rawToken, request, rememberMe ? PERSISTENT_COOKIE_MAX_AGE_SEC : 0),
      }
    );
  }

  if (method === 'POST' && path === '/api/auth/logout') {
    const cookies = parseCookies(request);
    const headerSess = cleanCredentialInput(request.headers.get('X-Session-Token'));
    const tokensToRevoke = [cleanCredentialInput(cookies[SESSION_COOKIE_NAME]), headerSess].filter(Boolean);
    for (const tok of tokensToRevoke) {
      const tokenHash = await sha256Hex(tok);
      await db.deleteSessionByHash(tokenHash);
    }
    return jsonResponse({ ok: true }, 200, {
      ...corsHeaders,
      'Set-Cookie': buildClearSessionCookie(request),
    });
  }

  // 5. AUTHENTICATED MULTI-TENANT BARRIER (COOKIE / X-Session-Token / fag_sk_* / GATEWAY_KEY)

  const lockout = checkAuthLockout(clientIp);
  if (lockout.locked) {
    await db.logRequest({ endpoint: path, taskType: 'security_auth_lockout', status: 429 });
    return errorResponse(`Too many failed attempts. Retry after ${lockout.retryAfterSec}s.`, 429, 'rate_limit_error', {
      ...corsHeaders,
      'Retry-After': String(lockout.retryAfterSec),
    });
  }

  const auth = await authenticateRequest(request, env, db);
  if (!auth.ok) {
    if (auth.status === 401) {
      recordAuthFailure(clientIp);
      await db.logRequest({ endpoint: path, taskType: 'security_auth_failure', status: 401 });
    }
    return errorResponse(auth.error, auth.status, 'authentication_error', corsHeaders);
  }
  clearAuthFailures(clientIp);

  if (auth.needsCookieReplant && auth.sessionToken) {
    corsHeaders['Set-Cookie'] = buildSessionCookie(
      auth.sessionToken,
      request,
      auth.persistentSession ? PERSISTENT_COOKIE_MAX_AGE_SEC : 0
    );
  }

  const currentUser = auth.user;
  const { effectiveEnv, hasByok, byokProviders } = await db.getEffectiveUserEnv(currentUser.id);

  try {
    // Current User Profile & Quota (auto-refreshes persistent cookie so login stays active until logout)
    if ((method === 'GET' && path === '/api/auth/me') || (method === 'POST' && path === '/api/auth/verify')) {
      const todayUsage = await db.getUserUsageToday(currentUser.id);
      const meHeaders = { ...corsHeaders };
      if (auth.authType === 'session' && auth.persistentSession && auth.sessionToken) {
        meHeaders['Set-Cookie'] = buildSessionCookie(auth.sessionToken, request, PERSISTENT_COOKIE_MAX_AGE_SEC);
      }
      return jsonResponse(
        {
          authenticated: true,
          authType: auth.authType,
          user: currentUser,
          todayUsage,
          hasByok,
          byokProviders,
          sessionRecoveryToken: auth.authType === 'session' && auth.persistentSession ? auth.sessionToken : null,
          service: GATEWAY_CONFIG.brandName,
          author: GATEWAY_CONFIG.author,
          copyright: GATEWAY_CONFIG.copyright,
        },
        200,
        meHeaders
      );
    }

    // 6. USER SELF-SERVICE: PROFILE, PASSWORD, PERSONAL OPENAI KEYS (fag_sk_*) & BYOK VAULT

    if (method === 'PATCH' && path === '/api/user/profile') {
      const body = await parseJsonBody(request);
      const displayName = typeof body?.displayName === 'string' ? body.displayName.trim().slice(0, 80) : undefined;
      const email = typeof body?.email === 'string' ? cleanCredentialInput(body.email).toLowerCase() : undefined;
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return errorResponse('صيغة البريد الإلكتروني غير صحيحة.', 400, 'invalid_email', corsHeaders);
      }
      const updatedUser = await db.updateUserProfile(currentUser.id, { displayName, email });
      if (!updatedUser) return errorResponse('تعذر العثور على الحساب.', 404, 'not_found', corsHeaders);

      const sess = await db.createSession(updatedUser, {
        ip: clientIp,
        userAgent: request.headers.get('User-Agent') || '',
        ttlMs: 3650 * 24 * 60 * 60 * 1000,
        persistent: true,
      });
      return jsonResponse(
        {
          ok: true,
          user: updatedUser,
          sessionRecoveryToken: sess.rawToken,
        },
        200,
        {
          ...corsHeaders,
          'Set-Cookie': buildSessionCookie(sess.rawToken, request, PERSISTENT_COOKIE_MAX_AGE_SEC),
        }
      );
    }

    if (method === 'POST' && path === '/api/user/password') {
      if (currentUser.id === 'owner-admin') {
        return errorResponse('حساب المالك الرئيسي محمي بمفتاح GATEWAY_KEY في إعدادات السحابة.', 400, 'owner_key_managed', corsHeaders);
      }
      const body = await parseJsonBody(request);
      const currentPassword = String(body?.currentPassword || '');
      const newPassword = String(body?.newPassword || '');
      if (newPassword.length < 8) {
        return errorResponse('يجب أن تتكون كلمة المرور الجديدة من 8 أحرف على الأقل.', 400, 'weak_password', corsHeaders);
      }
      const fullRow = await db.findUserByEmail(currentUser.email);
      if (fullRow && fullRow.password_hash && fullRow.password_hash !== 'stateless-session') {
        if (!currentPassword || !(await verifyPassword(currentPassword, fullRow.password_hash))) {
          return errorResponse('كلمة المرور الحالية غير صحيحة.', 401, 'invalid_current_password', corsHeaders);
        }
      }
      const newHash = await hashPassword(newPassword);
      await db.updateUserPassword(currentUser.id, newHash);
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    if (method === 'GET' && path === '/api/user/keys') {
      const keys = await db.listUserApiKeys(currentUser.id);
      return jsonResponse({ keys }, 200, corsHeaders);
    }
    if (method === 'POST' && path === '/api/user/keys') {
      const body = await parseJsonBody(request).catch(() => ({}));
      const created = await db.createUserApiKey(currentUser.id, body?.name || 'مفتاح OpenAI شخصي');
      return jsonResponse({ key: created }, 201, corsHeaders);
    }
    const delApiKeyMatch = path.match(/^\/api\/user\/keys\/([^/]+)$/);
    if (method === 'DELETE' && delApiKeyMatch) {
      await db.revokeUserApiKey(currentUser.id, decodeURIComponent(delApiKeyMatch[1]));
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    if (method === 'GET' && path === '/api/user/byok') {
      const keys = await db.listUserProviderKeys(currentUser.id);
      return jsonResponse(
        {
          providers: Object.keys(BYOK_PROVIDER_MAP),
          configured: keys,
        },
        200,
        corsHeaders
      );
    }
    if (method === 'PUT' && path === '/api/user/byok') {
      const body = await parseJsonBody(request);
      if (!body?.provider || !body?.apiKey) {
        return errorResponse('Fields "provider" and "apiKey" are required.', 400, 'invalid_request_error', corsHeaders);
      }
      const saved = await db.setUserProviderKey(currentUser.id, body.provider, body.apiKey);
      return jsonResponse({ ok: true, saved }, 200, corsHeaders);
    }
    const delByokMatch = path.match(/^\/api\/user\/byok\/([^/]+)$/);
    if (method === 'DELETE' && delByokMatch) {
      await db.deleteUserProviderKey(currentUser.id, decodeURIComponent(delByokMatch[1]));
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    // 7. ADMIN CONTROL PANEL (STRICTLY ROLE === 'admin')

    if (path.startsWith('/api/admin/')) {
      if (currentUser.role !== 'admin') {
        await db.logRequest({ userId: currentUser.id, endpoint: path, taskType: 'security_admin_denied', status: 403 });
        return errorResponse('Admin privileges required.', 403, 'forbidden', corsHeaders);
      }
      if (method === 'GET' && path === '/api/admin/overview') {
        const [users, analytics] = await Promise.all([db.listUsersAdmin(150), db.getDailyAnalytics()]);
        return jsonResponse(
          {
            author: GATEWAY_CONFIG.author,
            utcDay: getUtcDayString(),
            analytics,
            users,
          },
          200,
          corsHeaders
        );
      }
      const adminUserMatch = path.match(/^\/api\/admin\/users\/([^/]+)$/);
      if (method === 'PATCH' && adminUserMatch) {
        const targetId = decodeURIComponent(adminUserMatch[1]);
        const body = (await parseJsonBody(request)) || {};
        if (targetId === 'owner-admin' && (body.status === 'suspended' || (body.role && body.role !== 'admin'))) {
          return errorResponse('Cannot suspend or demote the primary owner account.', 400, 'invalid_request_error', corsHeaders);
        }
        const updated = await db.updateUserAdmin(targetId, body);
        if (!updated) return errorResponse('User not found.', 404, 'not_found', corsHeaders);
        return jsonResponse({ user: updated }, 200, corsHeaders);
      }
    }

    // 8. MULTIMODAL OPENAI-COMPATIBLE API (/v1/*)

    if (method === 'GET' && path === '/v1/models') {
      const nowSec = Math.floor(Date.now() / 1000);
      const data = [
        {
          id: 'auto',
          object: 'model',
          created: nowSec,
          owned_by: 'yasser-abbas-haroon',
          description: 'Automatic task-aware router with multi-provider failover',
        },
        ...TEXT_MODELS.map((m) => ({
          id: m.id,
          object: 'model',
          created: nowSec,
          owned_by: m.provider,
          api_model: m.apiModel,
          configured: isModelConfigured(m, effectiveEnv),
          supports_vision: Boolean(m.supportsVision),
          daily_limit: m.dailyLimit,
          rpm_limit: m.rpmLimit,
        })),
        { id: MEDIA_MODELS.image.id, object: 'model', created: nowSec, owned_by: 'cloudflare', modality: 'image' },
        { id: MEDIA_MODELS.tts.id, object: 'model', created: nowSec, owned_by: 'google', modality: 'audio' },
      ];
      return jsonResponse({ object: 'list', data }, 200, corsHeaders);
    }

    if (method === 'POST' && path === '/v1/chat/completions') {
      const quota = await db.checkUserQuota(currentUser, 'text', hasByok);
      if (!quota.allowed) return errorResponse(quota.message, 429, 'quota_exceeded', corsHeaders);

      const body = await parseJsonBody(request);
      if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
        return errorResponse('Field "messages" must be a non-empty array.', 400, 'invalid_request_error', corsHeaders);
      }

      const lastUserMsg = [...body.messages].reverse().find((m) => m.role === 'user')?.content || '';
      const intentInfo = classifyIntent(
        typeof lastUserMsg === 'string' ? lastUserMsg : JSON.stringify(lastUserMsg),
        'auto'
      );
      const taskType = intentInfo.intent === 'code' || intentInfo.intent === 'document' ? intentInfo.intent : 'chat';

      // True Upstream Token-by-Token SSE Streaming
      if (body.stream === true) {
        const streamMeta = await routeChatCompletionStream({
          env: effectiveEnv,
          db,
          messages: body.messages,
          requestedModel: body.model || 'auto',
          taskType,
          temperature: body.temperature,
          maxTokens: body.max_tokens,
          allowFallbackOnManual: body.fallback !== false,
        });

        const enc = new TextEncoder();
        const created = Math.floor(Date.now() / 1000);
        const readable = new ReadableStream({
          async start(controller) {
            let fullChars = 0;
            try {
              const roleChunk = {
                id: streamMeta.id,
                object: 'chat.completion.chunk',
                created,
                model: streamMeta.model,
                choices: [{ index: 0, delta: { role: 'assistant' }, finish_reason: null }],
              };
              controller.enqueue(enc.encode(`data: ${JSON.stringify(roleChunk)}\n\n`));

              for await (const tok of streamMeta.tokenIterator) {
                if (tok.delta) {
                  fullChars += tok.delta.length;
                  const chunk = {
                    id: streamMeta.id,
                    object: 'chat.completion.chunk',
                    created,
                    model: streamMeta.model,
                    choices: [{ index: 0, delta: { content: tok.delta }, finish_reason: null }],
                  };
                  controller.enqueue(enc.encode(`data: ${JSON.stringify(chunk)}\n\n`));
                }
              }

              const compTokens = Math.max(1, Math.ceil(fullChars / 4));
              const totalTokens = streamMeta.promptTokens + compTokens;
              const endChunk = {
                id: streamMeta.id,
                object: 'chat.completion.chunk',
                created,
                model: streamMeta.model,
                choices: [{ index: 0, delta: {}, finish_reason: 'stop' }],
                usage: {
                  prompt_tokens: streamMeta.promptTokens,
                  completion_tokens: compTokens,
                  total_tokens: totalTokens,
                },
              };
              controller.enqueue(enc.encode(`data: ${JSON.stringify(endChunk)}\n\n`));
              controller.enqueue(enc.encode('data: [DONE]\n\n'));
              controller.close();

              const finishTasks = Promise.all([
                db.incrementUsage(streamMeta.model, totalTokens),
                db.incrementUserUsage(currentUser.id, 'text', totalTokens),
                db.clearCooldown(streamMeta.model),
                db.logRequest({
                  userId: currentUser.id,
                  endpoint: '/v1/chat/completions',
                  taskType,
                  selectedProvider: streamMeta.model,
                  usedByok: hasByok,
                  attempts: streamMeta.attempts.length,
                  latencyMs: Date.now() - streamMeta.startedAt,
                  status: 200,
                }),
              ]);
              if (ctx?.waitUntil) ctx.waitUntil(finishTasks);
              else await finishTasks;
            } catch (err) {
              controller.enqueue(
                enc.encode(`data: ${JSON.stringify({ error: { message: sanitizeErrorMessage(err?.message, effectiveEnv) } })}\n\n`)
              );
              controller.close();
            }
          },
        });

        return new Response(readable, {
          status: 200,
          headers: {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
            Connection: 'keep-alive',
            ...corsHeaders,
            ...SECURITY_HEADERS,
          },
        });
      }

      const result = await routeChatCompletion({
        env: effectiveEnv,
        db,
        messages: body.messages,
        requestedModel: body.model || 'auto',
        taskType,
        temperature: body.temperature,
        maxTokens: body.max_tokens,
        allowFallbackOnManual: body.fallback !== false,
      });

      const postTasks = Promise.all([
        db.incrementUserUsage(currentUser.id, 'text', result.usage?.total_tokens || 0),
        db.logRequest({
          userId: currentUser.id,
          endpoint: '/v1/chat/completions',
          taskType,
          selectedProvider: result.model,
          usedByok: hasByok,
          cacheHit: Boolean(result.cacheHit),
          attempts: result.attempts.length,
          latencyMs: result.totalMs,
          status: 200,
        }),
      ]);
      if (ctx?.waitUntil) ctx.waitUntil(postTasks);
      else await postTasks;

      return jsonResponse(buildOpenAiCompletionPayload(result, hasByok), 200, corsHeaders);
    }

    if (method === 'POST' && path === '/v1/images/generations') {
      const quota = await db.checkUserQuota(currentUser, 'image', false);
      if (!quota.allowed) return errorResponse(quota.message, 429, 'quota_exceeded', corsHeaders);

      const body = await parseJsonBody(request);
      const prompt = String(body?.prompt || '').trim();
      if (!prompt) return errorResponse('Field "prompt" is required.', 400, 'invalid_request_error', corsHeaders);

      const responseFormat = body?.response_format === 'url' ? 'url' : 'b64_json';
      const img = await invokeFluxImage(prompt, { steps: body?.steps || 4 }, effectiveEnv);
      await Promise.all([
        db.incrementUsage(MEDIA_MODELS.image.id, 1),
        db.incrementUserUsage(currentUser.id, 'image', 0),
      ]);

      if (responseFormat === 'url') {
        const stored = await media.save({
          bytes: img.bytes,
          contentType: img.contentType,
          extension: img.extension,
          prefix: `images/${currentUser.id}`,
          customMeta: { model: MEDIA_MODELS.image.id, userId: currentUser.id },
        });
        const signed = stored.key ? await signMediaUrl(stored.key, currentUser.id, signingSecret, 3600) : stored.url;
        return jsonResponse(
          { created: Math.floor(Date.now() / 1000), model: MEDIA_MODELS.image.id, data: [{ url: signed, revised_prompt: prompt }] },
          200,
          corsHeaders
        );
      }

      return jsonResponse(
        {
          created: Math.floor(Date.now() / 1000),
          model: MEDIA_MODELS.image.id,
          data: [{ b64_json: uint8ArrayToBase64(img.bytes), revised_prompt: prompt }],
        },
        200,
        corsHeaders
      );
    }

    if (method === 'POST' && path === '/v1/audio/speech') {
      const body = await parseJsonBody(request);
      const input = String(body?.input || '').trim();
      if (!input) return errorResponse('Field "input" is required.', 400, 'invalid_request_error', corsHeaders);

      const tts = await invokeGeminiTts(input, { voiceName: body?.voice || MEDIA_MODELS.tts.defaultVoice }, effectiveEnv);
      await Promise.all([
        db.incrementUsage(MEDIA_MODELS.tts.id, 1),
        db.incrementUserUsage(currentUser.id, 'tts', 0),
      ]);

      return new Response(tts.bytes, {
        status: 200,
        headers: {
          'Content-Type': tts.contentType,
          'Content-Disposition': `inline; filename="speech.${tts.extension}"`,
          ...corsHeaders,
          ...SECURITY_HEADERS,
        },
      });
    }

    // 9. LIVE STATUS & QUOTA DASHBOARD

    if (method === 'GET' && path === '/api/status') {
      const nowMs = Date.now();
      const day = getUtcDayString();
      const [usageMap, cooldownMap, analytics, userUsage] = await Promise.all([
        db.getUsageMap(day),
        db.getCooldownMap(nowMs),
        db.getDailyAnalytics(day),
        db.getUserUsageToday(currentUser.id, day),
      ]);

      let totalDailyLimit = 0;
      let totalUsed = 0;
      let readyCount = 0;

      const models = TEXT_MODELS.map((m) => {
        const configured = isModelConfigured(m, effectiveEnv);
        const usage = usageMap.get(m.id) || { count: 0, tokensEst: 0 };
        const used = usage.count;
        const remaining = Math.max(0, m.dailyLimit - used);
        const cd = cooldownMap.get(m.id);
        const inCooldown = Boolean(cd && cd.untilTs > nowMs);

        let status = 'ready';
        if (!configured) status = 'unconfigured';
        else if (remaining <= 0) status = 'exhausted';
        else if (inCooldown) status = 'cooldown';

        if (configured) {
          totalDailyLimit += m.dailyLimit;
          totalUsed += Math.min(used, m.dailyLimit);
          if (status === 'ready') readyCount += 1;
        }

        return {
          id: m.id,
          label: m.label,
          provider: m.provider,
          providerLabel: m.providerLabel,
          apiModel: m.apiModel,
          configured,
          supportsVision: Boolean(m.supportsVision),
          supportsReasoning: Boolean(m.supportsReasoning),
          dailyLimit: m.dailyLimit,
          rpmLimit: m.rpmLimit,
          currentRpm: getCurrentRpmCount(m.id, nowMs),
          used,
          remaining,
          tokensEst: usage.tokensEst,
          percentLeft: m.dailyLimit > 0 ? Math.round((remaining / m.dailyLimit) * 100) : 0,
          status,
          cooldownUntil: inCooldown ? cd.untilTs : null,
          cooldownReason: inCooldown ? cd.reason : null,
          notes: m.notes,
        };
      });

      const mediaStatus = Object.values(MEDIA_MODELS).map((mm) => {
        const usage = usageMap.get(mm.id) || { count: 0 };
        const used = usage.count;
        const remaining = Math.max(0, mm.dailyLimit - used);
        let configured = true;
        if (mm.provider === 'cloudflare') configured = Boolean(effectiveEnv?.AI && typeof effectiveEnv.AI.run === 'function');
        else if (mm.provider === 'google') configured = Boolean(effectiveEnv?.GEMINI_KEY);
        return {
          id: mm.id,
          label: mm.label,
          provider: mm.provider,
          providerLabel: mm.providerLabel,
          category: mm.category,
          configured,
          dailyLimit: mm.dailyLimit,
          used,
          remaining,
          percentLeft: mm.dailyLimit > 0 ? Math.round((remaining / mm.dailyLimit) * 100) : 0,
          notes: mm.notes,
        };
      });

      return jsonResponse(
        {
          utcDay: day,
          version: GATEWAY_CONFIG.version,
          author: GATEWAY_CONFIG.author,
          user: currentUser,
          userUsage,
          hasByok,
          byokProviders,
          readyCount,
          totalModels: TEXT_MODELS.length,
          totalDailyLimit: totalDailyLimit || getTotalDailyTextQuota(),
          configuredDailyLimit: totalDailyLimit,
          theoreticalDailyLimit: getTotalDailyTextQuota(),
          totalUsed,
          totalRemaining: Math.max(0, totalDailyLimit - totalUsed),
          analytics,
          bindings: {
            db: db.isPersistent,
            ai: Boolean(effectiveEnv?.AI && typeof effectiveEnv.AI.run === 'function'),
            media: media.isPersistent,
          },
          models,
          media: mediaStatus,
          personas: AGENT_PERSONAS.map(({ id, label, shortDesc }) => ({ id, label, shortDesc })),
          imageEngines: IMAGE_ENGINES.map(({ id, label, notes }) => ({ id, label, notes })),
          imageStyles: Object.entries(IMAGE_STYLE_PRESETS).map(([id, v]) => ({ id, label: v.label })),
          imageRatios: Object.entries(IMAGE_ASPECT_RATIOS).map(([id, v]) => ({ id, label: v.label })),
        },
        200,
        corsHeaders
      );
    }

    if (method === 'POST' && path === '/api/cooldown/reset') {
      if (currentUser.role !== 'admin') {
        return errorResponse('Admin privileges required to reset global cooldowns.', 403, 'forbidden', corsHeaders);
      }
      const body = await parseJsonBody(request).catch(() => ({}));
      if (body?.providerId) await db.clearCooldown(body.providerId);
      else {
        await db.clearAllCooldowns();
        resetRpmWindows();
      }
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    // 10. STRICTLY TENANT-ISOLATED PROJECTS, MULTI-SESSION TASK STATUS & LIVE CLOUD APPS

    if (method === 'GET' && path === '/api/apps') {
      const apps = await db.listUserPublishedApps(currentUser.id, 40);
      return jsonResponse({ apps }, 200, corsHeaders);
    }

    if (method === 'POST' && path === '/api/apps/publish') {
      const body = await parseJsonBody(request);
      const htmlCode = String(body?.htmlCode || body?.code || '').trim();
      const title = String(body?.title || 'تطبيق سحابي حي').trim();
      if (htmlCode.length < 20) {
        return errorResponse('كود التطبيق قصير جداً أو فارغ.', 400, 'invalid_app_code', corsHeaders);
      }
      const created = await db.createPublishedApp(currentUser.id, {
        id: body?.id,
        projectId: body?.projectId || null,
        title,
        htmlCode,
      });
      const portable = await encodePortableAppBundle({ title: created.title, htmlCode }, signingSecret);
      const shortUrl = `${url.origin}/app/${created.id}`;
      const liveUrl = portable ? `${shortUrl}?p=${encodeURIComponent(portable)}` : shortUrl;
      return jsonResponse(
        {
          app: {
            ...created,
            shortUrl,
            liveUrl,
          },
        },
        201,
        corsHeaders
      );
    }

    const appDeleteMatch = path.match(/^\/api\/apps\/([A-Za-z0-9_-]{3,48})$/);
    if (method === 'DELETE' && appDeleteMatch) {
      const res = await db.deletePublishedApp(appDeleteMatch[1], currentUser.id);
      if (!res.deleted) {
        return errorResponse(
          res.status === 403 ? 'Forbidden: you do not own this published app.' : 'Published app not found.',
          res.status,
          res.status === 403 ? 'forbidden' : 'not_found',
          corsHeaders
        );
      }
      return jsonResponse({ ok: true, id: appDeleteMatch[1] }, 200, corsHeaders);
    }

    if (method === 'GET' && path === '/api/projects') {
      const projects = await db.listProjects(currentUser.id, 80);
      return jsonResponse({ projects }, 200, corsHeaders);
    }

    if (method === 'POST' && path === '/api/projects') {
      const body = await parseJsonBody(request).catch(() => ({}));
      const project = await db.createProject(currentUser.id, {
        id: body?.id,
        title: body?.title || 'محادثة جديدة',
        systemPrompt: body?.systemPrompt || '',
        sessionStatus: body?.sessionStatus || 'active',
      });
      return jsonResponse({ project }, 201, corsHeaders);
    }

    if (method === 'POST' && path === '/api/projects/restore') {
      const body = await parseJsonBody(request).catch(() => ({}));
      const project = await db.restoreProjectSession(currentUser.id, {
        id: body?.id,
        title: body?.title,
        systemPrompt: body?.systemPrompt,
        sessionStatus: body?.sessionStatus,
        messages: body?.messages,
      });
      if (!project) return errorResponse('Unable to restore session.', 400, 'invalid_session', corsHeaders);
      const messages = await db.listMessages(project.id, currentUser.id, 150);
      return jsonResponse({ project, messages }, 200, corsHeaders);
    }

    const projectExportMatch = path.match(/^\/api\/projects\/([^/]+)\/export$/);
    if (method === 'GET' && projectExportMatch) {
      const projectId = decodeURIComponent(projectExportMatch[1]);
      const project = await db.getProject(projectId, currentUser.id);
      if (!project) return errorResponse('Project not found.', 404, 'not_found', corsHeaders);
      const messages = await db.listMessages(projectId, currentUser.id, 200);
      const format = url.searchParams.get('format') || 'md';

      if (format === 'json') {
        return jsonResponse(
          {
            exportedBy: GATEWAY_CONFIG.author,
            copyright: GATEWAY_CONFIG.copyright,
            exportedAt: new Date().toISOString(),
            project,
            messages,
          },
          200,
          corsHeaders
        );
      }

      const mdLines = [
        `# ${project.title}`,
        `> Exported from Free AI Gateway — © 2026 ${GATEWAY_CONFIG.author}`,
        '',
        ...messages.flatMap((m) => [
          `## ${m.role === 'user' ? 'المستخدم' : `المساعد (${m.model || 'AI'})`}`,
          '',
          m.content,
          '',
          '---',
          '',
        ]),
      ];

      return new Response(mdLines.join('\n'), {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          'Content-Disposition': `attachment; filename="project-${projectId.slice(0, 8)}.md"`,
          ...corsHeaders,
          ...SECURITY_HEADERS,
        },
      });
    }

    const projectMessagesMatch = path.match(/^\/api\/projects\/([^/]+)\/messages$/);
    if (method === 'GET' && projectMessagesMatch) {
      const projectId = decodeURIComponent(projectMessagesMatch[1]);
      const project = await db.getProject(projectId, currentUser.id);
      if (!project) return errorResponse('Project not found.', 404, 'not_found', corsHeaders);
      const rawMessages = await db.listMessages(projectId, currentUser.id, 150);
      // Freshly re-sign any R2 media keys so historical projects never show expired links
      const messages = await Promise.all(rawMessages.map((m) => resignMessageMedia(m, currentUser.id, signingSecret)));
      return jsonResponse({ project, messages }, 200, corsHeaders);
    }

    const projectIdMatch = path.match(/^\/api\/projects\/([^/]+)$/);
    if (projectIdMatch) {
      const projectId = decodeURIComponent(projectIdMatch[1]);
      if (method === 'PATCH') {
        const body = await parseJsonBody(request);
        const updated = await db.updateProject(projectId, currentUser.id, {
          title: body?.title,
          systemPrompt: body?.systemPrompt,
          sessionStatus: body?.sessionStatus,
        });
        if (!updated) return errorResponse('Project not found.', 404, 'not_found', corsHeaders);
        return jsonResponse({ project: updated }, 200, corsHeaders);
      }
      if (method === 'DELETE') {
        const deleted = await db.deleteProject(projectId, currentUser.id);
        if (!deleted) return errorResponse('Project not found.', 404, 'not_found', corsHeaders);
        return jsonResponse({ ok: true, id: projectId }, 200, corsHeaders);
      }
    }

    // 11. STUDIO UNIFIED CHAT & TRUE LIVE STREAMING (/api/chat & /api/chat/stream)

    if (method === 'POST' && (path === '/api/chat' || path === '/api/chat/stream')) {
      const wantStream = path === '/api/chat/stream';
      const body = await parseJsonBody(request);
      const regenerate = Boolean(body?.regenerate);
      const messageText = String(body?.message || '').trim();
      const fileAttachment =
        body?.fileAttachment && typeof body.fileAttachment.content === 'string' && body.fileAttachment.content.trim()
          ? {
              name: String(body.fileAttachment.name || 'document.txt').slice(0, 80),
              content: body.fileAttachment.content.slice(0, 24000),
            }
          : null;

      let validatedVision = null;
      if (body?.imageDataUrl) {
        const check = validateVisionDataUrl(body.imageDataUrl);
        if (!check.ok) return errorResponse(check.error, 400, 'invalid_image', corsHeaders);
        validatedVision = { ...check, rawDataUrl: body.imageDataUrl };
      }

      if (!regenerate && !messageText && !validatedVision && !fileAttachment) {
        return errorResponse('Message cannot be empty.', 400, 'invalid_request_error', corsHeaders);
      }

      const mode = body?.mode || 'auto';
      const requestedModel = body?.model || 'auto';

      let project = body?.projectId ? await db.getProject(body.projectId, currentUser.id) : null;
      if (!project && body?.projectId && body?.sessionSnapshot) {
        project = await db.restoreProjectSession(currentUser.id, {
          id: body.projectId,
          title: body.sessionSnapshot.title,
          systemPrompt: body.sessionSnapshot.systemPrompt,
          sessionStatus: body.sessionSnapshot.sessionStatus,
          messages: body.sessionSnapshot.messages,
        });
      }
      if (!project) {
        if (regenerate) return errorResponse('Project not found for regeneration.', 404, 'not_found', corsHeaders);
        const autoTitle = (messageText || fileAttachment?.name || 'تحليل صورة').replace(/\s+/g, ' ').slice(0, 48);
        project = await db.createProject(currentUser.id, { title: autoTitle || 'محادثة جديدة' });
      } else if (!regenerate && (project.title === 'مشروع جديد' || project.title === 'محادثة جديدة')) {
        const autoTitle = (messageText || fileAttachment?.name || 'تحليل صورة').replace(/\s+/g, ' ').slice(0, 48);
        if (autoTitle) project = await db.updateProject(project.id, currentUser.id, { title: autoTitle });
      }

      // Persist Vision image into R2 (never bloat D1 with multi-MB base64!)
      let storedVision = null;
      if (validatedVision) {
        const imgBytes = base64ToUint8Array(validatedVision.base64Body);
        const saved = await media.save({
          bytes: imgBytes,
          contentType: validatedVision.mime,
          extension: validatedVision.ext,
          prefix: `vision/${currentUser.id}`,
          customMeta: { userId: currentUser.id, type: 'vision_input' },
        });
        const signedUrl = saved.key
          ? await signMediaUrl(saved.key, currentUser.id, signingSecret, 3600)
          : validatedVision.rawDataUrl;
        storedVision = {
          mediaKey: saved.key,
          imageUrl: signedUrl,
          rawDataUrl: validatedVision.rawDataUrl,
        };
      }

      let userMessage = null;
      let effectivePrompt = messageText;

      if (regenerate) {
        await db.deleteLastAssistantMessage(project.id, currentUser.id);
        const existing = await db.listMessages(project.id, currentUser.id, 150);
        const lastUser = [...existing].reverse().find((m) => m.role === 'user');
        if (!lastUser) {
          return errorResponse('No previous user prompt found to regenerate.', 400, 'invalid_request_error', corsHeaders);
        }
        userMessage = lastUser;
        effectivePrompt = lastUser.content;
      } else {
        const fullStoredContent = fileAttachment
          ? `${messageText || `حلّل الملف المرفق (${fileAttachment.name}) بالتفصيل.`}\n\n[محتوى الملف المرفق: ${fileAttachment.name}]\n\`\`\`\n${fileAttachment.content}\n\`\`\``
          : messageText || 'حلّل هذه الصورة المرفقة بالتفصيل.';

        userMessage = await db.addMessage({
          projectId: project.id,
          userId: currentUser.id,
          role: 'user',
          content: fullStoredContent,
          mediaType: storedVision ? 'vision_input' : fileAttachment ? 'document_input' : null,
          mediaKey: storedVision?.mediaKey || null,
          mediaMeta: storedVision
            ? { imageUrl: storedVision.imageUrl, storedInR2: Boolean(storedVision.mediaKey) }
            : fileAttachment
            ? { fileName: fileAttachment.name, chars: fileAttachment.content.length }
            : null,
        });
        effectivePrompt = fullStoredContent;
      }

      const intentInfo =
        storedVision || fileAttachment
          ? { intent: 'chat', overlayText: null, wantsVoiceover: false }
          : classifyIntent(effectivePrompt, mode);

      // Branch A: Multi-Engine Image Generation Studio (FLUX.1 / Leonardo Lucid / Leonardo Phoenix)
      if (intentInfo.intent === 'image') {
        const quota = await db.checkUserQuota(currentUser, 'image', false);
        if (!quota.allowed) return errorResponse(quota.message, 429, 'quota_exceeded', corsHeaders);

        const prevMsgs = await db.getContextMessages(project.id, currentUser.id);
        const recentContext = prevMsgs
          .slice(-5, -1)
          .map((m) => `${m.role}: ${typeof m.content === 'string' ? m.content.slice(0, 260) : ''}`)
          .join('\n');

        const imgResult = await generateSmartImage({
          env: effectiveEnv,
          db,
          media,
          prompt: effectivePrompt,
          engine: body?.imageEngine || 'auto',
          style: body?.imageStyle || 'auto',
          aspectRatio: body?.imageAspect || '1:1',
          steps: body?.steps || 4,
          negativePrompt: body?.negativePrompt || '',
          recentContext,
          userId: currentUser.id,
        });
        await db.incrementUserUsage(currentUser.id, 'image', 0);

        const caption = imgResult.overlayText
          ? `تم توليد الصورة بنجاح عبر **${imgResult.modelLabel}** (${imgResult.aspectRatio}) مع تجهيز النص العربي «${imgResult.overlayText}» بخط عربي نقي.`
          : `تم توليد الصورة بنجاح عبر **${imgResult.modelLabel}** (${imgResult.aspectRatio}).`;

        const assistantMessage = await db.addMessage({
          projectId: project.id,
          userId: currentUser.id,
          role: 'assistant',
          content: caption,
          provider: 'cloudflare',
          model: imgResult.model,
          latencyMs: imgResult.latencyMs,
          mediaType: 'image',
          mediaKey: imgResult.mediaKey,
          mediaMeta: {
            imageUrl: imgResult.imageUrl,
            enhancedPrompt: imgResult.enhancedPrompt,
            overlayText: imgResult.overlayText,
            aspectRatio: imgResult.aspectRatio,
            style: imgResult.style,
            modelLabel: imgResult.modelLabel,
            storedInR2: imgResult.storedInR2,
          },
        });

        const payload = { project, userMessage, assistantMessage, media: imgResult };
        return wantStream ? singleEventSseResponse(payload, corsHeaders) : jsonResponse(payload, 200, corsHeaders);
      }

      // Branch B: LTX-Video + Gemini Arabic TTS
      if (intentInfo.intent === 'video') {
        const quota = await db.checkUserQuota(currentUser, 'video', false);
        if (!quota.allowed) return errorResponse(quota.message, 429, 'quota_exceeded', corsHeaders);

        const vidResult = await generateSmartVideo({
          env: effectiveEnv,
          db,
          media,
          prompt: effectivePrompt,
          withVoiceover: body?.withVoiceover ?? null,
          userId: currentUser.id,
        });
        await db.incrementUserUsage(currentUser.id, 'video', 0);

        const caption = vidResult.audioUrl
          ? `تم إنتاج مقطع الفيديو (5 ثوانٍ) عبر **${vidResult.modelLabel}** مع تعليق صوتي عربي عبر **Gemini TTS**:\n\n> ${vidResult.narrationAr}`
          : `تم إنتاج مقطع الفيديو (5 ثوانٍ) عبر **${vidResult.modelLabel}**.`;

        const assistantMessage = await db.addMessage({
          projectId: project.id,
          userId: currentUser.id,
          role: 'assistant',
          content: caption,
          provider: 'huggingface',
          model: vidResult.model,
          latencyMs: vidResult.latencyMs,
          mediaType: 'video',
          mediaKey: vidResult.mediaKey,
          mediaMeta: {
            videoUrl: vidResult.videoUrl,
            audioUrl: vidResult.audioUrl,
            audioKey: vidResult.audioKey,
            narrationAr: vidResult.narrationAr,
            ttsWarning: vidResult.ttsWarning,
            enhancedPrompt: vidResult.enhancedPrompt,
          },
        });

        const payload = { project, userMessage, assistantMessage, media: vidResult };
        return wantStream ? singleEventSseResponse(payload, corsHeaders) : jsonResponse(payload, 200, corsHeaders);
      }

      // Branch C: Autonomous Agent Text / Vision / Code / Document / Live Web Search Completion
      const quota = await db.checkUserQuota(currentUser, 'text', hasByok);
      if (!quota.allowed) return errorResponse(quota.message, 429, 'quota_exceeded', corsHeaders);

      const personaId = String(body?.personaId || 'general');
      const deepThinking = Boolean(body?.deepThinking);
      const slashSkillMatch = resolveSlashSkill(effectivePrompt);
      const requestedIntel = String(body?.intelligenceMode || (body?.moaCouncil ? 'moa' : deepThinking ? 'deep' : 'auto'));
      const intelligenceMode = slashSkillMatch?.forceMoa
        ? 'moa'
        : ['auto', 'deep', 'moa'].includes(requestedIntel)
        ? requestedIntel
        : 'auto';
      const responseLang = ['auto', 'ar', 'en'].includes(String(body?.responseLang || ''))
        ? String(body.responseLang)
        : 'auto';
      const effectiveTaskType = slashSkillMatch?.forceCodeArtifact ? 'code' : intentInfo.intent;
      const wantWebSearch = (Boolean(body?.webSearch) || Boolean(intentInfo.autoWebSearch)) && !storedVision;

      // Self-Learning Personal Memory + Active 18-Skill Playbook context (sanitized, bounded)
      const memItems = Array.isArray(body?.userMemory)
        ? body.userMemory
            .map((x) => String(x || '').trim().slice(0, 200))
            .filter(Boolean)
            .slice(0, 15)
        : [];
      const skillBlock = slashSkillMatch
        ? `[مهارة متخصصة مفعّلة: ${slashSkillMatch.skill.cmd} — ${slashSkillMatch.skill.title}]\n${slashSkillMatch.skill.prompt}`
        : '';
      const memOnlyBlock = memItems.length
        ? `الذاكرة الذاتية والتفضيلات المكتسبة للمستخدم (التزم بها بدقة في ردك):\n${memItems.map((m, i) => `${i + 1}. ${m}`).join('\n')}`
        : '';
      const userMemoryBlock = [skillBlock, memOnlyBlock].filter(Boolean).join('\n\n');

      let webSources = [];
      let webContextBlock = '';
      if (wantWebSearch && messageText) {
        const searchRes = await performLiveWebSearch(messageText, 5);
        webSources = searchRes.sources;
        webContextBlock = searchRes.contextBlock;
      }

      const contextMessages = await db.getContextMessages(project.id, currentUser.id);
      if (storedVision && contextMessages.length > 0) {
        const lastIdx = contextMessages.length - 1;
        if (contextMessages[lastIdx].role === 'user') {
          contextMessages[lastIdx] = {
            role: 'user',
            content: [
              { type: 'text', text: contextMessages[lastIdx].content },
              { type: 'image_url', image_url: { url: storedVision.rawDataUrl } },
            ],
          };
        }
      }

      if (project.system_prompt) {
        contextMessages.unshift({ role: 'system', content: project.system_prompt });
      }

      // True Live Studio SSE Stream (/api/chat/stream)
      if (wantStream) {
        const streamMeta = await routeChatCompletionStream({
          env: effectiveEnv,
          db,
          messages: contextMessages,
          requestedModel,
          taskType: effectiveTaskType,
          personaId,
          deepThinking,
          intelligenceMode,
          responseLang,
          webContextBlock,
          userMemoryBlock,
          temperature: body?.temperature,
          maxTokens: body?.maxTokens,
          allowFallbackOnManual: body?.allowFallback !== false,
          injectStudioSystemPrompt: !project.system_prompt,
        });

        const enc = new TextEncoder();
        const readable = new ReadableStream({
          async start(controller) {
            let rawText = '';
            let rawReasoning = '';
            try {
              controller.enqueue(
                enc.encode(
                  `event: meta\ndata: ${JSON.stringify({
                    project,
                    userMessage,
                    model: streamMeta.model,
                    modelLabel: streamMeta.modelLabel,
                    providerLabel: streamMeta.providerLabel,
                    skippedCount: streamMeta.skippedCount,
                    attempts: streamMeta.attempts,
                    moaCouncil: streamMeta.moaCouncil || null,
                    usedByok: hasByok,
                    webSources,
                  })}\n\n`
                )
              );

              if (webSources.length > 0) {
                controller.enqueue(enc.encode(`event: sources\ndata: ${JSON.stringify({ sources: webSources })}\n\n`));
              }

              for await (const tok of streamMeta.tokenIterator) {
                if (tok.reasoningDelta) {
                  rawReasoning += tok.reasoningDelta;
                  controller.enqueue(enc.encode(`event: reasoning\ndata: ${JSON.stringify({ delta: tok.reasoningDelta })}\n\n`));
                }
                if (tok.delta) {
                  rawText += tok.delta;
                  controller.enqueue(enc.encode(`event: token\ndata: ${JSON.stringify({ delta: tok.delta })}\n\n`));
                }
              }

              const latencyMs = Date.now() - streamMeta.startedAt;
              const parsed = splitReasoningTags(rawText, rawReasoning || null);
              const toolImg = extractToolImageDirective(parsed.content);
              let finalContent = toolImg.cleanText;
              let autoMediaType = null;
              let autoMediaKey = null;
              let autoMediaMeta = null;

              if (toolImg.imagePrompt) {
                try {
                  const imgRes = await generateSmartImage({
                    env: effectiveEnv,
                    db,
                    media,
                    prompt: toolImg.imagePrompt,
                    engine: body?.imageEngine || 'auto',
                    style: body?.imageStyle || 'auto',
                    aspectRatio: body?.imageAspect || '1:1',
                    userId: currentUser.id,
                  });
                  autoMediaType = 'image';
                  autoMediaKey = imgRes.mediaKey;
                  autoMediaMeta = {
                    imageUrl: imgRes.imageUrl,
                    enhancedPrompt: imgRes.enhancedPrompt,
                    overlayText: imgRes.overlayText,
                    aspectRatio: imgRes.aspectRatio,
                    style: imgRes.style,
                    modelLabel: imgRes.modelLabel,
                    storedInR2: imgRes.storedInR2,
                  };
                  if (!finalContent) {
                    finalContent = `تم توليد الصورة المطلوبة عبر **${imgRes.modelLabel}**.`;
                  }
                } catch {}
              }

              const rawArtifact = extractInteractiveArtifact(finalContent, intentInfo.intent);
              finalContent = stripHostingExcuses(finalContent, Boolean(rawArtifact));
              const artifact = await publishLiveArtifact(rawArtifact, {
                db,
                userId: currentUser.id,
                projectId: project.id,
                origin: url.origin,
                signingSecret,
              });
              const totalTokens = streamMeta.promptTokens + Math.max(1, Math.ceil(finalContent.length / 4));

              const assistantMessage = await db.addMessage({
                projectId: project.id,
                userId: currentUser.id,
                role: 'assistant',
                content: finalContent,
                provider: streamMeta.provider,
                model: streamMeta.model,
                latencyMs,
                mediaType: autoMediaType,
                mediaKey: autoMediaKey,
                mediaMeta: autoMediaMeta,
                failover: {
                  modelLabel: streamMeta.modelLabel,
                  providerLabel: streamMeta.providerLabel,
                  taskType: intentInfo.intent,
                  skippedCount: streamMeta.skippedCount,
                  attempts: streamMeta.attempts,
                  reasoning: parsed.reasoning,
                  moaCouncil: streamMeta.moaCouncil || null,
                  artifact,
                  webSources,
                  usedByok: hasByok,
                },
              });

              await Promise.all([
                db.incrementUsage(streamMeta.model, totalTokens),
                db.incrementUserUsage(currentUser.id, 'text', totalTokens),
                db.clearCooldown(streamMeta.model),
                db.logRequest({
                  userId: currentUser.id,
                  endpoint: '/api/chat/stream',
                  taskType: intentInfo.intent,
                  selectedProvider: streamMeta.model,
                  usedByok: hasByok,
                  attempts: streamMeta.attempts.length,
                  latencyMs,
                  status: 200,
                }),
              ]);

              controller.enqueue(
                enc.encode(
                  `event: done\ndata: ${JSON.stringify({
                    project,
                    userMessage,
                    assistantMessage,
                    artifact,
                    webSources,
                    moaCouncil: streamMeta.moaCouncil || null,
                  })}\n\n`
                )
              );
              controller.close();
            } catch (err) {
              controller.enqueue(
                enc.encode(
                  `event: error\ndata: ${JSON.stringify({
                    message: sanitizeErrorMessage(err?.message || 'Stream interrupted', effectiveEnv),
                  })}\n\n`
                )
              );
              controller.close();
            }
          },
        });

        return new Response(readable, {
          status: 200,
          headers: {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
            Connection: 'keep-alive',
            ...corsHeaders,
            ...SECURITY_HEADERS,
          },
        });
      }

      // Synchronous JSON Chat (/api/chat)
      const completion = await routeChatCompletion({
        env: effectiveEnv,
        db,
        messages: contextMessages,
        requestedModel,
        taskType: effectiveTaskType,
        personaId,
        deepThinking,
        intelligenceMode,
        responseLang,
        webContextBlock,
        userMemoryBlock,
        temperature: body?.temperature,
        maxTokens: body?.maxTokens,
        allowFallbackOnManual: body?.allowFallback !== false,
        injectStudioSystemPrompt: !project.system_prompt,
        enableCache: !regenerate && !project.system_prompt && !wantWebSearch && !userMemoryBlock && intelligenceMode !== 'moa',
      });

      const toolImg = extractToolImageDirective(completion.content);
      let finalSyncContent = stripHostingExcuses(toolImg.cleanText, Boolean(completion.artifact));
      const publishedSyncArtifact = await publishLiveArtifact(completion.artifact, {
        db,
        userId: currentUser.id,
        projectId: project.id,
        origin: url.origin,
        signingSecret,
      });
      let syncMediaType = null;
      let syncMediaKey = null;
      let syncMediaMeta = null;

      if (toolImg.imagePrompt) {
        try {
          const imgRes = await generateSmartImage({
            env: effectiveEnv,
            db,
            media,
            prompt: toolImg.imagePrompt,
            engine: body?.imageEngine || 'auto',
            style: body?.imageStyle || 'auto',
            aspectRatio: body?.imageAspect || '1:1',
            userId: currentUser.id,
          });
          syncMediaType = 'image';
          syncMediaKey = imgRes.mediaKey;
          syncMediaMeta = {
            imageUrl: imgRes.imageUrl,
            enhancedPrompt: imgRes.enhancedPrompt,
            overlayText: imgRes.overlayText,
            aspectRatio: imgRes.aspectRatio,
            style: imgRes.style,
            modelLabel: imgRes.modelLabel,
            storedInR2: imgRes.storedInR2,
          };
          if (!finalSyncContent) {
            finalSyncContent = `تم توليد الصورة المطلوبة عبر **${imgRes.modelLabel}**.`;
          }
        } catch {}
      }

      const assistantMessage = await db.addMessage({
        projectId: project.id,
        userId: currentUser.id,
        role: 'assistant',
        content: finalSyncContent,
        provider: completion.provider,
        model: completion.model,
        latencyMs: completion.latencyMs,
        mediaType: syncMediaType,
        mediaKey: syncMediaKey,
        mediaMeta: syncMediaMeta,
        failover: {
          modelLabel: completion.modelLabel,
          providerLabel: completion.providerLabel,
          taskType: completion.taskType,
          skippedCount: completion.skippedCount,
          attempts: completion.attempts,
          reasoning: completion.reasoning,
          moaCouncil: completion.moaCouncil || null,
          artifact: publishedSyncArtifact,
          webSources,
          cacheHit: Boolean(completion.cacheHit),
          usedByok: hasByok,
        },
      });

      const logPromise = Promise.all([
        db.incrementUserUsage(currentUser.id, 'text', completion.usage?.total_tokens || 0),
        db.logRequest({
          userId: currentUser.id,
          endpoint: '/api/chat',
          taskType: completion.taskType,
          selectedProvider: completion.model,
          usedByok: hasByok,
          cacheHit: Boolean(completion.cacheHit),
          attempts: completion.attempts.length,
          latencyMs: completion.totalMs,
          status: 200,
        }),
      ]);
      if (ctx?.waitUntil) ctx.waitUntil(logPromise);
      else await logPromise;

      return jsonResponse(
        {
          project,
          userMessage,
          assistantMessage,
          artifact: publishedSyncArtifact,
          webSources,
          failover: {
            model: completion.model,
            modelLabel: completion.modelLabel,
            providerLabel: completion.providerLabel,
            taskType: completion.taskType,
            latencyMs: completion.latencyMs,
            skippedCount: completion.skippedCount,
            attempts: completion.attempts,
            reasoning: completion.reasoning,
            cacheHit: Boolean(completion.cacheHit),
            usedByok: hasByok,
          },
        },
        200,
        corsHeaders
      );
    }

    // Dual-Model Battle Arena (/api/arena)
    if (method === 'POST' && path === '/api/arena') {
      const quota = await db.checkUserQuota(currentUser, 'text', hasByok);
      if (!quota.allowed) return errorResponse(quota.message, 429, 'quota_exceeded', corsHeaders);
      const body = await parseJsonBody(request);
      const prompt = String(body?.prompt || '').trim();
      let imageDataUrl = null;
      if (body?.imageDataUrl) {
        const check = validateVisionDataUrl(body.imageDataUrl);
        if (!check.ok) return errorResponse(check.error, 400, 'invalid_image', corsHeaders);
        imageDataUrl = body.imageDataUrl;
      }
      if (!prompt && !imageDataUrl) {
        return errorResponse('Prompt or image is required for Arena comparison.', 400, 'invalid_request_error', corsHeaders);
      }

      const arena = await runArenaComparison({
        env: effectiveEnv,
        db,
        prompt,
        modelA: body?.modelA || 'cf-gemma-4-26b',
        modelB: body?.modelB || 'cf-gpt-oss-120b',
        personaId: body?.personaId || 'general',
        deepThinking: Boolean(body?.deepThinking),
        imageDataUrl,
      });

      const totalTokens = (arena.left?.tokens || 0) + (arena.right?.tokens || 0);
      await db.incrementUserUsage(currentUser.id, 'text', totalTokens);
      return jsonResponse(arena, 200, corsHeaders);
    }

    // Direct Media Endpoints (Pro Image Studio, Video, TTS)
    if (method === 'POST' && path === '/api/media/image') {
      const quota = await db.checkUserQuota(currentUser, 'image', false);
      if (!quota.allowed) return errorResponse(quota.message, 429, 'quota_exceeded', corsHeaders);
      const body = await parseJsonBody(request);
      if (!body?.prompt) return errorResponse('Field "prompt" is required.', 400, 'invalid_request_error', corsHeaders);
      const res = await generateSmartImage({
        env: effectiveEnv,
        db,
        media,
        prompt: body.prompt,
        engine: body.engine || 'auto',
        style: body.style || 'auto',
        aspectRatio: body.aspectRatio || '1:1',
        steps: body.steps || 4,
        negativePrompt: body.negativePrompt || '',
        userId: currentUser.id,
      });
      await db.incrementUserUsage(currentUser.id, 'image', 0);
      return jsonResponse(res, 200, corsHeaders);
    }

    if (method === 'POST' && path === '/api/media/video') {
      const quota = await db.checkUserQuota(currentUser, 'video', false);
      if (!quota.allowed) return errorResponse(quota.message, 429, 'quota_exceeded', corsHeaders);
      const body = await parseJsonBody(request);
      if (!body?.prompt) return errorResponse('Field "prompt" is required.', 400, 'invalid_request_error', corsHeaders);
      const res = await generateSmartVideo({ env: effectiveEnv, db, media, prompt: body.prompt, withVoiceover: body.withVoiceover ?? null, userId: currentUser.id });
      await db.incrementUserUsage(currentUser.id, 'video', 0);
      return jsonResponse(res, 200, corsHeaders);
    }

    if (method === 'POST' && path === '/api/media/tts') {
      const body = await parseJsonBody(request);
      if (!body?.text) return errorResponse('Field "text" is required.', 400, 'invalid_request_error', corsHeaders);
      const res = await generateArabicVoiceover({ env: effectiveEnv, db, media, text: body.text, voiceName: body.voiceName, userId: currentUser.id });
      await db.incrementUserUsage(currentUser.id, 'tts', 0);
      return jsonResponse(res, 200, corsHeaders);
    }

    return errorResponse(`Route not found: ${method} ${path}`, 404, 'not_found', corsHeaders);
  } catch (err) {
    const status = err?.status && err.status >= 400 && err.status < 600 ? err.status : 500;
    const msg = sanitizeErrorMessage(err?.message || 'Internal Gateway Error', effectiveEnv);
    return errorResponse(msg, status, err?.code || 'gateway_error', corsHeaders);
  }
}

async function parseJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

async function resignMessageMedia(m, userId, signingSecret) {
  if (!m?.mediaMeta) return m;
  const meta = { ...m.mediaMeta };
  if (m.mediaKey) {
    const signed = await signMediaUrl(m.mediaKey, userId, signingSecret, 3600);
    if (m.mediaType === 'image' || m.mediaType === 'vision_input') meta.imageUrl = signed;
    else if (m.mediaType === 'video') meta.videoUrl = signed;
  }
  if (meta.audioKey) {
    meta.audioUrl = await signMediaUrl(meta.audioKey, userId, signingSecret, 3600);
  }
  return { ...m, mediaMeta: meta };
}

function singleEventSseResponse(payload, corsHeaders) {
  const enc = new TextEncoder();
  const body = enc.encode(`event: done\ndata: ${JSON.stringify(payload)}\n\n`);
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      ...corsHeaders,
      ...SECURITY_HEADERS,
    },
  });
}

async function publishLiveArtifact(artifact, { db, userId, projectId, origin, signingSecret }) {
  if (!artifact || !artifact.code) return artifact;
  try {
    const created = await db.createPublishedApp(userId, {
      projectId,
      title: artifact.title || 'تطبيق سحابي حي',
      htmlCode: artifact.code,
    });
    const portable = await encodePortableAppBundle({ title: created.title, htmlCode: artifact.code }, signingSecret);
    const shortUrl = `${origin}/app/${created.id}`;
    const liveUrl = portable ? `${shortUrl}?p=${encodeURIComponent(portable)}` : shortUrl;
    return {
      ...artifact,
      appId: created.id,
      shortUrl,
      liveUrl,
    };
  } catch {
    return artifact;
  }
}

function buildOpenAiCompletionPayload(result, usedByok = false) {
  return {
    id: result.id,
    object: 'chat.completion',
    created: Math.floor(Date.now() / 1000),
    model: result.model,
    choices: [
      {
        index: 0,
        message: {
          role: 'assistant',
          content: result.content,
          ...(result.reasoning ? { reasoning_content: result.reasoning } : {}),
        },
        finish_reason: result.finishReason || 'stop',
      },
    ],
    usage: result.usage,
    gateway_meta: {
      provider: result.provider,
      provider_label: result.providerLabel,
      model_label: result.modelLabel,
      task_type: result.taskType,
      latency_ms: result.latencyMs,
      skipped_count: result.skippedCount,
      attempts: result.attempts,
      cache_hit: Boolean(result.cacheHit),
      used_byok: Boolean(usedByok),
      author: GATEWAY_CONFIG.author,
    },
  };
}
