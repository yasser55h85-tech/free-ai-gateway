/**
 * Bilingual (Arabic + English) Task Classifier & Model Ranking Engine
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 * Classifies incoming prompts into: image | video | code | document | chat
 * Extracts Arabic text overlay hints for FLUX images & voiceover hints for LTX-Video.
 * Dynamically ranks available text models by task affinity, quota headroom,
 * and circuit-breaker cooldown status.
 */

import { TEXT_MODELS, getTextModelById } from '../config/models.js';
import { isWithinRpmLimit } from './rpm.js';

const VIDEO_PATTERNS = [
  /(?:اعمل|اصنع|ول[ّ]?د|سوي|سويلي|انشئ|أنشئ|اريد|أريد|بدي|ابغى|أبغى|اعطني|أعطني)\s*(?:لي\s*)?(?:مقطع\s*)?فيديو/i,
  /فيديو\s+(?:عن|لـ|ل|قصير|متحرك|مع\s*تعليق|بتعليق)/i,
  /\b(?:generate|create|make|render)\s+(?:a\s+)?(?:short\s+)?video\b/i,
  /\btext[- ]to[- ]video\b/i,
];

const IMAGE_PATTERNS = [
  /(?:ارسم|اصنع|ول[ّ]?د|صم[ّ]?م|اعمل|سوي|سويلي|سولي|أنشئ|انشئ|اعطني|أعطني|عطني|اريد|أريد|بدي|ابغى|أبغى|جهز|جهّز|طلع|أظهر|اظهر|وريني|أرني|ارني)\s*(?:لي\s*)?(?:صورة|صور|لوغو|لوجو|شعار|بوستر|تصميم|رسمة|رسم|غلاف|خارطة|خريطة|مخطط\s*بصري|انفوجرافيك|إنفوجرافيك|خلفية|أيقونة|ايقونة|لوحة|إعلان|اعلان|بوست|بطاقة)/i,
  /(?:أين|اين|وين)\s*(?:هي\s*)?(?:صورة|الصورة|الخارطة|الخريطة|التصميم|الشعار|الرسمة)/i,
  /^(?:صورة|خارطة|خريطة|شعار|بوستر|لوغو|لوجو)\s+(?:ل|لـ|عن|توضح|تظهر|احترافية|عالية)/i,
  /\b(?:generate|create|draw|design|render|paint|make|show\s+me)\s+(?:an?\s+)?(?:image|picture|photo|logo|illustration|poster|artwork|map|infographic|wallpaper|icon|banner)\b/i,
  /\b(?:where\s+is\s+the\s+(?:image|map|picture)|flux|text[- ]to[- ]image)\b/i,
];

const LIVE_WEB_PATTERNS = [
  /(?:اليوم|الآن|الان|حالياً|حاليا|آخر\s*أخبار|اخر\s*اخبار|أحدث|احدث|سعر\s*(?:الذهب|الدولار|البيتكوين|النفط)|طقس|درجة\s*الحرارة|نتيجة\s*مباراة|ترتيب\s*الدوري|2026|2027)/i,
  /(?:ابحث\s*(?:لي\s*)?(?:في|عن|على)\s*(?:الإنترنت|الانترنت|الويب|جوجل|غوغل))/i,
  /\b(?:latest|today|current\s+price|breaking\s+news|weather\s+in|search\s+the\s+web|2026|2027)\b/i,
];

const DOCUMENT_PATTERNS = [
  /(?:سيرة\s*ذاتية|السيرة\s*الذاتية|سي\s*في|cv\b|resume\b)/i,
  /(?:تقرير\s*(?:رسمي|علمي|احترافي|pdf)|خطاب\s*رسمي|عقد\s*عمل|عرض\s*سعر|فاتورة|خطة\s*عمل\s*pdf)/i,
  /\b(?:export\s+pdf|printable\s+report|formal\s+letter|invoice\s+template)\b/i,
];

