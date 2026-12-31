/**
 * ============================================================================
 * SECURITY, MULTI-TENANT AUTH, COOKIES, CSP, CORS & INPUT HARDENING
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 * ============================================================================
 */

import { sha256Hex } from './crypto.js';

export const SESSION_COOKIE_NAME = 'fag_session';

export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), payment=()',
  'X-Author': 'Yasser Abbas Haroon',
};

export function buildHtmlCsp(enableTurnstile = false) {
  const ts = enableTurnstile ? ' https://challenges.cloudflare.com' : '';
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${ts}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https:",
    "media-src 'self' data: blob:",
    `connect-src 'self'${ts}`,
    `frame-src 'self' blob: data:${ts}`,
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}

export const HTML_CSP_HEADER = buildHtmlCsp(false);

/**
 * Builds origin-aware CORS headers.
 * - For /v1/* OpenAI API endpoints: allows '*' (Bearer token auth, no cookies).
 * - For /api/* Studio endpoints: honors ALLOWED_ORIGINS if configured, otherwise echoes same-origin.
 */
export function buildCorsHeaders(request, env, isOpenAiApi = false) {
  const origin = request.headers.get('Origin');
  const reqOrigin = new URL(request.url).origin;
  const allowList = String(env?.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  let allowOrigin = '*';
  let allowCredentials = false;

  if (!isOpenAiApi && origin) {
    if (origin === reqOrigin || allowList.includes(origin) || allowList.includes('*')) {
      allowOrigin = origin;
      allowCredentials = true;
    } else if (allowList.length > 0) {
      allowOrigin = allowList[0];
    }
  }

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    ...(allowCredentials ? { 'Access-Control-Allow-Credentials': 'true', Vary: 'Origin' } : {}),
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Gateway-Key, X-Requested-With',
    'Access-Control-Max-Age': '86400',
  };
}

export const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Gateway-Key, X-Requested-With',
  'Access-Control-Max-Age': '86400',
};

/**
 * Constant-time string comparison via SHA-256 digest + bitwise XOR accumulator.
 */
export async function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length === 0 || b.length === 0) {
    return false;
  }
  const enc = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

export function parseCookies(request) {
  const raw = request.headers.get('Cookie') || '';
  const map = {};
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      map[k] = decodeURIComponent(v);
    }
  }
  return map;
}

