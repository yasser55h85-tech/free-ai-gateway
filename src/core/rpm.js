/**
 * ============================================================================
 * SLIDING-WINDOW RPM GUARD & AUTH BRUTE-FORCE PROTECTOR
 * ============================================================================
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 *
 * 1. Proactive RPM Guard: Tracks per-model request timestamps over a 60-second
 *    sliding window inside the Worker isolate so high-burst workloads smoothly
 *    spill over to the next healthy provider BEFORE triggering upstream 429s.
 * 2. Auth Brute-Force Limiter: Tracks consecutive invalid GATEWAY_KEY attempts
 *    per client IP and enforces temporary lockouts against credential stuffing.
 */

const modelTimestamps = new Map(); // modelId -> number[]
const authFailures = new Map(); // ip -> { count, lockedUntil }

const WINDOW_MS = 60_000;
const AUTH_MAX_FAILURES = 10;
const AUTH_LOCKOUT_MS = 5 * 60_000;

export function isWithinRpmLimit(modelId, rpmLimit, nowMs = Date.now()) {
  if (!rpmLimit || rpmLimit <= 0) return true;
  const list = pruneOld(modelTimestamps.get(modelId), nowMs);
  modelTimestamps.set(modelId, list);
  // Keep 1-request safety headroom for strict 10-40 RPM free tiers
  const effectiveCap = rpmLimit > 5 ? rpmLimit - 1 : rpmLimit;
  return list.length < effectiveCap;
}

export function recordRpmUsage(modelId, nowMs = Date.now()) {
  const list = pruneOld(modelTimestamps.get(modelId), nowMs);
  list.push(nowMs);
  modelTimestamps.set(modelId, list);
}

export function getCurrentRpmCount(modelId, nowMs = Date.now()) {
  const list = pruneOld(modelTimestamps.get(modelId), nowMs);
  modelTimestamps.set(modelId, list);
  return list.length;
}

export function resetRpmWindows() {
  modelTimestamps.clear();
}

function pruneOld(arr, nowMs) {
  if (!arr || arr.length === 0) return [];
  const cutoff = nowMs - WINDOW_MS;
  let i = 0;
  while (i < arr.length && arr[i] < cutoff) i++;
  return i === 0 ? arr : arr.slice(i);
}

// ---------------- AUTH BRUTE-FORCE GUARD ----------------

export function getClientIp(request) {
  return (
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

export function checkAuthLockout(ip, nowMs = Date.now()) {
  if (!ip || ip === 'unknown') return { locked: false };
  const rec = authFailures.get(ip);
  if (!rec) return { locked: false };
  if (rec.lockedUntil && rec.lockedUntil > nowMs) {
    return {
      locked: true,
      retryAfterSec: Math.ceil((rec.lockedUntil - nowMs) / 1000),
    };
  }
  if (rec.lockedUntil && rec.lockedUntil <= nowMs) {
    authFailures.delete(ip);
  }
  return { locked: false };
}

export function recordAuthFailure(ip, nowMs = Date.now()) {
  if (!ip || ip === 'unknown') return;
  const rec = authFailures.get(ip) || { count: 0, lockedUntil: 0 };
  rec.count += 1;
  if (rec.count >= AUTH_MAX_FAILURES) {
    rec.lockedUntil = nowMs + AUTH_LOCKOUT_MS;
  }
  authFailures.set(ip, rec);
}

export function clearAuthFailures(ip) {
  if (ip) authFailures.delete(ip);
}
