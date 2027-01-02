/**
 * Cloudflare D1 Enterprise Multi-Tenant Repository
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 * Strictly enforces tenant isolation (user_id on every project/message/key),
 * AES-256-GCM encrypted BYOK vault, per-user daily quotas, global D1 rate limits,
 * smart response caching, and graceful in-memory fallback for local dev/testing.
 */

import { GATEWAY_CONFIG } from '../config/models.js';
import {
  decryptSecret,
  encryptSecret,
  maskSecretHint,
  randomToken,
  sha256Hex,
  signSessionToken,
} from './crypto.js';
import { getMasterSigningSecret } from './security.js';

const OWNER_USER_ID = 'owner-admin';

// Volatile fallback store when env.DB is unbound (local preview / unit tests)
const mem = {
  users: new Map(),
  sessions: new Map(), // tokenHash -> session
  revokedSessions: new Set(), // tokenHash
  apiKeys: new Map(), // keyHash -> rec
  providerKeys: new Map(), // `${userId}:${provider}` -> rec
  userUsage: new Map(), // `${day}:${userId}` -> rec
  projects: new Map(), // id -> proj
  messages: new Map(), // projectId -> msg[]
  publishedApps: new Map(), // appId -> appRec
  usage: new Map(), // `${day}:${providerId}` -> rec
  cooldown: new Map(), // providerId -> rec
  rateLimits: new Map(), // bucketKey -> { count, resetAt }
  cache: new Map(), // cacheKey -> rec
  logs: [],
  nextMsgId: 1,
};

export function resetMemoryStoreForTests() {
  mem.users.clear();
  mem.sessions.clear();
  mem.revokedSessions.clear();
  mem.apiKeys.clear();
  mem.providerKeys.clear();
  mem.userUsage.clear();
  mem.projects.clear();
  mem.messages.clear();
  mem.publishedApps.clear();
  mem.usage.clear();
  mem.cooldown.clear();
  mem.rateLimits.clear();
  mem.cache.clear();
  mem.logs.length = 0;
  mem.nextMsgId = 1;
}

export function getUtcDayString(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function getNextUtcMidnightMs(nowMs = Date.now()) {
  const d = new Date(nowMs);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1, 0, 0, 5);
}

let d1SchemaBootstrapped = false;

