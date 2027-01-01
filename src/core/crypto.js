/**
 * Enterprise Cryptography Core (Pure Web Crypto API)
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 * - PBKDF2-SHA256 (100,000 iterations, random 16-byte salt) password hashing
 * - AES-256-GCM authenticated encryption for per-user BYOK provider keys
 * - HMAC-SHA256 short-lived signed URLs for R2 media (zero token in URLs)
 * - SHA-256 token hashing for sessions & personal OpenAI API keys (fag_sk_*)
 * - Constant-time byte comparison against timing side-channels
 */

import { base64ToUint8Array, uint8ArrayToBase64 } from './wav.js';

const enc = new TextEncoder();
const dec = new TextDecoder();

export function toHex(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let out = '';
  for (let i = 0; i < u8.length; i++) {
    out += u8[i].toString(16).padStart(2, '0');
  }
  return out;
}

export function fromHex(hex) {
  const clean = String(hex || '').trim();
  if (clean.length % 2 !== 0) return new Uint8Array(0);
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function constantTimeBytesEqual(a, b) {
  if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array)) return false;
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export async function sha256Hex(input) {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(String(input || '')));
  return toHex(new Uint8Array(digest));
}

export function randomToken(byteLen = 32, prefix = '') {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return prefix + toHex(bytes);
}

// ---------------- PASSWORD HASHING (PBKDF2-SHA256) ----------------

export async function hashPassword(password) {
  const pwd = String(password || '');
  if (pwd.length < 8) {
    throw new Error('Password must be at least 8 characters.');
  }
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const iterations = 100000;

  const baseKey = await crypto.subtle.importKey('raw', enc.encode(pwd), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    baseKey,
    256
  );
  return `pbkdf2$${iterations}$${toHex(salt)}$${toHex(new Uint8Array(bits))}`;
}

export async function verifyPassword(password, storedHash) {
  try {
    const parts = String(storedHash || '').split('$');
    if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;
    const iterations = parseInt(parts[1], 10);
    const salt = fromHex(parts[2]);
    const expected = fromHex(parts[3]);
    if (!Number.isFinite(iterations) || iterations < 10000 || salt.length < 8 || expected.length !== 32) {
      return false;
    }
    const baseKey = await crypto.subtle.importKey('raw', enc.encode(String(password || '')), 'PBKDF2', false, [
      'deriveBits',
    ]);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
      baseKey,
      256
    );
    return constantTimeBytesEqual(new Uint8Array(bits), expected);
  } catch {
    return false;
  }
}

// ---------------- AES-256-GCM VAULT FOR BYOK KEYS ----------------

async function deriveAesKey(masterSecret, purpose = 'byok-vault-v2') {
  const secret = String(masterSecret || '').trim();
  if (!secret) throw new Error('Master encryption key (ENCRYPTION_KEY or GATEWAY_KEY) is required.');
  const rawMaterial = await crypto.subtle.digest('SHA-256', enc.encode(`${purpose}::${secret}`));
  return crypto.subtle.importKey('raw', rawMaterial, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

export async function encryptSecret(plaintext, masterSecret) {
  const key = await deriveAesKey(masterSecret);
  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);
  const cipherBuf = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    enc.encode(String(plaintext || ''))
  );
  return `v2:${uint8ArrayToBase64(iv)}:${uint8ArrayToBase64(new Uint8Array(cipherBuf))}`;
}

export async function decryptSecret(ciphertext, masterSecret) {
  const parts = String(ciphertext || '').split(':');
  if (parts.length !== 3 || parts[0] !== 'v2') {
    throw new Error('Invalid encrypted secret format.');
  }
  const key = await deriveAesKey(masterSecret);
  const iv = base64ToUint8Array(parts[1]);
  const data = base64ToUint8Array(parts[2]);
  const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
  return dec.decode(plainBuf);
}

export function maskSecretHint(secret) {
  const s = String(secret || '').trim();
  if (s.length <= 8) return '••••';
  return `${s.slice(0, 4)}••••${s.slice(-4)}`;
}

// ---------------- HMAC-SHA256 SIGNED MEDIA URLs ----------------