export function buildSessionCookie(token, request, maxAgeSec = 60 * 60 * 24 * 14) {
  const isHttps = new URL(request.url).protocol === 'https:';
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

export function buildClearSessionCookie(request) {
  const isHttps = new URL(request.url).protocol === 'https:';
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

export function extractBearerToken(request) {
  const auth = request.headers.get('Authorization') || '';
  if (auth.toLowerCase().startsWith('bearer ')) {
    return auth.slice(7).trim();
  }
  const custom = request.headers.get('X-Gateway-Key');
  if (custom) return custom.trim();
  return '';
}

/**
 * Multi-Tenant Request Authenticator:
 * Supports 3 seamless authentication methods:
 *  1. HttpOnly Session Cookie (`fag_session`) -> standard multi-user web login
 *  2. Personal OpenAI API Key (`Authorization: Bearer fag_sk_...`) -> per-user SDK access
 *  3. Master Owner `GATEWAY_KEY` (`Authorization: Bearer <GATEWAY_KEY>`) -> Owner Admin access
 */
export async function authenticateRequest(request, env, db) {
  const masterKey = String(env?.GATEWAY_KEY || '').trim();
  const bearer = extractBearerToken(request);

  // Path A: Bearer Token (Master GATEWAY_KEY OR Personal User API Key `fag_sk_*`)
  if (bearer) {
    if (masterKey && (await timingSafeEqual(bearer, masterKey))) {
      const owner = await db.ensureOwnerAdmin();
      return { ok: true, user: owner, authType: 'master_key' };
    }
    if (bearer.startsWith('fag_sk_')) {
      const keyHash = await sha256Hex(bearer);
      const user = await db.findUserByApiKeyHash(keyHash);
      if (user) {
        if (user.status !== 'active') {
          return { ok: false, status: 403, error: 'Account is suspended. Contact administrator.' };
        }
        return { ok: true, user, authType: 'api_key' };
      }
    }
    return { ok: false, status: 401, error: 'Invalid API key or GATEWAY_KEY.' };
  }

  // Path B: HttpOnly Session Cookie
  const cookies = parseCookies(request);
  const sessionToken = cookies[SESSION_COOKIE_NAME];
  if (sessionToken) {
    const tokenHash = await sha256Hex(sessionToken);
    const user = await db.findUserBySessionHash(tokenHash);
    if (user) {
      if (user.status !== 'active') {
        return { ok: false, status: 403, error: 'Account is suspended. Contact administrator.' };
      }
      return { ok: true, user, authType: 'session' };
    }
    return { ok: false, status: 401, error: 'Session expired. Please sign in again.' };
  }

  if (!masterKey) {
    return {
      ok: false,
      status: 503,
      error: 'GATEWAY_KEY is not configured in Cloudflare Worker Secrets.',
    };
  }

  return { ok: false, status: 401, error: 'Authentication required.' };
}

/**
 * Validates Vision uploaded Data URLs strictly (JPEG/PNG/WebP only — blocks SVG XSS!).
 */
export function validateVisionDataUrl(dataUrl) {
  if (typeof dataUrl !== 'string') return { ok: false, error: 'Invalid image data.' };
  const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/i);
  if (!match) {
    return { ok: false, error: 'Only JPEG, PNG, and WebP images are permitted (SVG is blocked for security).' };
  }
  const mime = match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
  const base64Body = match[2].replace(/\s+/g, '');
  const approxBytes = Math.floor((base64Body.length * 3) / 4);
  if (approxBytes > 2.5 * 1024 * 1024) {
    return { ok: false, error: 'Image size exceeds 2.5 MB limit.' };
  }
  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  return { ok: true, mime, ext, base64Body };
}

/**
 * Optional Cloudflare Turnstile human verification (active when TURNSTILE_SECRET_KEY is configured).
 */
export async function verifyTurnstileIfConfigured(token, ip, env) {
  const secret = String(env?.TURNSTILE_SECRET_KEY || '').trim();
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false, error: 'يرجى إتمام التحقق البشري (Turnstile).' };

  try {
    const form = new URLSearchParams();
    form.set('secret', secret);
    form.set('response', String(token));
    if (ip && ip !== 'unknown') form.set('remoteip', ip);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
    });
    const data = await res.json();
    if (data?.success) return { ok: true };
    return { ok: false, error: 'فشل التحقق البشري (Turnstile). حاول مرة أخرى.' };
  } catch {
    return { ok: false, error: 'تعذر التحقق من Turnstile مؤقتاً.' };
  }
}

/**
 * Redacts any configured secret value (platform OR user BYOK) from error strings.
 */
export function sanitizeErrorMessage(message, env = {}) {
  let out = String(message || 'Unknown error');
  const secretKeys = [
    'GATEWAY_KEY',
    'ENCRYPTION_KEY',
    'GEMINI_KEY',
    'GROQ_KEY',
    'OPENROUTER_KEY',
    'NVIDIA_KEY',
    'KILO_KEY',
    'HF_TOKEN',
    'TURNSTILE_SECRET_KEY',
  ];
  for (const key of secretKeys) {
    const val = env?.[key];
    if (typeof val === 'string' && val.length >= 6) {
      out = out.split(val).join('[REDACTED]');
    }
  }
  return out.slice(0, 600);
}

export function getMasterSigningSecret(env) {
  return String(env?.ENCRYPTION_KEY || env?.GATEWAY_KEY || 'dev-fallback-signing-secret').trim();
}

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

export function errorResponse(message, status = 400, code = 'gateway_error', extraHeaders = {}) {
  return jsonResponse(
    {
      error: {
        message,
        type: code,
        status,
      },
    },
    status,
    extraHeaders
  );
}