const AUTO_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    status TEXT NOT NULL DEFAULT 'active',
    daily_text_limit INTEGER NOT NULL DEFAULT 60,
    daily_image_limit INTEGER NOT NULL DEFAULT 5,
    daily_video_limit INTEGER NOT NULL DEFAULT 2,
    created_at INTEGER NOT NULL,
    last_login_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at INTEGER NOT NULL,
    ip TEXT,
    user_agent TEXT,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS revoked_sessions (
    token_hash TEXT PRIMARY KEY,
    revoked_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS user_api_keys (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    key_hash TEXT NOT NULL UNIQUE,
    key_prefix TEXT NOT NULL,
    last_used_at INTEGER,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS user_provider_keys (
    user_id TEXT NOT NULL,
    provider TEXT NOT NULL,
    encrypted_key TEXT NOT NULL,
    key_hint TEXT NOT NULL,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, provider)
  )`,
  `CREATE TABLE IF NOT EXISTS user_usage (
    day TEXT NOT NULL,
    user_id TEXT NOT NULL,
    text_count INTEGER NOT NULL DEFAULT 0,
    image_count INTEGER NOT NULL DEFAULT 0,
    video_count INTEGER NOT NULL DEFAULT 0,
    tts_count INTEGER NOT NULL DEFAULT 0,
    tokens_est INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    system_prompt TEXT DEFAULT '',
    session_status TEXT NOT NULL DEFAULT 'active',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_projects_user_updated ON projects(user_id, updated_at DESC)`,
  `CREATE TABLE IF NOT EXISTS published_apps (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    project_id TEXT,
    title TEXT NOT NULL,
    html_code TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_published_apps_user ON published_apps(user_id, updated_at DESC)`,
  `CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    provider TEXT,
    model TEXT,
    latency_ms INTEGER,
    failover_json TEXT,
    media_type TEXT,
    media_key TEXT,
    media_meta_json TEXT,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_messages_project ON messages(project_id, id ASC)`,
  `CREATE TABLE IF NOT EXISTS usage (
    day TEXT NOT NULL,
    provider_id TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 0,
    tokens_est INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, provider_id)
  )`,
  `CREATE TABLE IF NOT EXISTS cooldown (
    provider_id TEXT PRIMARY KEY,
    until_ts INTEGER NOT NULL,
    reason TEXT,
    fail_count INTEGER NOT NULL DEFAULT 1,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS rate_limits (
    bucket_key TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 0,
    reset_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS response_cache (
    cache_key TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    provider TEXT,
    model TEXT,
    hits INTEGER NOT NULL DEFAULT 0,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS request_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    day TEXT NOT NULL,
    user_id TEXT,
    endpoint TEXT NOT NULL,
    task_type TEXT,
    selected_provider TEXT,
    used_byok INTEGER NOT NULL DEFAULT 0,
    cache_hit INTEGER NOT NULL DEFAULT 0,
    attempts INTEGER NOT NULL DEFAULT 1,
    latency_ms INTEGER NOT NULL DEFAULT 0,
    status INTEGER NOT NULL DEFAULT 200,
    created_at INTEGER NOT NULL
  )`,
];

async function ensureD1Schema(d1) {
  if (!d1 || d1SchemaBootstrapped) return;
  try {
    if (typeof d1.batch === 'function') {
      await d1.batch(AUTO_SCHEMA_STATEMENTS.map((sql) => d1.prepare(sql)));
    } else {
      for (const sql of AUTO_SCHEMA_STATEMENTS) {
        await d1.prepare(sql).run();
      }
    }
    await d1.prepare("ALTER TABLE projects ADD COLUMN session_status TEXT NOT NULL DEFAULT 'active'").run().catch(() => {});
    d1SchemaBootstrapped = true;
  } catch {
    // Allow retry on subsequent invocation
  }
}

export const BYOK_PROVIDER_MAP = {
  google: 'GEMINI_KEY',
  groq: 'GROQ_KEY',
  nvidia: 'NVIDIA_KEY',
  openrouter: 'OPENROUTER_KEY',
  kilo: 'KILO_KEY',
  huggingface: 'HF_TOKEN',
};

export function createRepository(env) {
  const d1 = env?.DB && typeof env.DB.prepare === 'function' ? env.DB : null;
  const masterSecret = getMasterSigningSecret(env);

  return {
    isPersistent: Boolean(d1),

    async init() {
      if (d1) await ensureD1Schema(d1);
    },

    // ---------------- USERS & MULTI-TENANT ACCOUNTS ----------------

    async ensureOwnerAdmin(emailOverride = '') {
      const now = Date.now();
      const validOverride =
        emailOverride && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(emailOverride).trim())
          ? String(emailOverride).trim().toLowerCase()
          : '';
      const ownerRecord = {
        id: OWNER_USER_ID,
        email: validOverride || 'owner@free-ai-gateway.local',
        display_name: GATEWAY_CONFIG.author,
        password_hash: 'master-key-auth',
        role: 'admin',
        status: 'active',
        daily_text_limit: 999999,
        daily_image_limit: 9999,
        daily_video_limit: 999,
        created_at: now,
        last_login_at: now,
      };

      if (!d1) {
        if (!mem.users.has(OWNER_USER_ID)) {
          mem.users.set(OWNER_USER_ID, ownerRecord);
        } else if (validOverride) {
          mem.users.get(OWNER_USER_ID).email = validOverride;
        }
        return sanitizeUser(mem.users.get(OWNER_USER_ID));
      }
      const existing = await d1.prepare('SELECT * FROM users WHERE id = ?').bind(OWNER_USER_ID).first();
      if (existing) {
        if (validOverride && existing.email !== validOverride) {
          await d1.prepare('UPDATE users SET email = ? WHERE id = ?').bind(validOverride, OWNER_USER_ID).run().catch(() => {});
          existing.email = validOverride;
        }
        return sanitizeUser(existing);
      }
      await d1
        .prepare(
          `INSERT OR IGNORE INTO users
            (id, email, display_name, password_hash, role, status, daily_text_limit, daily_image_limit, daily_video_limit, created_at, last_login_at)
           VALUES (?, ?, ?, ?, 'admin', 'active', 999999, 9999, 999, ?, ?)`
        )
        .bind(ownerRecord.id, ownerRecord.email, ownerRecord.display_name, ownerRecord.password_hash, now, now)
        .run();
      return sanitizeUser(ownerRecord);
    },

    async hydrateSessionUser(claims) {
      if (!claims?.uid) return null;
      if (claims.uid === OWNER_USER_ID) {
        return this.ensureOwnerAdmin(claims.email || '');
      }
      const now = Date.now();
      const rec = {
        id: String(claims.uid),
        email: String(claims.email || 'user@free-ai-gateway.local'),
        display_name: String(claims.name || 'مستخدم'),
        password_hash: 'stateless-session',
        role: claims.role === 'admin' ? 'admin' : 'user',
        status: 'active',
        daily_text_limit: Number(claims.dtl || 60),
        daily_image_limit: Number(claims.dil || 5),
        daily_video_limit: Number(claims.dvl || 2),
        created_at: now,
        last_login_at: now,
      };
      if (!d1 && !mem.users.has(rec.id)) {
        mem.users.set(rec.id, rec);
      }
      return sanitizeUser(rec);
    },

    async createUser({ email, displayName, passwordHash, role = 'user' }) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanName = String(displayName || cleanEmail.split('@')[0] || 'مستخدم').trim().slice(0, 80);
      const now = Date.now();
      const user = {
        id: crypto.randomUUID(),
        email: cleanEmail,
        display_name: cleanName,
        password_hash: passwordHash,
        role: role === 'admin' ? 'admin' : 'user',
        status: 'active',
        daily_text_limit: role === 'admin' ? 999999 : 60,
        daily_image_limit: role === 'admin' ? 9999 : 5,
        daily_video_limit: role === 'admin' ? 999 : 2,
        created_at: now,
        last_login_at: now,
      };

      if (!d1) {
        for (const u of mem.users.values()) {
          if (u.email === cleanEmail) throw Object.assign(new Error('البريد الإلكتروني مسجّل مسبقاً.'), { status: 409 });
        }
        mem.users.set(user.id, user);
        return sanitizeUser(user);
      }

      const dup = await d1.prepare('SELECT id FROM users WHERE email = ?').bind(cleanEmail).first();
      if (dup) throw Object.assign(new Error('البريد الإلكتروني مسجّل مسبقاً.'), { status: 409 });

      await d1
        .prepare(
          `INSERT INTO users
            (id, email, display_name, password_hash, role, status, daily_text_limit, daily_image_limit, daily_video_limit, created_at, last_login_at)
           VALUES (?, ?, ?, ?, ?, 'active', ?, ?, ?, ?, ?)`
        )
        .bind(
          user.id,
          user.email,
          user.display_name,
          user.password_hash,
          user.role,
          user.daily_text_limit,
          user.daily_image_limit,
          user.daily_video_limit,
          now,
          now
        )
        .run();
      return sanitizeUser(user);
    },

    async findUserByEmail(email) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!d1) {
        for (const u of mem.users.values()) {
          if (u.email === cleanEmail) return { ...u };
        }
        return null;
      }
      return (await d1.prepare('SELECT * FROM users WHERE email = ?').bind(cleanEmail).first()) || null;
    },

    async findUserById(userId) {
      if (!d1) {
        const u = mem.users.get(userId);
        return u ? sanitizeUser(u) : null;
      }
      const row = await d1.prepare('SELECT * FROM users WHERE id = ?').bind(userId).first();
      return row ? sanitizeUser(row) : null;
    },

    async touchUserLogin(userId) {
      const now = Date.now();
      if (!d1) {
        const u = mem.users.get(userId);
        if (u) u.last_login_at = now;
        return;
      }
      await d1.prepare('UPDATE users SET last_login_at = ? WHERE id = ?').bind(now, userId).run().catch(() => {});
    },

    async updateUserProfile(userId, { displayName, email } = {}) {
      const cleanName = typeof displayName === 'string' && displayName.trim() ? displayName.trim().slice(0, 80) : null;
      const cleanEmail =
        typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
          ? email.trim().toLowerCase()
          : null;

      if (!d1) {
        let u = mem.users.get(userId);
        if (!u && userId === OWNER_USER_ID) {
          await this.ensureOwnerAdmin(cleanEmail || '');
          u = mem.users.get(OWNER_USER_ID);
        }
        if (!u) return null;
        if (cleanEmail && cleanEmail !== u.email) {
          for (const other of mem.users.values()) {
            if (other.id !== userId && other.email === cleanEmail) {
              throw Object.assign(new Error('البريد الإلكتروني مستخدم بالفعل لحساب آخر.'), { status: 409 });
            }
          }
          u.email = cleanEmail;
        }
        if (cleanName) u.display_name = cleanName;
        return sanitizeUser(u);
      }

      if (cleanEmail) {
        const dup = await d1.prepare('SELECT id FROM users WHERE email = ? AND id != ?').bind(cleanEmail, userId).first();
        if (dup) throw Object.assign(new Error('البريد الإلكتروني مستخدم بالفعل لحساب آخر.'), { status: 409 });
      }
      if (cleanName && cleanEmail) {
        await d1.prepare('UPDATE users SET display_name = ?, email = ? WHERE id = ?').bind(cleanName, cleanEmail, userId).run();
      } else if (cleanName) {
        await d1.prepare('UPDATE users SET display_name = ? WHERE id = ?').bind(cleanName, userId).run();
      } else if (cleanEmail) {
        await d1.prepare('UPDATE users SET email = ? WHERE id = ?').bind(cleanEmail, userId).run();
      }
      return this.findUserById(userId);
    },

    async updateUserPassword(userId, newPasswordHash) {
      if (!newPasswordHash) return false;
      if (!d1) {
        const u = mem.users.get(userId);
        if (!u) return false;
        u.password_hash = newPasswordHash;
        return true;
      }
      const res = await d1.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(newPasswordHash, userId).run();
      return Boolean(res?.meta?.changes ?? true);
    },

    // ---------------- SESSIONS (HttpOnly Cookies) ----------------

    async createSession(userOrId, { ip = '', userAgent = '', ttlMs = 3650 * 24 * 60 * 60 * 1000, persistent = true } = {}) {
      const userObj =
        typeof userOrId === 'object' && userOrId !== null
          ? userOrId
          : (await this.findUserById(userOrId)) || { id: String(userOrId), role: 'user' };
      const userId = userObj.id;
      const ttlSec = Math.max(300, Math.floor(ttlMs / 1000));
      const rawToken = await signSessionToken(userObj, masterSecret, ttlSec, persistent);
      const tokenHash = await sha256Hex(rawToken);
      const now = Date.now();
      const expiresAt = now + ttlMs;
      const id = crypto.randomUUID();

      if (!d1) {
        mem.sessions.set(tokenHash, { id, user_id: userId, token_hash: tokenHash, expires_at: expiresAt });
        return { rawToken, expiresAt };
      }

      await d1
        .prepare(
          'INSERT INTO sessions (id, user_id, token_hash, expires_at, ip, user_agent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
        )
        .bind(id, userId, tokenHash, expiresAt, String(ip).slice(0, 64), String(userAgent).slice(0, 200), now)
        .run();
      return { rawToken, expiresAt };
    },

    async findUserBySessionHash(tokenHash) {
      const now = Date.now();
      if (!d1) {
        const sess = mem.sessions.get(tokenHash);
        if (!sess || sess.expires_at <= now) {
          mem.sessions.delete(tokenHash);
          return null;
        }
        const u = mem.users.get(sess.user_id);
        return u ? sanitizeUser(u) : null;
      }
      const row = await d1
        .prepare(
          `SELECT u.* FROM sessions s
           JOIN users u ON u.id = s.user_id
           WHERE s.token_hash = ? AND s.expires_at > ?`
        )
        .bind(tokenHash, now)
        .first();
      return row ? sanitizeUser(row) : null;
    },

    async deleteSessionByHash(tokenHash) {
      if (!tokenHash) return;
      const now = Date.now();
      if (!d1) {
        mem.sessions.delete(tokenHash);
        mem.revokedSessions.add(tokenHash);
        return;
      }
      await Promise.all([
        d1.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(tokenHash).run().catch(() => {}),
        d1
          .prepare('INSERT OR IGNORE INTO revoked_sessions (token_hash, revoked_at) VALUES (?, ?)')
          .bind(tokenHash, now)
          .run()
          .catch(() => {}),
      ]);
    },

    async isSessionRevoked(tokenHash) {
      if (!tokenHash) return false;
      if (!d1) return mem.revokedSessions.has(tokenHash);
      try {
        const row = await d1.prepare('SELECT token_hash FROM revoked_sessions WHERE token_hash = ?').bind(tokenHash).first();
        return Boolean(row);
      } catch {
        return false;
      }
    },

    // ---------------- PERSONAL OPENAI API KEYS (fag_sk_*) ----------------

    async createUserApiKey(userId, name = 'مفتاح API شخصي') {
      const rawKey = randomToken(24, 'fag_sk_');
      const keyHash = await sha256Hex(rawKey);
      const keyPrefix = rawKey.slice(0, 14) + '••••';
      const id = crypto.randomUUID();
      const now = Date.now();
      const cleanName = String(name || 'مفتاح API شخصي').trim().slice(0, 64);

      if (!d1) {
        mem.apiKeys.set(keyHash, {
          id,
          user_id: userId,
          name: cleanName,
          key_hash: keyHash,
          key_prefix: keyPrefix,
          last_used_at: null,
          created_at: now,
        });
        return { id, name: cleanName, keyPrefix, rawKey, createdAt: now };
      }

      await d1
        .prepare(
          'INSERT INTO user_api_keys (id, user_id, name, key_hash, key_prefix, created_at) VALUES (?, ?, ?, ?, ?, ?)'
        )
        .bind(id, userId, cleanName, keyHash, keyPrefix, now)
        .run();
      return { id, name: cleanName, keyPrefix, rawKey, createdAt: now };
    },

    async listUserApiKeys(userId) {
      if (!d1) {
        return Array.from(mem.apiKeys.values())
          .filter((k) => k.user_id === userId)
          .map((k) => ({
            id: k.id,
            name: k.name,
            keyPrefix: k.key_prefix,
            lastUsedAt: k.last_used_at,
            createdAt: k.created_at,
          }));
      }
      const res = await d1
        .prepare(
          'SELECT id, name, key_prefix, last_used_at, created_at FROM user_api_keys WHERE user_id = ? ORDER BY created_at DESC'
        )
        .bind(userId)
        .all();
      return (res.results || []).map((k) => ({
        id: k.id,
        name: k.name,
        keyPrefix: k.key_prefix,
        lastUsedAt: k.last_used_at,
        createdAt: k.created_at,
      }));
    },

    async revokeUserApiKey(userId, keyId) {
      if (!d1) {
        for (const [hash, k] of mem.apiKeys.entries()) {
          if (k.id === keyId && k.user_id === userId) {
            mem.apiKeys.delete(hash);
            return true;
          }
        }
        return false;
      }
      await d1.prepare('DELETE FROM user_api_keys WHERE id = ? AND user_id = ?').bind(keyId, userId).run();
      return true;
    },

    async findUserByApiKeyHash(keyHash) {
      const now = Date.now();
      if (!d1) {
        const rec = mem.apiKeys.get(keyHash);
        if (!rec) return null;
        rec.last_used_at = now;
        const u = mem.users.get(rec.user_id);
        return u ? sanitizeUser(u) : null;
      }
      const row = await d1
        .prepare(
          `SELECT u.*, k.id AS key_id FROM user_api_keys k
           JOIN users u ON u.id = k.user_id
           WHERE k.key_hash = ?`
        )
        .bind(keyHash)
        .first();
      if (!row) return null;
      await d1.prepare('UPDATE user_api_keys SET last_used_at = ? WHERE id = ?').bind(now, row.key_id).run().catch(() => {});
      return sanitizeUser(row);
    },

    // ---------------- ENCRYPTED BYOK VAULT (AES-256-GCM) ----------------

    async setUserProviderKey(userId, provider, rawApiKey) {
      const p = String(provider || '').toLowerCase();
      if (!BYOK_PROVIDER_MAP[p]) {
        throw Object.assign(new Error(`Unsupported BYOK provider: ${provider}`), { status: 400 });
      }
      const cleanKey = String(rawApiKey || '').trim();
      if (cleanKey.length < 8) {
        throw Object.assign(new Error('API key appears too short.'), { status: 400 });
      }

      const encrypted = await encryptSecret(cleanKey, masterSecret);
      const hint = maskSecretHint(cleanKey);
      const now = Date.now();

      if (!d1) {
        mem.providerKeys.set(`${userId}:${p}`, { user_id: userId, provider: p, encrypted_key: encrypted, key_hint: hint, updated_at: now });
        return { provider: p, keyHint: hint, updatedAt: now };
      }

      await d1
        .prepare(
          `INSERT INTO user_provider_keys (user_id, provider, encrypted_key, key_hint, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(user_id, provider)
           DO UPDATE SET encrypted_key = excluded.encrypted_key,
                         key_hint = excluded.key_hint,
                         updated_at = excluded.updated_at`
        )
        .bind(userId, p, encrypted, hint, now)
        .run();
      return { provider: p, keyHint: hint, updatedAt: now };
    },

    async deleteUserProviderKey(userId, provider) {
      const p = String(provider || '').toLowerCase();
      if (!d1) {
        mem.providerKeys.delete(`${userId}:${p}`);
        return true;
      }
      await d1.prepare('DELETE FROM user_provider_keys WHERE user_id = ? AND provider = ?').bind(userId, p).run();
      return true;
    },

    async listUserProviderKeys(userId) {
      if (!d1) {
        const list = [];
        for (const rec of mem.providerKeys.values()) {
          if (rec.user_id === userId) {
            list.push({ provider: rec.provider, keyHint: rec.key_hint, updatedAt: rec.updated_at });
          }
        }
        return list;
      }
      const res = await d1
        .prepare('SELECT provider, key_hint, updated_at FROM user_provider_keys WHERE user_id = ?')
        .bind(userId)
        .all();
      return (res.results || []).map((r) => ({
        provider: r.provider,
        keyHint: r.key_hint,
        updatedAt: r.updated_at,
      }));
    },

    /**
     * Decrypts a user's personal BYOK keys and returns an overlay object ready to merge with env.
     */
    async getEffectiveUserEnv(userId) {
      const overrides = {};
      let hasByok = false;

      let rows = [];
      if (!d1) {
        for (const rec of mem.providerKeys.values()) {
          if (rec.user_id === userId) rows.push(rec);
        }
      } else {
        try {
          const res = await d1
            .prepare('SELECT provider, encrypted_key FROM user_provider_keys WHERE user_id = ?')
            .bind(userId)
            .all();
          rows = res.results || [];
        } catch {
          rows = [];
        }
      }

      for (const row of rows) {
        const envKeyName = BYOK_PROVIDER_MAP[row.provider];
        if (!envKeyName) continue;
        try {
          const decrypted = await decryptSecret(row.encrypted_key, masterSecret);
          if (decrypted) {
            overrides[envKeyName] = decrypted;
            hasByok = true;
          }
        } catch {
          // Ignore corrupted vault row safely
        }
      }

      return {
        effectiveEnv: { ...env, ...overrides },
        hasByok,
        byokProviders: Object.keys(overrides),
      };
    },

    // ---------------- PER-USER DAILY QUOTA ENFORCEMENT ----------------

    async getUserUsageToday(userId, day = getUtcDayString()) {
      if (!d1) {
        return (
          mem.userUsage.get(`${day}:${userId}`) || {
            textCount: 0,
            imageCount: 0,
            videoCount: 0,
            ttsCount: 0,
            tokensEst: 0,
          }
        );
      }
      const row = await d1
        .prepare('SELECT text_count, image_count, video_count, tts_count, tokens_est FROM user_usage WHERE day = ? AND user_id = ?')
        .bind(day, userId)
        .first();
      return {
        textCount: Number(row?.text_count || 0),
        imageCount: Number(row?.image_count || 0),
        videoCount: Number(row?.video_count || 0),
        ttsCount: Number(row?.tts_count || 0),
        tokensEst: Number(row?.tokens_est || 0),
      };
    },

    async checkUserQuota(user, kind = 'text', hasByok = false) {
      // Admin accounts or users bringing their own BYOK keys bypass shared platform quota caps
      if (user.role === 'admin' || (hasByok && kind === 'text')) {
        return { allowed: true };
      }
      const usage = await this.getUserUsageToday(user.id);
      if (kind === 'text' && usage.textCount >= user.dailyTextLimit) {
        return {
          allowed: false,
          message: `وصلت إلى حدك اليومي (${user.dailyTextLimit} رسالة). أضف مفاتيحك المجانية في قسم «مفاتيحي و BYOK» لفتح 26,000+ طلب يومياً بلا حدود!`,
        };
      }
      if (kind === 'image' && usage.imageCount >= user.dailyImageLimit) {
        return {
          allowed: false,
          message: `وصلت إلى حدك اليومي للصور (${user.dailyImageLimit} صور يومياً).`,
        };
      }
      if (kind === 'video' && usage.videoCount >= user.dailyVideoLimit) {
        return {
          allowed: false,
          message: `وصلت إلى حدك اليومي للفيديو (${user.dailyVideoLimit} مقاطع يومياً).`,
        };
      }
      return { allowed: true };
    },

    async incrementUserUsage(userId, kind = 'text', tokensEst = 0, day = getUtcDayString()) {
      const safeTok = Math.max(0, Math.round(Number(tokensEst) || 0));
      const incText = kind === 'text' ? 1 : 0;
      const incImg = kind === 'image' ? 1 : 0;
      const incVid = kind === 'video' ? 1 : 0;
      const incTts = kind === 'tts' ? 1 : 0;

      if (!d1) {
        const key = `${day}:${userId}`;
        const cur = mem.userUsage.get(key) || { textCount: 0, imageCount: 0, videoCount: 0, ttsCount: 0, tokensEst: 0 };
        cur.textCount += incText;
        cur.imageCount += incImg;
        cur.videoCount += incVid;
        cur.ttsCount += incTts;
        cur.tokensEst += safeTok;
        mem.userUsage.set(key, cur);
        return;
      }
      try {
        await d1
          .prepare(
            `INSERT INTO user_usage (day, user_id, text_count, image_count, video_count, tts_count, tokens_est)
             VALUES (?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(day, user_id)
             DO UPDATE SET text_count = text_count + excluded.text_count,
                           image_count = image_count + excluded.image_count,
                           video_count = video_count + excluded.video_count,
                           tts_count = tts_count + excluded.tts_count,
                           tokens_est = tokens_est + excluded.tokens_est`
          )
          .bind(day, userId, incText, incImg, incVid, incTts, safeTok)
          .run();
      } catch {
        // ignore
      }
    },

    // ---------------- GLOBAL DISTRIBUTED RATE LIMITING (D1) ----------------

    async checkDistributedRateLimit(bucketKey, maxCount, windowMs) {
      const now = Date.now();
      const nextReset = now + windowMs;

      if (!d1) {
        const cur = mem.rateLimits.get(bucketKey);
        if (!cur || cur.resetAt <= now) {
          mem.rateLimits.set(bucketKey, { count: 1, resetAt: nextReset });
          return { allowed: true, remaining: maxCount - 1, retryAfterSec: 0 };
        }
        if (cur.count >= maxCount) {
          return { allowed: false, remaining: 0, retryAfterSec: Math.max(1, Math.ceil((cur.resetAt - now) / 1000)) };
        }
        cur.count += 1;
        return { allowed: true, remaining: maxCount - cur.count, retryAfterSec: 0 };
      }

      try {
        const row = await d1
          .prepare('SELECT count, reset_at FROM rate_limits WHERE bucket_key = ?')
          .bind(bucketKey)
          .first();
        if (!row || Number(row.reset_at) <= now) {
          await d1
            .prepare(
              `INSERT INTO rate_limits (bucket_key, count, reset_at) VALUES (?, 1, ?)
               ON CONFLICT(bucket_key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`
            )
            .bind(bucketKey, nextReset)
            .run();
          return { allowed: true, remaining: maxCount - 1, retryAfterSec: 0 };
        }
        const curCount = Number(row.count || 0);
        if (curCount >= maxCount) {
          return {
            allowed: false,
            remaining: 0,
            retryAfterSec: Math.max(1, Math.ceil((Number(row.reset_at) - now) / 1000)),
          };
        }
        await d1
          .prepare('UPDATE rate_limits SET count = count + 1 WHERE bucket_key = ?')
          .bind(bucketKey)
          .run();
        return { allowed: true, remaining: maxCount - (curCount + 1), retryAfterSec: 0 };
      } catch {
        return { allowed: true, remaining: maxCount, retryAfterSec: 0 };
      }
    },

    // ---------------- SMART RESPONSE CACHE ----------------

    async getCachedResponse(cacheKey) {
      const now = Date.now();
      if (!d1) {
        const item = mem.cache.get(cacheKey);
        if (!item || item.expiresAt <= now) {
          mem.cache.delete(cacheKey);
          return null;
        }
        item.hits += 1;
        return { ...item };
      }
      try {
        const row = await d1
          .prepare('SELECT content, provider, model, hits, expires_at FROM response_cache WHERE cache_key = ? AND expires_at > ?')
          .bind(cacheKey, now)
          .first();
        if (!row) return null;
        await d1.prepare('UPDATE response_cache SET hits = hits + 1 WHERE cache_key = ?').bind(cacheKey).run().catch(() => {});
        return {
          content: row.content,
          provider: row.provider,
          model: row.model,
          hits: Number(row.hits || 0) + 1,
        };
      } catch {
        return null;
      }
    },

    async setCachedResponse(cacheKey, { content, provider, model }, ttlMs = 6 * 60 * 60 * 1000) {
      const now = Date.now();
      const expiresAt = now + ttlMs;
      if (!d1) {
        mem.cache.set(cacheKey, { content, provider, model, hits: 0, expiresAt, createdAt: now });
        return;
      }
      try {
        await d1
          .prepare(
            `INSERT INTO response_cache (cache_key, content, provider, model, hits, expires_at, created_at)
             VALUES (?, ?, ?, ?, 0, ?, ?)
             ON CONFLICT(cache_key)
             DO UPDATE SET content = excluded.content, provider = excluded.provider, model = excluded.model, expires_at = excluded.expires_at`
          )
          .bind(cacheKey, content, provider, model, expiresAt, now)
          .run();
      } catch {
        // best-effort cache
      }
    },

    // ---------------- GLOBAL PROVIDER USAGE & COOLDOWNS ----------------

    async getUsageMap(day = getUtcDayString()) {
      const map = new Map();
      if (!d1) {
        for (const [key, val] of mem.usage.entries()) {
          if (key.startsWith(`${day}:`)) map.set(key.slice(day.length + 1), { ...val });
        }
        return map;
      }
      try {
        const res = await d1.prepare('SELECT provider_id, count, tokens_est FROM usage WHERE day = ?').bind(day).all();
        for (const row of res.results || []) {
          map.set(row.provider_id, { count: Number(row.count || 0), tokensEst: Number(row.tokens_est || 0) });
        }
      } catch {}
      return map;
    },

    async incrementUsage(providerId, tokensEst = 0, day = getUtcDayString()) {
      const safeTokens = Math.max(0, Math.round(Number(tokensEst) || 0));
      if (!d1) {
        const key = `${day}:${providerId}`;
        const cur = mem.usage.get(key) || { count: 0, tokensEst: 0 };
        cur.count += 1;
        cur.tokensEst += safeTokens;
        mem.usage.set(key, cur);
        return;
      }
      try {
        await d1
          .prepare(
            `INSERT INTO usage (day, provider_id, count, tokens_est) VALUES (?, ?, 1, ?)
             ON CONFLICT(day, provider_id)
             DO UPDATE SET count = count + 1, tokens_est = tokens_est + excluded.tokens_est`
          )
          .bind(day, providerId, safeTokens)
          .run();
      } catch {}
    },

    async getCooldownMap(nowMs = Date.now()) {
      const map = new Map();
      if (!d1) {
        for (const [id, entry] of mem.cooldown.entries()) {
          if (entry.untilTs > nowMs) map.set(id, { ...entry });
          else mem.cooldown.delete(id);
        }
        return map;
      }
      try {
        const res = await d1
          .prepare('SELECT provider_id, until_ts, reason, fail_count FROM cooldown WHERE until_ts > ?')
          .bind(nowMs)
          .all();
        for (const row of res.results || []) {
          map.set(row.provider_id, {
            untilTs: Number(row.until_ts),
            reason: row.reason || 'Rate limited',
            failCount: Number(row.fail_count || 1),
          });
        }
      } catch {}
      return map;
    },

    async recordFailure(providerId, { status = 0, reason = 'Error', isDailyExhausted = false } = {}) {
      const nowMs = Date.now();
      let prevFailCount = 0;
      if (!d1) {
        const prev = mem.cooldown.get(providerId);
        prevFailCount = prev && prev.untilTs > nowMs - 600000 ? prev.failCount : 0;
      } else {
        try {
          const row = await d1.prepare('SELECT fail_count, updated_at FROM cooldown WHERE provider_id = ?').bind(providerId).first();
          if (row && Number(row.updated_at) > nowMs - 600000) prevFailCount = Number(row.fail_count || 0);
        } catch {}
      }

      const failCount = prevFailCount + 1;
      let untilTs;
      if (isDailyExhausted) untilTs = getNextUtcMidnightMs(nowMs);
      else if (status === 401 || status === 403) untilTs = nowMs + 30 * 60 * 1000;
      else if (status === 429) untilTs = nowMs + Math.min(10 * 60 * 1000, 90 * 1000 * failCount);
      else untilTs = nowMs + Math.min(5 * 60 * 1000, 45 * 1000 * failCount);

      const shortReason = String(reason || 'Failed').slice(0, 180);
      if (!d1) {
        mem.cooldown.set(providerId, { untilTs, reason: shortReason, failCount, updatedAt: nowMs });
        return untilTs;
      }
      try {
        await d1
          .prepare(
            `INSERT INTO cooldown (provider_id, until_ts, reason, fail_count, updated_at)
             VALUES (?, ?, ?, ?, ?)
             ON CONFLICT(provider_id)
             DO UPDATE SET until_ts = excluded.until_ts, reason = excluded.reason, fail_count = excluded.fail_count, updated_at = excluded.updated_at`
          )
          .bind(providerId, untilTs, shortReason, failCount, nowMs)
          .run();
      } catch {}
      return untilTs;
    },

    async clearCooldown(providerId) {
      if (!d1) {
        mem.cooldown.delete(providerId);
        return;
      }
      await d1.prepare('DELETE FROM cooldown WHERE provider_id = ?').bind(providerId).run().catch(() => {});
    },

    async clearAllCooldowns() {
      if (!d1) {
        mem.cooldown.clear();
        return;
      }
      await d1.prepare('DELETE FROM cooldown').run().catch(() => {});
    },

    // ---------------- STRICTLY TENANT-ISOLATED PROJECTS & MESSAGES ----------------

    async listProjects(userId, limit = 80) {
      if (!d1) {
        return Array.from(mem.projects.values())
          .filter((p) => p.user_id === userId)
          .map((p) => ({ ...p, session_status: p.session_status === 'done' ? 'done' : 'active' }))
          .sort((a, b) => b.updated_at - a.updated_at)
          .slice(0, limit);
      }
      try {
        const res = await d1
          .prepare(
            `SELECT p.id, p.user_id, p.title, p.system_prompt, p.session_status, p.created_at, p.updated_at,
                    (SELECT COUNT(*) FROM messages m WHERE m.project_id = p.id) AS message_count
             FROM projects p
             WHERE p.user_id = ?
             ORDER BY p.updated_at DESC
             LIMIT ?`
          )
          .bind(userId, limit)
          .all();
        return (res.results || []).map((p) => ({
          ...p,
          session_status: p.session_status === 'done' ? 'done' : 'active',
        }));
      } catch {
        return [];
      }
    },

    async getProject(id, userId) {
      if (!d1) {
        const p = mem.projects.get(id);
        return p && p.user_id === userId
          ? { ...p, session_status: p.session_status === 'done' ? 'done' : 'active' }
          : null;
      }
      try {
        const row = await d1
          .prepare(
            'SELECT id, user_id, title, system_prompt, session_status, created_at, updated_at FROM projects WHERE id = ? AND user_id = ?'
          )
          .bind(id, userId)
          .first();
        return row ? { ...row, session_status: row.session_status === 'done' ? 'done' : 'active' } : null;
      } catch {
        return null;
      }
    },

    async createProject(userId, { id, title = 'محادثة جديدة', systemPrompt = '', sessionStatus = 'active' } = {}) {
      const projectId = id && /^[A-Za-z0-9_-]{6,64}$/.test(String(id)) ? String(id) : crypto.randomUUID();
      const now = Date.now();
      const cleanTitle = String(title || 'محادثة جديدة').trim().slice(0, 120);
      const cleanStatus = sessionStatus === 'done' ? 'done' : 'active';
      const record = {
        id: projectId,
        user_id: userId,
        title: cleanTitle,
        system_prompt: String(systemPrompt || '').slice(0, 4000),
        session_status: cleanStatus,
        created_at: now,
        updated_at: now,
        message_count: 0,
      };
      if (!d1) {
        mem.projects.set(projectId, record);
        if (!mem.messages.has(projectId)) mem.messages.set(projectId, []);
        return record;
      }
      await d1
        .prepare(
          'INSERT INTO projects (id, user_id, title, system_prompt, session_status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
        )
        .bind(record.id, userId, record.title, record.system_prompt, record.session_status, now, now)
        .run();
      return record;
    },

    async updateProject(id, userId, { title, systemPrompt, sessionStatus }) {
      const now = Date.now();
      const existing = await this.getProject(id, userId);
      if (!existing) return null;
      const nextTitle = title !== undefined ? String(title).trim().slice(0, 120) || existing.title : existing.title;
      const nextSys = systemPrompt !== undefined ? String(systemPrompt).slice(0, 4000) : existing.system_prompt || '';
      const nextStatus =
        sessionStatus !== undefined
          ? sessionStatus === 'done'
            ? 'done'
            : 'active'
          : existing.session_status === 'done'
          ? 'done'
          : 'active';
      if (!d1) {
        const updated = {
          ...existing,
          title: nextTitle,
          system_prompt: nextSys,
          session_status: nextStatus,
          updated_at: now,
        };
        mem.projects.set(id, updated);
        return updated;
      }
      await d1
        .prepare(
          'UPDATE projects SET title = ?, system_prompt = ?, session_status = ?, updated_at = ? WHERE id = ? AND user_id = ?'
        )
        .bind(nextTitle, nextSys, nextStatus, now, id, userId)
        .run();
      return {
        ...existing,
        title: nextTitle,
        system_prompt: nextSys,
        session_status: nextStatus,
        updated_at: now,
      };
    },

    async restoreProjectSession(userId, { id, title, systemPrompt, sessionStatus, messages = [] } = {}) {
      if (!id || !/^[A-Za-z0-9_-]{6,64}$/.test(String(id))) return null;
      let existing = await this.getProject(id, userId);
      if (!existing) {
        // Guard against cross-user ID collisions in shared store
        if (!d1 && mem.projects.has(id) && mem.projects.get(id).user_id !== userId) return null;
        if (d1) {
          const other = await d1.prepare('SELECT user_id FROM projects WHERE id = ?').bind(id).first();
          if (other && other.user_id !== userId) return null;
        }
        existing = await this.createProject(userId, {
          id,
          title: title || 'محادثة مستعادة',
          systemPrompt: systemPrompt || '',
          sessionStatus: sessionStatus === 'done' ? 'done' : 'active',
        });
      }
      const currentMsgs = await this.listMessages(id, userId, 5);
      if (currentMsgs.length === 0 && Array.isArray(messages) && messages.length > 0) {
        for (const m of messages.slice(-24)) {
          if (!m || (m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string') continue;
          await this.addMessage({
            projectId: id,
            userId,
            role: m.role,
            content: m.content.slice(0, 32000),
            model: m.model ? String(m.model).slice(0, 64) : null,
            failover: m.failover && typeof m.failover === 'object' ? m.failover : null,
          });
        }
      }
      return this.getProject(id, userId);
    },

    async deleteProject(id, userId) {
      const existing = await this.getProject(id, userId);
      if (!existing) return false;
      if (!d1) {
        mem.projects.delete(id);
        mem.messages.delete(id);
        return true;
      }
      await d1.prepare('DELETE FROM messages WHERE project_id = ? AND user_id = ?').bind(id, userId).run();
      await d1.prepare('DELETE FROM projects WHERE id = ? AND user_id = ?').bind(id, userId).run();
      return true;
    },

    // ---------------- LIVE CLOUD PUBLISHED APPS (/app/:id) ----------------

    async createPublishedApp(userId, { id, projectId = null, title = 'تطبيق سحابي حي', htmlCode = '' } = {}) {
      const cleanHtml = String(htmlCode || '').trim();
      if (cleanHtml.length < 20 || cleanHtml.length > 600000) {
        throw Object.assign(new Error('HTML app payload must be between 20B and 600KB.'), { status: 400 });
      }
      const appId =
        id && /^[a-z0-9-]{6,40}$/.test(String(id))
          ? String(id)
          : 'app-' + crypto.randomUUID().replace(/-/g, '').slice(0, 14);
      const cleanTitle = String(title || 'تطبيق سحابي حي').trim().slice(0, 120);
      const now = Date.now();
      const rec = {
        id: appId,
        user_id: userId,
        project_id: projectId ? String(projectId).slice(0, 64) : null,
        title: cleanTitle,
        html_code: cleanHtml,
        created_at: now,
        updated_at: now,
      };
      if (!d1) {
        const prev = mem.publishedApps.get(appId);
        if (prev && prev.user_id !== userId) {
          throw Object.assign(new Error('Forbidden app ID collision.'), { status: 403 });
        }
        mem.publishedApps.set(appId, rec);
        return { id: appId, title: cleanTitle, projectId: rec.project_id, createdAt: now };
      }
      const existing = await d1.prepare('SELECT user_id FROM published_apps WHERE id = ?').bind(appId).first();
      if (existing && existing.user_id !== userId) {
        throw Object.assign(new Error('Forbidden app ID collision.'), { status: 403 });
      }
      await d1
        .prepare(
          `INSERT INTO published_apps (id, user_id, project_id, title, html_code, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET title = excluded.title, html_code = excluded.html_code, updated_at = excluded.updated_at`
        )
        .bind(appId, userId, rec.project_id, cleanTitle, cleanHtml, now, now)
        .run();
      return { id: appId, title: cleanTitle, projectId: rec.project_id, createdAt: now };
    },

    async getPublishedApp(appId) {
      const cleanId = String(appId || '').trim();
      if (!cleanId) return null;
      if (!d1) {
        const rec = mem.publishedApps.get(cleanId);
        return rec ? { ...rec } : null;
      }
      try {
        return (await d1.prepare('SELECT * FROM published_apps WHERE id = ?').bind(cleanId).first()) || null;
      } catch {
        return null;
      }
    },

    async listUserPublishedApps(userId, limit = 40) {
      if (!d1) {
        return Array.from(mem.publishedApps.values())
          .filter((a) => a.user_id === userId)
          .sort((a, b) => b.updated_at - a.updated_at)
          .slice(0, limit)
          .map((a) => ({ id: a.id, title: a.title, projectId: a.project_id, updatedAt: a.updated_at }));
      }
      const res = await d1
        .prepare('SELECT id, title, project_id, updated_at FROM published_apps WHERE user_id = ? ORDER BY updated_at DESC LIMIT ?')
        .bind(userId, limit)
        .all();
      return (res.results || []).map((a) => ({
        id: a.id,
        title: a.title,
        projectId: a.project_id,
        updatedAt: a.updated_at,
      }));
    },

    async deletePublishedApp(appId, userId) {
      const existing = await this.getPublishedApp(appId);
      if (!existing) return { deleted: false, status: 404 };
      if (existing.user_id !== userId) return { deleted: false, status: 403 };
      if (!d1) {
        mem.publishedApps.delete(appId);
        return { deleted: true, status: 200 };
      }
      await d1.prepare('DELETE FROM published_apps WHERE id = ? AND user_id = ?').bind(appId, userId).run();
      return { deleted: true, status: 200 };
    },

    async listMessages(projectId, userId, limit = 150) {
      const existing = await this.getProject(projectId, userId);
      if (!existing) return [];
      if (!d1) {
        return (mem.messages.get(projectId) || []).slice(-limit);
      }
      try {
        const res = await d1
          .prepare(
            `SELECT id, project_id, user_id, role, content, provider, model, latency_ms,
                    failover_json, media_type, media_key, media_meta_json, created_at
             FROM messages
             WHERE project_id = ? AND user_id = ?
             ORDER BY id ASC
             LIMIT ?`
          )
          .bind(projectId, userId, limit)
          .all();
        return (res.results || []).map(hydrateMessageRow);
      } catch {
        return [];
      }
    },

    async addMessage({
      projectId,
      userId,
      role,
      content,
      provider = null,
      model = null,
      latencyMs = null,
      failover = null,
      mediaType = null,
      mediaKey = null,
      mediaMeta = null,
    }) {
      const now = Date.now();
      const failoverJson = failover ? JSON.stringify(failover) : null;
      const mediaMetaJson = mediaMeta ? JSON.stringify(mediaMeta) : null;

      if (!d1) {
        const list = mem.messages.get(projectId) || [];
        const msg = hydrateMessageRow({
          id: mem.nextMsgId++,
          project_id: projectId,
          user_id: userId,
          role,
          content,
          provider,
          model,
          latency_ms: latencyMs,
          failover_json: failoverJson,
          media_type: mediaType,
          media_key: mediaKey,
          media_meta_json: mediaMetaJson,
          created_at: now,
        });
        list.push(msg);
        mem.messages.set(projectId, list);
        const proj = mem.projects.get(projectId);
        if (proj) {
          proj.updated_at = now;
          proj.message_count = list.length;
        }
        return msg;
      }

      const insertRes = await d1
        .prepare(
          `INSERT INTO messages
            (project_id, user_id, role, content, provider, model, latency_ms, failover_json, media_type, media_key, media_meta_json, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(projectId, userId, role, content, provider, model, latencyMs, failoverJson, mediaType, mediaKey, mediaMetaJson, now)
        .run();

      await d1.prepare('UPDATE projects SET updated_at = ? WHERE id = ? AND user_id = ?').bind(now, projectId, userId).run();

      return hydrateMessageRow({
        id: insertRes?.meta?.last_row_id || now,
        project_id: projectId,
        user_id: userId,
        role,
        content,
        provider,
        model,
        latency_ms: latencyMs,
        failover_json: failoverJson,
        media_type: mediaType,
        media_key: mediaKey,
        media_meta_json: mediaMetaJson,
        created_at: now,
      });
    },

    async getContextMessages(projectId, userId) {
      const all = await this.listMessages(projectId, userId, 120);
      const recent = all.slice(-GATEWAY_CONFIG.maxContextMessages);
      const selected = [];
      let totalChars = 0;

      for (let i = recent.length - 1; i >= 0; i--) {
        const m = recent[i];
        const text = String(m.content || '');
        if (totalChars + text.length > GATEWAY_CONFIG.maxContextChars && selected.length > 0) break;
        selected.unshift({ role: m.role, content: text });
        totalChars += text.length;
      }
      return selected;
    },

    async deleteLastAssistantMessage(projectId, userId) {
      if (!d1) {
        const list = mem.messages.get(projectId) || [];
        if (list.length > 0 && list[list.length - 1].role === 'assistant') {
          list.pop();
          return true;
        }
        return false;
      }
      const last = await d1
        .prepare('SELECT id, role FROM messages WHERE project_id = ? AND user_id = ? ORDER BY id DESC LIMIT 1')
        .bind(projectId, userId)
        .first();
      if (last && last.role === 'assistant') {
        await d1.prepare('DELETE FROM messages WHERE id = ?').bind(last.id).run();
        return true;
      }
      return false;
    },

    // ---------------- ADMIN DASHBOARD & ANALYTICS ----------------

    async listUsersAdmin(limit = 100) {
      const day = getUtcDayString();
      if (!d1) {
        return Array.from(mem.users.values())
          .sort((a, b) => b.created_at - a.created_at)
          .slice(0, limit)
          .map((u) => {
            const uu = mem.userUsage.get(`${day}:${u.id}`) || { textCount: 0, imageCount: 0, videoCount: 0, tokensEst: 0 };
            return { ...sanitizeUser(u), todayUsage: uu };
          });
      }
      const res = await d1
        .prepare(
          `SELECT u.*, COALESCE(uu.text_count, 0) AS u_text, COALESCE(uu.image_count, 0) AS u_image,
                  COALESCE(uu.video_count, 0) AS u_video, COALESCE(uu.tokens_est, 0) AS u_tokens
           FROM users u
           LEFT JOIN user_usage uu ON uu.user_id = u.id AND uu.day = ?
           ORDER BY u.created_at DESC
           LIMIT ?`
        )
        .bind(day, limit)
        .all();
      return (res.results || []).map((r) => ({
        ...sanitizeUser(r),
        todayUsage: {
          textCount: Number(r.u_text || 0),
          imageCount: Number(r.u_image || 0),
          videoCount: Number(r.u_video || 0),
          tokensEst: Number(r.u_tokens || 0),
        },
      }));
    },

    async updateUserAdmin(targetUserId, patch = {}) {
      const fields = {};
      if (patch.status && ['active', 'suspended'].includes(patch.status)) fields.status = patch.status;
      if (patch.role && ['admin', 'user'].includes(patch.role)) fields.role = patch.role;
      if (Number.isFinite(Number(patch.dailyTextLimit))) fields.daily_text_limit = Math.max(0, Number(patch.dailyTextLimit));
      if (Number.isFinite(Number(patch.dailyImageLimit))) fields.daily_image_limit = Math.max(0, Number(patch.dailyImageLimit));
      if (Number.isFinite(Number(patch.dailyVideoLimit))) fields.daily_video_limit = Math.max(0, Number(patch.dailyVideoLimit));

      if (!d1) {
        const u = mem.users.get(targetUserId);
        if (!u) return null;
        Object.assign(u, fields);
        return sanitizeUser(u);
      }

      const existing = await d1.prepare('SELECT * FROM users WHERE id = ?').bind(targetUserId).first();
      if (!existing) return null;
      const merged = { ...existing, ...fields };
      await d1
        .prepare(
          `UPDATE users SET status = ?, role = ?, daily_text_limit = ?, daily_image_limit = ?, daily_video_limit = ? WHERE id = ?`
        )
        .bind(merged.status, merged.role, merged.daily_text_limit, merged.daily_image_limit, merged.daily_video_limit, targetUserId)
        .run();
      return sanitizeUser(merged);
    },

    async getDailyAnalytics(day = getUtcDayString()) {
      const usageMap = await this.getUsageMap(day);
      let totalRequests = 0;
      let totalTokens = 0;
      for (const u of usageMap.values()) {
        totalRequests += u.count;
        totalTokens += u.tokensEst;
      }
      const estimatedUsdSaved = Number(((totalTokens / 1_000_000) * 3.0).toFixed(3));
      let avgLatencyMs = 0;
      let cacheHits = 0;
      let totalUsers = d1 ? 0 : mem.users.size;

      if (!d1) {
        for (const c of mem.cache.values()) cacheHits += c.hits;
      } else {
        try {
          const [latRow, userRow, cacheRow] = await Promise.all([
            d1.prepare('SELECT AVG(latency_ms) AS avg_ms FROM request_logs WHERE day = ? AND status = 200').bind(day).first(),
            d1.prepare('SELECT COUNT(*) AS cnt FROM users').first(),
            d1.prepare('SELECT SUM(hits) AS h FROM response_cache').first(),
          ]);
          avgLatencyMs = Math.round(Number(latRow?.avg_ms || 0));
          totalUsers = Number(userRow?.cnt || 0);
          cacheHits = Number(cacheRow?.h || 0);
        } catch {}
      }
      return { totalRequests, totalTokens, estimatedUsdSaved, avgLatencyMs, totalUsers, cacheHits };
    },

    async logRequest({ userId = null, endpoint, taskType, selectedProvider, usedByok = false, cacheHit = false, attempts = 1, latencyMs = 0, status = 200 }) {
      if (!d1) {
        mem.logs.push({ day: getUtcDayString(), userId, endpoint, taskType, selectedProvider, usedByok, cacheHit, attempts, latencyMs, status, createdAt: Date.now() });
        return;
      }
      try {
        await d1
          .prepare(
            `INSERT INTO request_logs (day, user_id, endpoint, task_type, selected_provider, used_byok, cache_hit, attempts, latency_ms, status, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(
            getUtcDayString(),
            userId,
            endpoint,
            taskType || 'chat',
            selectedProvider || null,
            usedByok ? 1 : 0,
            cacheHit ? 1 : 0,
            attempts || 1,
            latencyMs || 0,
            status || 200,
            Date.now()
          )
          .run();
      } catch {}
    },
  };
}

function sanitizeUser(u) {
  return {
    id: u.id,
    email: u.email,
    displayName: u.display_name,
    role: u.role,
    status: u.status,
    dailyTextLimit: Number(u.daily_text_limit ?? 60),
    dailyImageLimit: Number(u.daily_image_limit ?? 5),
    dailyVideoLimit: Number(u.daily_video_limit ?? 2),
    createdAt: Number(u.created_at || 0),
    lastLoginAt: Number(u.last_login_at || 0),
  };
}

function hydrateMessageRow(row) {
  let failover = null;
  let mediaMeta = null;
  try {
    if (row.failover_json) failover = JSON.parse(row.failover_json);
  } catch {}
  try {
    if (row.media_meta_json) mediaMeta = JSON.parse(row.media_meta_json);
  } catch {}
  return {
    id: row.id,
    projectId: row.project_id,
    userId: row.user_id,
    role: row.role,
    content: row.content,
    provider: row.provider,
    model: row.model,
    latencyMs: row.latency_ms,
    failover,
    mediaType: row.media_type,
    mediaKey: row.media_key,
    mediaMeta,
    createdAt: row.created_at,
  };
}