async function importHmacKey(masterSecret) {
  const raw = await crypto.subtle.digest('SHA-256', enc.encode(`media-hmac-v2::${masterSecret}`));
  return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

/**
 * Generates a short-lived HMAC-SHA256 signed URL for an R2 media key (default TTL: 15 minutes).
 * Zero API keys or session tokens ever appear in media URLs.
 */
export async function signMediaUrl(mediaKey, userId, masterSecret, ttlSec = 900) {
  const exp = Math.floor(Date.now() / 1000) + ttlSec;
  const payload = `${mediaKey}|${userId || 'anon'}|${exp}`;
  const hmacKey = await importHmacKey(masterSecret);
  const sigBuf = await crypto.subtle.sign('HMAC', hmacKey, enc.encode(payload));
  const sig = toHex(new Uint8Array(sigBuf));
  return `/api/media/${encodeURIComponent(mediaKey)}?exp=${exp}&uid=${encodeURIComponent(
    userId || 'anon'
  )}&sig=${sig}`;
}

export async function verifyMediaSignature(mediaKey, url, masterSecret) {
  const expStr = url.searchParams.get('exp');
  const uid = url.searchParams.get('uid') || 'anon';
  const sigHex = url.searchParams.get('sig') || '';
  const exp = parseInt(expStr || '0', 10);

  if (!exp || exp < Math.floor(Date.now() / 1000) || !sigHex) {
    return { ok: false, reason: 'Signed media link has expired or is invalid.' };
  }

  const payload = `${mediaKey}|${uid}|${exp}`;
  const hmacKey = await importHmacKey(masterSecret);
  const expectedBuf = await crypto.subtle.sign('HMAC', hmacKey, enc.encode(payload));
  const expected = new Uint8Array(expectedBuf);
  const provided = fromHex(sigHex);

  if (!constantTimeBytesEqual(expected, provided)) {
    return { ok: false, reason: 'Invalid media signature.' };
  }
  return { ok: true, userId: uid };
}

// ---------------- HMAC-SHA256 SIGNED SESSION TOKENS (CROSS-ISOLATE) ----------------

function toBase64Url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
  const padded = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return base64ToUint8Array(padded + '='.repeat(padLen));
}

async function importSessionHmacKey(masterSecret) {
  const raw = await crypto.subtle.digest('SHA-256', enc.encode(`session-hmac-v3::${masterSecret}`));
  return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

/**
 * Signs a tamper-proof HttpOnly session token verified identically across all Cloudflare Worker isolates.
 * Default TTL is 10 years so persistent logins stay active indefinitely until explicit user logout.
 */
export async function signSessionToken(user, masterSecret, ttlSec = 60 * 60 * 24 * 3650, persistent = true) {
  const nowSec = Math.floor(Date.now() / 1000);
  const claims = {
    uid: String(user?.id || 'owner-admin'),
    email: String(user?.email || 'owner@free-ai-gateway.local'),
    name: String(user?.displayName || user?.display_name || 'User').slice(0, 80),
    role: user?.role === 'admin' ? 'admin' : 'user',
    dtl: Number(user?.dailyTextLimit ?? user?.daily_text_limit ?? 60),
    dil: Number(user?.dailyImageLimit ?? user?.daily_image_limit ?? 5),
    dvl: Number(user?.dailyVideoLimit ?? user?.daily_video_limit ?? 2),
    p: persistent ? 1 : 0,
    iat: nowSec,
    exp: nowSec + Math.max(300, Number(ttlSec) || 60 * 60 * 24 * 3650),
  };
  const payloadB64 = toBase64Url(enc.encode(JSON.stringify(claims)));
  const hmacKey = await importSessionHmacKey(masterSecret);
  const sigBuf = await crypto.subtle.sign('HMAC', hmacKey, enc.encode(payloadB64));
  const sigHex = toHex(new Uint8Array(sigBuf));
  return `fag_s1.${payloadB64}.${sigHex}`;
}

export async function verifySessionToken(token, masterSecret) {
  try {
    const raw = String(token || '').trim();
    if (!raw.startsWith('fag_s1.')) return { ok: false };
    const parts = raw.split('.');
    if (parts.length !== 3) return { ok: false };
    const [, payloadB64, sigHex] = parts;
    if (!payloadB64 || !sigHex) return { ok: false };

    const hmacKey = await importSessionHmacKey(masterSecret);
    const expectedBuf = await crypto.subtle.sign('HMAC', hmacKey, enc.encode(payloadB64));
    const expected = new Uint8Array(expectedBuf);
    const provided = fromHex(sigHex);
    if (!constantTimeBytesEqual(expected, provided)) {
      return { ok: false };
    }

    const claims = JSON.parse(dec.decode(fromBase64Url(payloadB64)));
    if (!claims?.uid || !claims?.exp || claims.exp < Math.floor(Date.now() / 1000)) {
      return { ok: false };
    }
    return { ok: true, claims };
  } catch {
    return { ok: false };
  }
}

