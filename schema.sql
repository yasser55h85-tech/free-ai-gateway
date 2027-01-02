-- Free AI Gateway v2.0 — Enterprise Multi-Tenant Cloudflare D1 (SQLite) Schema
-- Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
-- Copy & paste into Cloudflare Dashboard -> D1 -> Console -> Execute
-- Or run: npx wrangler d1 execute free-ai-db --remote --file=./schema.sql
-- Note: The Worker also self-bootstraps these tables automatically on first run.

-- 1. Users (Multi-Tenant Accounts with Role & Per-User Daily Quotas)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
  daily_text_limit INTEGER NOT NULL DEFAULT 60,
  daily_image_limit INTEGER NOT NULL DEFAULT 5,
  daily_video_limit INTEGER NOT NULL DEFAULT 2,
  created_at INTEGER NOT NULL,
  last_login_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- 2. Sessions (HttpOnly Secure Cookie Sessions — hashed SHA-256)
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at INTEGER NOT NULL,
  ip TEXT,
  user_agent TEXT,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

CREATE TABLE IF NOT EXISTS revoked_sessions (
  token_hash TEXT PRIMARY KEY,
  revoked_at INTEGER NOT NULL
);

-- 3. Personal OpenAI-Compatible API Keys (fag_sk_... per user — hashed SHA-256)
CREATE TABLE IF NOT EXISTS user_api_keys (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  key_hash TEXT NOT NULL UNIQUE,
  key_prefix TEXT NOT NULL,
  last_used_at INTEGER,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_user_api_keys_hash ON user_api_keys(key_hash);
CREATE INDEX IF NOT EXISTS idx_user_api_keys_user ON user_api_keys(user_id);

-- 4. Encrypted BYOK Vault (AES-256-GCM encrypted per-user provider API keys)
CREATE TABLE IF NOT EXISTS user_provider_keys (
  user_id TEXT NOT NULL,
  provider TEXT NOT NULL,
  encrypted_key TEXT NOT NULL,
  key_hint TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, provider),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 5. Per-User Daily Quota Usage Ledger
CREATE TABLE IF NOT EXISTS user_usage (
  day TEXT NOT NULL,
  user_id TEXT NOT NULL,
  text_count INTEGER NOT NULL DEFAULT 0,
  image_count INTEGER NOT NULL DEFAULT 0,
  video_count INTEGER NOT NULL DEFAULT 0,
  tts_count INTEGER NOT NULL DEFAULT 0,
  tokens_est INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, user_id)
);

-- 6. Projects & Multi-Session Task Isolation (Strictly isolated per user_id)
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  system_prompt TEXT DEFAULT '',
  session_status TEXT NOT NULL DEFAULT 'active' CHECK (session_status IN ('active', 'done')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_projects_user_updated ON projects(user_id, updated_at DESC);

-- 6b. Live Cloud Hosted Apps (/app/:id — Strictly isolated per user_id)
CREATE TABLE IF NOT EXISTS published_apps (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  project_id TEXT,
  title TEXT NOT NULL,
  html_code TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_published_apps_user ON published_apps(user_id, updated_at DESC);

-- 7. Messages (Strictly isolated per project_id + user_id)
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('system', 'user', 'assistant')),
  content TEXT NOT NULL,
  provider TEXT,
  model TEXT,
  latency_ms INTEGER,
  failover_json TEXT,
  media_type TEXT,
  media_key TEXT,
  media_meta_json TEXT,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_messages_project ON messages(project_id, id ASC);

-- 8. Global Provider Daily Usage Ledger
CREATE TABLE IF NOT EXISTS usage (
  day TEXT NOT NULL,
  provider_id TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  tokens_est INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, provider_id)
);

-- 9. Provider Circuit-Breaker Cooldowns
CREATE TABLE IF NOT EXISTS cooldown (
  provider_id TEXT PRIMARY KEY,
  until_ts INTEGER NOT NULL,
  reason TEXT,
  fail_count INTEGER NOT NULL DEFAULT 1,
  updated_at INTEGER NOT NULL
);

-- 10. Global Distributed Rate-Limiting Buckets (Shared across all Cloudflare PoPs)
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  reset_at INTEGER NOT NULL
);

-- 11. Smart Response Cache (Accelerates repeated queries & preserves free-tier quota)
CREATE TABLE IF NOT EXISTS response_cache (
  cache_key TEXT PRIMARY KEY,
  content TEXT NOT NULL,
  provider TEXT,
  model TEXT,
  hits INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_cache_expires ON response_cache(expires_at);

-- 12. Request Telemetry Log (Auditable Multi-Tenant Observability)
CREATE TABLE IF NOT EXISTS request_logs (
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
);

CREATE INDEX IF NOT EXISTS idx_request_logs_day ON request_logs(day, created_at DESC);
