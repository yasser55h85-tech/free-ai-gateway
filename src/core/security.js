/**
 * Security, Multi-Tenant Auth, Cookies, CSP, CORS & Input Hardening
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 */

import { sha256Hex, randomToken, verifySessionToken } from './crypto.js';
import { base64ToUint8Array } from './wav.js';

export const SESSION_COOKIE_NAME = 'fag_session';

/**
 * Strips whitespace and hidden Unicode directional/zero-width marks (common on mobile copy-paste).
 */
export function cleanCredentialInput(value) {
  return String(value || '')
    .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF\r\n]/g, '')
    .trim();
}

let ephemeralFallbackSecret = '';
function getEphemeralFallbackSecret() {
  if (!ephemeralFallbackSecret) {
    ephemeralFallbackSecret = randomToken(32, 'ephem_');
  }
  return ephemeralFallbackSecret;
}

export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), payment=()',
  'X-Author': 'Yasser Abbas Haroon',
};

export function buildSecurityHeaders(request) {
  const isHttps = request ? new URL(request.url).protocol === 'https:' : false;
  return isHttps
    ? {
        ...SECURITY_HEADERS,
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      }
    : { ...SECURITY_HEADERS };
}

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

function parseAllowedOrigins(env) {
  return String(env?.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Builds origin-aware CORS headers.
 * - For /v1/* OpenAI API endpoints: allows '*' (Bearer token auth, no cookies).
 * - For /api/* Studio endpoints: strictly allows same-origin or explicit ALLOWED_ORIGINS only.
 */
export function buildCorsHeaders(request, env, isOpenAiApi = false) {
  const origin = request.headers.get('Origin');
  const reqOrigin = new URL(request.url).origin;
  const allowList = parseAllowedOrigins(env);
  const base = {
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Gateway-Key, X-Session-Token, X-Requested-With',
    'Access-Control-Max-Age': '86400',
  };

  if (isOpenAiApi) {
    return {
      'Access-Control-Allow-Origin': '*',
      ...base,
    };
  }

  if (!origin) {
    return {
      'Access-Control-Allow-Origin': reqOrigin,
      Vary: 'Origin',
      ...base,
    };
  }

  if (origin === reqOrigin || allowList.includes(origin)) {
    return {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Credentials': 'true',
      Vary: 'Origin',
      ...base,
    };
  }

  // Disallowed cross-origin request: do not emit Access-Control-Allow-Origin
  return {
    Vary: 'Origin',
    ...base,
  };
}

/**
 * Verifies CSRF Origin / Fetch-Metadata on cookie-authenticated state-changing requests.
 */
export function verifyCsrfOrigin(request, env) {
  const method = request.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return { ok: true };
  }

  const reqOrigin = new URL(request.url).origin;
  const allowList = parseAllowedOrigins(env);
  const origin = request.headers.get('Origin');

  if (origin) {
    if (origin === reqOrigin || allowList.includes(origin)) {
      return { ok: true };
    }
    return { ok: false, error: 'Cross-site request blocked by CSRF origin policy.' };
  }

  const fetchSite = (request.headers.get('Sec-Fetch-Site') || '').toLowerCase();
  if (fetchSite === 'cross-site') {
    return { ok: false, error: 'Cross-site request blocked by Fetch Metadata policy.' };
  }

  return { ok: true };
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
      try {
        map[k] = decodeURIComponent(v);
      } catch {
        map[k] = v;
      }
    }
  }
  return map;
}

// Modern browsers cap cookie Max-Age at 400 days (34,560,000s); combined with rolling renewal on /api/auth/me,
// login stays active indefinitely until explicit user logout.
export const PERSISTENT_COOKIE_MAX_AGE_SEC = 60 * 60 * 24 * 400;

export function buildSessionCookie(token, request, maxAgeSec = PERSISTENT_COOKIE_MAX_AGE_SEC) {
  const isHttps = new URL(request.url).protocol === 'https:';
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
  ];
  if (Number(maxAgeSec) > 0) {
    parts.push(`Max-Age=${Math.floor(Number(maxAgeSec))}`);
  }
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
    return cleanCredentialInput(auth.slice(7));
  }
  const custom = request.headers.get('X-Gateway-Key');
  if (custom) return cleanCredentialInput(custom);
  return '';
}

/**
 * Multi-Tenant Request Authenticator:
 * Supports 3 direct authentication methods:
 *  1. HttpOnly Session Cookie (`fag_session`) -> HMAC-signed cross-isolate + D1-backed session
 *  2. Personal OpenAI API Key (`Authorization: Bearer fag_sk_...`) -> per-user SDK access
 *  3. Master Owner `GATEWAY_KEY` (`Authorization: Bearer <GATEWAY_KEY>`) -> Owner Admin access
 */