const CODE_PATTERNS = [
  /(?:اكتب|اعمل|برمج|طو[ّ]?ر|ابني|أنشئ|انشئ|صل[ّ]?ح|صح[ّ]?ح|صم[ّ]?م).*(?:كود|صفحة\s*html|تطبيق|موقع|آلة\s*حاسبة|الة\s*حاسبة|لعبة|دالة|سكريبت|سكربت|واجهة|برنامج|لوحة\s*تحكم|خارطة\s*تفاعلية|خريطة\s*تفاعلية|رسم\s*بياني\s*تفاعلي|api|sql|python|javascript|typescript|react|css|html|node|rust|go)/i,
  /```/,
  /\b(?:function|class|const|let|var|import|export|SELECT|CREATE TABLE|def |async def|<!DOCTYPE|<html|<script)\b/i,
  /\b(?:html|css|javascript|typescript|python|react|nextjs|vue|sql|algorithm|debug|refactor|calculator|landing page|dashboard|regex|docker|kubernetes)\b/i,
];

const VOICEOVER_PATTERNS = [
  /(?:تعليق\s*صوتي|بتعليق\s*صوتي|مع\s*صوت|بصوت\s*عربي|سرد\s*صوتي|نطق|اقرأ|معلق\s*صوتي)/i,
  /\b(?:voiceover|voice\s*over|narration|narrated|with\s+audio|arabic\s+voice|tts)\b/i,
];

export function needsLiveWebSearch(promptText = '') {
  return LIVE_WEB_PATTERNS.some((rx) => rx.test(String(promptText || '')));
}

/**
 * Classifies user intent from prompt text (unless explicitly overridden by UI mode).
 */
export function classifyIntent(promptText = '', forcedMode = 'auto') {
  const text = String(promptText || '').trim();
  const mode = String(forcedMode || 'auto').toLowerCase();

  if (mode === 'image') {
    return {
      intent: 'image',
      overlayText: extractArabicOverlayText(text),
      wantsVoiceover: false,
      autoWebSearch: false,
    };
  }
  if (mode === 'video') {
    return {
      intent: 'video',
      overlayText: null,
      wantsVoiceover: detectVoiceoverRequest(text),
      autoWebSearch: false,
    };
  }
  if (mode === 'code') {
    return { intent: 'code', overlayText: null, wantsVoiceover: false, autoWebSearch: false };
  }
  if (mode === 'document') {
    return { intent: 'document', overlayText: null, wantsVoiceover: false, autoWebSearch: false };
  }
  if (mode === 'chat') {
    return { intent: 'chat', overlayText: null, wantsVoiceover: false, autoWebSearch: needsLiveWebSearch(text) };
  }

  // Auto-detection order: video -> interactive code -> image -> document -> chat
  if (VIDEO_PATTERNS.some((rx) => rx.test(text))) {
    return {
      intent: 'video',
      overlayText: null,
      wantsVoiceover: detectVoiceoverRequest(text),
      autoWebSearch: false,
    };
  }
  if (IMAGE_PATTERNS.some((rx) => rx.test(text)) && !/(?:تفاعلية|html|كود|برمج|موقع)/i.test(text)) {
    return {
      intent: 'image',
      overlayText: extractArabicOverlayText(text),
      wantsVoiceover: false,
      autoWebSearch: false,
    };
  }
  if (DOCUMENT_PATTERNS.some((rx) => rx.test(text))) {
    return { intent: 'document', overlayText: null, wantsVoiceover: false, autoWebSearch: false };
  }
  if (CODE_PATTERNS.some((rx) => rx.test(text))) {
    return { intent: 'code', overlayText: null, wantsVoiceover: false, autoWebSearch: false };
  }
  return { intent: 'chat', overlayText: null, wantsVoiceover: false, autoWebSearch: needsLiveWebSearch(text) };
}

export function detectVoiceoverRequest(text) {
  return VOICEOVER_PATTERNS.some((rx) => rx.test(String(text || '')));
}

/**
 * Extracts explicit Arabic text the user wants overlaid on a generated image/logo,
 * e.g. `شعار مقهى باسم "نجمة"` or `مكتوب عليه نجمة`.
 */
export function extractArabicOverlayText(text) {
  const src = String(text || '');
  const patterns = [
    /(?:باسم|اسمه|اسمها|مكتوب\s*(?:عليه|عليها|فيها|فيه)?|اكتب\s*(?:عليه|عليها|فيها|فيه)?|بعنوان|شعار\s*مكتوب)\s*[«"“']([^»"”'\n]{1,60})[»"”']/,
    /(?:باسم|اسمه|اسمها|مكتوب\s*(?:عليه|عليها|فيها|فيه)?|اكتب\s*(?:عليه|عليها|فيها|فيه)?)\s+([\u0600-\u06FF0-9\s]{2,36}?)(?:[،,.!?\n]|$)/,
    /[«"“]([\u0600-\u06FF][\u0600-\u06FF0-9\s]{1,40})[»"”]/,
  ];
  for (const rx of patterns) {
    const m = src.match(rx);
    if (m && m[1]) {
      const cleaned = m[1].trim();
      if (cleaned.length >= 2 && /[\u0600-\u06FF]/.test(cleaned)) {
        return cleaned;
      }
    }
  }
  return null;
}

/**
 * Checks whether a model's required credentials/binding are present in Worker env.
 */
export function isModelConfigured(model, env) {
  if (model.provider === 'cloudflare') {
    return Boolean(env?.AI && typeof env.AI.run === 'function');
  }
  if (!model.secretEnv) return true;
  const val = env?.[model.secretEnv];
  return typeof val === 'string' && val.trim().length > 0;
}

/**
 * Builds an ordered list of candidate models for a text completion request.
 * Supports:
 *  - Manual mode (explicit modelId): puts requested model first, plus optional failover tail
 *  - Auto mode: ranks configured, non-exhausted, non-cooled-down models by task score & quota health
 */
export function buildCandidateChain({
  env,
  taskType = 'chat',
  requestedModel = 'auto',
  usageMap = new Map(),
  cooldownMap = new Map(),
  allowFallbackOnManual = true,
  hasImageAttachment = false,
  nowMs = Date.now(),
}) {
  const normalizedTask = ['chat', 'code', 'document'].includes(taskType) ? taskType : 'chat';

  const evaluated = TEXT_MODELS.map((model) => {
    const configured = isModelConfigured(model, env);
    const used = usageMap.get(model.id)?.count || 0;
    const remaining = Math.max(0, model.dailyLimit - used);
    const cooldown = cooldownMap.get(model.id);
    const inCooldown = Boolean(cooldown && cooldown.untilTs > nowMs);
    const exhausted = remaining <= 0;
    const rpmOk = isWithinRpmLimit(model.id, model.rpmLimit, nowMs);

    const affinity = model.strengths?.[normalizedTask] ?? 80;
    const quotaRatio = model.dailyLimit > 0 ? remaining / model.dailyLimit : 0;
    // Slight bonus for healthy daily headroom so high-quota models absorb steady load
    const headroomBonus = Math.min(8, Math.log10(Math.max(10, remaining)) * 2);
    // Strongly prioritize vision-capable models when user attached an image
    const visionBonus = hasImageAttachment ? (model.supportsVision ? 50 : -40) : 0;
    // Deprioritize models at their 60s RPM ceiling so requests spill cleanly before 429
    const rpmPenalty = rpmOk ? 0 : -25;
    const score = affinity + headroomBonus + quotaRatio * 4 + visionBonus + rpmPenalty;

    return {
      model,
      configured,
      used,
      remaining,
      inCooldown,
      rpmOk,
      cooldownUntil: cooldown?.untilTs || null,
      cooldownReason: cooldown?.reason || null,
      exhausted,
      score,
    };
  });

  // Explicit manual model selection
  if (requestedModel && requestedModel !== 'auto') {
    const explicit = getTextModelById(requestedModel);
    if (explicit) {
      const explicitEntry = evaluated.find((e) => e.model.id === explicit.id);
      const rest = evaluated
        .filter((e) => e.model.id !== explicit.id && e.configured && !e.exhausted && !e.inCooldown)
        .sort((a, b) => b.score - a.score)
        .map((e) => e.model);

      if (explicitEntry && explicitEntry.configured) {
        return allowFallbackOnManual ? [explicit, ...rest] : [explicit];
      }
      // If requested model isn't configured, fall back cleanly if permitted
      return allowFallbackOnManual ? rest : [];
    }
  }

  // Primary eligible candidates: configured, not exhausted, not in cooldown
  const primary = evaluated
    .filter((e) => e.configured && !e.exhausted && !e.inCooldown)
    .sort((a, b) => b.score - a.score)
    .map((e) => e.model);

  if (primary.length > 0) {
    return primary;
  }

  // Emergency fallback: if every configured model is currently cooled down, try the ones whose cooldown expires soonest
  const emergency = evaluated
    .filter((e) => e.configured && !e.exhausted)
    .sort((a, b) => (a.cooldownUntil || 0) - (b.cooldownUntil || 0))
    .map((e) => e.model);

  return emergency;
}