export async function authenticateRequest(request, env, db) {
  const masterKey = cleanCredentialInput(env?.GATEWAY_KEY);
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

  // Path B: HttpOnly Session Cookie + Signed Session Recovery Token (PWA / WebView cookie-jar recovery)
  const cookies = parseCookies(request);
  const cookieToken = cleanCredentialInput(cookies[SESSION_COOKIE_NAME]);
  const rawHeaderToken = cleanCredentialInput(request.headers.get('X-Session-Token'));
  const headerToken = rawHeaderToken.startsWith('fag_s1.') ? rawHeaderToken : '';
  const candidates = [cookieToken, headerToken].filter(Boolean);

  for (const sessionToken of candidates) {
    const tokenHash = await sha256Hex(sessionToken);
    if (typeof db.isSessionRevoked === 'function' && (await db.isSessionRevoked(tokenHash))) {
      continue;
    }
    const usedHeaderFallback = sessionToken !== cookieToken;

    // 1) Look up active session in DB (or current isolate memory)
    const dbUser = await db.findUserBySessionHash(tokenHash);
    if (dbUser) {
      if (dbUser.status !== 'active') {
        return { ok: false, status: 403, error: 'Account is suspended. Contact administrator.' };
      }
      let isPersistentSession = true;
      if (sessionToken.startsWith('fag_s1.')) {
        const v = await verifySessionTokenWithEnv(sessionToken, env);
        if (v.ok && v.claims && v.claims.p === 0) isPersistentSession = false;
      }
      return {
        ok: true,
        user: dbUser,
        authType: 'session',
        sessionToken,
        persistentSession: isPersistentSession,
        needsCookieReplant: usedHeaderFallback,
      };
    }

    // 2) Cross-isolate stateless HMAC-SHA256 verification
    if (sessionToken.startsWith('fag_s1.')) {
      const verified = await verifySessionTokenWithEnv(sessionToken, env);
      if (verified.ok && verified.claims) {
        const isPersistentSession = verified.claims.p !== 0;
        const existing = await db.findUserById(verified.claims.uid);
        if (existing) {
          if (existing.status !== 'active') {
            return { ok: false, status: 403, error: 'Account is suspended. Contact administrator.' };
          }
          return {
            ok: true,
            user: existing,
            authType: 'session',
            sessionToken,
            persistentSession: isPersistentSession,
            needsCookieReplant: usedHeaderFallback,
          };
        }
        if (!db.isPersistent) {
          const hydrated = await db.hydrateSessionUser(verified.claims);
          if (hydrated) {
            return {
              ok: true,
              user: hydrated,
              authType: 'session',
              sessionToken,
              persistentSession: isPersistentSession,
              needsCookieReplant: usedHeaderFallback,
            };
          }
        }
      }
    }
  }

  if (candidates.length > 0) {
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

function hasValidImageMagicBytes(bytes, mime) {
  if (!(bytes instanceof Uint8Array) || bytes.length < 12) return false;
  if (mime === 'image/png') {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (mime === 'image/jpeg') {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mime === 'image/webp') {
    return (
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }
  return false;
}

/**
 * Validates Vision uploaded Data URLs strictly (JPEG/PNG/WebP MIME, size, and binary magic bytes).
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
  try {
    const headerSlice = base64ToUint8Array(base64Body.slice(0, 32));
    if (!hasValidImageMagicBytes(headerSlice, mime)) {
      return { ok: false, error: 'Image content does not match declared JPEG/PNG/WebP format.' };
    }
  } catch {
    return { ok: false, error: 'Malformed base64 image payload.' };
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
  const configured = String(env?.ENCRYPTION_KEY || env?.GATEWAY_KEY || '').trim();
  return configured || getEphemeralFallbackSecret();
}

export function getCandidateSigningSecrets(env) {
  const list = [
    String(env?.ENCRYPTION_KEY || '').trim(),
    String(env?.GATEWAY_KEY || '').trim(),
    getEphemeralFallbackSecret(),
  ].filter(Boolean);
  return [...new Set(list)];
}

export async function verifySessionTokenWithEnv(token, env) {
  for (const secret of getCandidateSigningSecrets(env)) {
    const res = await verifySessionToken(token, secret);
    if (res.ok) return res;
  }
  return { ok: false };
}

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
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
