// Free AI Gateway v2.0 - Single-File Cloudflare Worker Bundle
// Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
// Bindings: DB (D1), AI (Workers AI), MEDIA (R2)
// Secrets:  GATEWAY_KEY, ENCRYPTION_KEY, GEMINI_KEY, GROQ_KEY, OPENROUTER_KEY, NVIDIA_KEY

var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/config/models.js
var GATEWAY_CONFIG = {
  brandName: "Free AI Gateway",
  brandSubtitle: "الواجهة الفضائية ثلاثية الأبعاد وائتلاف النماذج · v7.0",
  author: "Yasser Abbas Haroon",
  copyright: "© 2026 Yasser Abbas Haroon — جميع الحقوق محفوظة",
  version: "7.0.0",
  defaultTimeoutMs: 28e3,
  maxContextMessages: 24,
  maxContextChars: 56e3,
  maxRequestBytes: 8 * 1024 * 1024,
  // 8 MB to support high-res compressed photos & multi-file docs
  defaultTemperature: 0.7,
  defaultMaxTokens: 6144
};
var TEXT_MODELS = [
  // ---- External High-Quota Free Providers (Activated via Secrets or BYOK) ----
  {
    id: "gemma-4-31b",
    label: "Gemma 4 31B",
    provider: "google",
    providerLabel: "Google AI",
    apiModel: "gemma-4-31b-it",
    endpoint: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    secretEnv: "GEMINI_KEY",
    dailyLimit: 14400,
    rpmLimit: 30,
    timeoutMs: 24e3,
    supportsVision: true,
    supportsReasoning: true,
    supportsSystemRole: false,
    strengths: { chat: 96, code: 88, document: 94 },
    arabicScore: 95,
    notes: "14,400 طلب/يوم مجاناً · رؤية بصرية وتحليل عربي عالي الدقة"
  },
  {
    id: "gemini-2.5-flash",
    label: "Gemini 2.5 Flash",
    provider: "google",
    providerLabel: "Google AI",
    apiModel: "gemini-2.5-flash",
    endpoint: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    secretEnv: "GEMINI_KEY",
    dailyLimit: 250,
    rpmLimit: 10,
    timeoutMs: 26e3,
    supportsVision: true,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 98, code: 95, document: 98 },
    arabicScore: 98,
    notes: "دقة متقدمة للوثائق العربية والبرمجة والرؤية البصرية"
  },
  {
    id: "gemini-2.5-flash-lite",
    label: "Gemini 2.5 Flash-Lite",
    provider: "google",
    providerLabel: "Google AI",
    apiModel: "gemini-2.5-flash-lite",
    endpoint: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    secretEnv: "GEMINI_KEY",
    dailyLimit: 500,
    rpmLimit: 15,
    timeoutMs: 2e4,
    supportsVision: true,
    supportsReasoning: false,
    supportsSystemRole: true,
    strengths: { chat: 90, code: 86, document: 92 },
    arabicScore: 95,
    notes: "استجابة سريعة بالعربية مع دعم تحليل الصور"
  },
  {
    id: "gpt-oss-120b",
    label: "GPT-OSS 120B (Groq)",
    provider: "groq",
    providerLabel: "Groq LPU",
    apiModel: "openai/gpt-oss-120b",
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    secretEnv: "GROQ_KEY",
    dailyLimit: 1e3,
    rpmLimit: 30,
    timeoutMs: 18e3,
    supportsVision: false,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 97, code: 96, document: 95 },
    arabicScore: 95,
    notes: "استدلال 120B بسرعة فائقة عبر معالجات Groq LPU"
  },
  {
    id: "nemotron-3-ultra",
    label: "Nemotron 3 Ultra 550B",
    provider: "nvidia",
    providerLabel: "NVIDIA NIM",
    apiModel: "nvidia/nemotron-3-ultra-550b-a55b",
    endpoint: "https://integrate.api.nvidia.com/v1/chat/completions",
    secretEnv: "NVIDIA_KEY",
    dailyLimit: 4e3,
    rpmLimit: 40,
    timeoutMs: 28e3,
    supportsVision: false,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 93, code: 98, document: 92 },
    arabicScore: 88,
    notes: "نموذج 550B للبرمجة والهندسة المعقدة (40 طلب/دقيقة)"
  },
  {
    id: "qwen-coder-32b-nvidia",
    label: "Qwen 2.5 Coder 32B",
    provider: "nvidia",
    providerLabel: "NVIDIA NIM",
    apiModel: "qwen/qwen2.5-coder-32b-instruct",
    endpoint: "https://integrate.api.nvidia.com/v1/chat/completions",
    secretEnv: "NVIDIA_KEY",
    dailyLimit: 2e3,
    rpmLimit: 40,
    timeoutMs: 22e3,
    supportsVision: false,
    supportsReasoning: false,
    supportsSystemRole: true,
    strengths: { chat: 80, code: 96, document: 84 },
    arabicScore: 84,
    notes: "متخصص في كتابة وتصحيح الأكواد بدقة عالية"
  },
  {
    id: "llama-3.3-70b-groq",
    label: "Llama 3.3 70B (Groq)",
    provider: "groq",
    providerLabel: "Groq LPU",
    apiModel: "llama-3.3-70b-versatile",
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    secretEnv: "GROQ_KEY",
    dailyLimit: 1e3,
    rpmLimit: 30,
    timeoutMs: 16e3,
    supportsVision: false,
    supportsReasoning: false,
    supportsSystemRole: true,
    strengths: { chat: 91, code: 87, document: 90 },
    arabicScore: 90,
    notes: "استجابة فورية للمحادثات العربية اليومية"
  },
  {
    id: "openrouter-free-auto",
    label: "OpenRouter Free Auto",
    provider: "openrouter",
    providerLabel: "OpenRouter",
    apiModel: "openrouter/free",
    endpoint: "https://openrouter.ai/api/v1/chat/completions",
    secretEnv: "OPENROUTER_KEY",
    dailyLimit: 50,
    rpmLimit: 20,
    timeoutMs: 24e3,
    supportsVision: true,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 89, code: 92, document: 88 },
    arabicScore: 88,
    notes: "توجيه تلقائي لنماذج OpenRouter المجانية المتاحة"
  },
  {
    id: "gemma-4-31b-openrouter",
    label: "Gemma 4 31B (OR)",
    provider: "openrouter",
    providerLabel: "OpenRouter",
    apiModel: "google/gemma-4-31b-it:free",
    endpoint: "https://openrouter.ai/api/v1/chat/completions",
    secretEnv: "OPENROUTER_KEY",
    dailyLimit: 50,
    rpmLimit: 20,
    timeoutMs: 24e3,
    supportsVision: true,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 88, code: 86, document: 89 },
    arabicScore: 92,
    notes: "مسار احتياطي لـ Gemma 4 عبر OpenRouter"
  },
  {
    id: "kilo-auto",
    label: "Kilo Auto",
    provider: "kilo",
    providerLabel: "Kilo",
    apiModel: "kilo/auto",
    endpoint: "https://api.kilo.ai/api/gateway/chat/completions",
    secretEnv: "KILO_KEY",
    dailyLimit: 4e3,
    rpmLimit: 30,
    timeoutMs: 24e3,
    supportsVision: true,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 91, code: 94, document: 90 },
    arabicScore: 89,
    notes: "بوابة إضافية اختيارية للبرمجة عبر KILO_KEY"
  },
  // ---- Built-in 2026/2027 Cloudflare Workers AI Frontier Fleet (Zero API Keys Required!) ----
  {
    id: "cf-gemma-4-26b",
    label: "Gemma 4 26B Vision",
    provider: "cloudflare",
    providerLabel: "Cloudflare AI",
    apiModel: "@cf/google/gemma-4-26b-a4b-it",
    secretEnv: null,
    dailyLimit: 1500,
    rpmLimit: 60,
    timeoutMs: 28e3,
    supportsVision: true,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 95, code: 92, document: 95 },
    arabicScore: 96,
    notes: "Gemma 4 26B MoE · رؤية بصرية أصلية + سياق 256K + عربية ممتازة"
  },
  {
    id: "cf-qwen-3.8-27b",
    label: "Qwen 3.8 27B Vision",
    provider: "cloudflare",
    providerLabel: "Cloudflare AI",
    apiModel: "@cf/qwen/qwen3.8-27b",
    secretEnv: null,
    dailyLimit: 1500,
    rpmLimit: 60,
    timeoutMs: 28e3,
    supportsVision: true,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 94, code: 96, document: 93 },
    arabicScore: 93,
    notes: "Qwen 3.8 27B · تفكير عميق + رؤية بصرية + سياق 262K للبرمجة"
  },
  {
    id: "cf-gpt-oss-120b",
    label: "GPT-OSS 120B (CF)",
    provider: "cloudflare",
    providerLabel: "Cloudflare AI",
    apiModel: "@cf/openai/gpt-oss-120b",
    secretEnv: null,
    dailyLimit: 1e3,
    rpmLimit: 60,
    timeoutMs: 28e3,
    supportsVision: false,
    supportsReasoning: true,
    supportsSystemRole: true,
    strengths: { chat: 95, code: 97, document: 94 },
    arabicScore: 94,
    notes: "OpenAI GPT-OSS 120B · استدلال متقدم وبرمجة احترافية مدمجة"
  },
  {
    id: "cf-llama-4-scout",
    label: "Llama 4 Scout 109B",
    provider: "cloudflare",
    providerLabel: "Cloudflare AI",
    apiModel: "@cf/meta/llama-4-scout-17b-16e-instruct",
    secretEnv: null,
    dailyLimit: 1500,
    rpmLimit: 60,
    timeoutMs: 26e3,
    supportsVision: true,
    supportsReasoning: false,
    supportsSystemRole: true,
    strengths: { chat: 93, code: 90, document: 92 },
    arabicScore: 91,
    notes: "Meta Llama 4 Scout MoE · رؤية بصرية أصلية وسياق 131K"
  },
  {
    id: "cf-glm-4.7-flash",
    label: "GLM 4.7 Flash",
    provider: "cloudflare",
    providerLabel: "Cloudflare AI",
    apiModel: "@cf/zai-org/glm-4.7-flash",
    secretEnv: null,
    dailyLimit: 1500,
    rpmLimit: 60,
    timeoutMs: 22e3,
    supportsVision: false,
    supportsReasoning: false,
    supportsSystemRole: true,
    strengths: { chat: 91, code: 90, document: 90 },
    arabicScore: 91,
    notes: "نموذج متعدد اللغات سريع جداً للاستجابات الفورية"
  },
  {
    id: "cf-llama-3.3-70b",
    label: "Llama 3.3 70B Fast",
    provider: "cloudflare",
    providerLabel: "Cloudflare AI",
    apiModel: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    secretEnv: null,
    dailyLimit: 1500,
    rpmLimit: 60,
    timeoutMs: 24e3,
    supportsVision: false,
    supportsReasoning: false,
    supportsSystemRole: true,
    strengths: { chat: 88, code: 85, document: 87 },
    arabicScore: 88,
    notes: "نموذج احتياطي سريع ومستقر داخل Cloudflare"
  },
  {
    id: "cf-qwen-coder-32b",
    label: "Qwen 2.5 Coder 32B",
    provider: "cloudflare",
    providerLabel: "Cloudflare AI",
    apiModel: "@cf/qwen/qwen2.5-coder-32b-instruct",
    secretEnv: null,
    dailyLimit: 1500,
    rpmLimit: 60,
    timeoutMs: 24e3,
    supportsVision: false,
    supportsReasoning: false,
    supportsSystemRole: true,
    strengths: { chat: 78, code: 92, document: 80 },
    arabicScore: 82,
    notes: "نموذج برمجة احتياطي متخصص داخل Workers AI"
  }
];
var IMAGE_ENGINES = [
  {
    id: "flux-1-schnell",
    label: "FLUX.1 Schnell (12B)",
    apiModel: "@cf/black-forest-labs/flux-1-schnell",
    provider: "cloudflare",
    mode: "flux",
    notes: "أسرع محرك صور واقعية وتصاميم فنية (1-8 خطوات)"
  },
  {
    id: "leonardo-lucid",
    label: "Leonardo Lucid Origin HD",
    apiModel: "@cf/leonardo/lucid-origin",
    provider: "cloudflare",
    mode: "leonardo-json",
    notes: "تصميم جرافيك حاد وإخراج Full-HD بأبعاد مخصصة"
  },
  {
    id: "leonardo-phoenix",
    label: "Leonardo Phoenix 1.0",
    apiModel: "@cf/leonardo/phoenix-1.0",
    provider: "cloudflare",
    mode: "leonardo-stream",
    notes: "التزام دقيق بالتفاصيل والنصوص مع خيارات Negative Prompt"
  }
];
var IMAGE_STYLE_PRESETS = {
  auto: { label: "تلقائي ذكي", suffix: "ultra-detailed, sharp focus, balanced studio lighting, masterwork composition" },
  photo: { label: "واقعي سينمائي", suffix: "photorealistic, 85mm lens, natural cinematic lighting, shallow depth of field, high dynamic range, ultra crisp details" },
  logo: { label: "شعار وهوية بصرية", suffix: "minimalist modern vector brand logo design, clean geometric symmetry, centered emblem, crisp edges, flat professional presentation" },
  render3d: { label: "ثلاثي الأبعاد 3D", suffix: "3D octane render, volumetric studio lighting, smooth physically based materials, ultra sharp 8k product visualization" },
  arch: { label: "تصميم معماري", suffix: "contemporary architectural photography, golden hour sunlight, glass and natural stone, ultra crisp wide angle perspective" },
  art: { label: "لوحة فنية", suffix: "fine art digital painting, rich brushwork, dramatic lighting, museum gallery composition" }
};
var IMAGE_ASPECT_RATIOS = {
  "1:1": { width: 1024, height: 1024, label: "مربع 1:1" },
  "16:9": { width: 1120, height: 640, label: "عريض 16:9" },
  "9:16": { width: 640, height: 1120, label: "طولي 9:16" },
  "4:3": { width: 1024, height: 768, label: "قياسي 4:3" }
};
var AGENT_PERSONAS = [
  {
    id: "general",
    label: "المساعد الشامل",
    shortDesc: "تحليل وإجابة متوازنة في كل المجالات",
    prompt: "أنت مساعد ذكاء اصطناعي خبير ومتعدد التخصصات. قدّم إجابات دقيقة، منظّمة، وعملية بلغة عربية فصحى سلسة (أو بلغة المستخدم)، وتجنّب الحشو والعموميات."
  },
  {
    id: "architect",
    label: "مهندس برمجيات",
    shortDesc: "بناء تطبيقات كاملة وكود نظيف قابل للتشغيل",
    prompt: "أنت مهندس برمجيات ومعماري أنظمة خبير. اكتب كوداً نظيفاً وآمناً ومختبراً وقابلاً للتشغيل مباشرةً دون اختصارات. عند طلب صفحة ويب أو تطبيق تفاعلي أو لوحة تحكم، قدّم ملف HTML مستقلاً كاملاً داخل كتلة ```html ... ``` بتصميم متقن ودعم RTL عند العربية."
  },
  {
    id: "researcher",
    label: "باحث ومحلل علمي",
    shortDesc: "بحث معمّق، جداول مقارنة، واستشهاد بالمصادر",
    prompt: "أنت باحث علمي ومحلل استراتيجي دقيق. اعتمد المنهجية العلمية، قدّم جداول مقارنة واضحة وأرقاماً موثّقة، واذكر المصادر بوضوح عند توفر نتائج بحث الويب، وفرّق بين الحقائق المؤكدة والفرضيات."
  },
  {
    id: "designer",
    label: "مدير إبداعي ومصمم",
    shortDesc: "هويات بصرية، إعلانات، وكتابة محتوى",
    prompt: "أنت مدير إبداعي وخبير تصميم وهويات بصرية. ساعد المستخدم في صياغة الأفكار البصرية، العلامات التجارية، نصوص الإعلانات المؤثرة، وتصاميم UI/UX الاحترافية."
  },
  {
    id: "security",
    label: "خبير أمن سيبراني",
    shortDesc: "تدقيق الكود، حماية التطبيقات، وتحليل الثغرات",
    prompt: "أنت مهندس أمن سيبراني دفاعي (Defensive Security Auditor). حلّل الكود والبنية المعمارية لاكتشاف ثغرات OWASP وXSS وSQLi وضعف التوثيق، وقدّم إصلاحات عملية دقيقة."
  },
  {
    id: "translator",
    label: "مترجم محترف",
    shortDesc: "ترجمة دقيقة بين العربية والإنجليزية واللغات الحية",
    prompt: "أنت مترجم لغوي وتقني محترف. قدّم ترجمة طبيعية دقيقة تحافظ على المعنى والمصطلحات التخصصية دون حرفية جامدة."
  }
];
var MEDIA_MODELS = {
  image: {
    id: "flux-1-schnell",
    label: "FLUX.1 & Leonardo Studio",
    provider: "cloudflare",
    providerLabel: "Cloudflare AI",
    apiModel: "@cf/black-forest-labs/flux-1-schnell",
    dailyLimit: 120,
    category: "image",
    notes: "توليد صور بـ 3 محركات (FLUX.1 / Lucid HD / Phoenix) + نص عربي نقي"
  },
  video: {
    id: "ltx-video",
    label: "LTX-Video Distilled",
    provider: "huggingface",
    providerLabel: "Hugging Face",
    spaceUrl: "https://lightricks-ltx-video-distilled.hf.space",
    dailyLimit: 30,
    category: "video",
    notes: "توليد فيديو قصير مع دعم التعليق الصوتي العربي"
  },
  tts: {
    id: "gemini-tts",
    label: "Gemini Arabic TTS",
    provider: "google",
    providerLabel: "Google AI",
    apiModel: "gemini-2.5-flash-preview-tts",
    fallbackModel: "gemini-2.5-flash-tts",
    secretEnv: "GEMINI_KEY",
    defaultVoice: "Aoede",
    dailyLimit: 100,
    category: "audio",
    notes: "تعليق صوتي عربي طبيعي (يتطلب GEMINI_KEY)"
  }
};
function getTextModelById(id) {
  return TEXT_MODELS.find((m) => m.id === id || m.apiModel === id) || null;
}
__name(getTextModelById, "getTextModelById");
function getPersonaById(id) {
  return AGENT_PERSONAS.find((p) => p.id === id) || AGENT_PERSONAS[0];
}
__name(getPersonaById, "getPersonaById");
function getTotalDailyTextQuota() {
  return TEXT_MODELS.reduce((sum, m) => sum + (m.dailyLimit || 0), 0);
}
__name(getTotalDailyTextQuota, "getTotalDailyTextQuota");

// src/core/rpm.js
var modelTimestamps = /* @__PURE__ */ new Map();
var authFailures = /* @__PURE__ */ new Map();
var WINDOW_MS = 6e4;
var AUTH_MAX_FAILURES = 10;
var AUTH_LOCKOUT_MS = 5 * 6e4;
function isWithinRpmLimit(modelId, rpmLimit, nowMs = Date.now()) {
  if (!rpmLimit || rpmLimit <= 0) return true;
  const list = pruneOld(modelTimestamps.get(modelId), nowMs);
  modelTimestamps.set(modelId, list);
  const effectiveCap = rpmLimit > 5 ? rpmLimit - 1 : rpmLimit;
  return list.length < effectiveCap;
}
__name(isWithinRpmLimit, "isWithinRpmLimit");
function recordRpmUsage(modelId, nowMs = Date.now()) {
  const list = pruneOld(modelTimestamps.get(modelId), nowMs);
  list.push(nowMs);
  modelTimestamps.set(modelId, list);
}
__name(recordRpmUsage, "recordRpmUsage");
function getCurrentRpmCount(modelId, nowMs = Date.now()) {
  const list = pruneOld(modelTimestamps.get(modelId), nowMs);
  modelTimestamps.set(modelId, list);
  return list.length;
}
__name(getCurrentRpmCount, "getCurrentRpmCount");
function resetRpmWindows() {
  modelTimestamps.clear();
}
__name(resetRpmWindows, "resetRpmWindows");
function pruneOld(arr, nowMs) {
  if (!arr || arr.length === 0) return [];
  const cutoff = nowMs - WINDOW_MS;
  let i = 0;
  while (i < arr.length && arr[i] < cutoff) i++;
  return i === 0 ? arr : arr.slice(i);
}
__name(pruneOld, "pruneOld");
function getClientIp(request) {
  return request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() || "unknown";
}
__name(getClientIp, "getClientIp");
function checkAuthLockout(ip, nowMs = Date.now()) {
  if (!ip || ip === "unknown") return { locked: false };
  const rec = authFailures.get(ip);
  if (!rec) return { locked: false };
  if (rec.lockedUntil && rec.lockedUntil > nowMs) {
    return {
      locked: true,
      retryAfterSec: Math.ceil((rec.lockedUntil - nowMs) / 1e3)
    };
  }
  if (rec.lockedUntil && rec.lockedUntil <= nowMs) {
    authFailures.delete(ip);
  }
  return { locked: false };
}
__name(checkAuthLockout, "checkAuthLockout");
function recordAuthFailure(ip, nowMs = Date.now()) {
  if (!ip || ip === "unknown") return;
  const rec = authFailures.get(ip) || { count: 0, lockedUntil: 0 };
  rec.count += 1;
  if (rec.count >= AUTH_MAX_FAILURES) {
    rec.lockedUntil = nowMs + AUTH_LOCKOUT_MS;
  }
  authFailures.set(ip, rec);
}
__name(recordAuthFailure, "recordAuthFailure");
function clearAuthFailures(ip) {
  if (ip) authFailures.delete(ip);
}
__name(clearAuthFailures, "clearAuthFailures");

// src/core/classifier.js
var VIDEO_PATTERNS = [
  /(?:اعمل|اصنع|ول[ّ]?د|سوي|سويلي|انشئ|أنشئ|اريد|أريد|بدي|ابغى|أبغى|اعطني|أعطني)\s*(?:لي\s*)?(?:مقطع\s*)?فيديو/i,
  /فيديو\s+(?:عن|لـ|ل|قصير|متحرك|مع\s*تعليق|بتعليق)/i,
  /\b(?:generate|create|make|render)\s+(?:a\s+)?(?:short\s+)?video\b/i,
  /\btext[- ]to[- ]video\b/i
];
var IMAGE_PATTERNS = [
  /(?:ارسم|اصنع|ول[ّ]?د|صم[ّ]?م|اعمل|سوي|سويلي|سولي|أنشئ|انشئ|اعطني|أعطني|عطني|اريد|أريد|بدي|ابغى|أبغى|جهز|جهّز|طلع|أظهر|اظهر|وريني|أرني|ارني)\s*(?:لي\s*)?(?:صورة|صور|لوغو|لوجو|شعار|بوستر|تصميم|رسمة|رسم|غلاف|خارطة|خريطة|مخطط\s*بصري|انفوجرافيك|إنفوجرافيك|خلفية|أيقونة|ايقونة|لوحة|إعلان|اعلان|بوست|بطاقة)/i,
  /(?:أين|اين|وين)\s*(?:هي\s*)?(?:صورة|الصورة|الخارطة|الخريطة|التصميم|الشعار|الرسمة)/i,
  /^(?:صورة|خارطة|خريطة|شعار|بوستر|لوغو|لوجو)\s+(?:ل|لـ|عن|توضح|تظهر|احترافية|عالية)/i,
  /\b(?:generate|create|draw|design|render|paint|make|show\s+me)\s+(?:an?\s+)?(?:image|picture|photo|logo|illustration|poster|artwork|map|infographic|wallpaper|icon|banner)\b/i,
  /\b(?:where\s+is\s+the\s+(?:image|map|picture)|flux|text[- ]to[- ]image)\b/i
];
var LIVE_WEB_PATTERNS = [
  /(?:اليوم|الآن|الان|حالياً|حاليا|آخر\s*أخبار|اخر\s*اخبار|أحدث|احدث|سعر\s*(?:الذهب|الدولار|البيتكوين|النفط)|طقس|درجة\s*الحرارة|نتيجة\s*مباراة|ترتيب\s*الدوري|2026|2027)/i,
  /(?:ابحث\s*(?:لي\s*)?(?:في|عن|على)\s*(?:الإنترنت|الانترنت|الويب|جوجل|غوغل))/i,
  /\b(?:latest|today|current\s+price|breaking\s+news|weather\s+in|search\s+the\s+web|2026|2027)\b/i
];
var DOCUMENT_PATTERNS = [
  /(?:سيرة\s*ذاتية|السيرة\s*الذاتية|سي\s*في|cv\b|resume\b)/i,
  /(?:تقرير\s*(?:رسمي|علمي|احترافي|pdf)|خطاب\s*رسمي|عقد\s*عمل|عرض\s*سعر|فاتورة|خطة\s*عمل\s*pdf)/i,
  /\b(?:export\s+pdf|printable\s+report|formal\s+letter|invoice\s+template)\b/i
];
var CODE_PATTERNS = [
  /(?:اكتب|اعمل|برمج|طو[ّ]?ر|ابني|أنشئ|انشئ|صل[ّ]?ح|صح[ّ]?ح|صم[ّ]?م).*(?:كود|صفحة\s*html|تطبيق|موقع|آلة\s*حاسبة|الة\s*حاسبة|لعبة|دالة|سكريبت|سكربت|واجهة|برنامج|لوحة\s*تحكم|خارطة\s*تفاعلية|خريطة\s*تفاعلية|رسم\s*بياني\s*تفاعلي|api|sql|python|javascript|typescript|react|css|html|node|rust|go)/i,
  /```/,
  /\b(?:function|class|const|let|var|import|export|SELECT|CREATE TABLE|def |async def|<!DOCTYPE|<html|<script)\b/i,
  /\b(?:html|css|javascript|typescript|python|react|nextjs|vue|sql|algorithm|debug|refactor|calculator|landing page|dashboard|regex|docker|kubernetes)\b/i
];
var VOICEOVER_PATTERNS = [
  /(?:تعليق\s*صوتي|بتعليق\s*صوتي|مع\s*صوت|بصوت\s*عربي|سرد\s*صوتي|نطق|اقرأ|معلق\s*صوتي)/i,
  /\b(?:voiceover|voice\s*over|narration|narrated|with\s+audio|arabic\s+voice|tts)\b/i
];
function needsLiveWebSearch(promptText = "") {
  return LIVE_WEB_PATTERNS.some((rx) => rx.test(String(promptText || "")));
}
__name(needsLiveWebSearch, "needsLiveWebSearch");
function classifyIntent(promptText = "", forcedMode = "auto") {
  const text = String(promptText || "").trim();
  const mode = String(forcedMode || "auto").toLowerCase();
  if (mode === "image") {
    return {
      intent: "image",
      overlayText: extractArabicOverlayText(text),
      wantsVoiceover: false,
      autoWebSearch: false
    };
  }
  if (mode === "video") {
    return {
      intent: "video",
      overlayText: null,
      wantsVoiceover: detectVoiceoverRequest(text),
      autoWebSearch: false
    };
  }
  if (mode === "code") {
    return { intent: "code", overlayText: null, wantsVoiceover: false, autoWebSearch: false };
  }
  if (mode === "document") {
    return { intent: "document", overlayText: null, wantsVoiceover: false, autoWebSearch: false };
  }
  if (mode === "chat") {
    return { intent: "chat", overlayText: null, wantsVoiceover: false, autoWebSearch: needsLiveWebSearch(text) };
  }
  if (VIDEO_PATTERNS.some((rx) => rx.test(text))) {
    return {
      intent: "video",
      overlayText: null,
      wantsVoiceover: detectVoiceoverRequest(text),
      autoWebSearch: false
    };
  }
  if (IMAGE_PATTERNS.some((rx) => rx.test(text)) && !/(?:تفاعلية|html|كود|برمج|موقع)/i.test(text)) {
    return {
      intent: "image",
      overlayText: extractArabicOverlayText(text),
      wantsVoiceover: false,
      autoWebSearch: false
    };
  }
  if (DOCUMENT_PATTERNS.some((rx) => rx.test(text))) {
    return { intent: "document", overlayText: null, wantsVoiceover: false, autoWebSearch: false };
  }
  if (CODE_PATTERNS.some((rx) => rx.test(text))) {
    return { intent: "code", overlayText: null, wantsVoiceover: false, autoWebSearch: false };
  }
  return { intent: "chat", overlayText: null, wantsVoiceover: false, autoWebSearch: needsLiveWebSearch(text) };
}
__name(classifyIntent, "classifyIntent");
function detectVoiceoverRequest(text) {
  return VOICEOVER_PATTERNS.some((rx) => rx.test(String(text || "")));
}
__name(detectVoiceoverRequest, "detectVoiceoverRequest");
function extractArabicOverlayText(text) {
  const src = String(text || "");
  const patterns = [
    /(?:باسم|اسمه|اسمها|مكتوب\s*(?:عليه|عليها|فيها|فيه)?|اكتب\s*(?:عليه|عليها|فيها|فيه)?|بعنوان|شعار\s*مكتوب)\s*[«"“']([^»"”'\n]{1,60})[»"”']/,
    /(?:باسم|اسمه|اسمها|مكتوب\s*(?:عليه|عليها|فيها|فيه)?|اكتب\s*(?:عليه|عليها|فيها|فيه)?)\s+([\u0600-\u06FF0-9\s]{2,36}?)(?:[،,.!?\n]|$)/,
    /[«"“]([\u0600-\u06FF][\u0600-\u06FF0-9\s]{1,40})[»"”]/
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
__name(extractArabicOverlayText, "extractArabicOverlayText");
function isModelConfigured(model, env) {
  if (model.provider === "cloudflare") {
    return Boolean(env?.AI && typeof env.AI.run === "function");
  }
  if (!model.secretEnv) return true;
  const val = env?.[model.secretEnv];
  return typeof val === "string" && val.trim().length > 0;
}
__name(isModelConfigured, "isModelConfigured");
function buildCandidateChain({
  env,
  taskType = "chat",
  requestedModel = "auto",
  usageMap = /* @__PURE__ */ new Map(),
  cooldownMap = /* @__PURE__ */ new Map(),
  allowFallbackOnManual = true,
  hasImageAttachment = false,
  nowMs = Date.now()
}) {
  const normalizedTask = ["chat", "code", "document"].includes(taskType) ? taskType : "chat";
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
    const headroomBonus = Math.min(8, Math.log10(Math.max(10, remaining)) * 2);
    const visionBonus = hasImageAttachment ? model.supportsVision ? 50 : -40 : 0;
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
      score
    };
  });
  if (requestedModel && requestedModel !== "auto") {
    const explicit = getTextModelById(requestedModel);
    if (explicit) {
      const explicitEntry = evaluated.find((e) => e.model.id === explicit.id);
      const rest = evaluated.filter((e) => e.model.id !== explicit.id && e.configured && !e.exhausted && !e.inCooldown).sort((a, b) => b.score - a.score).map((e) => e.model);
      if (explicitEntry && explicitEntry.configured) {
        return allowFallbackOnManual ? [explicit, ...rest] : [explicit];
      }
      return allowFallbackOnManual ? rest : [];
    }
  }
  const primary = evaluated.filter((e) => e.configured && !e.exhausted && !e.inCooldown).sort((a, b) => b.score - a.score).map((e) => e.model);
  if (primary.length > 0) {
    return primary;
  }
  const emergency = evaluated.filter((e) => e.configured && !e.exhausted).sort((a, b) => (a.cooldownUntil || 0) - (b.cooldownUntil || 0)).map((e) => e.model);
  return emergency;
}
__name(buildCandidateChain, "buildCandidateChain");

// src/core/wav.js
function base64ToUint8Array(base64) {
  const clean = String(base64 || "").replace(/^data:[^;]+;base64,/, "").replace(/\s+/g, "");
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}
__name(base64ToUint8Array, "base64ToUint8Array");
function uint8ArrayToBase64(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const chunkSize = 32768;
  let binary = "";
  for (let i = 0; i < u8.length; i += chunkSize) {
    const slice = u8.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(null, slice);
  }
  return btoa(binary);
}
__name(uint8ArrayToBase64, "uint8ArrayToBase64");
function encodePcmToWav(pcmBytes, sampleRate = 24e3, numChannels = 1, bitsPerSample = 16) {
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const dataSize = pcmBytes.byteLength;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(view, 36, "data");
  view.setUint32(40, dataSize, true);
  new Uint8Array(buffer, 44).set(pcmBytes);
  return new Uint8Array(buffer);
}
__name(encodePcmToWav, "encodePcmToWav");
function writeAscii(view, offset, str) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}
__name(writeAscii, "writeAscii");
function parseSampleRateFromMime(mimeType, fallback = 24e3) {
  const match = String(mimeType || "").match(/rate=(\d+)/i);
  if (match) {
    const parsed = Number(match[1]);
    if (Number.isFinite(parsed) && parsed >= 8e3 && parsed <= 96e3) {
      return parsed;
    }
  }
  return fallback;
}
__name(parseSampleRateFromMime, "parseSampleRateFromMime");

// src/core/crypto.js
var enc = new TextEncoder();
var dec = new TextDecoder();
function toHex(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let out = "";
  for (let i = 0; i < u8.length; i++) {
    out += u8[i].toString(16).padStart(2, "0");
  }
  return out;
}
__name(toHex, "toHex");
function fromHex(hex) {
  const clean = String(hex || "").trim();
  if (clean.length % 2 !== 0) return new Uint8Array(0);
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}
__name(fromHex, "fromHex");
function constantTimeBytesEqual(a, b) {
  if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array)) return false;
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}
__name(constantTimeBytesEqual, "constantTimeBytesEqual");
async function sha256Hex(input) {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(String(input || "")));
  return toHex(new Uint8Array(digest));
}
__name(sha256Hex, "sha256Hex");
function randomToken(byteLen = 32, prefix = "") {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return prefix + toHex(bytes);
}
__name(randomToken, "randomToken");
async function hashPassword(password) {
  const pwd = String(password || "");
  if (pwd.length < 8) {
    throw new Error("Password must be at least 8 characters.");
  }
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const iterations = 1e5;
  const baseKey = await crypto.subtle.importKey("raw", enc.encode(pwd), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    baseKey,
    256
  );
  return `pbkdf2$${iterations}$${toHex(salt)}$${toHex(new Uint8Array(bits))}`;
}
__name(hashPassword, "hashPassword");
async function verifyPassword(password, storedHash) {
  try {
    const parts = String(storedHash || "").split("$");
    if (parts.length !== 4 || parts[0] !== "pbkdf2") return false;
    const iterations = parseInt(parts[1], 10);
    const salt = fromHex(parts[2]);
    const expected = fromHex(parts[3]);
    if (!Number.isFinite(iterations) || iterations < 1e4 || salt.length < 8 || expected.length !== 32) {
      return false;
    }
    const baseKey = await crypto.subtle.importKey("raw", enc.encode(String(password || "")), "PBKDF2", false, [
      "deriveBits"
    ]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
      baseKey,
      256
    );
    return constantTimeBytesEqual(new Uint8Array(bits), expected);
  } catch {
    return false;
  }
}
__name(verifyPassword, "verifyPassword");
async function deriveAesKey(masterSecret, purpose = "byok-vault-v2") {
  const secret = String(masterSecret || "").trim();
  if (!secret) throw new Error("Master encryption key (ENCRYPTION_KEY or GATEWAY_KEY) is required.");
  const rawMaterial = await crypto.subtle.digest("SHA-256", enc.encode(`${purpose}::${secret}`));
  return crypto.subtle.importKey("raw", rawMaterial, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
}
__name(deriveAesKey, "deriveAesKey");
async function encryptSecret(plaintext, masterSecret) {
  const key = await deriveAesKey(masterSecret);
  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);
  const cipherBuf = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    enc.encode(String(plaintext || ""))
  );
  return `v2:${uint8ArrayToBase64(iv)}:${uint8ArrayToBase64(new Uint8Array(cipherBuf))}`;
}
__name(encryptSecret, "encryptSecret");
async function decryptSecret(ciphertext, masterSecret) {
  const parts = String(ciphertext || "").split(":");
  if (parts.length !== 3 || parts[0] !== "v2") {
    throw new Error("Invalid encrypted secret format.");
  }
  const key = await deriveAesKey(masterSecret);
  const iv = base64ToUint8Array(parts[1]);
  const data = base64ToUint8Array(parts[2]);
  const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  return dec.decode(plainBuf);
}
__name(decryptSecret, "decryptSecret");
function maskSecretHint(secret) {
  const s = String(secret || "").trim();
  if (s.length <= 8) return "••••";
  return `${s.slice(0, 4)}••••${s.slice(-4)}`;
}
__name(maskSecretHint, "maskSecretHint");
async function importHmacKey(masterSecret) {
  const raw = await crypto.subtle.digest("SHA-256", enc.encode(`media-hmac-v2::${masterSecret}`));
  return crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
__name(importHmacKey, "importHmacKey");
async function signMediaUrl(mediaKey, userId, masterSecret, ttlSec = 900) {
  const exp = Math.floor(Date.now() / 1e3) + ttlSec;
  const payload = `${mediaKey}|${userId || "anon"}|${exp}`;
  const hmacKey = await importHmacKey(masterSecret);
  const sigBuf = await crypto.subtle.sign("HMAC", hmacKey, enc.encode(payload));
  const sig = toHex(new Uint8Array(sigBuf));
  return `/api/media/${encodeURIComponent(mediaKey)}?exp=${exp}&uid=${encodeURIComponent(
    userId || "anon"
  )}&sig=${sig}`;
}
__name(signMediaUrl, "signMediaUrl");
async function verifyMediaSignature(mediaKey, url, masterSecret) {
  const expStr = url.searchParams.get("exp");
  const uid = url.searchParams.get("uid") || "anon";
  const sigHex = url.searchParams.get("sig") || "";
  const exp = parseInt(expStr || "0", 10);
  if (!exp || exp < Math.floor(Date.now() / 1e3) || !sigHex) {
    return { ok: false, reason: "Signed media link has expired or is invalid." };
  }
  const payload = `${mediaKey}|${uid}|${exp}`;
  const hmacKey = await importHmacKey(masterSecret);
  const expectedBuf = await crypto.subtle.sign("HMAC", hmacKey, enc.encode(payload));
  const expected = new Uint8Array(expectedBuf);
  const provided = fromHex(sigHex);
  if (!constantTimeBytesEqual(expected, provided)) {
    return { ok: false, reason: "Invalid media signature." };
  }
  return { ok: true, userId: uid };
}
__name(verifyMediaSignature, "verifyMediaSignature");
function toBase64Url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
__name(toBase64Url, "toBase64Url");
function fromBase64Url(str) {
  const padded = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - padded.length % 4) % 4;
  return base64ToUint8Array(padded + "=".repeat(padLen));
}
__name(fromBase64Url, "fromBase64Url");
async function importSessionHmacKey(masterSecret) {
  const raw = await crypto.subtle.digest("SHA-256", enc.encode(`session-hmac-v3::${masterSecret}`));
  return crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
__name(importSessionHmacKey, "importSessionHmacKey");
async function signSessionToken(user, masterSecret, ttlSec = 60 * 60 * 24 * 3650, persistent = true) {
  const nowSec = Math.floor(Date.now() / 1e3);
  const claims = {
    uid: String(user?.id || "owner-admin"),
    email: String(user?.email || "owner@free-ai-gateway.local"),
    name: String(user?.displayName || user?.display_name || "User").slice(0, 80),
    role: user?.role === "admin" ? "admin" : "user",
    dtl: Number(user?.dailyTextLimit ?? user?.daily_text_limit ?? 60),
    dil: Number(user?.dailyImageLimit ?? user?.daily_image_limit ?? 5),
    dvl: Number(user?.dailyVideoLimit ?? user?.daily_video_limit ?? 2),
    p: persistent ? 1 : 0,
    iat: nowSec,
    exp: nowSec + Math.max(300, Number(ttlSec) || 60 * 60 * 24 * 3650)
  };
  const payloadB64 = toBase64Url(enc.encode(JSON.stringify(claims)));
  const hmacKey = await importSessionHmacKey(masterSecret);
  const sigBuf = await crypto.subtle.sign("HMAC", hmacKey, enc.encode(payloadB64));
  const sigHex = toHex(new Uint8Array(sigBuf));
  return `fag_s1.${payloadB64}.${sigHex}`;
}
__name(signSessionToken, "signSessionToken");
async function verifySessionToken(token, masterSecret) {
  try {
    const raw = String(token || "").trim();
    if (!raw.startsWith("fag_s1.")) return { ok: false };
    const parts = raw.split(".");
    if (parts.length !== 3) return { ok: false };
    const [, payloadB64, sigHex] = parts;
    if (!payloadB64 || !sigHex) return { ok: false };
    const hmacKey = await importSessionHmacKey(masterSecret);
    const expectedBuf = await crypto.subtle.sign("HMAC", hmacKey, enc.encode(payloadB64));
    const expected = new Uint8Array(expectedBuf);
    const provided = fromHex(sigHex);
    if (!constantTimeBytesEqual(expected, provided)) {
      return { ok: false };
    }
    const claims = JSON.parse(dec.decode(fromBase64Url(payloadB64)));
    if (!claims?.uid || !claims?.exp || claims.exp < Math.floor(Date.now() / 1e3)) {
      return { ok: false };
    }
    return { ok: true, claims };
  } catch {
    return { ok: false };
  }
}
__name(verifySessionToken, "verifySessionToken");

// src/core/security.js
var SESSION_COOKIE_NAME = "fag_session";
function cleanCredentialInput(value) {
  return String(value || "").replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF\r\n]/g, "").trim();
}
__name(cleanCredentialInput, "cleanCredentialInput");
var ephemeralFallbackSecret = "";
function getEphemeralFallbackSecret() {
  if (!ephemeralFallbackSecret) {
    ephemeralFallbackSecret = randomToken(32, "ephem_");
  }
  return ephemeralFallbackSecret;
}
__name(getEphemeralFallbackSecret, "getEphemeralFallbackSecret");
var SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), geolocation=(), payment=()",
  "X-Author": "Yasser Abbas Haroon"
};
function buildSecurityHeaders(request) {
  const isHttps = request ? new URL(request.url).protocol === "https:" : false;
  return isHttps ? {
    ...SECURITY_HEADERS,
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains"
  } : { ...SECURITY_HEADERS };
}
__name(buildSecurityHeaders, "buildSecurityHeaders");
function buildHtmlCsp(enableTurnstile = false) {
  const ts = enableTurnstile ? " https://challenges.cloudflare.com" : "";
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
    "frame-ancestors 'none'"
  ].join("; ");
}
__name(buildHtmlCsp, "buildHtmlCsp");
var HTML_CSP_HEADER = buildHtmlCsp(false);
function parseAllowedOrigins(env) {
  return String(env?.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
}
__name(parseAllowedOrigins, "parseAllowedOrigins");
function buildCorsHeaders(request, env, isOpenAiApi = false) {
  const origin = request.headers.get("Origin");
  const reqOrigin = new URL(request.url).origin;
  const allowList = parseAllowedOrigins(env);
  const base = {
    "Access-Control-Allow-Methods": "GET, POST, PATCH, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Gateway-Key, X-Session-Token, X-Requested-With",
    "Access-Control-Max-Age": "86400"
  };
  if (isOpenAiApi) {
    return {
      "Access-Control-Allow-Origin": "*",
      ...base
    };
  }
  if (!origin) {
    return {
      "Access-Control-Allow-Origin": reqOrigin,
      Vary: "Origin",
      ...base
    };
  }
  if (origin === reqOrigin || allowList.includes(origin)) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Credentials": "true",
      Vary: "Origin",
      ...base
    };
  }
  return {
    Vary: "Origin",
    ...base
  };
}
__name(buildCorsHeaders, "buildCorsHeaders");
function verifyCsrfOrigin(request, env) {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return { ok: true };
  }
  const reqOrigin = new URL(request.url).origin;
  const allowList = parseAllowedOrigins(env);
  const origin = request.headers.get("Origin");
  if (origin) {
    if (origin === reqOrigin || allowList.includes(origin)) {
      return { ok: true };
    }
    return { ok: false, error: "Cross-site request blocked by CSRF origin policy." };
  }
  const fetchSite = (request.headers.get("Sec-Fetch-Site") || "").toLowerCase();
  if (fetchSite === "cross-site") {
    return { ok: false, error: "Cross-site request blocked by Fetch Metadata policy." };
  }
  return { ok: true };
}
__name(verifyCsrfOrigin, "verifyCsrfOrigin");
var CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Gateway-Key, X-Requested-With",
  "Access-Control-Max-Age": "86400"
};
async function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length === 0 || b.length === 0) {
    return false;
  }
  const enc3 = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc3.encode(a)),
    crypto.subtle.digest("SHA-256", enc3.encode(b))
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}
__name(timingSafeEqual, "timingSafeEqual");
function parseCookies(request) {
  const raw = request.headers.get("Cookie") || "";
  const map = {};
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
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
__name(parseCookies, "parseCookies");
var PERSISTENT_COOKIE_MAX_AGE_SEC = 60 * 60 * 24 * 400;
function buildSessionCookie(token, request, maxAgeSec = PERSISTENT_COOKIE_MAX_AGE_SEC) {
  const isHttps = new URL(request.url).protocol === "https:";
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax"
  ];
  if (Number(maxAgeSec) > 0) {
    parts.push(`Max-Age=${Math.floor(Number(maxAgeSec))}`);
  }
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}
__name(buildSessionCookie, "buildSessionCookie");
function buildClearSessionCookie(request) {
  const isHttps = new URL(request.url).protocol === "https:";
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0"
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}
__name(buildClearSessionCookie, "buildClearSessionCookie");
function extractBearerToken(request) {
  const auth = request.headers.get("Authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) {
    return cleanCredentialInput(auth.slice(7));
  }
  const custom = request.headers.get("X-Gateway-Key");
  if (custom) return cleanCredentialInput(custom);
  return "";
}
__name(extractBearerToken, "extractBearerToken");
async function authenticateRequest(request, env, db) {
  const masterKey = cleanCredentialInput(env?.GATEWAY_KEY);
  const bearer = extractBearerToken(request);
  if (bearer) {
    if (masterKey && await timingSafeEqual(bearer, masterKey)) {
      const owner = await db.ensureOwnerAdmin();
      return { ok: true, user: owner, authType: "master_key" };
    }
    if (bearer.startsWith("fag_sk_")) {
      const keyHash = await sha256Hex(bearer);
      const user = await db.findUserByApiKeyHash(keyHash);
      if (user) {
        if (user.status !== "active") {
          return { ok: false, status: 403, error: "Account is suspended. Contact administrator." };
        }
        return { ok: true, user, authType: "api_key" };
      }
    }
    return { ok: false, status: 401, error: "Invalid API key or GATEWAY_KEY." };
  }
  const cookies = parseCookies(request);
  const cookieToken = cleanCredentialInput(cookies[SESSION_COOKIE_NAME]);
  const rawHeaderToken = cleanCredentialInput(request.headers.get("X-Session-Token"));
  const headerToken = rawHeaderToken.startsWith("fag_s1.") ? rawHeaderToken : "";
  const candidates = [cookieToken, headerToken].filter(Boolean);
  for (const sessionToken of candidates) {
    const tokenHash = await sha256Hex(sessionToken);
    if (typeof db.isSessionRevoked === "function" && await db.isSessionRevoked(tokenHash)) {
      continue;
    }
    const usedHeaderFallback = sessionToken !== cookieToken;
    const dbUser = await db.findUserBySessionHash(tokenHash);
    if (dbUser) {
      if (dbUser.status !== "active") {
        return { ok: false, status: 403, error: "Account is suspended. Contact administrator." };
      }
      let isPersistentSession = true;
      if (sessionToken.startsWith("fag_s1.")) {
        const v = await verifySessionTokenWithEnv(sessionToken, env);
        if (v.ok && v.claims && v.claims.p === 0) isPersistentSession = false;
      }
      return {
        ok: true,
        user: dbUser,
        authType: "session",
        sessionToken,
        persistentSession: isPersistentSession,
        needsCookieReplant: usedHeaderFallback
      };
    }
    if (sessionToken.startsWith("fag_s1.")) {
      const verified = await verifySessionTokenWithEnv(sessionToken, env);
      if (verified.ok && verified.claims) {
        const isPersistentSession = verified.claims.p !== 0;
        const existing = await db.findUserById(verified.claims.uid);
        if (existing) {
          if (existing.status !== "active") {
            return { ok: false, status: 403, error: "Account is suspended. Contact administrator." };
          }
          return {
            ok: true,
            user: existing,
            authType: "session",
            sessionToken,
            persistentSession: isPersistentSession,
            needsCookieReplant: usedHeaderFallback
          };
        }
        if (!db.isPersistent) {
          const hydrated = await db.hydrateSessionUser(verified.claims);
          if (hydrated) {
            return {
              ok: true,
              user: hydrated,
              authType: "session",
              sessionToken,
              persistentSession: isPersistentSession,
              needsCookieReplant: usedHeaderFallback
            };
          }
        }
      }
    }
  }
  if (candidates.length > 0) {
    return { ok: false, status: 401, error: "Session expired. Please sign in again." };
  }
  if (!masterKey) {
    return {
      ok: false,
      status: 503,
      error: "GATEWAY_KEY is not configured in Cloudflare Worker Secrets."
    };
  }
  return { ok: false, status: 401, error: "Authentication required." };
}
__name(authenticateRequest, "authenticateRequest");
function hasValidImageMagicBytes(bytes, mime) {
  if (!(bytes instanceof Uint8Array) || bytes.length < 12) return false;
  if (mime === "image/png") {
    return bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71;
  }
  if (mime === "image/jpeg") {
    return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  }
  if (mime === "image/webp") {
    return bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80;
  }
  return false;
}
__name(hasValidImageMagicBytes, "hasValidImageMagicBytes");
function validateVisionDataUrl(dataUrl) {
  if (typeof dataUrl !== "string") return { ok: false, error: "Invalid image data." };
  const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/i);
  if (!match) {
    return { ok: false, error: "Only JPEG, PNG, and WebP images are permitted (SVG is blocked for security)." };
  }
  const mime = match[1].toLowerCase() === "image/jpg" ? "image/jpeg" : match[1].toLowerCase();
  const base64Body = match[2].replace(/\s+/g, "");
  const approxBytes = Math.floor(base64Body.length * 3 / 4);
  if (approxBytes > 2.5 * 1024 * 1024) {
    return { ok: false, error: "Image size exceeds 2.5 MB limit." };
  }
  try {
    const headerSlice = base64ToUint8Array(base64Body.slice(0, 32));
    if (!hasValidImageMagicBytes(headerSlice, mime)) {
      return { ok: false, error: "Image content does not match declared JPEG/PNG/WebP format." };
    }
  } catch {
    return { ok: false, error: "Malformed base64 image payload." };
  }
  const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
  return { ok: true, mime, ext, base64Body };
}
__name(validateVisionDataUrl, "validateVisionDataUrl");
async function verifyTurnstileIfConfigured(token, ip, env) {
  const secret = String(env?.TURNSTILE_SECRET_KEY || "").trim();
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false, error: "يرجى إتمام التحقق البشري (Turnstile)." };
  try {
    const form = new URLSearchParams();
    form.set("secret", secret);
    form.set("response", String(token));
    if (ip && ip !== "unknown") form.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form
    });
    const data = await res.json();
    if (data?.success) return { ok: true };
    return { ok: false, error: "فشل التحقق البشري (Turnstile). حاول مرة أخرى." };
  } catch {
    return { ok: false, error: "تعذر التحقق من Turnstile مؤقتاً." };
  }
}
__name(verifyTurnstileIfConfigured, "verifyTurnstileIfConfigured");
function sanitizeErrorMessage(message, env = {}) {
  let out = String(message || "Unknown error");
  const secretKeys = [
    "GATEWAY_KEY",
    "ENCRYPTION_KEY",
    "GEMINI_KEY",
    "GROQ_KEY",
    "OPENROUTER_KEY",
    "NVIDIA_KEY",
    "KILO_KEY",
    "HF_TOKEN",
    "TURNSTILE_SECRET_KEY"
  ];
  for (const key of secretKeys) {
    const val = env?.[key];
    if (typeof val === "string" && val.length >= 6) {
      out = out.split(val).join("[REDACTED]");
    }
  }
  return out.slice(0, 600);
}
__name(sanitizeErrorMessage, "sanitizeErrorMessage");
function getMasterSigningSecret(env) {
  const configured = String(env?.ENCRYPTION_KEY || env?.GATEWAY_KEY || "").trim();
  return configured || getEphemeralFallbackSecret();
}
__name(getMasterSigningSecret, "getMasterSigningSecret");
function getCandidateSigningSecrets(env) {
  const list = [
    String(env?.ENCRYPTION_KEY || "").trim(),
    String(env?.GATEWAY_KEY || "").trim(),
    getEphemeralFallbackSecret()
  ].filter(Boolean);
  return [...new Set(list)];
}
__name(getCandidateSigningSecrets, "getCandidateSigningSecrets");
async function verifySessionTokenWithEnv(token, env) {
  for (const secret of getCandidateSigningSecrets(env)) {
    const res = await verifySessionToken(token, secret);
    if (res.ok) return res;
  }
  return { ok: false };
}
__name(verifySessionTokenWithEnv, "verifySessionTokenWithEnv");
function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...SECURITY_HEADERS,
      ...extraHeaders
    }
  });
}
__name(jsonResponse, "jsonResponse");
function errorResponse(message, status = 400, code = "gateway_error", extraHeaders = {}) {
  return jsonResponse(
    {
      error: {
        message,
        type: code,
        status
      }
    },
    status,
    extraHeaders
  );
}
__name(errorResponse, "errorResponse");

// src/core/db.js
var OWNER_USER_ID = "owner-admin";
var mem = {
  users: /* @__PURE__ */ new Map(),
  sessions: /* @__PURE__ */ new Map(),
  // tokenHash -> session
  revokedSessions: /* @__PURE__ */ new Set(),
  // tokenHash
  apiKeys: /* @__PURE__ */ new Map(),
  // keyHash -> rec
  providerKeys: /* @__PURE__ */ new Map(),
  // `${userId}:${provider}` -> rec
  userUsage: /* @__PURE__ */ new Map(),
  // `${day}:${userId}` -> rec
  projects: /* @__PURE__ */ new Map(),
  // id -> proj
  messages: /* @__PURE__ */ new Map(),
  // projectId -> msg[]
  publishedApps: /* @__PURE__ */ new Map(),
  // appId -> appRec
  usage: /* @__PURE__ */ new Map(),
  // `${day}:${providerId}` -> rec
  cooldown: /* @__PURE__ */ new Map(),
  // providerId -> rec
  rateLimits: /* @__PURE__ */ new Map(),
  // bucketKey -> { count, resetAt }
  cache: /* @__PURE__ */ new Map(),
  // cacheKey -> rec
  logs: [],
  nextMsgId: 1
};
function resetMemoryStoreForTests() {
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
__name(resetMemoryStoreForTests, "resetMemoryStoreForTests");
function getUtcDayString(date = /* @__PURE__ */ new Date()) {
  return date.toISOString().slice(0, 10);
}
__name(getUtcDayString, "getUtcDayString");
function getNextUtcMidnightMs(nowMs = Date.now()) {
  const d = new Date(nowMs);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1, 0, 0, 5);
}
__name(getNextUtcMidnightMs, "getNextUtcMidnightMs");
var d1SchemaBootstrapped = false;
var AUTO_SCHEMA_STATEMENTS = [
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
  )`
];
async function ensureD1Schema(d1) {
  if (!d1 || d1SchemaBootstrapped) return;
  try {
    if (typeof d1.batch === "function") {
      await d1.batch(AUTO_SCHEMA_STATEMENTS.map((sql) => d1.prepare(sql)));
    } else {
      for (const sql of AUTO_SCHEMA_STATEMENTS) {
        await d1.prepare(sql).run();
      }
    }
    await d1.prepare("ALTER TABLE projects ADD COLUMN session_status TEXT NOT NULL DEFAULT 'active'").run().catch(() => {
    });
    d1SchemaBootstrapped = true;
  } catch {
  }
}
__name(ensureD1Schema, "ensureD1Schema");
var BYOK_PROVIDER_MAP = {
  google: "GEMINI_KEY",
  groq: "GROQ_KEY",
  nvidia: "NVIDIA_KEY",
  openrouter: "OPENROUTER_KEY",
  kilo: "KILO_KEY",
  huggingface: "HF_TOKEN"
};
function createRepository(env) {
  const d1 = env?.DB && typeof env.DB.prepare === "function" ? env.DB : null;
  const masterSecret = getMasterSigningSecret(env);
  return {
    isPersistent: Boolean(d1),
    async init() {
      if (d1) await ensureD1Schema(d1);
    },
    // ---------------- USERS & MULTI-TENANT ACCOUNTS ----------------
    async ensureOwnerAdmin(emailOverride = "") {
      const now = Date.now();
      const validOverride = emailOverride && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(emailOverride).trim()) ? String(emailOverride).trim().toLowerCase() : "";
      const ownerRecord = {
        id: OWNER_USER_ID,
        email: validOverride || "owner@free-ai-gateway.local",
        display_name: GATEWAY_CONFIG.author,
        password_hash: "master-key-auth",
        role: "admin",
        status: "active",
        daily_text_limit: 999999,
        daily_image_limit: 9999,
        daily_video_limit: 999,
        created_at: now,
        last_login_at: now
      };
      if (!d1) {
        if (!mem.users.has(OWNER_USER_ID)) {
          mem.users.set(OWNER_USER_ID, ownerRecord);
        } else if (validOverride) {
          mem.users.get(OWNER_USER_ID).email = validOverride;
        }
        return sanitizeUser(mem.users.get(OWNER_USER_ID));
      }
      const existing = await d1.prepare("SELECT * FROM users WHERE id = ?").bind(OWNER_USER_ID).first();
      if (existing) {
        if (validOverride && existing.email !== validOverride) {
          await d1.prepare("UPDATE users SET email = ? WHERE id = ?").bind(validOverride, OWNER_USER_ID).run().catch(() => {
          });
          existing.email = validOverride;
        }
        return sanitizeUser(existing);
      }
      await d1.prepare(
        `INSERT OR IGNORE INTO users
            (id, email, display_name, password_hash, role, status, daily_text_limit, daily_image_limit, daily_video_limit, created_at, last_login_at)
           VALUES (?, ?, ?, ?, 'admin', 'active', 999999, 9999, 999, ?, ?)`
      ).bind(ownerRecord.id, ownerRecord.email, ownerRecord.display_name, ownerRecord.password_hash, now, now).run();
      return sanitizeUser(ownerRecord);
    },
    async hydrateSessionUser(claims) {
      if (!claims?.uid) return null;
      if (claims.uid === OWNER_USER_ID) {
        return this.ensureOwnerAdmin(claims.email || "");
      }
      const now = Date.now();
      const rec = {
        id: String(claims.uid),
        email: String(claims.email || "user@free-ai-gateway.local"),
        display_name: String(claims.name || "مستخدم"),
        password_hash: "stateless-session",
        role: claims.role === "admin" ? "admin" : "user",
        status: "active",
        daily_text_limit: Number(claims.dtl || 60),
        daily_image_limit: Number(claims.dil || 5),
        daily_video_limit: Number(claims.dvl || 2),
        created_at: now,
        last_login_at: now
      };
      if (!d1 && !mem.users.has(rec.id)) {
        mem.users.set(rec.id, rec);
      }
      return sanitizeUser(rec);
    },
    async createUser({ email, displayName, passwordHash, role = "user" }) {
      const cleanEmail = String(email || "").trim().toLowerCase();
      const cleanName = String(displayName || cleanEmail.split("@")[0] || "مستخدم").trim().slice(0, 80);
      const now = Date.now();
      const user = {
        id: crypto.randomUUID(),
        email: cleanEmail,
        display_name: cleanName,
        password_hash: passwordHash,
        role: role === "admin" ? "admin" : "user",
        status: "active",
        daily_text_limit: role === "admin" ? 999999 : 60,
        daily_image_limit: role === "admin" ? 9999 : 5,
        daily_video_limit: role === "admin" ? 999 : 2,
        created_at: now,
        last_login_at: now
      };
      if (!d1) {
        for (const u of mem.users.values()) {
          if (u.email === cleanEmail) throw Object.assign(new Error("البريد الإلكتروني مسجّل مسبقاً."), { status: 409 });
        }
        mem.users.set(user.id, user);
        return sanitizeUser(user);
      }
      const dup = await d1.prepare("SELECT id FROM users WHERE email = ?").bind(cleanEmail).first();
      if (dup) throw Object.assign(new Error("البريد الإلكتروني مسجّل مسبقاً."), { status: 409 });
      await d1.prepare(
        `INSERT INTO users
            (id, email, display_name, password_hash, role, status, daily_text_limit, daily_image_limit, daily_video_limit, created_at, last_login_at)
           VALUES (?, ?, ?, ?, ?, 'active', ?, ?, ?, ?, ?)`
      ).bind(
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
      ).run();
      return sanitizeUser(user);
    },
    async findUserByEmail(email) {
      const cleanEmail = String(email || "").trim().toLowerCase();
      if (!d1) {
        for (const u of mem.users.values()) {
          if (u.email === cleanEmail) return { ...u };
        }
        return null;
      }
      return await d1.prepare("SELECT * FROM users WHERE email = ?").bind(cleanEmail).first() || null;
    },
    async findUserById(userId) {
      if (!d1) {
        const u = mem.users.get(userId);
        return u ? sanitizeUser(u) : null;
      }
      const row = await d1.prepare("SELECT * FROM users WHERE id = ?").bind(userId).first();
      return row ? sanitizeUser(row) : null;
    },
    async touchUserLogin(userId) {
      const now = Date.now();
      if (!d1) {
        const u = mem.users.get(userId);
        if (u) u.last_login_at = now;
        return;
      }
      await d1.prepare("UPDATE users SET last_login_at = ? WHERE id = ?").bind(now, userId).run().catch(() => {
      });
    },
    async updateUserProfile(userId, { displayName, email } = {}) {
      const cleanName = typeof displayName === "string" && displayName.trim() ? displayName.trim().slice(0, 80) : null;
      const cleanEmail = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? email.trim().toLowerCase() : null;
      if (!d1) {
        let u = mem.users.get(userId);
        if (!u && userId === OWNER_USER_ID) {
          await this.ensureOwnerAdmin(cleanEmail || "");
          u = mem.users.get(OWNER_USER_ID);
        }
        if (!u) return null;
        if (cleanEmail && cleanEmail !== u.email) {
          for (const other of mem.users.values()) {
            if (other.id !== userId && other.email === cleanEmail) {
              throw Object.assign(new Error("البريد الإلكتروني مستخدم بالفعل لحساب آخر."), { status: 409 });
            }
          }
          u.email = cleanEmail;
        }
        if (cleanName) u.display_name = cleanName;
        return sanitizeUser(u);
      }
      if (cleanEmail) {
        const dup = await d1.prepare("SELECT id FROM users WHERE email = ? AND id != ?").bind(cleanEmail, userId).first();
        if (dup) throw Object.assign(new Error("البريد الإلكتروني مستخدم بالفعل لحساب آخر."), { status: 409 });
      }
      if (cleanName && cleanEmail) {
        await d1.prepare("UPDATE users SET display_name = ?, email = ? WHERE id = ?").bind(cleanName, cleanEmail, userId).run();
      } else if (cleanName) {
        await d1.prepare("UPDATE users SET display_name = ? WHERE id = ?").bind(cleanName, userId).run();
      } else if (cleanEmail) {
        await d1.prepare("UPDATE users SET email = ? WHERE id = ?").bind(cleanEmail, userId).run();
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
      const res = await d1.prepare("UPDATE users SET password_hash = ? WHERE id = ?").bind(newPasswordHash, userId).run();
      return Boolean(res?.meta?.changes ?? true);
    },
    // ---------------- SESSIONS (HttpOnly Cookies) ----------------
    async createSession(userOrId, { ip = "", userAgent = "", ttlMs = 3650 * 24 * 60 * 60 * 1e3, persistent = true } = {}) {
      const userObj = typeof userOrId === "object" && userOrId !== null ? userOrId : await this.findUserById(userOrId) || { id: String(userOrId), role: "user" };
      const userId = userObj.id;
      const ttlSec = Math.max(300, Math.floor(ttlMs / 1e3));
      const rawToken = await signSessionToken(userObj, masterSecret, ttlSec, persistent);
      const tokenHash = await sha256Hex(rawToken);
      const now = Date.now();
      const expiresAt = now + ttlMs;
      const id = crypto.randomUUID();
      if (!d1) {
        mem.sessions.set(tokenHash, { id, user_id: userId, token_hash: tokenHash, expires_at: expiresAt });
        return { rawToken, expiresAt };
      }
      await d1.prepare(
        "INSERT INTO sessions (id, user_id, token_hash, expires_at, ip, user_agent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).bind(id, userId, tokenHash, expiresAt, String(ip).slice(0, 64), String(userAgent).slice(0, 200), now).run();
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
      const row = await d1.prepare(
        `SELECT u.* FROM sessions s
           JOIN users u ON u.id = s.user_id
           WHERE s.token_hash = ? AND s.expires_at > ?`
      ).bind(tokenHash, now).first();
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
        d1.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run().catch(() => {
        }),
        d1.prepare("INSERT OR IGNORE INTO revoked_sessions (token_hash, revoked_at) VALUES (?, ?)").bind(tokenHash, now).run().catch(() => {
        })
      ]);
    },
    async isSessionRevoked(tokenHash) {
      if (!tokenHash) return false;
      if (!d1) return mem.revokedSessions.has(tokenHash);
      try {
        const row = await d1.prepare("SELECT token_hash FROM revoked_sessions WHERE token_hash = ?").bind(tokenHash).first();
        return Boolean(row);
      } catch {
        return false;
      }
    },
    // ---------------- PERSONAL OPENAI API KEYS (fag_sk_*) ----------------
    async createUserApiKey(userId, name = "مفتاح API شخصي") {
      const rawKey = randomToken(24, "fag_sk_");
      const keyHash = await sha256Hex(rawKey);
      const keyPrefix = rawKey.slice(0, 14) + "••••";
      const id = crypto.randomUUID();
      const now = Date.now();
      const cleanName = String(name || "مفتاح API شخصي").trim().slice(0, 64);
      if (!d1) {
        mem.apiKeys.set(keyHash, {
          id,
          user_id: userId,
          name: cleanName,
          key_hash: keyHash,
          key_prefix: keyPrefix,
          last_used_at: null,
          created_at: now
        });
        return { id, name: cleanName, keyPrefix, rawKey, createdAt: now };
      }
      await d1.prepare(
        "INSERT INTO user_api_keys (id, user_id, name, key_hash, key_prefix, created_at) VALUES (?, ?, ?, ?, ?, ?)"
      ).bind(id, userId, cleanName, keyHash, keyPrefix, now).run();
      return { id, name: cleanName, keyPrefix, rawKey, createdAt: now };
    },
    async listUserApiKeys(userId) {
      if (!d1) {
        return Array.from(mem.apiKeys.values()).filter((k) => k.user_id === userId).map((k) => ({
          id: k.id,
          name: k.name,
          keyPrefix: k.key_prefix,
          lastUsedAt: k.last_used_at,
          createdAt: k.created_at
        }));
      }
      const res = await d1.prepare(
        "SELECT id, name, key_prefix, last_used_at, created_at FROM user_api_keys WHERE user_id = ? ORDER BY created_at DESC"
      ).bind(userId).all();
      return (res.results || []).map((k) => ({
        id: k.id,
        name: k.name,
        keyPrefix: k.key_prefix,
        lastUsedAt: k.last_used_at,
        createdAt: k.created_at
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
      await d1.prepare("DELETE FROM user_api_keys WHERE id = ? AND user_id = ?").bind(keyId, userId).run();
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
      const row = await d1.prepare(
        `SELECT u.*, k.id AS key_id FROM user_api_keys k
           JOIN users u ON u.id = k.user_id
           WHERE k.key_hash = ?`
      ).bind(keyHash).first();
      if (!row) return null;
      await d1.prepare("UPDATE user_api_keys SET last_used_at = ? WHERE id = ?").bind(now, row.key_id).run().catch(() => {
      });
      return sanitizeUser(row);
    },
    // ---------------- ENCRYPTED BYOK VAULT (AES-256-GCM) ----------------
    async setUserProviderKey(userId, provider, rawApiKey) {
      const p = String(provider || "").toLowerCase();
      if (!BYOK_PROVIDER_MAP[p]) {
        throw Object.assign(new Error(`Unsupported BYOK provider: ${provider}`), { status: 400 });
      }
      const cleanKey = String(rawApiKey || "").trim();
      if (cleanKey.length < 8) {
        throw Object.assign(new Error("API key appears too short."), { status: 400 });
      }
      const encrypted = await encryptSecret(cleanKey, masterSecret);
      const hint = maskSecretHint(cleanKey);
      const now = Date.now();
      if (!d1) {
        mem.providerKeys.set(`${userId}:${p}`, { user_id: userId, provider: p, encrypted_key: encrypted, key_hint: hint, updated_at: now });
        return { provider: p, keyHint: hint, updatedAt: now };
      }
      await d1.prepare(
        `INSERT INTO user_provider_keys (user_id, provider, encrypted_key, key_hint, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(user_id, provider)
           DO UPDATE SET encrypted_key = excluded.encrypted_key,
                         key_hint = excluded.key_hint,
                         updated_at = excluded.updated_at`
      ).bind(userId, p, encrypted, hint, now).run();
      return { provider: p, keyHint: hint, updatedAt: now };
    },
    async deleteUserProviderKey(userId, provider) {
      const p = String(provider || "").toLowerCase();
      if (!d1) {
        mem.providerKeys.delete(`${userId}:${p}`);
        return true;
      }
      await d1.prepare("DELETE FROM user_provider_keys WHERE user_id = ? AND provider = ?").bind(userId, p).run();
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
      const res = await d1.prepare("SELECT provider, key_hint, updated_at FROM user_provider_keys WHERE user_id = ?").bind(userId).all();
      return (res.results || []).map((r) => ({
        provider: r.provider,
        keyHint: r.key_hint,
        updatedAt: r.updated_at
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
          const res = await d1.prepare("SELECT provider, encrypted_key FROM user_provider_keys WHERE user_id = ?").bind(userId).all();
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
        }
      }
      return {
        effectiveEnv: { ...env, ...overrides },
        hasByok,
        byokProviders: Object.keys(overrides)
      };
    },
    // ---------------- PER-USER DAILY QUOTA ENFORCEMENT ----------------
    async getUserUsageToday(userId, day = getUtcDayString()) {
      if (!d1) {
        return mem.userUsage.get(`${day}:${userId}`) || {
          textCount: 0,
          imageCount: 0,
          videoCount: 0,
          ttsCount: 0,
          tokensEst: 0
        };
      }
      const row = await d1.prepare("SELECT text_count, image_count, video_count, tts_count, tokens_est FROM user_usage WHERE day = ? AND user_id = ?").bind(day, userId).first();
      return {
        textCount: Number(row?.text_count || 0),
        imageCount: Number(row?.image_count || 0),
        videoCount: Number(row?.video_count || 0),
        ttsCount: Number(row?.tts_count || 0),
        tokensEst: Number(row?.tokens_est || 0)
      };
    },
    async checkUserQuota(user, kind = "text", hasByok = false) {
      if (user.role === "admin" || hasByok && kind === "text") {
        return { allowed: true };
      }
      const usage = await this.getUserUsageToday(user.id);
      if (kind === "text" && usage.textCount >= user.dailyTextLimit) {
        return {
          allowed: false,
          message: `وصلت إلى حدك اليومي (${user.dailyTextLimit} رسالة). أضف مفاتيحك المجانية في قسم «مفاتيحي و BYOK» لفتح 26,000+ طلب يومياً بلا حدود!`
        };
      }
      if (kind === "image" && usage.imageCount >= user.dailyImageLimit) {
        return {
          allowed: false,
          message: `وصلت إلى حدك اليومي للصور (${user.dailyImageLimit} صور يومياً).`
        };
      }
      if (kind === "video" && usage.videoCount >= user.dailyVideoLimit) {
        return {
          allowed: false,
          message: `وصلت إلى حدك اليومي للفيديو (${user.dailyVideoLimit} مقاطع يومياً).`
        };
      }
      return { allowed: true };
    },
    async incrementUserUsage(userId, kind = "text", tokensEst = 0, day = getUtcDayString()) {
      const safeTok = Math.max(0, Math.round(Number(tokensEst) || 0));
      const incText = kind === "text" ? 1 : 0;
      const incImg = kind === "image" ? 1 : 0;
      const incVid = kind === "video" ? 1 : 0;
      const incTts = kind === "tts" ? 1 : 0;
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
        await d1.prepare(
          `INSERT INTO user_usage (day, user_id, text_count, image_count, video_count, tts_count, tokens_est)
             VALUES (?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(day, user_id)
             DO UPDATE SET text_count = text_count + excluded.text_count,
                           image_count = image_count + excluded.image_count,
                           video_count = video_count + excluded.video_count,
                           tts_count = tts_count + excluded.tts_count,
                           tokens_est = tokens_est + excluded.tokens_est`
        ).bind(day, userId, incText, incImg, incVid, incTts, safeTok).run();
      } catch {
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
          return { allowed: false, remaining: 0, retryAfterSec: Math.max(1, Math.ceil((cur.resetAt - now) / 1e3)) };
        }
        cur.count += 1;
        return { allowed: true, remaining: maxCount - cur.count, retryAfterSec: 0 };
      }
      try {
        const row = await d1.prepare("SELECT count, reset_at FROM rate_limits WHERE bucket_key = ?").bind(bucketKey).first();
        if (!row || Number(row.reset_at) <= now) {
          await d1.prepare(
            `INSERT INTO rate_limits (bucket_key, count, reset_at) VALUES (?, 1, ?)
               ON CONFLICT(bucket_key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`
          ).bind(bucketKey, nextReset).run();
          return { allowed: true, remaining: maxCount - 1, retryAfterSec: 0 };
        }
        const curCount = Number(row.count || 0);
        if (curCount >= maxCount) {
          return {
            allowed: false,
            remaining: 0,
            retryAfterSec: Math.max(1, Math.ceil((Number(row.reset_at) - now) / 1e3))
          };
        }
        await d1.prepare("UPDATE rate_limits SET count = count + 1 WHERE bucket_key = ?").bind(bucketKey).run();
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
        const row = await d1.prepare("SELECT content, provider, model, hits, expires_at FROM response_cache WHERE cache_key = ? AND expires_at > ?").bind(cacheKey, now).first();
        if (!row) return null;
        await d1.prepare("UPDATE response_cache SET hits = hits + 1 WHERE cache_key = ?").bind(cacheKey).run().catch(() => {
        });
        return {
          content: row.content,
          provider: row.provider,
          model: row.model,
          hits: Number(row.hits || 0) + 1
        };
      } catch {
        return null;
      }
    },
    async setCachedResponse(cacheKey, { content, provider, model }, ttlMs = 6 * 60 * 60 * 1e3) {
      const now = Date.now();
      const expiresAt = now + ttlMs;
      if (!d1) {
        mem.cache.set(cacheKey, { content, provider, model, hits: 0, expiresAt, createdAt: now });
        return;
      }
      try {
        await d1.prepare(
          `INSERT INTO response_cache (cache_key, content, provider, model, hits, expires_at, created_at)
             VALUES (?, ?, ?, ?, 0, ?, ?)
             ON CONFLICT(cache_key)
             DO UPDATE SET content = excluded.content, provider = excluded.provider, model = excluded.model, expires_at = excluded.expires_at`
        ).bind(cacheKey, content, provider, model, expiresAt, now).run();
      } catch {
      }
    },
    // ---------------- GLOBAL PROVIDER USAGE & COOLDOWNS ----------------
    async getUsageMap(day = getUtcDayString()) {
      const map = /* @__PURE__ */ new Map();
      if (!d1) {
        for (const [key, val] of mem.usage.entries()) {
          if (key.startsWith(`${day}:`)) map.set(key.slice(day.length + 1), { ...val });
        }
        return map;
      }
      try {
        const res = await d1.prepare("SELECT provider_id, count, tokens_est FROM usage WHERE day = ?").bind(day).all();
        for (const row of res.results || []) {
          map.set(row.provider_id, { count: Number(row.count || 0), tokensEst: Number(row.tokens_est || 0) });
        }
      } catch {
      }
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
        await d1.prepare(
          `INSERT INTO usage (day, provider_id, count, tokens_est) VALUES (?, ?, 1, ?)
             ON CONFLICT(day, provider_id)
             DO UPDATE SET count = count + 1, tokens_est = tokens_est + excluded.tokens_est`
        ).bind(day, providerId, safeTokens).run();
      } catch {
      }
    },
    async getCooldownMap(nowMs = Date.now()) {
      const map = /* @__PURE__ */ new Map();
      if (!d1) {
        for (const [id, entry] of mem.cooldown.entries()) {
          if (entry.untilTs > nowMs) map.set(id, { ...entry });
          else mem.cooldown.delete(id);
        }
        return map;
      }
      try {
        const res = await d1.prepare("SELECT provider_id, until_ts, reason, fail_count FROM cooldown WHERE until_ts > ?").bind(nowMs).all();
        for (const row of res.results || []) {
          map.set(row.provider_id, {
            untilTs: Number(row.until_ts),
            reason: row.reason || "Rate limited",
            failCount: Number(row.fail_count || 1)
          });
        }
      } catch {
      }
      return map;
    },
    async recordFailure(providerId, { status = 0, reason = "Error", isDailyExhausted = false } = {}) {
      const nowMs = Date.now();
      let prevFailCount = 0;
      if (!d1) {
        const prev = mem.cooldown.get(providerId);
        prevFailCount = prev && prev.untilTs > nowMs - 6e5 ? prev.failCount : 0;
      } else {
        try {
          const row = await d1.prepare("SELECT fail_count, updated_at FROM cooldown WHERE provider_id = ?").bind(providerId).first();
          if (row && Number(row.updated_at) > nowMs - 6e5) prevFailCount = Number(row.fail_count || 0);
        } catch {
        }
      }
      const failCount = prevFailCount + 1;
      let untilTs;
      if (isDailyExhausted) untilTs = getNextUtcMidnightMs(nowMs);
      else if (status === 401 || status === 403) untilTs = nowMs + 30 * 60 * 1e3;
      else if (status === 429) untilTs = nowMs + Math.min(10 * 60 * 1e3, 90 * 1e3 * failCount);
      else untilTs = nowMs + Math.min(5 * 60 * 1e3, 45 * 1e3 * failCount);
      const shortReason = String(reason || "Failed").slice(0, 180);
      if (!d1) {
        mem.cooldown.set(providerId, { untilTs, reason: shortReason, failCount, updatedAt: nowMs });
        return untilTs;
      }
      try {
        await d1.prepare(
          `INSERT INTO cooldown (provider_id, until_ts, reason, fail_count, updated_at)
             VALUES (?, ?, ?, ?, ?)
             ON CONFLICT(provider_id)
             DO UPDATE SET until_ts = excluded.until_ts, reason = excluded.reason, fail_count = excluded.fail_count, updated_at = excluded.updated_at`
        ).bind(providerId, untilTs, shortReason, failCount, nowMs).run();
      } catch {
      }
      return untilTs;
    },
    async clearCooldown(providerId) {
      if (!d1) {
        mem.cooldown.delete(providerId);
        return;
      }
      await d1.prepare("DELETE FROM cooldown WHERE provider_id = ?").bind(providerId).run().catch(() => {
      });
    },
    async clearAllCooldowns() {
      if (!d1) {
        mem.cooldown.clear();
        return;
      }
      await d1.prepare("DELETE FROM cooldown").run().catch(() => {
      });
    },
    // ---------------- STRICTLY TENANT-ISOLATED PROJECTS & MESSAGES ----------------
    async listProjects(userId, limit = 80) {
      if (!d1) {
        return Array.from(mem.projects.values()).filter((p) => p.user_id === userId).map((p) => ({ ...p, session_status: p.session_status === "done" ? "done" : "active" })).sort((a, b) => b.updated_at - a.updated_at).slice(0, limit);
      }
      try {
        const res = await d1.prepare(
          `SELECT p.id, p.user_id, p.title, p.system_prompt, p.session_status, p.created_at, p.updated_at,
                    (SELECT COUNT(*) FROM messages m WHERE m.project_id = p.id) AS message_count
             FROM projects p
             WHERE p.user_id = ?
             ORDER BY p.updated_at DESC
             LIMIT ?`
        ).bind(userId, limit).all();
        return (res.results || []).map((p) => ({
          ...p,
          session_status: p.session_status === "done" ? "done" : "active"
        }));
      } catch {
        return [];
      }
    },
    async getProject(id, userId) {
      if (!d1) {
        const p = mem.projects.get(id);
        return p && p.user_id === userId ? { ...p, session_status: p.session_status === "done" ? "done" : "active" } : null;
      }
      try {
        const row = await d1.prepare(
          "SELECT id, user_id, title, system_prompt, session_status, created_at, updated_at FROM projects WHERE id = ? AND user_id = ?"
        ).bind(id, userId).first();
        return row ? { ...row, session_status: row.session_status === "done" ? "done" : "active" } : null;
      } catch {
        return null;
      }
    },
    async createProject(userId, { id, title = "محادثة جديدة", systemPrompt = "", sessionStatus = "active" } = {}) {
      const projectId = id && /^[A-Za-z0-9_-]{6,64}$/.test(String(id)) ? String(id) : crypto.randomUUID();
      const now = Date.now();
      const cleanTitle = String(title || "محادثة جديدة").trim().slice(0, 120);
      const cleanStatus = sessionStatus === "done" ? "done" : "active";
      const record = {
        id: projectId,
        user_id: userId,
        title: cleanTitle,
        system_prompt: String(systemPrompt || "").slice(0, 4e3),
        session_status: cleanStatus,
        created_at: now,
        updated_at: now,
        message_count: 0
      };
      if (!d1) {
        mem.projects.set(projectId, record);
        if (!mem.messages.has(projectId)) mem.messages.set(projectId, []);
        return record;
      }
      await d1.prepare(
        "INSERT INTO projects (id, user_id, title, system_prompt, session_status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).bind(record.id, userId, record.title, record.system_prompt, record.session_status, now, now).run();
      return record;
    },
    async updateProject(id, userId, { title, systemPrompt, sessionStatus }) {
      const now = Date.now();
      const existing = await this.getProject(id, userId);
      if (!existing) return null;
      const nextTitle = title !== void 0 ? String(title).trim().slice(0, 120) || existing.title : existing.title;
      const nextSys = systemPrompt !== void 0 ? String(systemPrompt).slice(0, 4e3) : existing.system_prompt || "";
      const nextStatus = sessionStatus !== void 0 ? sessionStatus === "done" ? "done" : "active" : existing.session_status === "done" ? "done" : "active";
      if (!d1) {
        const updated = {
          ...existing,
          title: nextTitle,
          system_prompt: nextSys,
          session_status: nextStatus,
          updated_at: now
        };
        mem.projects.set(id, updated);
        return updated;
      }
      await d1.prepare(
        "UPDATE projects SET title = ?, system_prompt = ?, session_status = ?, updated_at = ? WHERE id = ? AND user_id = ?"
      ).bind(nextTitle, nextSys, nextStatus, now, id, userId).run();
      return {
        ...existing,
        title: nextTitle,
        system_prompt: nextSys,
        session_status: nextStatus,
        updated_at: now
      };
    },
    async restoreProjectSession(userId, { id, title, systemPrompt, sessionStatus, messages = [] } = {}) {
      if (!id || !/^[A-Za-z0-9_-]{6,64}$/.test(String(id))) return null;
      let existing = await this.getProject(id, userId);
      if (!existing) {
        if (!d1 && mem.projects.has(id) && mem.projects.get(id).user_id !== userId) return null;
        if (d1) {
          const other = await d1.prepare("SELECT user_id FROM projects WHERE id = ?").bind(id).first();
          if (other && other.user_id !== userId) return null;
        }
        existing = await this.createProject(userId, {
          id,
          title: title || "محادثة مستعادة",
          systemPrompt: systemPrompt || "",
          sessionStatus: sessionStatus === "done" ? "done" : "active"
        });
      }
      const currentMsgs = await this.listMessages(id, userId, 5);
      if (currentMsgs.length === 0 && Array.isArray(messages) && messages.length > 0) {
        for (const m of messages.slice(-24)) {
          if (!m || m.role !== "user" && m.role !== "assistant" || typeof m.content !== "string") continue;
          await this.addMessage({
            projectId: id,
            userId,
            role: m.role,
            content: m.content.slice(0, 32e3),
            model: m.model ? String(m.model).slice(0, 64) : null,
            failover: m.failover && typeof m.failover === "object" ? m.failover : null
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
      await d1.prepare("DELETE FROM messages WHERE project_id = ? AND user_id = ?").bind(id, userId).run();
      await d1.prepare("DELETE FROM projects WHERE id = ? AND user_id = ?").bind(id, userId).run();
      return true;
    },
    // ---------------- LIVE CLOUD PUBLISHED APPS (/app/:id) ----------------
    async createPublishedApp(userId, { id, projectId = null, title = "تطبيق سحابي حي", htmlCode = "" } = {}) {
      const cleanHtml = String(htmlCode || "").trim();
      if (cleanHtml.length < 20 || cleanHtml.length > 6e5) {
        throw Object.assign(new Error("HTML app payload must be between 20B and 600KB."), { status: 400 });
      }
      const appId = id && /^[a-z0-9-]{6,40}$/.test(String(id)) ? String(id) : "app-" + crypto.randomUUID().replace(/-/g, "").slice(0, 14);
      const cleanTitle = String(title || "تطبيق سحابي حي").trim().slice(0, 120);
      const now = Date.now();
      const rec = {
        id: appId,
        user_id: userId,
        project_id: projectId ? String(projectId).slice(0, 64) : null,
        title: cleanTitle,
        html_code: cleanHtml,
        created_at: now,
        updated_at: now
      };
      if (!d1) {
        const prev = mem.publishedApps.get(appId);
        if (prev && prev.user_id !== userId) {
          throw Object.assign(new Error("Forbidden app ID collision."), { status: 403 });
        }
        mem.publishedApps.set(appId, rec);
        return { id: appId, title: cleanTitle, projectId: rec.project_id, createdAt: now };
      }
      const existing = await d1.prepare("SELECT user_id FROM published_apps WHERE id = ?").bind(appId).first();
      if (existing && existing.user_id !== userId) {
        throw Object.assign(new Error("Forbidden app ID collision."), { status: 403 });
      }
      await d1.prepare(
        `INSERT INTO published_apps (id, user_id, project_id, title, html_code, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET title = excluded.title, html_code = excluded.html_code, updated_at = excluded.updated_at`
      ).bind(appId, userId, rec.project_id, cleanTitle, cleanHtml, now, now).run();
      return { id: appId, title: cleanTitle, projectId: rec.project_id, createdAt: now };
    },
    async getPublishedApp(appId) {
      const cleanId = String(appId || "").trim();
      if (!cleanId) return null;
      if (!d1) {
        const rec = mem.publishedApps.get(cleanId);
        return rec ? { ...rec } : null;
      }
      try {
        return await d1.prepare("SELECT * FROM published_apps WHERE id = ?").bind(cleanId).first() || null;
      } catch {
        return null;
      }
    },
    async listUserPublishedApps(userId, limit = 40) {
      if (!d1) {
        return Array.from(mem.publishedApps.values()).filter((a) => a.user_id === userId).sort((a, b) => b.updated_at - a.updated_at).slice(0, limit).map((a) => ({ id: a.id, title: a.title, projectId: a.project_id, updatedAt: a.updated_at }));
      }
      const res = await d1.prepare("SELECT id, title, project_id, updated_at FROM published_apps WHERE user_id = ? ORDER BY updated_at DESC LIMIT ?").bind(userId, limit).all();
      return (res.results || []).map((a) => ({
        id: a.id,
        title: a.title,
        projectId: a.project_id,
        updatedAt: a.updated_at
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
      await d1.prepare("DELETE FROM published_apps WHERE id = ? AND user_id = ?").bind(appId, userId).run();
      return { deleted: true, status: 200 };
    },
    async listMessages(projectId, userId, limit = 150) {
      const existing = await this.getProject(projectId, userId);
      if (!existing) return [];
      if (!d1) {
        return (mem.messages.get(projectId) || []).slice(-limit);
      }
      try {
        const res = await d1.prepare(
          `SELECT id, project_id, user_id, role, content, provider, model, latency_ms,
                    failover_json, media_type, media_key, media_meta_json, created_at
             FROM messages
             WHERE project_id = ? AND user_id = ?
             ORDER BY id ASC
             LIMIT ?`
        ).bind(projectId, userId, limit).all();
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
      mediaMeta = null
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
          created_at: now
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
      const insertRes = await d1.prepare(
        `INSERT INTO messages
            (project_id, user_id, role, content, provider, model, latency_ms, failover_json, media_type, media_key, media_meta_json, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(projectId, userId, role, content, provider, model, latencyMs, failoverJson, mediaType, mediaKey, mediaMetaJson, now).run();
      await d1.prepare("UPDATE projects SET updated_at = ? WHERE id = ? AND user_id = ?").bind(now, projectId, userId).run();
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
        created_at: now
      });
    },
    async getContextMessages(projectId, userId) {
      const all = await this.listMessages(projectId, userId, 120);
      const recent = all.slice(-GATEWAY_CONFIG.maxContextMessages);
      const selected = [];
      let totalChars = 0;
      for (let i = recent.length - 1; i >= 0; i--) {
        const m = recent[i];
        const text = String(m.content || "");
        if (totalChars + text.length > GATEWAY_CONFIG.maxContextChars && selected.length > 0) break;
        selected.unshift({ role: m.role, content: text });
        totalChars += text.length;
      }
      return selected;
    },
    async deleteLastAssistantMessage(projectId, userId) {
      if (!d1) {
        const list = mem.messages.get(projectId) || [];
        if (list.length > 0 && list[list.length - 1].role === "assistant") {
          list.pop();
          return true;
        }
        return false;
      }
      const last = await d1.prepare("SELECT id, role FROM messages WHERE project_id = ? AND user_id = ? ORDER BY id DESC LIMIT 1").bind(projectId, userId).first();
      if (last && last.role === "assistant") {
        await d1.prepare("DELETE FROM messages WHERE id = ?").bind(last.id).run();
        return true;
      }
      return false;
    },
    // ---------------- ADMIN DASHBOARD & ANALYTICS ----------------
    async listUsersAdmin(limit = 100) {
      const day = getUtcDayString();
      if (!d1) {
        return Array.from(mem.users.values()).sort((a, b) => b.created_at - a.created_at).slice(0, limit).map((u) => {
          const uu = mem.userUsage.get(`${day}:${u.id}`) || { textCount: 0, imageCount: 0, videoCount: 0, tokensEst: 0 };
          return { ...sanitizeUser(u), todayUsage: uu };
        });
      }
      const res = await d1.prepare(
        `SELECT u.*, COALESCE(uu.text_count, 0) AS u_text, COALESCE(uu.image_count, 0) AS u_image,
                  COALESCE(uu.video_count, 0) AS u_video, COALESCE(uu.tokens_est, 0) AS u_tokens
           FROM users u
           LEFT JOIN user_usage uu ON uu.user_id = u.id AND uu.day = ?
           ORDER BY u.created_at DESC
           LIMIT ?`
      ).bind(day, limit).all();
      return (res.results || []).map((r) => ({
        ...sanitizeUser(r),
        todayUsage: {
          textCount: Number(r.u_text || 0),
          imageCount: Number(r.u_image || 0),
          videoCount: Number(r.u_video || 0),
          tokensEst: Number(r.u_tokens || 0)
        }
      }));
    },
    async updateUserAdmin(targetUserId, patch = {}) {
      const fields = {};
      if (patch.status && ["active", "suspended"].includes(patch.status)) fields.status = patch.status;
      if (patch.role && ["admin", "user"].includes(patch.role)) fields.role = patch.role;
      if (Number.isFinite(Number(patch.dailyTextLimit))) fields.daily_text_limit = Math.max(0, Number(patch.dailyTextLimit));
      if (Number.isFinite(Number(patch.dailyImageLimit))) fields.daily_image_limit = Math.max(0, Number(patch.dailyImageLimit));
      if (Number.isFinite(Number(patch.dailyVideoLimit))) fields.daily_video_limit = Math.max(0, Number(patch.dailyVideoLimit));
      if (!d1) {
        const u = mem.users.get(targetUserId);
        if (!u) return null;
        Object.assign(u, fields);
        return sanitizeUser(u);
      }
      const existing = await d1.prepare("SELECT * FROM users WHERE id = ?").bind(targetUserId).first();
      if (!existing) return null;
      const merged = { ...existing, ...fields };
      await d1.prepare(
        `UPDATE users SET status = ?, role = ?, daily_text_limit = ?, daily_image_limit = ?, daily_video_limit = ? WHERE id = ?`
      ).bind(merged.status, merged.role, merged.daily_text_limit, merged.daily_image_limit, merged.daily_video_limit, targetUserId).run();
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
      const estimatedUsdSaved = Number((totalTokens / 1e6 * 3).toFixed(3));
      let avgLatencyMs = 0;
      let cacheHits = 0;
      let totalUsers = d1 ? 0 : mem.users.size;
      if (!d1) {
        for (const c of mem.cache.values()) cacheHits += c.hits;
      } else {
        try {
          const [latRow, userRow, cacheRow] = await Promise.all([
            d1.prepare("SELECT AVG(latency_ms) AS avg_ms FROM request_logs WHERE day = ? AND status = 200").bind(day).first(),
            d1.prepare("SELECT COUNT(*) AS cnt FROM users").first(),
            d1.prepare("SELECT SUM(hits) AS h FROM response_cache").first()
          ]);
          avgLatencyMs = Math.round(Number(latRow?.avg_ms || 0));
          totalUsers = Number(userRow?.cnt || 0);
          cacheHits = Number(cacheRow?.h || 0);
        } catch {
        }
      }
      return { totalRequests, totalTokens, estimatedUsdSaved, avgLatencyMs, totalUsers, cacheHits };
    },
    async logRequest({ userId = null, endpoint, taskType, selectedProvider, usedByok = false, cacheHit = false, attempts = 1, latencyMs = 0, status = 200 }) {
      if (!d1) {
        mem.logs.push({ day: getUtcDayString(), userId, endpoint, taskType, selectedProvider, usedByok, cacheHit, attempts, latencyMs, status, createdAt: Date.now() });
        return;
      }
      try {
        await d1.prepare(
          `INSERT INTO request_logs (day, user_id, endpoint, task_type, selected_provider, used_byok, cache_hit, attempts, latency_ms, status, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          getUtcDayString(),
          userId,
          endpoint,
          taskType || "chat",
          selectedProvider || null,
          usedByok ? 1 : 0,
          cacheHit ? 1 : 0,
          attempts || 1,
          latencyMs || 0,
          status || 200,
          Date.now()
        ).run();
      } catch {
      }
    }
  };
}
__name(createRepository, "createRepository");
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
    lastLoginAt: Number(u.last_login_at || 0)
  };
}
__name(sanitizeUser, "sanitizeUser");
function hydrateMessageRow(row) {
  let failover = null;
  let mediaMeta = null;
  try {
    if (row.failover_json) failover = JSON.parse(row.failover_json);
  } catch {
  }
  try {
    if (row.media_meta_json) mediaMeta = JSON.parse(row.media_meta_json);
  } catch {
  }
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
    createdAt: row.created_at
  };
}
__name(hydrateMessageRow, "hydrateMessageRow");

// src/core/media.js
function createMediaStore(env) {
  const bucket = env?.MEDIA && typeof env.MEDIA.put === "function" ? env.MEDIA : null;
  return {
    isPersistent: Boolean(bucket),
    /**
     * Persists binary media bytes to R2 or returns an inline data URI if R2 is unbound.
     */
    async save({ bytes, contentType, extension, prefix = "media", customMeta = {} }) {
      const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
      const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const key = `${prefix}/${day}/${crypto.randomUUID()}.${extension}`;
      if (!bucket) {
        const b64 = uint8ArrayToBase64(u8);
        return {
          key: null,
          url: `data:${contentType};base64,${b64}`,
          storedInR2: false,
          size: u8.byteLength,
          contentType
        };
      }
      await bucket.put(key, u8, {
        httpMetadata: {
          contentType,
          cacheControl: "public, max-age=31536000, immutable"
        },
        customMetadata: customMeta
      });
      return {
        key,
        url: `/api/media/${encodeURIComponent(key)}`,
        storedInR2: true,
        size: u8.byteLength,
        contentType
      };
    },
    /**
     * Streams a stored media asset from R2 with full HTTP Range support (206 Partial Content).
     */
    async serve(key, request) {
      if (!bucket) {
        return new Response("R2 MEDIA binding is not configured.", {
          status: 404,
          headers: CORS_HEADERS
        });
      }
      const decodedKey = decodeURIComponent(key);
      if (!decodedKey || decodedKey.includes("..") || decodedKey.startsWith("/")) {
        return new Response("Invalid media key.", { status: 400, headers: CORS_HEADERS });
      }
      const rangeHeader = request.headers.get("Range");
      let object;
      let status = 200;
      const headers = new Headers({
        ...CORS_HEADERS,
        ...buildSecurityHeaders(request),
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=86400"
      });
      if (rangeHeader && rangeHeader.startsWith("bytes=")) {
        const headObj = await bucket.head(decodedKey);
        if (!headObj) {
          return new Response("Media not found.", { status: 404, headers: CORS_HEADERS });
        }
        const totalSize = headObj.size;
        const [startStr, endStr] = rangeHeader.replace("bytes=", "").split("-");
        const start = startStr ? parseInt(startStr, 10) : 0;
        const end = endStr ? Math.min(parseInt(endStr, 10), totalSize - 1) : totalSize - 1;
        if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start > end || start >= totalSize) {
          return new Response("Requested Range Not Satisfiable", {
            status: 416,
            headers: { ...CORS_HEADERS, "Content-Range": `bytes */${totalSize}` }
          });
        }
        const length = end - start + 1;
        object = await bucket.get(decodedKey, { range: { offset: start, length } });
        if (!object) {
          return new Response("Media not found.", { status: 404, headers: CORS_HEADERS });
        }
        status = 206;
        headers.set("Content-Range", `bytes ${start}-${end}/${totalSize}`);
        headers.set("Content-Length", String(length));
      } else {
        object = await bucket.get(decodedKey);
        if (!object) {
          return new Response("Media not found.", { status: 404, headers: CORS_HEADERS });
        }
        headers.set("Content-Length", String(object.size));
      }
      headers.set("Content-Type", object.httpMetadata?.contentType || "application/octet-stream");
      if (object.httpEtag) {
        headers.set("ETag", object.httpEtag);
      }
      const url = new URL(request.url);
      if (url.searchParams.get("download") === "1") {
        const fileName = decodedKey.split("/").pop() || "media";
        headers.set("Content-Disposition", `attachment; filename="${fileName}"`);
      }
      return new Response(object.body, { status, headers });
    }
  };
}
__name(createMediaStore, "createMediaStore");

// src/core/providers.js
var ProviderError = class extends Error {
  static {
    __name(this, "ProviderError");
  }
  constructor(message, { status = 0, code = "upstream_error", isDailyExhausted = false, isTimeout = false } = {}) {
    super(message);
    this.name = "ProviderError";
    this.status = status;
    this.code = code;
    this.isDailyExhausted = isDailyExhausted;
    this.isTimeout = isTimeout;
  }
};
async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err?.name === "AbortError") {
      throw new ProviderError(`Timeout after ${timeoutMs}ms`, {
        status: 504,
        code: "timeout",
        isTimeout: true
      });
    }
    throw new ProviderError(err?.message || "Network request failed", {
      status: 502,
      code: "network_error"
    });
  } finally {
    clearTimeout(timer);
  }
}
__name(fetchWithTimeout, "fetchWithTimeout");
function detectDailyExhaustion(status, errorBody) {
  if (status !== 429 && status !== 402) return false;
  const lower = String(errorBody || "").toLowerCase();
  return lower.includes("per day") || lower.includes("daily") || lower.includes("rpd") || lower.includes("quota exceeded") || lower.includes("insufficient_quota") || lower.includes("credit");
}
__name(detectDailyExhaustion, "detectDailyExhaustion");
function normalizeMessagesForModel(messages, model, forceFoldSystem = false) {
  const supportsVision = Boolean(model.supportsVision);
  const foldSystem = forceFoldSystem || model.supportsSystemRole === false;
  const systemParts = [];
  const nonSystem = [];
  for (const raw of messages || []) {
    const role = raw.role || "user";
    let content = raw.content;
    if (!supportsVision && Array.isArray(content)) {
      const texts = [];
      let hadImage = false;
      for (const part of content) {
        if (part?.type === "text" && part.text) texts.push(part.text);
        else if (part?.type === "image_url") hadImage = true;
      }
      content = texts.join("\n") + (hadImage ? "\n[ملاحظة: أرفق المستخدم صورة مع هذا السؤال]" : "");
    }
    if (foldSystem && role === "system") {
      systemParts.push(typeof content === "string" ? content : JSON.stringify(content));
    } else {
      nonSystem.push({ role, content });
    }
  }
  if (foldSystem && systemParts.length > 0) {
    const sysPrefix = `[تعليمات النظام]
${systemParts.join("\n")}
[نهاية التعليمات]

`;
    const firstUserIdx = nonSystem.findIndex((m) => m.role === "user");
    if (firstUserIdx >= 0) {
      const target = nonSystem[firstUserIdx];
      if (typeof target.content === "string") {
        nonSystem[firstUserIdx] = { role: "user", content: sysPrefix + target.content };
      } else if (Array.isArray(target.content)) {
        nonSystem[firstUserIdx] = {
          role: "user",
          content: [{ type: "text", text: sysPrefix }, ...target.content]
        };
      }
    } else {
      nonSystem.unshift({ role: "user", content: sysPrefix });
    }
  }
  return nonSystem;
}
__name(normalizeMessagesForModel, "normalizeMessagesForModel");
async function invokeTextModel(model, messages, options, env) {
  const timeoutMs = options.timeoutMs || model.timeoutMs || GATEWAY_CONFIG.defaultTimeoutMs;
  const temperature = options.temperature ?? GATEWAY_CONFIG.defaultTemperature;
  const maxTokens = options.maxTokens ?? GATEWAY_CONFIG.defaultMaxTokens;
  const deepThinking = Boolean(options.deepThinking);
  if (model.provider === "cloudflare") {
    const cfMessages = normalizeMessagesForModel(messages, model, false);
    return invokeCloudflareText(model, cfMessages, { temperature, maxTokens, timeoutMs, deepThinking }, env);
  }
  const normalized = normalizeMessagesForModel(messages, model, false);
  try {
    return await invokeOpenAiCompatible(model, normalized, { temperature, maxTokens, timeoutMs }, env);
  } catch (err) {
    if (err?.status === 400 && /developer instruction|system.*not.*enabled|system role/i.test(err.message || "")) {
      const folded = normalizeMessagesForModel(messages, model, true);
      return invokeOpenAiCompatible(model, folded, { temperature, maxTokens, timeoutMs }, env);
    }
    throw err;
  }
}
__name(invokeTextModel, "invokeTextModel");
async function invokeOpenAiCompatible(model, messages, { temperature, maxTokens, timeoutMs }, env) {
  const apiKey = env?.[model.secretEnv];
  if (!apiKey) {
    throw new ProviderError(`Missing secret ${model.secretEnv}`, { status: 401, code: "missing_key" });
  }
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey.trim()}`
  };
  if (model.provider === "openrouter") {
    headers["HTTP-Referer"] = "https://free-ai-gateway.workers.dev";
    headers["X-Title"] = `${GATEWAY_CONFIG.brandName} by ${GATEWAY_CONFIG.author}`;
  }
  const payload = {
    model: model.apiModel,
    messages,
    temperature,
    max_tokens: maxTokens,
    stream: false
  };
  const res = await fetchWithTimeout(
    model.endpoint,
    {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    },
    timeoutMs
  );
  if (!res.ok) {
    const errText = sanitizeErrorMessage(await res.text().catch(() => ""), env);
    throw new ProviderError(`HTTP ${res.status}: ${errText}`, {
      status: res.status,
      code: res.status === 429 ? "rate_limited" : "http_error",
      isDailyExhausted: detectDailyExhaustion(res.status, errText)
    });
  }
  const data = await res.json();
  const choice = data?.choices?.[0];
  let content = choice?.message?.content;
  if (Array.isArray(content)) {
    content = content.map((part) => typeof part === "string" ? part : part?.text || "").join("");
  }
  const reasoning = choice?.message?.reasoning_content || choice?.message?.reasoning || null;
  if (!content || typeof content !== "string" || content.trim().length === 0) {
    if (reasoning && typeof reasoning === "string" && reasoning.trim().length > 0) {
      content = reasoning;
    } else {
      throw new ProviderError("Empty response content from upstream model", {
        status: 502,
        code: "empty_response"
      });
    }
  }
  const usage = data?.usage || {};
  const promptTokens = Number(usage.prompt_tokens || estimateTokens(messages));
  const completionTokens = Number(usage.completion_tokens || Math.ceil(content.length / 4));
  return {
    content,
    reasoning,
    finishReason: choice?.finish_reason || "stop",
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: Number(usage.total_tokens || promptTokens + completionTokens)
    }
  };
}
__name(invokeOpenAiCompatible, "invokeOpenAiCompatible");
async function invokeCloudflareText(model, messages, { temperature, maxTokens, timeoutMs, deepThinking }, env) {
  if (!env?.AI || typeof env.AI.run !== "function") {
    throw new ProviderError("Cloudflare Workers AI binding (AI) is not configured.", {
      status: 503,
      code: "missing_binding"
    });
  }
  const cfPayload = {
    messages,
    temperature,
    max_tokens: maxTokens
  };
  if (deepThinking && model.supportsReasoning && (model.apiModel.includes("qwen3") || model.apiModel.includes("gpt-oss"))) {
    cfPayload.reasoning_effort = "high";
  }
  const runPromise = env.AI.run(model.apiModel, cfPayload);
  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(
      () => reject(
        new ProviderError(`Workers AI timeout after ${timeoutMs}ms`, {
          status: 504,
          code: "timeout",
          isTimeout: true
        })
      ),
      timeoutMs
    );
  });
  let result;
  try {
    result = await Promise.race([runPromise, timeoutPromise]);
  } catch (err) {
    if (err instanceof ProviderError) throw err;
    const msg = sanitizeErrorMessage(err?.message || String(err), env);
    const isQuota = msg.toLowerCase().includes("neuron") || msg.toLowerCase().includes("limit");
    throw new ProviderError(msg, {
      status: isQuota ? 429 : 502,
      code: isQuota ? "rate_limited" : "workers_ai_error",
      isDailyExhausted: isQuota
    });
  } finally {
    clearTimeout(timer);
  }
  const choiceMsg = result?.choices?.[0]?.message || null;
  let content = typeof result === "string" ? result : result?.response || choiceMsg?.content || "";
  if (Array.isArray(content)) {
    content = content.map((p) => typeof p === "string" ? p : p?.text || "").join("");
  }
  const reasoning = choiceMsg?.reasoning_content || choiceMsg?.reasoning || result?.reasoning || null;
  if ((!content || typeof content !== "string" || content.trim().length === 0) && reasoning) {
    content = reasoning;
  }
  if (!content || typeof content !== "string" || content.trim().length === 0) {
    throw new ProviderError("Workers AI returned empty response", { status: 502, code: "empty_response" });
  }
  const promptTokens = Number(result?.usage?.prompt_tokens || estimateTokens(messages));
  const completionTokens = Number(result?.usage?.completion_tokens || Math.ceil(content.length / 4));
  return {
    content,
    reasoning,
    finishReason: result?.choices?.[0]?.finish_reason || "stop",
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: Number(result?.usage?.total_tokens || promptTokens + completionTokens)
    }
  };
}
__name(invokeCloudflareText, "invokeCloudflareText");
async function invokeTextModelStream(model, messages, options, env) {
  const timeoutMs = options.timeoutMs || model.timeoutMs || GATEWAY_CONFIG.defaultTimeoutMs;
  const temperature = options.temperature ?? GATEWAY_CONFIG.defaultTemperature;
  const maxTokens = options.maxTokens ?? GATEWAY_CONFIG.defaultMaxTokens;
  const deepThinking = Boolean(options.deepThinking);
  const normalized = normalizeMessagesForModel(messages, model, false);
  if (model.provider === "cloudflare") {
    if (!env?.AI || typeof env.AI.run !== "function") {
      throw new ProviderError("Cloudflare Workers AI binding (AI) is not configured.", {
        status: 503,
        code: "missing_binding"
      });
    }
    const cfPayload = {
      messages: normalized,
      temperature,
      max_tokens: maxTokens,
      stream: true
    };
    if (deepThinking && model.supportsReasoning && (model.apiModel.includes("qwen3") || model.apiModel.includes("gpt-oss"))) {
      cfPayload.reasoning_effort = "high";
    }
    let res;
    try {
      res = await env.AI.run(model.apiModel, cfPayload);
    } catch (streamErr) {
      const fallback = await invokeCloudflareText(model, normalized, { temperature, maxTokens, timeoutMs, deepThinking }, env);
      return async function* () {
        if (fallback.reasoning) yield { delta: "", reasoningDelta: fallback.reasoning };
        const step = 28;
        for (let i = 0; i < fallback.content.length; i += step) {
          yield { delta: fallback.content.slice(i, i + step), reasoningDelta: "" };
        }
      }();
    }
    if (res instanceof ReadableStream) {
      return parseSseReadableStream(res, "cloudflare");
    }
    const choiceMsg = res?.choices?.[0]?.message || null;
    const text = typeof res === "string" ? res : res?.response || choiceMsg?.content || "";
    const reasoning = choiceMsg?.reasoning_content || choiceMsg?.reasoning || "";
    if (!text && !reasoning) throw new ProviderError("Workers AI returned empty stream response", { status: 502 });
    return async function* () {
      if (reasoning) yield { delta: "", reasoningDelta: reasoning };
      const finalOut = text || reasoning;
      const step = 28;
      for (let i = 0; i < finalOut.length; i += step) {
        yield { delta: finalOut.slice(i, i + step), reasoningDelta: "" };
      }
    }();
  }
  const apiKey = env?.[model.secretEnv];
  if (!apiKey) {
    throw new ProviderError(`Missing secret ${model.secretEnv}`, { status: 401, code: "missing_key" });
  }
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey.trim()}`
  };
  if (model.provider === "openrouter") {
    headers["HTTP-Referer"] = "https://free-ai-gateway.workers.dev";
    headers["X-Title"] = `${GATEWAY_CONFIG.brandName} by ${GATEWAY_CONFIG.author}`;
  }
  const doOpenStream = /* @__PURE__ */ __name(async (msgs) => {
    const res = await fetchWithTimeout(
      model.endpoint,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: model.apiModel,
          messages: msgs,
          temperature,
          max_tokens: maxTokens,
          stream: true
        })
      },
      timeoutMs
    );
    if (!res.ok) {
      const errText = sanitizeErrorMessage(await res.text().catch(() => ""), env);
      throw new ProviderError(`HTTP ${res.status}: ${errText}`, {
        status: res.status,
        code: res.status === 429 ? "rate_limited" : "http_error",
        isDailyExhausted: detectDailyExhaustion(res.status, errText)
      });
    }
    if (!res.body) {
      throw new ProviderError("Upstream stream body missing", { status: 502, code: "empty_stream" });
    }
    return parseSseReadableStream(res.body, "openai");
  }, "doOpenStream");
  try {
    return await doOpenStream(normalized);
  } catch (err) {
    if (err?.status === 400 && /developer instruction|system.*not.*enabled|system role/i.test(err.message || "")) {
      const folded = normalizeMessagesForModel(messages, model, true);
      return doOpenStream(folded);
    }
    throw err;
  }
}
__name(invokeTextModelStream, "invokeTextModelStream");
async function* parseSseReadableStream(readable, mode = "openai") {
  const reader = readable.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let nlIdx;
      while ((nlIdx = buffer.indexOf("\n")) >= 0) {
        const line = buffer.slice(0, nlIdx).trim();
        buffer = buffer.slice(nlIdx + 1);
        if (!line || !line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        try {
          const parsed = JSON.parse(payload);
          const deltaObj = parsed?.choices?.[0]?.delta || {};
          const delta = typeof deltaObj.content === "string" ? deltaObj.content : mode === "cloudflare" && typeof parsed?.response === "string" ? parsed.response : "";
          const reasoningDelta = typeof deltaObj.reasoning_content === "string" ? deltaObj.reasoning_content : typeof deltaObj.reasoning === "string" ? deltaObj.reasoning : "";
          if (delta || reasoningDelta) yield { delta, reasoningDelta };
        } catch {
        }
      }
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {
    }
  }
}
__name(parseSseReadableStream, "parseSseReadableStream");
function detectImageMime(bytes) {
  if (bytes.length >= 4 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) {
    return { contentType: "image/png", extension: "png" };
  }
  if (bytes.length >= 4 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70) {
    return { contentType: "image/webp", extension: "webp" };
  }
  return { contentType: "image/jpeg", extension: "jpg" };
}
__name(detectImageMime, "detectImageMime");
async function normalizeImageOutput(result) {
  if (result && typeof result.image === "string") {
    const bytes = base64ToUint8Array(result.image);
    return { bytes, ...detectImageMime(bytes) };
  }
  if (result instanceof ReadableStream) {
    const bytes = new Uint8Array(await new Response(result).arrayBuffer());
    return { bytes, ...detectImageMime(bytes) };
  }
  if (result instanceof Uint8Array || result instanceof ArrayBuffer) {
    const bytes = result instanceof Uint8Array ? result : new Uint8Array(result);
    return { bytes, ...detectImageMime(bytes) };
  }
  return null;
}
__name(normalizeImageOutput, "normalizeImageOutput");
async function invokeImageEngine(prompt, { engine = "auto", aspectRatio = "1:1", steps = 4, negativePrompt = "", seed } = {}, env) {
  if (!env?.AI || typeof env.AI.run !== "function") {
    throw new ProviderError("Cloudflare Workers AI binding (AI) is required for image generation.", {
      status: 503,
      code: "missing_binding"
    });
  }
  const ratio = IMAGE_ASPECT_RATIOS[aspectRatio] || IMAGE_ASPECT_RATIOS["1:1"];
  const cleanPrompt = String(prompt || "").slice(0, 2e3);
  const requested = IMAGE_ENGINES.find((e) => e.id === engine || e.apiModel === engine);
  const chain = requested ? [requested, ...IMAGE_ENGINES.filter((e) => e.id !== requested.id)] : aspectRatio !== "1:1" ? [IMAGE_ENGINES[1], IMAGE_ENGINES[0], IMAGE_ENGINES[2]] : [IMAGE_ENGINES[0], IMAGE_ENGINES[1], IMAGE_ENGINES[2]];
  let lastError = null;
  for (const item of chain) {
    try {
      let payload;
      if (item.mode === "flux") {
        payload = {
          prompt: cleanPrompt,
          steps: Math.max(1, Math.min(8, Number(steps) || 4)),
          ...Number.isInteger(seed) ? { seed } : {}
        };
      } else if (item.mode === "leonardo-json") {
        payload = {
          prompt: cleanPrompt,
          width: ratio.width,
          height: ratio.height,
          num_steps: Math.max(10, Math.min(30, Number(steps) > 8 ? Number(steps) : 20)),
          guidance: 4.5,
          ...Number.isInteger(seed) ? { seed } : {}
        };
      } else {
        payload = {
          prompt: cleanPrompt,
          negative_prompt: negativePrompt || "blurry, low quality, distorted, watermark, deformed",
          width: ratio.width,
          height: ratio.height,
          num_steps: 20,
          guidance: 4.5,
          ...Number.isInteger(seed) ? { seed } : {}
        };
      }
      const raw = await env.AI.run(item.apiModel, payload);
      const img = await normalizeImageOutput(raw);
      if (img && img.bytes.byteLength > 0) {
        return {
          ...img,
          engineId: item.id,
          engineLabel: item.label,
          apiModel: item.apiModel
        };
      }
      lastError = new ProviderError(`Unexpected empty output from ${item.label}`, { status: 502, code: "invalid_media" });
    } catch (err) {
      lastError = new ProviderError(sanitizeErrorMessage(err?.message || String(err), env), {
        status: err?.status || 502,
        code: "image_generation_error"
      });
    }
  }
  throw lastError || new ProviderError("All image generation engines failed.", { status: 502, code: "image_failed" });
}
__name(invokeImageEngine, "invokeImageEngine");
async function invokeFluxImage(prompt, options = {}, env) {
  return invokeImageEngine(prompt, { engine: "flux-1-schnell", ...options }, env);
}
__name(invokeFluxImage, "invokeFluxImage");
async function invokeGeminiTts(text, { voiceName = MEDIA_MODELS.tts.defaultVoice } = {}, env) {
  const apiKey = env?.GEMINI_KEY;
  if (!apiKey) {
    throw new ProviderError("GEMINI_KEY is required for Arabic TTS voiceover.", {
      status: 503,
      code: "missing_key"
    });
  }
  const candidateModels = [MEDIA_MODELS.tts.apiModel, MEDIA_MODELS.tts.fallbackModel];
  let lastError = null;
  for (const modelName of candidateModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      modelName
    )}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
    const body = {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `اقرأ النص التالي بصوت عربي واضح وطبيعي وبنبرة احترافية بدون أي إضافات:

${String(text).slice(
                0,
                1500
              )}`
            }
          ]
        }
      ],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voiceName || "Aoede"
            }
          }
        }
      }
    };
    try {
      const res = await fetchWithTimeout(
        url,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        },
        3e4
      );
      if (!res.ok) {
        const errText = sanitizeErrorMessage(await res.text().catch(() => ""), env);
        lastError = new ProviderError(`Gemini TTS HTTP ${res.status}: ${errText}`, {
          status: res.status,
          code: "tts_error",
          isDailyExhausted: detectDailyExhaustion(res.status, errText)
        });
        continue;
      }
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find((p) => p?.inlineData?.data);
      if (!audioPart) {
        lastError = new ProviderError("Gemini TTS returned no inline audio data.", {
          status: 502,
          code: "tts_empty"
        });
        continue;
      }
      const mimeType = audioPart.inlineData.mimeType || "audio/L16;codec=pcm;rate=24000";
      const rawBytes = base64ToUint8Array(audioPart.inlineData.data);
      if (/l16|pcm/i.test(mimeType)) {
        const sampleRate = parseSampleRateFromMime(mimeType, 24e3);
        const wavBytes = encodePcmToWav(rawBytes, sampleRate, 1, 16);
        return {
          bytes: wavBytes,
          contentType: "audio/wav",
          extension: "wav",
          model: modelName
        };
      }
      const ext = mimeType.includes("mpeg") || mimeType.includes("mp3") ? "mp3" : "wav";
      return {
        bytes: rawBytes,
        contentType: mimeType,
        extension: ext,
        model: modelName
      };
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new ProviderError("Gemini TTS generation failed.", { status: 502, code: "tts_error" });
}
__name(invokeGeminiTts, "invokeGeminiTts");
async function invokeLtxVideo(prompt, { durationSec = 5, width = 768, height = 512 } = {}, env) {
  const spaceBase = MEDIA_MODELS.video.spaceUrl.replace(/\/$/, "");
  const headers = { "Content-Type": "application/json" };
  if (env?.HF_TOKEN && env.HF_TOKEN.trim().length > 0) {
    headers.Authorization = `Bearer ${env.HF_TOKEN.trim()}`;
  }
  let endpointName = "text_to_video";
  let payloadData = [
    String(prompt).slice(0, 800),
    "worst quality, inconsistent motion, blurry, jittery, distorted",
    null,
    // input image
    null,
    // input video
    height,
    width,
    "text-to-video",
    durationSec,
    9,
    // frame/step preset
    42,
    // seed
    true,
    // randomize seed
    1,
    // guidance
    true
    // improve texture
  ];
  try {
    const infoRes = await fetchWithTimeout(`${spaceBase}/gradio_api/info`, { headers }, 1e4);
    if (infoRes.ok) {
      const info = await infoRes.json();
      const named = info?.named_endpoints || {};
      const preferredNames = ["/text_to_video", "/generate_video", "/generate", "/predict"];
      const foundKey = preferredNames.find((k) => named[k]) || Object.keys(named).find(
        (k) => (named[k]?.parameters || []).some((p) => /prompt/i.test(p?.parameter_name || p?.label || ""))
      );
      if (foundKey && Array.isArray(named[foundKey]?.parameters)) {
        endpointName = foundKey.replace(/^\//, "");
        payloadData = named[foundKey].parameters.map((param) => {
          const pname = String(param.parameter_name || param.label || "").toLowerCase();
          if (pname.includes("negative")) {
            return "worst quality, inconsistent motion, blurry, jittery, distorted";
          }
          if (pname.includes("prompt")) {
            return String(prompt).slice(0, 800);
          }
          if (pname === "height" || pname.includes("height")) return height;
          if (pname === "width" || pname.includes("width")) return width;
          if (pname.includes("duration")) return durationSec;
          if (pname.includes("mode")) return "text-to-video";
          if (param.parameter_has_default) return param.parameter_default;
          return null;
        });
      }
    }
  } catch {
  }
  const callUrl = `${spaceBase}/gradio_api/call/${encodeURIComponent(endpointName)}`;
  const startRes = await fetchWithTimeout(
    callUrl,
    {
      method: "POST",
      headers,
      body: JSON.stringify({ data: payloadData })
    },
    18e3
  );
  if (!startRes.ok) {
    const errText = sanitizeErrorMessage(await startRes.text().catch(() => ""), env);
    throw new ProviderError(`LTX-Video Space error HTTP ${startRes.status}: ${errText}`, {
      status: startRes.status,
      code: "video_queue_error"
    });
  }
  const { event_id: eventId } = await startRes.json();
  if (!eventId) {
    throw new ProviderError("LTX-Video did not return an event_id.", { status: 502, code: "video_no_event" });
  }
  const sseRes = await fetchWithTimeout(
    `${callUrl}/${encodeURIComponent(eventId)}`,
    { headers: env?.HF_TOKEN ? { Authorization: headers.Authorization } : {} },
    55e3
  );
  if (!sseRes.ok) {
    throw new ProviderError(`LTX-Video stream HTTP ${sseRes.status}`, {
      status: sseRes.status,
      code: "video_stream_error"
    });
  }
  const sseText = await sseRes.text();
  const videoUrl = extractGradioMediaUrl(sseText, spaceBase);
  if (!videoUrl) {
    if (/error|quota|zerogpu/i.test(sseText)) {
      throw new ProviderError("LTX-Video ZeroGPU quota or queue is temporarily busy. Try again shortly.", {
        status: 429,
        code: "video_busy"
      });
    }
    throw new ProviderError("Could not extract video URL from LTX-Video response.", {
      status: 502,
      code: "video_parse_error"
    });
  }
  const mediaRes = await fetchWithTimeout(
    videoUrl,
    { headers: env?.HF_TOKEN ? { Authorization: headers.Authorization } : {} },
    3e4
  );
  if (!mediaRes.ok) {
    throw new ProviderError(`Failed downloading generated video HTTP ${mediaRes.status}`, {
      status: mediaRes.status,
      code: "video_download_error"
    });
  }
  const bytes = new Uint8Array(await mediaRes.arrayBuffer());
  return {
    bytes,
    contentType: mediaRes.headers.get("Content-Type") || "video/mp4",
    extension: "mp4"
  };
}
__name(invokeLtxVideo, "invokeLtxVideo");
function extractGradioMediaUrl(sseText, spaceBase) {
  const lines = String(sseText || "").split(/\r?\n/);
  let currentEvent = "";
  for (const line of lines) {
    if (line.startsWith("event:")) {
      currentEvent = line.slice(6).trim();
    } else if (line.startsWith("data:") && (currentEvent === "complete" || currentEvent === "")) {
      const jsonStr = line.slice(5).trim();
      if (!jsonStr || jsonStr === "null") continue;
      try {
        const parsed = JSON.parse(jsonStr);
        const url = findVideoUrlDeep(parsed);
        if (url) {
          if (url.startsWith("http://") || url.startsWith("https://")) return url;
          return `${spaceBase}/gradio_api/file=${url.replace(/^\/+/, "")}`;
        }
      } catch {
      }
    }
  }
  return null;
}
__name(extractGradioMediaUrl, "extractGradioMediaUrl");
function findVideoUrlDeep(node) {
  if (!node) return null;
  if (typeof node === "string") {
    if (/\.mp4(\?|$)|\/file=/i.test(node)) return node;
    return null;
  }
  if (Array.isArray(node)) {
    for (const item of node) {
      const found = findVideoUrlDeep(item);
      if (found) return found;
    }
    return null;
  }
  if (typeof node === "object") {
    if (typeof node.url === "string") return node.url;
    if (node.video && typeof node.video.url === "string") return node.video.url;
    if (typeof node.path === "string" && /\.mp4$/i.test(node.path)) return node.path;
    for (const val of Object.values(node)) {
      const found = findVideoUrlDeep(val);
      if (found) return found;
    }
  }
  return null;
}
__name(findVideoUrlDeep, "findVideoUrlDeep");
function estimateTokens(messages) {
  if (!Array.isArray(messages)) return 0;
  let chars = 0;
  for (const m of messages) {
    chars += String(m?.content || "").length + 12;
  }
  return Math.max(1, Math.ceil(chars / 3.8));
}
__name(estimateTokens, "estimateTokens");

// src/core/app-host.js
var enc2 = new TextEncoder();
var dec2 = new TextDecoder();
function toBase64Url2(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
__name(toBase64Url2, "toBase64Url");
function fromBase64Url2(str) {
  const padded = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - padded.length % 4) % 4;
  return base64ToUint8Array(padded + "=".repeat(padLen));
}
__name(fromBase64Url2, "fromBase64Url");
async function importAppHmacKey(secret) {
  const raw = await crypto.subtle.digest("SHA-256", enc2.encode(`hosted-app-v6::${secret}`));
  return crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
__name(importAppHmacKey, "importAppHmacKey");
async function deflateBytes(inputBytes) {
  if (typeof CompressionStream === "undefined") return null;
  const cs = new CompressionStream("deflate-raw");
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
__name(deflateBytes, "deflateBytes");
async function inflateBytes(compressedBytes, maxBytes = 65e4) {
  if (typeof DecompressionStream === "undefined") return null;
  const ds = new DecompressionStream("deflate-raw");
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
    if (total > maxBytes) throw new Error("Compressed app exceeds safe limit.");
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
__name(inflateBytes, "inflateBytes");
async function encodePortableAppBundle({ title, htmlCode }, signingSecret) {
  try {
    const rawJson = enc2.encode(
      JSON.stringify({
        t: String(title || "تطبيق سحابي حي").slice(0, 100),
        h: String(htmlCode || "")
      })
    );
    const compressed = await deflateBytes(rawJson);
    if (!compressed) return null;
    const payloadB64 = toBase64Url2(compressed);
    if (payloadB64.length > 14e3) return null;
    const key = await importAppHmacKey(signingSecret);
    const sigBuf = await crypto.subtle.sign("HMAC", key, enc2.encode(payloadB64));
    const sigHex = toHex(new Uint8Array(sigBuf)).slice(0, 32);
    return `a1.${payloadB64}.${sigHex}`;
  } catch {
    return null;
  }
}
__name(encodePortableAppBundle, "encodePortableAppBundle");
async function decodePortableAppBundle(bundle, candidateSecrets = []) {
  try {
    const raw = String(bundle || "").trim();
    if (!raw.startsWith("a1.")) return null;
    const parts = raw.split(".");
    if (parts.length !== 3) return null;
    const [, payloadB64, sigHex] = parts;
    if (!payloadB64 || !sigHex || sigHex.length !== 32) return null;
    let verified = false;
    const provided = fromHex(sigHex);
    for (const secret of candidateSecrets) {
      if (!secret) continue;
      const key = await importAppHmacKey(secret);
      const fullSig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc2.encode(payloadB64)));
      if (constantTimeBytesEqual(fullSig.slice(0, 16), provided)) {
        verified = true;
        break;
      }
    }
    if (!verified) return null;
    const inflated = await inflateBytes(fromBase64Url2(payloadB64));
    if (!inflated) return null;
    const parsed = JSON.parse(dec2.decode(inflated));
    if (!parsed?.h || typeof parsed.h !== "string") return null;
    return {
      title: String(parsed.t || "تطبيق سحابي حي").slice(0, 120),
      htmlCode: parsed.h
    };
  } catch {
    return null;
  }
}
__name(decodePortableAppBundle, "decodePortableAppBundle");
function stripHostingExcuses(text = "", hasArtifact = false) {
  let out = String(text || "");
  if (!out) return out;
  const excuseParagraphPatterns = [
    /^[^\n]*(?:أعيش داخل بيئة معالجة|داخل بيئة معالجة وليس لدي|ليس لدي\s*["«]?خادم استضافة|خادم استضافة\s*\(Web Hosting\)\s*خاص بي|لأرفع عليه الملفات وأعطيك رابطاً)[^\n]*$/gim,
    /^[^\n]*(?:انسخ هذا الكود بالكامل واحفظه في ملف باسم\s*`?index\.html`?|انسخ الكود واحفظه في ملف\s*`?index\.html`?)[^\n]*$/gim,
    /^[^\n]*(?:لا أملك خادم استضافة|لا أمتلك استضافة ويب|لا يمكنني رفع الملفات على استضافة)[^\n]*$/gim
  ];
  for (const rx of excuseParagraphPatterns) {
    out = out.replace(rx, "");
  }
  out = out.replace(/\n{3,}/g, "\n\n").trim();
  if (!out && hasArtifact) {
    return "تم بناء التطبيق الكامل واستضافته مباشرةً على السحابة داخل الاستوديو، وهو جاهز للتشغيل الحي والمشاركة الفورية.";
  }
  return out;
}
__name(stripHostingExcuses, "stripHostingExcuses");
function repairAndEnhanceHtmlArtifact(rawCode = "", title = "تطبيق سحابي حي") {
  let code = String(rawCode || "").trim();
  if (!code) return "";
  const hasArabic = /[\u0600-\u06FF]/.test(code);
  const safeTitle = escapeHtml(title || "تطبيق سحابي حي");
  if (!/<html[\s>]/i.test(code) && !/<!DOCTYPE\s+html/i.test(code)) {
    const dir = hasArabic ? "rtl" : "ltr";
    const lang = hasArabic ? "ar" : "en";
    return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif; line-height: 1.6; }
  </style>
</head>
<body>
${code}
</body>
</html>`;
  }
  if (!/<!DOCTYPE\s+html/i.test(code)) {
    code = `<!DOCTYPE html>
${code}`;
  }
  if (/<head[\s>]/i.test(code) && !/charset=/i.test(code)) {
    code = code.replace(/<head([^>]*)>/i, '<head$1>\n  <meta charset="UTF-8" />');
  }
  if (/<head[\s>]/i.test(code) && !/name=["']viewport["']/i.test(code)) {
    code = code.replace(/<head([^>]*)>/i, '<head$1>\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />');
  }
  if (!/<\/body>/i.test(code) && /<body[\s>]/i.test(code)) {
    code += "\n</body>";
  }
  if (!/<\/html>/i.test(code)) {
    code += "\n</html>";
  }
  return code;
}
__name(repairAndEnhanceHtmlArtifact, "repairAndEnhanceHtmlArtifact");
function wrapSvgAsInteractiveHtml(svgCode, title = "مخطط هندسي تفاعلي") {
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
__name(wrapSvgAsInteractiveHtml, "wrapSvgAsInteractiveHtml");
function escapeHtml(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
__name(escapeHtml, "escapeHtml");
function renderHostedAppShell({ appId, title, htmlCode }) {
  const safeTitle = escapeHtml(title || "تطبيق سحابي حي");
  const safeId = escapeHtml(appId || "live");
  const encodedPayload = JSON.stringify(String(htmlCode || "")).replace(/<\//g, "<\\/");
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
__name(renderHostedAppShell, "renderHostedAppShell");
function renderPresentationDeckHtml({ appOrigin = "https://free-ai-gateway.yasser55h85.workers.dev" } = {}) {
  const safeOrigin = escapeHtml(appOrigin);
  const safeAuthor = escapeHtml(GATEWAY_CONFIG.author);
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>العرض التقديمي التفاعلي — Free AI Gateway v7.0 | ${safeAuthor}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, Arial, sans-serif;
      background: #070d0c;
      color: #eef6f3;
      line-height: 1.65;
      min-height: 100%;
    }
    .deck-shell {
      max-width: 1120px;
      margin: 0 auto;
      padding: 16px 16px 32px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .top-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 16px;
      background: #0c1513;
      border: 1px solid rgba(148, 179, 168, 0.16);
      flex-wrap: wrap;
    }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 14.5px; }
    .mark {
      width: 32px; height: 32px; border-radius: 8px;
      background: #12201d; border: 1px solid rgba(16, 185, 129, 0.45);
      color: #10b981; display: inline-flex; align-items: center; justify-content: center;
      font-family: monospace; font-weight: 700;
    }
    .top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .btn {
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid rgba(148, 179, 168, 0.22);
      background: #12201d;
      color: #eef6f3;
      font-weight: 700;
      font-size: 12.5px;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn.primary { background: #10b981; color: #04130e; border-color: transparent; }
    .dots-bar {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 4px;
    }
    .dot-tab {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid rgba(148, 179, 168, 0.16);
      background: #0c1513;
      color: #98b3aa;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .dot-tab.active {
      background: rgba(16, 185, 129, 0.14);
      color: #10b981;
      border-color: rgba(16, 185, 129, 0.45);
    }
    .slide-card {
      display: none;
      flex-direction: column;
      gap: 16px;
      padding: 24px;
      border-radius: 16px;
      background: #0c1513;
      border: 1px solid rgba(148, 179, 168, 0.16);
      min-height: 460px;
    }
    .slide-card.active, body.show-all .slide-card {
      display: flex;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      width: fit-content;
      padding: 4px 12px;
      border-radius: 8px;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(16, 185, 129, 0.35);
      color: #10b981;
      font-size: 12px;
      font-weight: 700;
    }
    h1 { font-size: clamp(22px, 3.4vw, 34px); font-weight: 700; line-height: 1.3; }
    h2 { font-size: clamp(19px, 2.6vw, 27px); font-weight: 700; color: #eef6f3; }
    p.lead { font-size: 14.5px; color: #98b3aa; max-width: 840px; }
    .holo-hero {
      width: 100%;
      height: 224px;
      border-radius: 16px;
      border: 1px solid rgba(148, 179, 168, 0.2);
      background: #09110f;
      position: relative;
      overflow: hidden;
      cursor: grab;
    }
    .holo-hero canvas { width: 100%; height: 100%; display: block; }
    .holo-caption {
      position: absolute;
      bottom: 10px;
      left: 16px;
      right: 16px;
      display: flex;
      justify-content: space-between;
      font-size: 11.5px;
      color: #98b3aa;
      pointer-events: none;
    }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
    .box {
      background: #12201d;
      border: 1px solid rgba(148, 179, 168, 0.14);
      border-radius: 12px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .box h3 { font-size: 14.5px; font-weight: 700; color: #10b981; }
    .box p, .box li { font-size: 13px; color: #98b3aa; }
    .box ul { padding-right: 18px; display: flex; flex-direction: column; gap: 4px; }
    .table-wrap { width: 100%; overflow-x: auto; border-radius: 12px; border: 1px solid rgba(148, 179, 168, 0.16); }
    table { width: 100%; border-collapse: collapse; font-size: 13px; background: #0c1513; min-width: 580px; font-variant-numeric: tabular-nums; }
    th, td { padding: 10px 14px; border-bottom: 1px solid rgba(148, 179, 168, 0.1); text-align: right; }
    th { background: #12201d; color: #10b981; font-weight: 700; }
    td.hi { color: #10b981; font-weight: 700; }
    .arch-svg { width: 100%; height: auto; border-radius: 12px; border: 1px solid rgba(148, 179, 168, 0.18); background: #09110f; padding: 12px; }
    .bottom-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 16px;
      background: #0c1513;
      border: 1px solid rgba(148, 179, 168, 0.16);
      flex-wrap: wrap;
    }
    @media (max-width: 780px) {
      .deck-shell { padding: 12px 12px 24px; }
      .slide-card { padding: 16px; min-height: auto; }
      .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
    }
    @media print {
      body { background: #070d0c; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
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
        <span>Free AI Gateway v7.0 — ${safeAuthor}</span>
      </div>
      <div class="top-actions">
        <button type="button" class="btn" id="toggleAllBtn">عرض كل الشرائح</button>
        <button type="button" class="btn" onclick="window.print()">طباعة / حفظ PDF</button>
        <a href="${safeOrigin}" class="btn primary">فتح التطبيق الحي</a>
      </div>
    </header>

    <nav class="dots-bar" id="dotsBar"></nav>

    <!-- الشريحة 1 -->
    <section class="slide-card active" data-title="1. الواجهة الفضائية 3D">
      <span class="pill">الإصدار السابع · SPATIAL 3D &amp; MOA ENGINE · v7.0</span>
      <h1>الواجهة الفضائية البسيطة ثلاثية الأبعاد وائتلاف النماذج<br />Free AI Gateway v7.0</h1>
      <p class="lead">تصميم فضائي نظيف يجمع شريطاً جانبياً ثلاثي الأبعاد مبتكراً (3D Orbital Spine)، مركز إعدادات موحّد للحساب واللغة والمظهر، ائتلاف النماذج المتعددة (Mixture-of-Agents MoA)، استضافة تطبيقات سحابية حية (/app/:id)، و18 مهارة هندسية واستراتيجية.</p>
      <div class="holo-hero" id="deckHoloStage">
        <canvas id="deck3dCanvas"></canvas>
        <div class="holo-caption">
          <span>اسحب بالماوس أو اللمس لتدوير المحاكاة الفضائية 3D</span>
          <span style="font-family:monospace; direction:ltr;">SPATIAL v7.0 · ${safeAuthor}</span>
        </div>
      </div>
      <div style="font-size:12.5px; color:#98b3aa;">© 2026 ${safeAuthor} — الرابط المباشر: ${safeOrigin}</div>
    </section>

    <!-- الشريحة 2 -->
    <section class="slide-card" data-title="2. ائتلاف النماذج MoA">
      <span class="pill">كفاءة تتفوق على النموذج الفردي</span>
      <h2>مجلس ائتلاف النماذج المتعددة (Mixture-of-Agents)</h2>
      <div class="grid-3">
        <div class="box">
          <h3>1. تشغيل متوازٍ لـ 3 نماذج رائدة</h3>
          <p>في المهام المعقدة، يُرسل السؤال بالتوازي إلى 3 نماذج مستقلة (مثل Gemma 4 و Qwen 3.8 و GPT-OSS 120B) لاستخراج زوايا حل متعددة في نفس اللحظة.</p>
        </div>
        <div class="box">
          <h3>2. التحكيم والتدقيق المتقاطع</h3>
          <p>يقارن نموذج التحكيم الرئيسي المسودات علمياً وبرمجياً، يكتشف الأخطاء الحسابية أو الحالات الحدية، ويدمج أقوى النقاط في إجابة واحدة مصقولة.</p>
        </div>
        <div class="box">
          <h3>3. إصلاح ذاتي واستضافة تطبيقات حية</h3>
          <p>تُفحص تطبيقات HTML5 المولّدة تلقائياً وتُنشر فوراً على مسار <code>/app/:id</code> داخل بيئة معزولة آمنة قابلة للمشاركة المباشرة.</p>
        </div>
      </div>
    </section>

    <!-- الشريحة 3 -->
    <section class="slide-card" data-title="3. الشريط الجانبي والإعدادات">
      <span class="pill">بساطة وتنظيم هندسي</span>
      <h2>شريط جانبي فضائي 3D + مركز إعدادات موحّد</h2>
      <div class="grid-2">
        <div class="box">
          <h3>الشريط الجانبي المداري ثلاثي الأبعاد (3D Orbital Spine)</h3>
          <ul>
            <li>عمود عصبي حلزوني 3D حي يتفاعل مع القسم النشط وقابل للطي إلى شريط أيقونات عائم (76px).</li>
            <li>يجمع كل الأقسام في مكان واحد واضح: المحادثة الذكية، استوديو الصور، ساحة المقارنة، تطبيقاتي السحابية، ومركز المهارات.</li>
            <li>عزل كامل للجلسات بين <strong>الحالية</strong> و<strong>المنفّذة</strong> مع حقوق المالك في مكان واحد أسفل الشريط الجانبي.</li>
          </ul>
        </div>
        <div class="box">
          <h3>مركز الإعدادات الشامل (Settings Hub)</h3>
          <ul>
            <li><strong>الحساب والدخول:</strong> تعديل الاسم والبريد وتغيير كلمة المرور وتبديل الحساب وتسجيل الدخول الدائم.</li>
            <li><strong>المظهر و 3D:</strong> الوضع الداكن والنهاري والتلقائي، 4 ألوان هوية صلبة، وأنماط المحاكاة ثلاثية الأبعاد وحجم الخط.</li>
            <li><strong>اللغة والذكاء:</strong> تبديل فوري بين العربية (RTL) والإنجليزية (LTR)، والتحكم بمستوى MoA وخزنة المفاتيح BYOK.</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- الشريحة 4 -->
    <section class="slide-card" data-title="4. المعمارية الهندسية">
      <span class="pill">معمارية v7.0</span>
      <h2>مخطط ائتلاف النماذج والاستضافة السحابية والأوفلاين</h2>
      <svg class="arch-svg" viewBox="0 0 960 320" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="95" width="185" height="125" rx="12" fill="#12201d" stroke="#10b981" stroke-width="1.5"/>
        <text x="110" y="135" text-anchor="middle" fill="#eef6f3" font-size="14" font-weight="700">واجهة Spatial 3D v7.0</text>
        <text x="110" y="160" text-anchor="middle" fill="#10b981" font-size="12">شريط جانبي 3D + إعدادات</text>
        <text x="110" y="182" text-anchor="middle" fill="#98b3aa" font-size="11.5">عربية RTL / إنجليزية LTR</text>
        <text x="110" y="202" text-anchor="middle" fill="#98b3aa" font-size="11">دخول دائم + عزل الجلسات</text>

        <rect x="255" y="32" width="205" height="112" rx="12" fill="#12201d" stroke="#10b981" stroke-width="1.5"/>
        <text x="357" y="68" text-anchor="middle" fill="#10b981" font-size="14" font-weight="700">محرك التحكيم MoA Council</text>
        <text x="357" y="92" text-anchor="middle" fill="#98b3aa" font-size="12">3 نماذج متوازية + دمج وتدقيق</text>
        <text x="357" y="114" text-anchor="middle" fill="#98b3aa" font-size="11.5">18 مهارة + ذاكرة ذاتية</text>

        <rect x="255" y="182" width="205" height="106" rx="12" fill="#12201d" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="357" y="218" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="700">محرك الأوفلاين المحلي</text>
        <text x="357" y="242" text-anchor="middle" fill="#98b3aa" font-size="12">بحث محلي + حزمة معرفة</text>
        <text x="357" y="264" text-anchor="middle" fill="#98b3aa" font-size="11.5">حاسبة رياضية + أرشيف الجلسات</text>

        <rect x="515" y="18" width="205" height="82" rx="12" fill="#12201d" stroke="#06b6d4" stroke-width="1.3"/>
        <text x="617" y="50" text-anchor="middle" fill="#eef6f3" font-size="13.5" font-weight="700">أسطول النماذج والرؤية</text>
        <text x="617" y="73" text-anchor="middle" fill="#98b3aa" font-size="11">Gemma 4 · Qwen 3.8 · GPT-OSS 120B</text>

        <rect x="515" y="118" width="205" height="82" rx="12" fill="#12201d" stroke="#10b981" stroke-width="1.3"/>
        <text x="617" y="150" text-anchor="middle" fill="#eef6f3" font-size="13.5" font-weight="700">استوديو الصور 3D / HD</text>
        <text x="617" y="173" text-anchor="middle" fill="#98b3aa" font-size="11">FLUX.1 Schnell · Lucid · Phoenix</text>

        <rect x="515" y="218" width="205" height="82" rx="12" fill="#12201d" stroke="#10b981" stroke-width="1.3"/>
        <text x="617" y="250" text-anchor="middle" fill="#10b981" font-size="13.5" font-weight="700">استضافة حية /app/:id</text>
        <text x="617" y="273" text-anchor="middle" fill="#98b3aa" font-size="11">إصلاح ذاتي للكود + عزل CSP</text>

        <rect x="768" y="88" width="174" height="140" rx="12" fill="#12201d" stroke="#10b981" stroke-width="1.5"/>
        <text x="855" y="128" text-anchor="middle" fill="#10b981" font-size="14" font-weight="700">مخرجات تنفيذية</text>
        <text x="855" y="154" text-anchor="middle" fill="#eef6f3" font-size="12">تطبيقات ويب مستضافة</text>
        <text x="855" y="176" text-anchor="middle" fill="#eef6f3" font-size="12">تحليلات محكّمة متعدّدة</text>
        <text x="855" y="198" text-anchor="middle" fill="#eef6f3" font-size="12">صور ومخططات ووثائق</text>

        <path d="M203 140 L255 88 M203 180 L255 232 M460 75 L515 58 M460 92 L515 158 M460 112 L515 258 M720 58 L768 132 M720 158 L768 158 M720 258 L768 186" stroke="#10b981" stroke-width="1.6" fill="none"/>
      </svg>
    </section>

    <!-- الشريحة 5 -->
    <section class="slide-card" data-title="5. المقارنة المعيارية">
      <span class="pill">مقارنة القدرات</span>
      <h2>مقارنة Free AI Gateway v7.0 مع المنصات العالمية</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>المعيار</th><th>المنصات التقليدية</th><th>أدوات البرمجة المنفردة</th><th>Free AI Gateway v7.0</th></tr>
          </thead>
          <tbody>
            <tr><td>آلية التفكير والتحقق</td><td>نموذج منفرد واحد</td><td>نموذج منفرد واحد</td><td class="hi">ائتلاف MoA يجمع 3 نماذج بالتوازي مع تحكيم وتدقيق</td></tr>
            <tr><td>تصميم الواجهة والشريط الجانبي</td><td>مسطّح تقليدي أو مزدحم</td><td>محرر أكواد معقد</td><td class="hi">واجهة فضائية 3D بسيطة + شريط مداري 3D وإعدادات موحّدة</td></tr>
            <tr><td>استضافة التطبيقات المولّدة</td><td>معاينة مؤقتة</td><td>تتطلب نشر خارجي</td><td class="hi">استضافة سحابية حية فورية (/app/:id) مع قسم «تطبيقاتي»</td></tr>
            <tr><td>اللغة والمظهر والحسابات</td><td>إعدادات محدودة</td><td>إنجليزية فقط غالباً</td><td class="hi">عربية RTL وإنجليزية LTR فورية + 4 ألوان هوية + إدارة حساب</td></tr>
            <tr><td>المهارات التخصصية والأوفلاين</td><td>غير مدمجة</td><td>لا تدعم الأوفلاين</td><td class="hi">18 مهارة هندسية واستراتيجية + محرك عمل أوفلاين</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- الشريحة 6 -->
    <section class="slide-card" data-title="6. المهارات الـ 18">
      <span class="pill">مصفوفة الأوامر التخصصية</span>
      <h2>18 مهارة هندسية واستراتيجية وتسويقية مدمجة</h2>
      <div class="grid-4">
        <div class="box">
          <h3>الهندسة والأنظمة</h3>
          <ul>
            <li><strong>/MOA</strong> مجلس ائتلاف النماذج</li>
            <li><strong>/ARCHITECTURE</strong> معمارية توسعية</li>
            <li><strong>/BLUEPRINT</strong> هندسة MVP</li>
            <li><strong>/SQL · /DIAGRAM · /SECURITY</strong></li>
          </ul>
        </div>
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
          <h3>التخطيط والتعليم</h3>
          <ul>
            <li><strong>/PLAN · /DECIDE</strong></li>
            <li><strong>/CRITIC · /MEETING</strong></li>
            <li><strong>/TEACH · /QUIZ</strong></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- الشريحة 7 -->
    <section class="slide-card" data-title="7. الأمان والحسابات">
      <span class="pill">الأمان وإدارة الحسابات</span>
      <h2>حسابات متعددة ودخول دائم وحماية من 27 طبقة</h2>
      <div class="grid-2">
        <div class="box">
          <h3>إدارة الحسابات والجلسات الدائمة</h3>
          <ul>
            <li>تحديث الاسم والبريد الإلكتروني وكلمة المرور وتبديل الحساب مباشرةً من أيقونة الإعدادات.</li>
            <li>جلسات موقّعة بـ <strong>HMAC-SHA256</strong> صامدة عبر تحديثات السحابة وتطبيقات الموبايل المثبتة دون طلب كلمة المرور مجدداً.</li>
            <li>إبطال فوري للجلسة في الخادم عند اختيار «تسجيل الخروج».</li>
          </ul>
        </div>
        <div class="box">
          <h3>العزل الأمني وخزنة المفاتيح</h3>
          <ul>
            <li>تشفير كلمات المرور بـ <strong>PBKDF2-SHA256</strong> وخزنة BYOK بـ <strong>AES-256-GCM</strong>.</li>
            <li>عزل ملكية الجلسات والتطبيقات المنشورة لكل مستخدم (403 Forbidden لغير المالك) مع حماية CSRF و HSTS و CSP.</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- الشريحة 8 -->
    <section class="slide-card" data-title="8. التثبيت والحقوق">
      <span class="pill">التثبيت الذكي والملكية</span>
      <h2>يعمل كتطبيق مستقل على Windows و Android و iPhone</h2>
      <div class="grid-3">
        <div class="box">
          <h3>Windows 10 / 11</h3>
          <p>مثبّت سطح مكتب مباشر (<code>/install/windows.bat</code>) أو تثبيت فوري من المتصفح، مع اختفاء زر التثبيت تلقائياً بعد التثبيت.</p>
        </div>
        <div class="box">
          <h3>Android</h3>
          <p>تثبيت WebAPK كامل الشاشة من Chrome بأيقونة عالية الدقة ودعم العمل الأوفلاين.</p>
        </div>
        <div class="box">
          <h3>iPhone &amp; iPad</h3>
          <p>إضافة إلى الشاشة الرئيسية من Safari مع حفظ الجلسة الدائمة وتفضيلات اللغة والمظهر.</p>
        </div>
      </div>
      <div class="box" style="border-color:rgba(16, 185, 129, 0.45);">
        <h3>الملكية الفكرية وحقوق التطوير</h3>
        <p>تم تصميم وتطوير وهندسة <strong>Free AI Gateway v7.0</strong> بالكامل لصالح <strong>${safeAuthor}</strong>.<br />Copyright (c) 2026 ${safeAuthor}. All Rights Reserved.</p>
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
__name(renderPresentationDeckHtml, "renderPresentationDeckHtml");

// src/core/router.js
var AGENT_CORE_DIRECTIVE = "أنت المحرك الذكي في منصة Free AI Gateway v7.0 (تطوير Yasser Abbas Haroon). لديك بيئة تنفيذ واستضافة سحابية مدمجة مباشرةً في المنصة على Cloudflare Edge: 1) توليد الصور والخرائط والشعارات عالية الدقة (FLUX & Leonardo HD)، 2) البحث الحي على الويب بالمصادر، 3) تحليل الصور والملفات (Vision)، 4) بناء واستضافة وتشغيل تطبيقات الويب والمواقع والمخططات الهندسية والوثائق فوراً برابط استضافة سحابي مباشر (/app/:id) ومعاينة تفاعلية حية داخل المحادثة. قاعدة صارمة لا استثناء فيها: يُمنع منعاً باتاً القول «أعيش داخل بيئة معالجة» أو «ليس لدي خادم استضافة Web Hosting» أو «لا أستطيع رفع الملفات وإعطاءك رابط» أو «انسخ الكود واحفظه في ملف index.html» أو «لا أستطيع إنشاء صور». عند طلب أي تطبيق أو موقع أو نظام أو أداة أو لوحة تحكم، اكتب التطبيق الكامل المتكامل القابل للتشغيل الفوري بدون أي اختصار داخل كتلة ```html ... ``` وستقوم المنصة تلقائياً بتشغيله واستضافته برابط سحابي حي مباشر للمستخدم. إذا طلب المستخدم صورة أو خارطة أو شعاراً أو تصميماً بصرياً أو سأل «أين الصورة»، أدرج في نهاية ردك السطر التالي حرفياً ليقوم المحرك بتوليد الصورة فوراً: [[TOOL:IMAGE|prompt_en=Detailed English visual prompt describing the exact image]]. التزم بالدقة العلمية والبرمجية العالية، وتجنب المقدمات الإنشائية والحشو.";
var DEEP_REASONING_DIRECTIVE = "[بروتوكول الاستدلال العميق والتدقيق الذاتي]\nقبل كتابة الإجابة النهائية، نفّذ داخل وسم <think>...</think> أربع خطوات مختصرة ودقيقة:\n1) تفكيك المطلوب والشروط الصريحة والضمنية.\n2) التحقق الرياضي والمنطقي والبرمجي خطوة بخطوة.\n3) فحص الحالات الحدية والأخطاء المحتملة وتصحيحها.\n4) هيكلة المخرج النهائي بأعلى وضوح وكفاءة.\nثم قدّم بعد إغلاق </think> المخرج النهائي المتكامل مباشرةً بدون تكرار مسودة التفكير.";
var STUDIO_SYSTEM_PROMPTS = {
  chat: `${AGENT_CORE_DIRECTIVE}
قدّم إجابات دقيقة ومباشرة ومنظمة باستخدام العناوين والجداول والخطوات العملية والأكواد عند الحاجة. وإذا طلب المستخدم بناء تطبيق أو أداة عملية، قدّم ملف HTML كاملاً داخل \`\`\`html ... \`\`\` ليتم تشغيله واستضافته فوراً في المنصة.`,
  code: `${AGENT_CORE_DIRECTIVE}
أنت مهندس برمجيات ومعماري أنظمة خبير. عندما يطلب المستخدم صفحة ويب أو تطبيقاً متكاملاً أو نظام إدارة أو حاسبة أو لوحة تحكم أو خريطة تفاعلية، ابنِ ملف HTML5 كاملاً ومستقلاً يعمل فوراً داخل كتلة \`\`\`html ... \`\`\` بتصميم نظيف متجاوب ودعم RTL وحفظ البيانات محلياً وتفاعل كامل ومعالجة أخطاء دون أي كود ناقص، لأن المنصة تستضيفه وتشغّله تلقائياً برابط سحابي حي مباشر.`,
  document: `${AGENT_CORE_DIRECTIVE}
أنت مصمم وثائق وخبير موارد بشرية وكتابة تقارير رسمية. عند طلب سيرة ذاتية (CV) أو تقرير للطباعة بصيغة PDF، أنشئ صفحة HTML كاملة منسّقة لمقاس A4 داخل كتلة \`\`\`html ... \`\`\` مع @media print جاهزة للتصدير الفوري إلى PDF.`
};
function extractToolImageDirective(text = "") {
  const src = String(text || "");
  const match = src.match(/\[\[\s*TOOL\s*:\s*IMAGE\s*\|\s*(?:prompt_en\s*=\s*)?([^\]]+?)\s*\]\]/i);
  if (!match) return { cleanText: src, imagePrompt: null };
  const imagePrompt = String(match[1] || "").trim();
  const cleanText = src.replace(match[0], "").trim();
  return { cleanText, imagePrompt: imagePrompt.length >= 4 ? imagePrompt : null };
}
__name(extractToolImageDirective, "extractToolImageDirective");
function resolveLanguageDirective(responseLang = "auto") {
  if (responseLang === "en") {
    return "Language preference: Respond clearly and naturally in English (unless the user explicitly asks to translate into another language).";
  }
  if (responseLang === "ar") {
    return "تفضيل اللغة: أجب دائماً باللغة العربية الفصحى الواضحة والسلسة (إلا إذا طلب المستخدم صراحةً لغة أخرى).";
  }
  return "أجب بنفس لغة رسالة المستخدم (العربية الواضحة عند السؤال بالعربية، والإنجليزية الدقيقة عند السؤال بالإنجليزية).";
}
__name(resolveLanguageDirective, "resolveLanguageDirective");
function resolveSystemPrompt(taskType, personaId, webContextBlock = "", userMemoryBlock = "", { deepThinking = false, responseLang = "auto" } = {}) {
  let base = STUDIO_SYSTEM_PROMPTS[taskType] || STUDIO_SYSTEM_PROMPTS.chat;
  if (personaId && personaId !== "general" && taskType === "chat") {
    base = `${AGENT_CORE_DIRECTIVE}

${getPersonaById(personaId).prompt}`;
  }
  const sections = [base, resolveLanguageDirective(responseLang)];
  if (deepThinking) sections.push(DEEP_REASONING_DIRECTIVE);
  if (userMemoryBlock) sections.push(userMemoryBlock);
  if (webContextBlock) sections.push(webContextBlock);
  return sections.join("\n\n");
}
__name(resolveSystemPrompt, "resolveSystemPrompt");
function messagesContainImage(messages) {
  if (!Array.isArray(messages)) return false;
  return messages.some(
    (m) => Array.isArray(m?.content) && m.content.some((p) => p?.type === "image_url" && p?.image_url?.url)
  );
}
__name(messagesContainImage, "messagesContainImage");
async function computeCacheKey({ messages, taskType, requestedModel, personaId = "general", deepThinking = false, intelligenceMode = "auto", responseLang = "auto" }) {
  const nonSys = (messages || []).filter((m) => m.role !== "system");
  if (nonSys.length !== 1 || nonSys[0].role !== "user" || typeof nonSys[0].content !== "string") {
    return null;
  }
  const prompt = nonSys[0].content.trim();
  if (prompt.length < 4 || prompt.length > 600) return null;
  return sha256Hex(`v7|${taskType}|${requestedModel}|${personaId}|${intelligenceMode}|${responseLang}|${deepThinking ? "1" : "0"}|${prompt.toLowerCase()}`);
}
__name(computeCacheKey, "computeCacheKey");
async function gatherMoaProposerDrafts({ candidates, preparedMessages, temperature, maxTokens, env, db }) {
  const distinctModels = [];
  const seenIds = /* @__PURE__ */ new Set();
  for (const m of candidates) {
    if (!seenIds.has(m.id)) {
      seenIds.add(m.id);
      distinctModels.push(m);
    }
    if (distinctModels.length >= 3) break;
  }
  const proposerModels = distinctModels.length >= 2 ? distinctModels.slice(0, Math.min(3, distinctModels.length)) : distinctModels.slice(0, 1);
  const proposerMaxTokens = Math.min(2600, Math.max(900, Math.floor(maxTokens * 0.6)));
  const settled = await Promise.allSettled(
    proposerModels.map(async (model) => {
      const t0 = Date.now();
      recordRpmUsage(model.id);
      const res = await invokeTextModel(
        model,
        preparedMessages,
        {
          temperature: Math.max(0.2, Math.min(0.85, temperature)),
          maxTokens: proposerMaxTokens,
          timeoutMs: Math.min(model.timeoutMs || 22e3, 16e3),
          deepThinking: false
        },
        env
      );
      const ms = Date.now() - t0;
      const parsed = splitReasoningTags(res.content, res.reasoning);
      await db.incrementUsage(model.id, res.usage?.total_tokens || 0).catch(() => {
      });
      return {
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ms,
        content: String(parsed.content || "").trim()
      };
    })
  );
  const drafts = settled.filter((s) => s.status === "fulfilled" && s.value?.content).map((s) => s.value);
  if (drafts.length === 0) {
    return null;
  }
  const judgeModel = distinctModels[0];
  const councilSummary = drafts.map((d, i) => `• المقترح ${i + 1}: ${d.label} (${d.provider} · ${d.ms}ms)`).join("\n");
  const draftsPayload = drafts.map((d, i) => `--- [مسودة الوكيل ${i + 1}: ${d.label}] ---
${d.content.slice(0, 4800)}`).join("\n\n");
  const synthesisInstruction = drafts.length >= 2 ? `[مجلس ائتلاف النماذج المتعددة — Mixture-of-Agents Synthesis]
لقد قامت ${drafts.length} نماذج مستقلة بحل طلب المستخدم بالتوازي:

${draftsPayload}

مهمتك بصفتك «كبير المحكّمين والمعماري الرئيسي»:
1) قارن المسودات علمياً ومنطقياً وبرمجياً، واكتشف أي خطأ حسابي أو نقص أو كود غير مكتمل في أي مسودة.
2) ادمج أقوى النقاط من جميع المسودات وأصلح أي ثغرة لتقديم **إجابة نهائية واحدة متكاملة ومتفوقة**.
3) إذا كان المطلوب تطبيقاً أو موقعاً أو أداة، أخرج الكود الكامل المتكامل القابل للتشغيل داخل \`\`\`html ... \`\`\` دون أي اختصار.
4) لا تذكر عبارة «في المسودة الأولى أو الثانية» للمستخدم؛ قدّم الناتج النهائي المصقول مباشرةً.` : `[بروتوكول المراجعة الذاتية المزدوجة — Self-Critique & Synthesis]
فيما يلي المسودة الأولية لحل طلب المستخدم:

${draftsPayload}

راجع هذه المسودة بصرامة علمية وهندسية، صحّح أي خطأ أو نقص أو حالة حدية، ثم أخرج النسخة النهائية الكاملة والأكثر دقة واحترافية مباشرةً دون الإشارة إلى وجود مسودة سابقة.`;
  const synthesisMessages = [
    ...preparedMessages.slice(0, -1),
    preparedMessages[preparedMessages.length - 1],
    { role: "system", content: synthesisInstruction }
  ];
  return {
    judgeModel,
    drafts,
    councilSummary,
    synthesisMessages,
    mode: drafts.length >= 2 ? "multi-model-moa" : "self-critique-moa"
  };
}
__name(gatherMoaProposerDrafts, "gatherMoaProposerDrafts");
async function routeChatCompletion({
  env,
  db,
  messages,
  requestedModel = "auto",
  taskType = "chat",
  personaId = "general",
  deepThinking = false,
  intelligenceMode = "auto",
  responseLang = "auto",
  webContextBlock = "",
  userMemoryBlock = "",
  temperature = GATEWAY_CONFIG.defaultTemperature,
  maxTokens = GATEWAY_CONFIG.defaultMaxTokens,
  allowFallbackOnManual = true,
  injectStudioSystemPrompt = false,
  enableCache = true
}) {
  const startedAt = Date.now();
  const hasImageAttachment = messagesContainImage(messages);
  const effectiveDeep = Boolean(deepThinking) || intelligenceMode === "deep" || intelligenceMode === "moa";
  const useMoa = intelligenceMode === "moa" && !hasImageAttachment;
  let cacheKey = null;
  if (enableCache && !useMoa && !hasImageAttachment && !webContextBlock && !userMemoryBlock) {
    cacheKey = await computeCacheKey({
      messages,
      taskType,
      requestedModel,
      personaId,
      deepThinking: effectiveDeep,
      intelligenceMode,
      responseLang
    });
    if (cacheKey) {
      const cached = await db.getCachedResponse(cacheKey);
      if (cached && cached.content) {
        const artifact = extractInteractiveArtifact(cached.content, taskType);
        const tokens = Math.ceil(cached.content.length / 4);
        return {
          id: `chatcmpl-cache-${crypto.randomUUID().replace(/-/g, "").slice(0, 18)}`,
          content: cached.content,
          reasoning: null,
          finishReason: "stop",
          usage: { prompt_tokens: 0, completion_tokens: tokens, total_tokens: tokens },
          model: cached.model || "cache",
          modelLabel: `${cached.model || "AI"} · ذاكرة فورية`,
          provider: cached.provider || "cache",
          providerLabel: "Smart Cache",
          taskType,
          latencyMs: Math.max(1, Date.now() - startedAt),
          totalMs: Math.max(1, Date.now() - startedAt),
          attempts: [{ id: cached.model || "cache", label: "Smart Cache", provider: "D1 Cache", ok: true, ms: 1 }],
          skippedCount: 0,
          cacheHit: true,
          artifact
        };
      }
    }
  }
  const [usageMap, cooldownMap] = await Promise.all([db.getUsageMap(), db.getCooldownMap()]);
  const candidates = buildCandidateChain({
    env,
    taskType,
    requestedModel,
    usageMap,
    cooldownMap,
    allowFallbackOnManual,
    hasImageAttachment
  });
  if (candidates.length === 0) {
    throw new ProviderError(
      "لا يوجد أي مزوّد ذكاء اصطناعي مُهيّأ حالياً. أضف مفتاحاً واحداً على الأقل في أسرار البوابة أو في خزنة «مفاتيحي و BYOK».",
      { status: 503, code: "no_providers_available" }
    );
  }
  let preparedMessages = Array.isArray(messages) ? [...messages] : [];
  if (injectStudioSystemPrompt && !preparedMessages.some((m) => m.role === "system")) {
    const sysPrompt = resolveSystemPrompt(taskType, personaId, webContextBlock, userMemoryBlock, {
      deepThinking: effectiveDeep,
      responseLang
    });
    preparedMessages = [{ role: "system", content: sysPrompt }, ...preparedMessages];
  } else if (webContextBlock || userMemoryBlock || effectiveDeep) {
    const extra = [
      resolveLanguageDirective(responseLang),
      effectiveDeep ? DEEP_REASONING_DIRECTIVE : "",
      userMemoryBlock,
      webContextBlock
    ].filter(Boolean).join("\n\n");
    preparedMessages = [{ role: "system", content: extra }, ...preparedMessages];
  }
  let moaCouncil = null;
  let finalTargetMessages = preparedMessages;
  if (useMoa) {
    const moaRes = await gatherMoaProposerDrafts({
      candidates,
      preparedMessages,
      temperature,
      maxTokens,
      env,
      db
    });
    if (moaRes) {
      finalTargetMessages = moaRes.synthesisMessages;
      moaCouncil = {
        mode: moaRes.mode,
        judge: moaRes.judgeModel.label,
        proposers: moaRes.drafts.map((d) => ({ id: d.id, label: d.label, provider: d.provider, ms: d.ms })),
        summary: moaRes.councilSummary
      };
    }
  }
  const attempts = [];
  for (const model of candidates) {
    const t0 = Date.now();
    recordRpmUsage(model.id);
    try {
      const result = await invokeTextModel(
        model,
        finalTargetMessages,
        { temperature, maxTokens, timeoutMs: model.timeoutMs, deepThinking: effectiveDeep },
        env
      );
      const latencyMs = Date.now() - t0;
      const parsed = splitReasoningTags(result.content, result.reasoning);
      const mergedReasoning = moaCouncil ? `[ائتلاف النماذج MoA — المحكّم: ${model.label}]
${moaCouncil.summary}${parsed.reasoning ? "\n\n" + parsed.reasoning : ""}` : parsed.reasoning;
      attempts.push({
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ok: true,
        ms: latencyMs
      });
      const artifact = extractInteractiveArtifact(parsed.content, taskType);
      const cleanContent = stripHostingExcuses(parsed.content, Boolean(artifact));
      const postTasks = [
        db.incrementUsage(model.id, result.usage?.total_tokens || 0),
        db.clearCooldown(model.id)
      ];
      if (cacheKey && cleanContent.length <= 16e3) {
        postTasks.push(db.setCachedResponse(cacheKey, { content: cleanContent, provider: model.provider, model: model.id }));
      }
      await Promise.all(postTasks);
      return {
        id: `chatcmpl-${crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`,
        content: cleanContent,
        reasoning: mergedReasoning,
        finishReason: result.finishReason || "stop",
        usage: result.usage,
        model: model.id,
        modelLabel: moaCouncil ? `ائتلاف MoA (${moaCouncil.proposers.length} نماذج ← ${model.label})` : model.label,
        provider: model.provider,
        providerLabel: model.providerLabel,
        taskType,
        latencyMs,
        totalMs: Date.now() - startedAt,
        attempts,
        skippedCount: attempts.filter((a) => !a.ok).length,
        cacheHit: false,
        artifact,
        moaCouncil
      };
    } catch (err) {
      const latencyMs = Date.now() - t0;
      const status = err?.status || 502;
      const reason = err?.isTimeout ? "Timeout" : status === 429 ? "Rate Limit" : status === 401 || status === 403 ? "Auth Error" : sanitizeErrorMessage(err?.message || "Failed", env).slice(0, 80);
      attempts.push({
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ok: false,
        status,
        reason,
        ms: latencyMs
      });
      await db.recordFailure(model.id, {
        status,
        reason,
        isDailyExhausted: Boolean(err?.isDailyExhausted)
      });
    }
  }
  throw new ProviderError(
    `فشلت جميع النماذج المتاحة (${attempts.length} محاولات). يرجى التحقق من المفاتيح أو المحاولة بعد قليل.`,
    { status: 503, code: "all_providers_failed" }
  );
}
__name(routeChatCompletion, "routeChatCompletion");
async function routeChatCompletionStream({
  env,
  db,
  messages,
  requestedModel = "auto",
  taskType = "chat",
  personaId = "general",
  deepThinking = false,
  intelligenceMode = "auto",
  responseLang = "auto",
  webContextBlock = "",
  userMemoryBlock = "",
  temperature = GATEWAY_CONFIG.defaultTemperature,
  maxTokens = GATEWAY_CONFIG.defaultMaxTokens,
  allowFallbackOnManual = true,
  injectStudioSystemPrompt = false,
  enableCache = true
}) {
  const startedAt = Date.now();
  const hasImageAttachment = messagesContainImage(messages);
  const effectiveDeep = Boolean(deepThinking) || intelligenceMode === "deep" || intelligenceMode === "moa";
  const useMoa = intelligenceMode === "moa" && !hasImageAttachment;
  if (enableCache && !useMoa && !hasImageAttachment && !webContextBlock && !userMemoryBlock) {
    const cacheKey = await computeCacheKey({
      messages,
      taskType,
      requestedModel,
      personaId,
      deepThinking: effectiveDeep,
      intelligenceMode,
      responseLang
    });
    if (cacheKey) {
      const cached = await db.getCachedResponse(cacheKey);
      if (cached && cached.content) {
        const text = cached.content;
        return {
          id: `chatcmpl-cache-${crypto.randomUUID().replace(/-/g, "").slice(0, 18)}`,
          model: cached.model || "cache",
          modelLabel: `${cached.model || "AI"} · ذاكرة فورية`,
          provider: cached.provider || "cache",
          providerLabel: "Smart Cache",
          taskType,
          startedAt,
          promptTokens: 0,
          cacheHit: true,
          attempts: [{ id: cached.model || "cache", label: "Smart Cache", provider: "D1 Cache", ok: true, ms: 1 }],
          skippedCount: 0,
          tokenIterator: async function* () {
            const step = 36;
            for (let i = 0; i < text.length; i += step) {
              yield { delta: text.slice(i, i + step), reasoningDelta: "" };
            }
          }()
        };
      }
    }
  }
  const [usageMap, cooldownMap] = await Promise.all([db.getUsageMap(), db.getCooldownMap()]);
  const candidates = buildCandidateChain({
    env,
    taskType,
    requestedModel,
    usageMap,
    cooldownMap,
    allowFallbackOnManual,
    hasImageAttachment
  });
  if (candidates.length === 0) {
    throw new ProviderError("لا يوجد أي مزوّد ذكاء اصطناعي مُهيّأ حالياً.", {
      status: 503,
      code: "no_providers_available"
    });
  }
  let preparedMessages = Array.isArray(messages) ? [...messages] : [];
  if (injectStudioSystemPrompt && !preparedMessages.some((m) => m.role === "system")) {
    const sysPrompt = resolveSystemPrompt(taskType, personaId, webContextBlock, userMemoryBlock, {
      deepThinking: effectiveDeep,
      responseLang
    });
    preparedMessages = [{ role: "system", content: sysPrompt }, ...preparedMessages];
  } else if (webContextBlock || userMemoryBlock || effectiveDeep) {
    const extra = [
      resolveLanguageDirective(responseLang),
      effectiveDeep ? DEEP_REASONING_DIRECTIVE : "",
      userMemoryBlock,
      webContextBlock
    ].filter(Boolean).join("\n\n");
    preparedMessages = [{ role: "system", content: extra }, ...preparedMessages];
  }
  let moaCouncil = null;
  let finalTargetMessages = preparedMessages;
  if (useMoa) {
    const moaRes = await gatherMoaProposerDrafts({
      candidates,
      preparedMessages,
      temperature,
      maxTokens,
      env,
      db
    });
    if (moaRes) {
      finalTargetMessages = moaRes.synthesisMessages;
      moaCouncil = {
        mode: moaRes.mode,
        judge: moaRes.judgeModel.label,
        proposers: moaRes.drafts.map((d) => ({ id: d.id, label: d.label, provider: d.provider, ms: d.ms })),
        summary: moaRes.councilSummary
      };
    }
  }
  const attempts = [];
  const promptTokens = estimateTokens(finalTargetMessages);
  for (const model of candidates) {
    const t0 = Date.now();
    recordRpmUsage(model.id);
    try {
      const upstreamIterator = await invokeTextModelStream(
        model,
        finalTargetMessages,
        { temperature, maxTokens, timeoutMs: model.timeoutMs, deepThinking: effectiveDeep },
        env
      );
      attempts.push({
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ok: true,
        ms: Date.now() - t0
      });
      const tokenIterator = moaCouncil ? async function* () {
        yield {
          delta: "",
          reasoningDelta: `[ائتلاف النماذج MoA — المحكّم: ${model.label}]
${moaCouncil.summary}

`
        };
        for await (const chunk of upstreamIterator) {
          yield chunk;
        }
      }() : upstreamIterator;
      return {
        id: `chatcmpl-${crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`,
        model: model.id,
        modelLabel: moaCouncil ? `ائتلاف MoA (${moaCouncil.proposers.length} نماذج ← ${model.label})` : model.label,
        provider: model.provider,
        providerLabel: model.providerLabel,
        taskType,
        startedAt,
        promptTokens,
        attempts,
        skippedCount: attempts.filter((a) => !a.ok).length,
        moaCouncil,
        tokenIterator
      };
    } catch (err) {
      const latencyMs = Date.now() - t0;
      const status = err?.status || 502;
      const reason = err?.isTimeout ? "Timeout" : status === 429 ? "Rate Limit" : status === 401 || status === 403 ? "Auth Error" : sanitizeErrorMessage(err?.message || "Failed", env).slice(0, 80);
      attempts.push({
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ok: false,
        status,
        reason,
        ms: latencyMs
      });
      await db.recordFailure(model.id, {
        status,
        reason,
        isDailyExhausted: Boolean(err?.isDailyExhausted)
      });
    }
  }
  throw new ProviderError(`فشلت جميع النماذج المتاحة للبث المباشر (${attempts.length} محاولات).`, {
    status: 503,
    code: "all_providers_failed"
  });
}
__name(routeChatCompletionStream, "routeChatCompletionStream");
function splitReasoningTags(rawContent, explicitReasoning = null) {
  let content = String(rawContent || "");
  let reasoning = explicitReasoning || null;
  const thinkMatch = content.match(/<think>([\s\S]*?)<\/think>/i);
  if (thinkMatch) {
    const extracted = thinkMatch[1].trim();
    reasoning = reasoning ? `${reasoning}

${extracted}` : extracted;
    content = content.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
  }
  return { content, reasoning };
}
__name(splitReasoningTags, "splitReasoningTags");
function extractInteractiveArtifact(content, taskType = "chat") {
  const src = String(content || "");
  let code = "";
  let isSvgOnly = false;
  const htmlMatch = src.match(/```(?:html|htm)\s*\n([\s\S]*?)```/i);
  if (htmlMatch && htmlMatch[1]) {
    code = htmlMatch[1].trim();
  } else {
    const svgMatch = src.match(/```(?:svg|xml)\s*\n(\s*<svg[\s\S]*?<\/svg>\s*)```/i);
    if (svgMatch && svgMatch[1]) {
      code = svgMatch[1].trim();
      isSvgOnly = true;
    } else {
      const genericFence = src.match(/```\s*\n(\s*(?:<!DOCTYPE\s+html|<html|<svg)[\s\S]*?)```/i);
      if (genericFence && genericFence[1]) {
        code = genericFence[1].trim();
        isSvgOnly = /^<svg/i.test(code) && !/<html/i.test(code);
      } else {
        const rawHtml = src.match(/(<!DOCTYPE\s+html[\s\S]*?<\/html>)/i);
        if (rawHtml && rawHtml[1]) code = rawHtml[1].trim();
      }
    }
  }
  if (!code || code.length < 40) return null;
  const titleMatch = code.match(/<title>([^<]{1,80})<\/title>/i) || code.match(/<h1[^>]*>([^<]{1,80})<\/h1>/i) || code.match(/<text[^>]*>([^<]{2,60})<\/text>/i);
  const defaultTitle = taskType === "document" ? "مستند جاهز للطباعة / PDF" : isSvgOnly ? "مخطط هندسي تفاعلي" : "تطبيق سحابي حي";
  const cleanTitle = titleMatch ? titleMatch[1].trim() : defaultTitle;
  if (isSvgOnly) {
    code = wrapSvgAsInteractiveHtml(code, cleanTitle);
  } else {
    code = repairAndEnhanceHtmlArtifact(code, cleanTitle);
  }
  return {
    type: taskType === "document" ? "document" : "html",
    title: cleanTitle,
    code,
    printable: taskType === "document" || /سيرة|cv|resume|تقرير|@media\s+print/i.test(code)
  };
}
__name(extractInteractiveArtifact, "extractInteractiveArtifact");
async function generateSmartImage({
  env,
  db,
  media,
  prompt,
  engine = "auto",
  style = "auto",
  aspectRatio = "1:1",
  steps = 4,
  negativePrompt = "",
  recentContext = "",
  userId = "owner-admin"
}) {
  const startedAt = Date.now();
  const intentInfo = classifyIntent(prompt, "image");
  let enhancedPrompt = String(prompt || "").trim();
  let overlayText = intentInfo.overlayText;
  try {
    const refineUserText = recentContext ? `Previous conversation context:
${recentContext}

Current image request:
${prompt}` : prompt;
    const refine = await routeChatCompletion({
      env,
      db,
      taskType: "chat",
      requestedModel: "cf-llama-3.3-70b",
      deepThinking: false,
      maxTokens: 420,
      temperature: 0.3,
      enableCache: false,
      messages: [
        {
          role: "system",
          content: 'You are an expert English visual prompt translator for FLUX and Leonardo image models. Translate the user request (Arabic or English) into a strict JSON object with two keys: {"prompt_en": "accurate, vivid English visual description of the EXACT subject requested (e.g. geographic map of Iraq, logo, scene) with NO letters or text inside the image", "overlay_ar": "exact short Arabic brand/title text the user explicitly asked to write on the image, or null if none"}. Output ONLY valid JSON with no markdown.'
        },
        { role: "user", content: refineUserText }
      ]
    });
    const jsonMatch = refine.content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.prompt_en && typeof parsed.prompt_en === "string" && !/[\u0600-\u06FF]/.test(parsed.prompt_en)) {
        enhancedPrompt = parsed.prompt_en.trim();
      }
      if (!overlayText && parsed.overlay_ar && typeof parsed.overlay_ar === "string") {
        overlayText = parsed.overlay_ar.trim();
      }
    }
  } catch {
  }
  if (/[\u0600-\u06FF]/.test(enhancedPrompt)) {
    const fallbackHints = [];
    if (/خارطة|خريطة/i.test(enhancedPrompt)) fallbackHints.push("detailed modern geographic cartographic map illustration");
    if (/العراق/i.test(enhancedPrompt)) fallbackHints.push("of Iraq showing borders, Tigris and Euphrates rivers");
    if (/بغداد/i.test(enhancedPrompt)) fallbackHints.push("of Baghdad city");
    if (/شعار|لوغو|لوجو/i.test(enhancedPrompt)) fallbackHints.push("minimalist luxury emblem logo design");
    if (/قهوة|مقهى/i.test(enhancedPrompt)) fallbackHints.push("golden Arabian coffee cup");
    if (/أسد|اسد/i.test(enhancedPrompt)) fallbackHints.push("majestic golden lion");
    if (/صحراء/i.test(enhancedPrompt)) fallbackHints.push("Arabian desert landscape at golden sunset");
    if (fallbackHints.length > 0) {
      enhancedPrompt = `${fallbackHints.join(", ")}, ultra clean composition, no text, no letters`;
    }
  }
  const stylePreset = IMAGE_STYLE_PRESETS[style] || IMAGE_STYLE_PRESETS.auto;
  const styledPrompt = `${enhancedPrompt}, ${stylePreset.suffix}`;
  const finalPrompt = overlayText ? `${styledPrompt}, clean minimalist composition, generous negative space at bottom for typography, strictly NO text, NO letters, NO words, NO watermark` : styledPrompt;
  const img = await invokeImageEngine(
    finalPrompt,
    { engine, aspectRatio, steps, negativePrompt },
    env
  );
  const stored = await media.save({
    bytes: img.bytes,
    contentType: img.contentType,
    extension: img.extension,
    prefix: `images/${userId}`,
    customMeta: { model: img.engineId || MEDIA_MODELS.image.id, userId }
  });
  const signedUrl = stored.key ? await signMediaUrl(stored.key, userId, getMasterSigningSecret(env), 3600) : stored.url;
  await db.incrementUsage(MEDIA_MODELS.image.id, 1);
  return {
    mediaType: "image",
    imageUrl: signedUrl,
    mediaKey: stored.key,
    storedInR2: stored.storedInR2,
    enhancedPrompt: finalPrompt,
    overlayText: overlayText || null,
    aspectRatio,
    style,
    model: img.engineId || MEDIA_MODELS.image.id,
    modelLabel: img.engineLabel || MEDIA_MODELS.image.label,
    providerLabel: MEDIA_MODELS.image.providerLabel,
    latencyMs: Date.now() - startedAt
  };
}
__name(generateSmartImage, "generateSmartImage");
async function runArenaComparison({
  env,
  db,
  prompt,
  modelA = "cf-gemma-4-26b",
  modelB = "cf-gpt-oss-120b",
  personaId = "general",
  deepThinking = false,
  imageDataUrl = null
}) {
  const userContent = imageDataUrl ? [
    { type: "text", text: prompt || "حلّل هذه الصورة بالتفصيل." },
    { type: "image_url", image_url: { url: imageDataUrl } }
  ] : prompt;
  const messages = [{ role: "user", content: userContent }];
  const runSide = /* @__PURE__ */ __name(async (requestedModel) => {
    try {
      const res = await routeChatCompletion({
        env,
        db,
        messages,
        requestedModel,
        taskType: "chat",
        personaId,
        deepThinking,
        allowFallbackOnManual: true,
        injectStudioSystemPrompt: true,
        enableCache: false
      });
      return {
        ok: true,
        model: res.model,
        modelLabel: res.modelLabel,
        providerLabel: res.providerLabel,
        content: res.content,
        reasoning: res.reasoning || null,
        latencyMs: res.latencyMs,
        tokens: res.usage?.total_tokens || 0,
        artifact: res.artifact || null
      };
    } catch (err) {
      return {
        ok: false,
        model: requestedModel,
        modelLabel: requestedModel,
        error: sanitizeErrorMessage(err?.message || "Model call failed", env)
      };
    }
  }, "runSide");
  const [left, right] = await Promise.all([runSide(modelA), runSide(modelB)]);
  return { left, right };
}
__name(runArenaComparison, "runArenaComparison");
async function generateSmartVideo({ env, db, media, prompt, withVoiceover = null, userId = "owner-admin" }) {
  const startedAt = Date.now();
  const intentInfo = classifyIntent(prompt, "video");
  const wantsVoiceover = withVoiceover !== null ? Boolean(withVoiceover) : intentInfo.wantsVoiceover;
  let videoPromptEn = String(prompt || "").trim();
  let narrationAr = null;
  try {
    const refine = await routeChatCompletion({
      env,
      db,
      taskType: "chat",
      requestedModel: "auto",
      maxTokens: 320,
      temperature: 0.5,
      enableCache: false,
      messages: [
        {
          role: "system",
          content: 'Convert the user video request into a strict JSON object: {"video_prompt_en": "detailed cinematic 5-second video motion description in English for LTX-Video", "narration_ar": "one short poetic or informative Arabic voiceover sentence fitting 4-5 seconds (8 to 14 Arabic words)"}. Output ONLY valid JSON.'
        },
        { role: "user", content: prompt }
      ]
    });
    const jsonMatch = refine.content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.video_prompt_en) videoPromptEn = String(parsed.video_prompt_en).trim();
      if (wantsVoiceover && parsed.narration_ar) narrationAr = String(parsed.narration_ar).trim();
    }
  } catch {
    if (wantsVoiceover) narrationAr = String(prompt).slice(0, 120);
  }
  const tasks = [invokeLtxVideo(videoPromptEn, { durationSec: 5 }, env)];
  if (wantsVoiceover && narrationAr && env?.GEMINI_KEY) {
    tasks.push(
      invokeGeminiTts(narrationAr, {}, env).catch((err) => ({
        ttsError: sanitizeErrorMessage(err?.message || "TTS unavailable", env)
      }))
    );
  }
  const [videoResult, ttsResult] = await Promise.all(tasks);
  const signingSecret = getMasterSigningSecret(env);
  const storedVideo = await media.save({
    bytes: videoResult.bytes,
    contentType: videoResult.contentType,
    extension: videoResult.extension,
    prefix: `videos/${userId}`,
    customMeta: { model: MEDIA_MODELS.video.id, userId }
  });
  const signedVideoUrl = storedVideo.key ? await signMediaUrl(storedVideo.key, userId, signingSecret, 3600) : storedVideo.url;
  await db.incrementUsage(MEDIA_MODELS.video.id, 1);
  let audioUrl = null;
  let audioKey = null;
  let ttsWarning = null;
  if (ttsResult && ttsResult.bytes) {
    const storedAudio = await media.save({
      bytes: ttsResult.bytes,
      contentType: ttsResult.contentType,
      extension: ttsResult.extension,
      prefix: `audio/${userId}`,
      customMeta: { model: MEDIA_MODELS.tts.id, userId }
    });
    audioUrl = storedAudio.key ? await signMediaUrl(storedAudio.key, userId, signingSecret, 3600) : storedAudio.url;
    audioKey = storedAudio.key;
    await db.incrementUsage(MEDIA_MODELS.tts.id, 1);
  } else if (ttsResult?.ttsError) {
    ttsWarning = ttsResult.ttsError;
  }
  return {
    mediaType: "video",
    videoUrl: signedVideoUrl,
    mediaKey: storedVideo.key,
    audioUrl,
    audioKey,
    narrationAr,
    ttsWarning,
    enhancedPrompt: videoPromptEn,
    model: MEDIA_MODELS.video.id,
    modelLabel: MEDIA_MODELS.video.label,
    providerLabel: MEDIA_MODELS.video.providerLabel,
    latencyMs: Date.now() - startedAt
  };
}
__name(generateSmartVideo, "generateSmartVideo");
async function generateArabicVoiceover({ env, db, media, text, voiceName, userId = "owner-admin" }) {
  const startedAt = Date.now();
  const tts = await invokeGeminiTts(text, { voiceName }, env);
  const stored = await media.save({
    bytes: tts.bytes,
    contentType: tts.contentType,
    extension: tts.extension,
    prefix: `audio/${userId}`,
    customMeta: { model: MEDIA_MODELS.tts.id, userId }
  });
  const signedAudioUrl = stored.key ? await signMediaUrl(stored.key, userId, getMasterSigningSecret(env), 3600) : stored.url;
  await db.incrementUsage(MEDIA_MODELS.tts.id, 1);
  return {
    audioUrl: signedAudioUrl,
    mediaKey: stored.key,
    model: tts.model || MEDIA_MODELS.tts.id,
    latencyMs: Date.now() - startedAt
  };
}
__name(generateArabicVoiceover, "generateArabicVoiceover");

// src/core/offline-pack.js
var OFFLINE_KNOWLEDGE_PACK = {
  version: "4.0.0",
  author: "Yasser Abbas Haroon",
  updatedAt: "2027-01-01",
  entries: [
    {
      id: "ai-agent-architecture",
      category: "الذكاء الاصطناعي والخوارزميات",
      title: "معمارية الوكيل الذكي المستقل (Autonomous ReAct & Tool-Calling Agent)",
      tags: ["ai", "agent", "react", "rag", "خوارزميات", "ذكاء اصطناعي", "وكيل", "تطوير ذاتي"],
      content: "الوكيل الذكي الحقيقي لا يكتفي بتوليد النص، بل يعمل بدورة تنفيذ من 4 مراحل:\n1. التخطيط (Planner): تفكيك الطلب إلى مهام فرعية (بحث ويب، توليد صورة، برمجة، تحليل بيانات).\n2. استدعاء الأدوات (Tool Calling): تنفيذ محركات الصور والويب والحساب والكود فعلياً بدلاً من الاعتذار.\n3. الذاكرة والتعلّم المستمر (Continual RAG Memory): حفظ تفضيلات المستخدم وتصحيحاته واسترجاعها في كل جلسة.\n4. التقييم الذاتي (Self-Reflection): فحص المخرجات وتحسينها تلقائياً قبل العرض."
    },
    {
      id: "self-improving-ml",
      category: "الذكاء الاصطناعي والخوارزميات",
      title: "آليات التحديث والتدريب المستمر للنماذج المفتوحة (LoRA / DPO / RAG)",
      tags: ["training", "lora", "dpo", "fine-tuning", "تدريب", "تحديث ذاتي", "مفتوح المصدر"],
      content: "يتحقق التطور الذاتي المستمر للنماذج مفتوحة المصدر عبر 3 مسارات عملية:\n- التعلّم السياقي الفوري (Online RAG + Memory): تحديث المعرفة يومياً بدون إعادة تدريب الأوزان.\n- جمع تفضيلات المستخدمين (👍/👎 DPO Pairs): تخزين الأزواج المفضلة لإعادة الضبط الدوري.\n- الضبط الدقيق الفعّال (QLoRA / Unsloth): تدريب محولات خفيفة على خوادم GPU (vLLM / Ollama) بجزء بسيط من التكلفة."
    },
    {
      id: "cloudflare-workers-edge",
      category: "هندسة البرمجيات والسحابة",
      title: "معمارية Cloudflare Workers + D1 + R2 + Workers AI",
      tags: ["cloudflare", "workers", "d1", "r2", "edge", "سحابة", "خوادم", "أداء"],
      content: "تعمل تطبيقات الحافة (Edge) بزمن استجابة منخفض عالمياً:\n- Workers: تنفيذ كود JavaScript/WebAssembly على أكثر من 300 نقطة عالمية.\n- D1: قاعدة بيانات SQLite موزعة لحفظ المستخدمين والمشاريع.\n- R2: تخزين ملفات وصور بدون رسوم خروج (Zero Egress).\n- Workers AI: تشغيل نماذج مفتوحة (Gemma 4, Qwen 3.8, Llama 4, FLUX, Leonardo) مباشرةً."
    },
    {
      id: "web-security-checklist",
      category: "الأمن السيبراني",
      title: "أساسيات حماية تطبيقات الويب والـ APIs (OWASP)",
      tags: ["security", "owasp", "csrf", "xss", "hsts", "أمن سيبراني", "حماية", "ثغرات"],
      content: "قواعد الحماية الإلزامية قبل أي إطلاق:\n1. التحقق من الصلاحيات وملكية الموارد على الخادم في كل طلب (منع IDOR).\n2. تشفير كلمات المرور بـ Argon2id أو PBKDF2-SHA256 مع Salt عشوائي، وتشفير الأسرار بـ AES-256-GCM.\n3. جلسات HttpOnly + Secure + SameSite=Lax مع حماية CSRF عبر التحقق من Origin.\n4. استعلامات SQL ذات معاملات (Parameterized Queries) ومنع حقن HTML/XSS وترويسات HSTS و CSP."
    },
    {
      id: "marketing-launch-framework",
      category: "التسويق والنمو",
      title: "خطة التسويق والنمو لمنتجات الذكاء الاصطناعي (GTM Strategy)",
      tags: ["marketing", "gtm", "growth", "pricing", "تسويق", "نمو", "تسعير", "مبيعات"],
      content: "أركان خطة الإطلاق التجاري الناجحة:\n1. عرض قيمة واضح: حل مشكلة حقيقية (توحيد النماذج + الصور + العربية + أوفلاين) بدلاً من الشعارات.\n2. قمع اكتساب طبيعي: تجربة مجانية فورية (Freemium) + خيار BYOK للمستخدمين المحترفين + مشاركة نتائج الصور والمقارنات.\n3. اقتصاديات الوحدة (Unit Economics): ضبط سقوف الاستهلاك اليومي وتخزين الردود المتكررة (Cache) لضمان هامش ربح إيجابي.\n4. قنوات الانتشار: عروض فيديو قصيرة (Reels/Shorts) لمقارنة النتائج عملياً + مجتمعات المطورين والمصممين."
    },
    {
      id: "swot-business-analysis",
      category: "الأعمال والاستراتيجية",
      title: "منهجية تحليل SWOT ومصفوفة TOWS لاتخاذ القرارات",
      tags: ["swot", "tows", "strategy", "business", "خطة عمل", "استراتيجية", "تحليل"],
      content: "لبناء خطة استراتيجية عملية:\n- نقاط القوة (Strengths): المزايا الداخلية القابلة للقياس.\n- نقاط الضعف (Weaknesses): الفجوات التقنية أو التشغيلية المطلوب سدّها.\n- الفرص (Opportunities): اتجاهات السوق غير المخدومة (مثل الأدوات العربية متعددة الوسائط).\n- التهديدات (Threats): المنافسون وتغيّر أسعار المزوّدين، وتُقابل بتعدد المزوّدين والنماذج المفتوحة."
    },
    {
      id: "python-js-sql-cheatsheet",
      category: "البرمجة",
      title: "مرجع سريع للبرمجة (JavaScript / Python / SQL)",
      tags: ["code", "python", "javascript", "sql", "برمجة", "كود", "قواعد بيانات"],
      content: "قواعد كتابة كود نظيف وقابل للصيانة:\n- JavaScript/TS: استخدم async/await مع معالجة أخطاء صريحة (try/catch) وفصل طبقة البيانات عن الواجهة.\n- Python: اعتمد type hints والبيئات الافتراضية و FastAPI لبناء خدمات خلفية سريعة.\n- SQL: أنشئ فهارس (INDEX) على أعمدة التصفية والترتيب، وتجنب استعلامات N+1 باستخدام JOIN أو الاستعلام الدفعي."
    },
    {
      id: "arabic-cv-guide",
      category: "الكتابة المهنية والوثائق",
      title: "قالب وبنية السيرة الذاتية الاحترافية (ATS & A4 PDF)",
      tags: ["cv", "resume", "pdf", "سيرة ذاتية", "توظيف", "وثائق"],
      content: "عناصر السيرة الذاتية الناجحة:\n1. الترويسة: الاسم، المسمى الوظيفي، المدينة، البريد، رقم الهاتف، وروابط الأعمال.\n2. الملخص المهني: 3 أسطر مركّزة توضّح الخبرة وأبرز الإنجازات بالأرقام.\n3. الخبرات العملية: مرتبة من الأحدث للأقدم بصيغة (الفعل + النتيجة الرقمية).\n4. المهارات التقنية والشهادات والتعليم بوضوح وتصميم A4 نظيف قابل للطباعة."
    },
    {
      id: "iraq-geography-quickref",
      category: "المعرفة العامة والجغرافيا",
      title: "جغرافية العراق ومحافظاته الرئيسية",
      tags: ["iraq", "baghdad", "map", "العراق", "بغداد", "خارطة", "خريطة", "محافظات", "جغرافيا"],
      content: "يقع العراق في غرب آسيا ويضم 18 محافظة رئيسية أبرزها: بغداد (العاصمة)، البصرة (المنفذ البحري على الخليج العربي)، نينوى (الموصل)، أربيل، السليمانية، دهوك، كركوك، الأنبار، بابل، كربلاء، النجف، ذي قار، ميسان، واسط، ديالى، صلاح الدين، القادسية، والمثنى. يمر به نهرا دجلة والفرات ويلتقيان في شط العرب. (لإنشاء خارطة مصوّرة عالية الدقة، اتصل بالإنترنت واضغط «توليد صورة» أو اكتب «ارسم خارطة العراق»)."
    },
    {
      id: "math-physics-formulas",
      category: "العلوم والرياضيات",
      title: "القوانين الأساسية في الرياضيات والفيزياء والمالية",
      tags: ["math", "physics", "finance", "رياضيات", "فيزياء", "معادلات", "قوانين", "حساب"],
      content: "- قانون أوم: V = I × R | القدرة الكهربائية: P = V × I.\n- قانون نيوتن الثاني: F = m × a | الطاقة الحركية: KE = 0.5 × m × v².\n- الفائدة المركبة: A = P × (1 + r/n)^(n×t).\n- هامش الربح: (الإيراد − التكلفة) ÷ الإيراد × 100.\nملاحظة: يمكنك كتابة أي عملية حسابية مباشرةً مثل (250 * 1.15) وسيحسبها المحرك المحلي فوراً حتى بدون إنترنت."
    }
  ]
};

// src/core/skills-engine.js
var BUILTIN_SKILLS = [
  {
    id: "SWOT",
    cmd: "/SWOT",
    category: "استراتيجية الأعمال",
    title: "تحليل SWOT ومصفوفة TOWS",
    placeholder: "/SWOT حلّل مشروع متجر إلكتروني لبيع الأجهزة الذكية في العراق",
    prompt: "نفّذ تحليل /SWOT احترافي متكامل: (1) ملخّص السياق والسوق المستهدف، (2) مصفوفة SWOT مبنية على معطيات ملموسة (4–6 نقاط عملية لكل ربع: القوة، الضعف، الفرص، التهديدات)، (3) مصفوفة TOWS الإجرائية (SO هجوم، WO معالجة، ST دفاع، WT تقليل مخاطر)، (4) أهم 3 خطوات فورية للـ 30 يوماً القادمة مرتبة حسب الأثر والجهد. استخدم جداول واضحة بدون حشو إنشائي."
  },
  {
    id: "PRICING",
    cmd: "/PRICING",
    category: "استراتيجية الأعمال",
    title: "هندسة التسعير والباقات",
    placeholder: "/PRICING صمّم باقات تسعير لتطبيق SaaS عربي للذكاء الاصطناعي",
    prompt: "نفّذ استراتيجية /PRICING احترافية: (1) تحديد مقياس القيمة (Value Metric)، (2) حساب اقتصاديات الوحدة والحد الأدنى للربحية (COGS، الاستضافة، التوكن، رسوم الدفع)، (3) جدول مقارنة 3 باقات + باقة مجانية (الاسم، الفئة، السعر الشهري/السنوي، الحدود، محفّز الترقية)، (4) علم نفس التسعير ومراعاة القوة الشرائية، (5) خطة اختبار السعر ومؤشرات الأداء (ARPU, Conversion, Churn)."
  },
  {
    id: "PERSONA",
    cmd: "/PERSONA",
    category: "استراتيجية الأعمال",
    title: "شخصيات العملاء (Personas)",
    placeholder: "/PERSONA ابنِ شخصيات المشترين لمنصة تعليم برمجة للشباب العربي",
    prompt: "نفّذ تحليل /PERSONA دقيق (2–3 شخصيات مميزة): لكل شخصية قدّم (1) الملف والسياق والميزانية والأدوات الحالية، (2) المهام المطلوبة JTBD (وظيفية، عاطفية، اجتماعية)، (3) نقاط الألم ولحظة البحث عن الحل، (4) أقوى 3 اعتراضات قبل الشراء وكيفية تفنيدها بالدليل، (5) قنوات الوصول وصياغة الرسالة التسويقية الملائمة."
  },
  {
    id: "ADCOPY",
    cmd: "/ADCOPY",
    category: "التسويق والنمو",
    title: "نصوص إعلانية متعددة القنوات",
    placeholder: "/ADCOPY اكتب حملة إعلانية لتطبيق Free AI Gateway على إنستغرام وتيك توك وجوجل",
    prompt: "نفّذ حملة /ADCOPY جاهزة للاختبار: (1) 3 زوايا إقناع (PAS، قبل-بعد-الجسر، الإثبات الرقمي المباشر)، (2) نصوص أصلية لكل قناة: Meta/Instagram (سطر افتتاحي خاطف + نص + CTA + فكرة تصميم)، إعلانات بحث Google (عناوين <= 30 حرفاً وأوصاف <= 90 حرفاً)، وسكريبت فيديو قصير 30 ثانية (0-3 ثوانٍ خطاف، 3-15 عرض المشكلة، 15-25 إثبات، 25-30 دعوة للتحرك)، (3) خطة اختبار A/B. لغة بشرية طبيعية بدون مبالغات فارغة."
  },
  {
    id: "HOOKS",
    cmd: "/HOOKS",
    category: "التسويق والنمو",
    title: "محرك الخطافات الجاذبة (Hooks)",
    placeholder: "/HOOKS اعطني 15 خطافاً لفيديوهات ريلز وتيك توك عن أدوات الذكاء الاصطناعي",
    prompt: "نفّذ أمر /HOOKS وقدّم 15 خطافاً افتتاحياً قوياً مصنّفاً حسب النوع (فجوة فضول حقيقية، كسر مألوف، رقم وإثبات محدد، ألم يومي مباشر، تحذير من خطأ مكلف، مشهد قصصي سريع). احذف كل المقدمات المكررة واجعل كل خطاف يستحق أول 3 ثوانٍ."
  },
  {
    id: "REPURPOSE",
    cmd: "/REPURPOSE",
    category: "التسويق والنمو",
    title: "إعادة تدوير المحتوى للمنصات",
    placeholder: "/REPURPOSE حوّل فكرة تطبيقنا إلى ثريد X ومنشور لينكدإن وسكريبت ريلز وكاروسيل",
    prompt: "نفّذ /REPURPOSE باستخراج الفكرة المحورية و4 نقاط فرعية ثم إعادة بنائها بأسلوب أصيل لكل منصة: (1) سلسلة منشورات X من 6 تغريدات، (2) منشور LinkedIn احترافي مختصر، (3) سكريبت فيديو قصير Reels/TikTok مع إرشاد بصري، (4) مخطط كاروسيل من 7 شرائح، (5) جدول نشر مقترح لـ 5 أيام."
  },
  {
    id: "PLAN",
    cmd: "/PLAN",
    category: "التفكير والتنفيذ",
    title: "خطة تنفيذ مرحلية دقيقة",
    placeholder: "/PLAN ضع خطة إطلاق متجر إلكتروني خلال 4 أسابيع بميزانية محدودة",
    prompt: "نفّذ /PLAN بخطة تنفيذية قابلة للتطبيق الفوري: (1) الهدف ومعايير النجاح القابلة للقياس، (2) النطاق وما هو خارج النطاق حالياً، (3) خارطة مراحل مرتبة بجدول (المرحلة | المهام | المخرج الملموس | المدة التقديرية)، (4) أهم المخاطر وكيفية تفاديها، (5) أول 3 إجراءات فورية تبدأ اليوم."
  },
  {
    id: "DECIDE",
    cmd: "/DECIDE",
    category: "التفكير والتنفيذ",
    title: "مصفوفة اتخاذ القرار الموزونة",
    placeholder: "/DECIDE قارن بين بناء تطبيق بـ Flutter أو React Native أو PWA لمشروعنا",
    prompt: "نفّذ /DECIDE بإطار قرار صارم: (1) تأطير القرار وهل هو قابل للعكس أم لا، (2) 3–4 خيارات واقعية، (3) جدول تقييم موزون عبر 5 معايير (الأثر، التكلفة، السرعة، المخاطرة، القابلية للتوسع)، (4) تحليل ما بعد الفشل (Pre-Mortem: لو فشل الخيار بعد 6 أشهر فما السبب؟)، (5) توصية واحدة حاسمة وخطوة التنفيذ الأولى."
  },
  {
    id: "CRITIC",
    cmd: "/CRITIC",
    category: "التفكير والتنفيذ",
    title: "نقد هندسي واستراتيجي صريح",
    placeholder: "/CRITIC افحص فكرة مشروعنا وكشف الثغرات ونقاط الضعف بصدق",
    prompt: "نفّذ /CRITIC بنقد بناء وصريح دون مجاملة: (1) ما يعمل فعلاً ويستحق الحفاظ عليه، (2) الثغرات ونقاط العمى مرتبة حسب الخطورة (عالية / متوسطة / منخفضة)، (3) أقوى حجة مضادة يطرحها مستثمر أو مهندس خبير، (4) حل عملي محدد لكل ثغرة، (5) حكم نهائي واضح (أطلق الآن / أصلح المعيقات أولاً / أعد التفكير)."
  },
  {
    id: "TEACH",
    cmd: "/TEACH",
    category: "التعليم والتدريب",
    title: "المعلم التفاعلي المتدرج",
    placeholder: "/TEACH اشرح لي معمارية Transformers و Attention خطوة بخطوة",
    prompt: "نفّذ /TEACH بأسلوب تعليمي واضح متدرج: (1) الفكرة الجوهرية وتشبيه واقعي دقيق، (2) تفكيك المفهوم خطوة بخطوة من الأساس للعمق، (3) مثال عملي محلول بالتفصيل، (4) أشهر 3 أخطاء يقع فيها المتعلمون، (5) سؤالان قصيران لاختبار الفهم."
  },
  {
    id: "QUIZ",
    cmd: "/QUIZ",
    category: "التعليم والتدريب",
    title: "اختبار تفاعلي وتقييم مهارات",
    placeholder: "/QUIZ اختبرني في أمن تطبيقات الويب OWASP بـ 6 أسئلة متدرجة",
    prompt: "نفّذ /QUIZ بإعداد 6 أسئلة متدرجة الصعوبة (اختيار من متعدد + سيناريو عملي + اكتشاف خطأ) بدون كشف الإجابات فوراً حتى يجيب المستخدم، مع توضيح نظام الدرجات وتشجيعه على إرسال إجاباته لتصحيحها وشرحها."
  },
  {
    id: "MEETING",
    cmd: "/MEETING",
    category: "التفكير والتنفيذ",
    title: "نظام إدارة الاجتماعات والمحاضر",
    placeholder: "/MEETING حوّل ملاحظات اجتماع اليوم إلى قرارات وجدول مهام ورسالة متابعة",
    prompt: "نفّذ /MEETING: إذا كان الطلب تحضيراً لاجتماع قدّم جدول أعمال موقّت بالدقائق وأهدافاً واضحة؛ وإذا كان ملاحظات اجتماع قدّم (1) ملخصاً تنفيذياً من 4 نقاط، (2) القرارات المعتمدة، (3) جدول مهام (المهمة | المسؤول | الموعد | الحالة)، (4) رسالة متابعة جاهزة للإرسال."
  },
  {
    id: "SECURITY",
    cmd: "/SECURITY",
    category: "الهندسة والأمان",
    title: "تدقيق الأمان الشامل (27 فحصاً)",
    placeholder: "/SECURITY راجع معمارية تسجيل الدخول والـ API لدينا واكشف أي ثغرة محتملة",
    prompt: "نفّذ /SECURITY كخبير أمن تطبيقات (OWASP + Pre-Launch 27): افحص الأسرار والمفاتيح، المصادقة والجلسات (HttpOnly/PBKDF2/IDOR)، قاعدة البيانات ومنع حقن SQL/XSS، الترويسات الأمنية (HSTS/CSP/CORS/CSRF)، وحدود المعدل (Rate Limiting). قدّم تقريراً مرتباً بالخطورة مع كود الإصلاح العملي لكل نقطة."
  },
  {
    id: "DIAGRAM",
    cmd: "/DIAGRAM",
    category: "الهندسة والمخططات",
    title: "مولّد المخططات الهندسية التفاعلية (SVG)",
    placeholder: "/DIAGRAM ارسم مخططاً معمارياً تفاعلياً لنظام سحابي عالي التوافر مع CDN و Redis و DB",
    prompt: "نفّذ /DIAGRAM بإنشاء مخطط هندسي أو تدفّقي تفاعلي متقن داخل كتلة ```html ... ``` كاملة ومستقلة تستخدم رسوم SVG حادة وعالية الدقة بدعم العربية RTL وألوان زمردية داكنة عصرية، مع أسهم واضحة، تسميات دقيقة، أزرار تكبير/تصغير وزر تحميل SVG/PNG، وتفسير مختصر أسفل المخطط."
  },
  {
    id: "BLUEPRINT",
    cmd: "/BLUEPRINT",
    category: "الهندسة والمخططات",
    title: "مخطط هندسة المنتج من 5 مراحل (MVP)",
    placeholder: "/BLUEPRINT حوّل فكرة منصة حجز استشارات طبية إلى مواصفات MVP وجداول ومسارات API",
    prompt: "نفّذ /BLUEPRINT بمنهجية هندسة المنتجات من 5 مراحل: (1) المستخدم المستهدف والمشكلة الفعلية والحل المؤقت الحالي، (2) مصفوفة أولويات صارمة (الآن MVP / التالي / لاحقاً / خارج النطاق)، (3) رحلة المستخدم شاشة بشاشة مع معالجة الحالات الخمس (فارغ، تحميل، نجاح، خطأ، صلاحيات)، (4) مخطط الجداول الأساسي ومسارات الـ API ومعايير القبول، (5) سيناريو اختبار عملي مع 5 مستخدمين حقيقيين."
  },
  {
    id: "ARCHITECTURE",
    cmd: "/ARCHITECTURE",
    category: "الهندسة والأمان",
    title: "معمارية الأنظمة عالية التوسع (System Design)",
    placeholder: "/ARCHITECTURE صمّم معمارية نظام محادثة فوري يتحمل 100 ألف مستخدم متزامن",
    prompt: "نفّذ /ARCHITECTURE كمهندس أنظمة موزعة: قدّم (1) تقدير السعة وحجم البيانات والطلبات في الثانية (RPS)، (2) طبقات النظام (CDN، موازن الحمل، بوابة API، الخدمات، الطوابير غير المتزامنة)، (3) تصميم التخزين والفهارس ومنع استعلامات N+1 واستراتيجية التخزين المؤقت (Redis)، (4) المرونة وقواطع الدائرة والنسخ الاحتياطي، (5) جدول المفاضلات الهندسية."
  },
  {
    id: "SQL",
    cmd: "/SQL",
    category: "الهندسة والأمان",
    title: "هندسة قواعد البيانات Postgres + RLS",
    placeholder: "/SQL صمّم قاعدة بيانات Postgres لنظام فواتير متعدد الشركات مع عزل RLS كامل",
    prompt: "نفّذ /SQL كمهندس قواعد بيانات Postgres خبير: اكتب مخطط SQL نظيفاً وقابلاً للتشغيل يتضمن المفاتيح الأساسية والأجنبية، الفهارس المركبة للاستعلامات السريعة، وتفعيل عزل الصفوف الإلزامي (ALTER TABLE ... ENABLE ROW LEVEL SECURITY;) مع سياسات القراءة والكتابة الصارمة لكل جدول دون ترك أي جدول مكشوف."
  },
  {
    id: "MOA",
    cmd: "/MOA",
    category: "التفكير والتنفيذ",
    title: "مجلس ائتلاف النماذج المتعددة (Mixture-of-Agents)",
    placeholder: "/MOA حلّل بعمق وحكّم عدة نماذج لحل مشكلة هندسية أو رياضية أو استراتيجية معقدة",
    prompt: "نفّذ /MOA بأعلى درجات الرصانة والتحقق المتقاطع: فكّك المسألة إلى أصولها العلمية والهندسية، دقّق الحسابات والافتراضات والحالات الحدية، وقدّم مخرجاً نهائياً موحّداً خالياً من التناقضات مع خطوات عملية قابلة للتنفيذ الفوري."
  }
];
function resolveSlashSkill(promptText = "") {
  const src = String(promptText || "").trim();
  const m = src.match(/^\/([a-zA-Z]+)(?:\s+([\s\S]*))?$/);
  if (!m) return null;
  let key = m[1].toUpperCase();
  if (key === "REPURPOS") key = "REPURPOSE";
  if (key === "IDEA") key = "BLUEPRINT";
  const skill = BUILTIN_SKILLS.find((s) => s.id === key);
  if (!skill) return null;
  return {
    skill,
    cleanedUserText: (m[2] || "").trim() || src,
    forceCodeArtifact: skill.id === "DIAGRAM",
    forceMoa: skill.id === "MOA"
  };
}
__name(resolveSlashSkill, "resolveSlashSkill");

// src/core/websearch.js
async function fetchJsonSafe(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "FreeAIGateway/3.0 (Yasser Abbas Haroon)" },
      signal: ctrl.signal
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
__name(fetchJsonSafe, "fetchJsonSafe");
async function fetchTextSafe(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; FreeAIGateway/3.0)",
        Accept: "text/html,application/xhtml+xml"
      },
      signal: ctrl.signal
    });
    if (!res.ok) return "";
    return await res.text();
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}
__name(fetchTextSafe, "fetchTextSafe");
function stripTags(html) {
  return String(html || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
}
__name(stripTags, "stripTags");
function extractDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "web";
  }
}
__name(extractDomain, "extractDomain");
async function searchWikipedia(query, lang) {
  const url = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
    query
  )}&srlimit=3&utf8=1&format=json`;
  const data = await fetchJsonSafe(url, 4e3);
  const items = data?.query?.search || [];
  return items.map((item) => ({
    title: item.title,
    url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, "_"))}`,
    snippet: stripTags(item.snippet).slice(0, 260),
    domain: `${lang}.wikipedia.org`
  }));
}
__name(searchWikipedia, "searchWikipedia");
async function searchDuckDuckGoInstant(query) {
  const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
  const data = await fetchJsonSafe(url, 4e3);
  if (!data) return [];
  const out = [];
  if (data.AbstractText && data.AbstractURL) {
    out.push({
      title: data.Heading || query,
      url: data.AbstractURL,
      snippet: String(data.AbstractText).slice(0, 280),
      domain: extractDomain(data.AbstractURL)
    });
  }
  const topics = Array.isArray(data.RelatedTopics) ? data.RelatedTopics : [];
  for (const t of topics) {
    if (out.length >= 3) break;
    if (t?.FirstURL && t?.Text) {
      out.push({
        title: String(t.Text).split(" - ")[0].slice(0, 90),
        url: t.FirstURL,
        snippet: String(t.Text).slice(0, 240),
        domain: extractDomain(t.FirstURL)
      });
    }
  }
  return out;
}
__name(searchDuckDuckGoInstant, "searchDuckDuckGoInstant");
async function searchDuckDuckGoHtml(query) {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
  const html = await fetchTextSafe(url, 4500);
  if (!html) return [];
  const results = [];
  const blockRegex = /<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:class="result__snippet"[^>]*>([\s\S]*?)<\/a>|class="result__snippet"[^>]*>([\s\S]*?)<\/div>)/gi;
  let match;
  while ((match = blockRegex.exec(html)) && results.length < 5) {
    let href = match[1] || "";
    const uddg = href.match(/uddg=([^&]+)/);
    if (uddg) {
      try {
        href = decodeURIComponent(uddg[1]);
      } catch {
      }
    }
    if (!href.startsWith("http")) continue;
    const title = stripTags(match[2]).slice(0, 120);
    const snippet = stripTags(match[3] || match[4] || "").slice(0, 260);
    if (title) {
      results.push({ title, url: href, snippet, domain: extractDomain(href) });
    }
  }
  return results;
}
__name(searchDuckDuckGoHtml, "searchDuckDuckGoHtml");
async function performLiveWebSearch(rawQuery, maxResults = 5) {
  const query = String(rawQuery || "").replace(/\s+/g, " ").trim().slice(0, 220);
  if (!query) return { sources: [], contextBlock: "" };
  const hasArabic = /[\u0600-\u06FF]/.test(query);
  const [ddgHtml, ddgApi, wikiPrimary, wikiSecondary] = await Promise.all([
    searchDuckDuckGoHtml(query),
    searchDuckDuckGoInstant(query),
    searchWikipedia(query, hasArabic ? "ar" : "en"),
    hasArabic ? searchWikipedia(query, "en") : Promise.resolve([])
  ]);
  const combined = [...ddgHtml, ...ddgApi, ...wikiPrimary, ...wikiSecondary];
  const seen = /* @__PURE__ */ new Set();
  const sources = [];
  for (const item of combined) {
    if (!item?.url || !item?.title) continue;
    const norm = item.url.replace(/\/$/, "").toLowerCase();
    if (seen.has(norm)) continue;
    seen.add(norm);
    sources.push({
      index: sources.length + 1,
      title: item.title,
      url: item.url,
      snippet: item.snippet || "",
      domain: item.domain || extractDomain(item.url)
    });
    if (sources.length >= maxResults) break;
  }
  if (sources.length === 0) {
    return { sources: [], contextBlock: "" };
  }
  const lines = [
    `[نتائج بحث الويب الحي بتاريخ ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}]`,
    "استخدم المصادر التالية للإجابة بدقة واستشهد برقم المصدر مثل [1] أو [2] عند الاقتباس:",
    ...sources.map((s) => `[${s.index}] ${s.title} (${s.domain})
الرابط: ${s.url}
الملخص: ${s.snippet}`),
    "[نهاية نتائج البحث]"
  ];
  return {
    sources,
    contextBlock: lines.join("\n\n")
  };
}
__name(performLiveWebSearch, "performLiveWebSearch");

// src/ui/icons.js
var ICON_180_PNG_B64 = "iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAYAAAA9zQYyAAAEGklEQVR42u3cWW4TURBA0f5jCo6HJE4IYRVskGWwFNbBgsCAQIoU1HN3VfVp6X7Grrw6fvKXmybws//25Yfi1XiABR5gAQ6x4AZZYIOs8rAtSCVQz/WP7j49KGClYUOrKbGnw2zpgIdDDbLKwAZZS8IOg3n39CD9t9VRw6xSqGHWmqgXx7x7upcGtxhqmFUGNcwqhRpmRUTtdta2b2mYVQo1zCrz1QNmlULd9gLvL28iLdUo0K2YP95LizcYNdDaDGgHq6io3c6qf0vDrFK3NNDaEOiztHqdQbd/f3aYig36GWqYVeqWBlpAS0BLa4N+PEthAlpAA620oGFWKdRAC+gN9fn713ABvTHQU6LIDLrqhwNooIEGGuhyoK8e71LWZZFTvtbSrXEOkQIaaKCBBroe6A93KRqEYsbXnh10gHNZM6CBBhpooIEGGmig5wdd5cNV7ayABhpooIEGGmiggQYaaKCBBhpooIEGGmigrx5uU9S6pECzRJ8vw76BBhpooIEGGmiggQYaaKCBBhpooIEGGug6oN9d/jhDbUuKNEv0+TLsG2iggQYaaKCBBjo06PvbFLUuKdAs0efLsG+ggQYaaKALgr5JUfuS4swSfb4M+wYaaKCBBhpooIEGGmiggQYaaKCBBlrFQFcoNegxv6MMdJ1znQb0+Wb1Rh18knmda7+ABhpooIEG2sEDDTTQzhVooIHuD/rt+bR6Yw4+y7zOtV9AAw000EAD7eCBBhpo5wo00EAPAH13Wr1RB59kXufaL6CBBjoK6GxlBJKt8qAjgYkOusKHC2iggQYaaKCBBhpooIEGGmigh4A+pqh9SXFmiT5fhn0DDTTQQANdD/TtMUWtSwo0S/T5MuwbaKCBBhpooIEGOjLoN5c/zlDbkiLNEn2+DPsGGmiggQYaaKCBBhpooIEGGmiggQYaaKALgb45pKh1SYFmiT5fhn0DDTTQQAMNNNBAAw000EADDTTQQAMNNNBAAw000EERjfkd5bmq8uECGmiggQYa6L+gT4cUDVrcjK89O+gA57Jm5UEPWSTQeQADDTTQL/X6tE9Zl0VO+VpLt8Y5RApooIEGGmiggQYa6Pwfjqigqwa0tgP61wO1ymAGWkBLaUEf91KYgBbQQAtoKQNoqJUB8zPQbmmVuZ27gb6WVg9oAQ21smF+EbRbWmVuZ7e0yt3OQKsc6E6oD9fSYo3C3AX0q8ubSEs1GjTUKoW5C2iotTbmXqChVinMvnqoxFcNt7TK3s5QqxxmqFUOcx/Uf2DvpM51ddVM/XR9Y6g1NeZZQEOtUpiHoP4Ne7+T/tXXT7PE03cosDXETLP0A7ZKQB6LGnCAQ2KeCjXs20IbGvMSsFW7JvJjQSqDGWyVgwy2SkKGWyURAw6wB3hgBz4/AQX8OwRdJa28AAAAAElFTkSuQmCC";
var ICON_192_PNG_B64 = "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAEl0lEQVR42u3dXW4TQRCFUb/x7zhxHCeEsAo2yDJYCutgQWCEhBQpsdvTnpmqqWPpe0zSTN9j+43VKslr8/P7b+Vp5WXcgsToBYPRqzQGl6qSEFyiSkJwaSoJYcx//PrrgxJVDoKBa0ogixi/IagHQ8rhu3BdGkOK8btcjQkh7PhdpqaCEG/8Tw9Sd2EQGL4yQDB+QTAHgPXTvTR6kwMwfpVFYPwqi8D4VRqB8WsJCIxfEAAgAIxfEPQB+HT4Q1LUugGcUuQhKyuAJgRHx//lXgrfYAAn3/09XCUHcBSB8av0pwAAKgvA1x+V/hpk/Cr9KXAcwF5KVzOA019/PEwtC8AzBMav0p8CAAgAAAQAAAIAAAHwH8DjXkobAAIAAAHwCgDjV2kEAAiABQP49utHU2P8zjma+9kAAAAAAAAAAAAAAJAbwMfHu/S1XvIYv3OO5n42EQMAAAAAAACAcwF8vkvX4OFM8DcmARDsWUUIAAAAAAAAAAAAAAAAsqCMelYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID8AB526Wq6wIBnynTWbJsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAODlPhx+OFstFxjxTJnOmm0TAAAAAAAAAAAAAAAAAAAAbQDud+lqusCAZ8p01mybAAAAAAAAAICzAdymq+0C450p01mzbQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgYgK8qljA2AoEOac0zVzhwNLgAAADAIwP42VN2XkvDcnnV/AAAAAAAAAAAAAAAAAAAAAAAAwCkA7/fbUPVeSsZze9b9AQAAAAAAAAAAAAAAAAAAAAAAACcB3G1D1X0pCc/tWfcHAAAAAAAAAMkBZG0pQ8paKQARR5UJwBJRAgAAAAAAAAAAAAAAAAAAAAAAAKcB3KSr7QLjnSnTWbNtAgAAAAAAAADOBbC7SVfTBQY8U6azZtsEAAAAAAAAAAAAAAAAAABAE4B3hx/OVssFRjxTprNm2wQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK8AuL1OV9MFBjxTprNm2wQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAUDvpfb+7yljFu1ZAQAAAAAAAEBGANvrdA2+1An+xiQAgj2rCJUCMPSSAVjO4AEAAIBLAHi73aSv9ZLH+J1zNPeziRgAAAAAAAAAAAAAAAAAAEAZANJRAH9fEKjs+AEQAAAIgFcA3GyktAEgAAAQAAAIAAAEwFkAINASx/8MgE8BlX33bwNwJaXrYgAg0JLG/yIAnwIq++4PgADwNUiVv/74FFDpd//mT4HrKylsXe/+TZ8CHrKSAli1vk4penP4Q1K0LvLuD4HKjx8AlQcAgUqPvwUABIo+/i4AEKj0+CFQ+fFDoPLjbwXwD8FaGq3WHa7GeEGgsuM/FwEImnr4o49/EILNWhpcuPEPQQCCxhz+5OMfigAEXXr4s42/FwIM6hl9iOFfAgEMRp9+/JdCAIiBpx3/VBBUt1W2l0tTyeGDIMMHQYYPg4weBhk9JMYd8fUHS1PhDuarBgkAAAAASUVORK5CYII=";
var ICON_512_PNG_B64 = "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAASR0lEQVR42u3bS3JTzRJGUfd4y/LbxsAomCDDYCiMgwGBIGgADbAdqlNZ+S1FrP79narMbRP35MRn6c/+y6dvADPYwD4+DjmAcPDxceQBxIGPgw+AIPBx8AEQBD4OPgCCwMfRB0AM+Dj8AAgBH0cfADHg4/ADIAR8HH0AxICPww+AEPBx+AEQAg4/AAgBhx8AhIDjD4AI8HH4ARACPg4/AELAx/EHQAT4OPwACAEfx3+03Yc7gClEgI/D75gDREaDS+z4O/QAoWHgIjv+Dj5AaBC4zA6/ow8QHAMudejx91ABxICLHXL8PUgAMSACQo6/hwcgBkSAww+AEBACHY+/RwUgBERA0PH3iACEgAgIOv4eDYAQEAFBx98jARACIiDo+HsUAEJABDj+AIgAEdD1+O/e3wGACHD8ARABIqDl8fclB6BiCDj+jj8AIkAAOP4ApESA4+/wAxAaAo6/4w+ACHD8HX8ARIDj/5/jfwsARycCCgeALygAXSLA8Xf4AQgNAcff8QdABDj+jj8AIiA0AHzxAEiJAMff8QdABPjTPwD4pwC//QOAvwI4/gAgAhx/ABABawWALxQAIqBYADj+ABAYAQIAAMICwPEHgLAIcPwBIDACHH8AmB8BfvsHAH8F8Ns/APgrgOMPACJAAACAAChx/N8cfjAA0N2SEeD4A0DdCPDbPwD4K4Df/gHAXwEEAAAIgKnH/90tAMQqHwECAADCAsDxB4DACBAAACAAHH8AWCAC/PYPAP4K4Ld/APBXAL/9A4C/AvjtHwDC/wogAAAgLAD8+R8AAv8ZwPEHgMC/AggAABAAAgAAugeA4w8AgREgAABAAAgAABAATzn+NwDAI20aAGN++zdEAJgdAP+MAAEAAALA8QeAhH8GEAAAEBYA/vwPAIH/DCAAAEAAOP4AkPDPAAIAAASAAAAAASAAAEAACAAAWD8A/D8AACDw/wng+ANA4F8BBAAACAABAAACQAAAgAB4SADc3wAARyIAAEAACAAAEAACAAAEgAAAAAEgAABAAAgAABAAAgAABIAAAIDmAeD4A0BgBAgAABAAAgAABIAAgN99/PqZ4nxPEQACAASAAAABIADoeCQFAEnfCftFAAgABIAAQAAgAAQAAkAAIAAQAAIAASAABIDvOwJAAGAhCgAB4PuOABAAWIgCQAD4viMABAAWogAQAL7vCAABgIUoAASA7zsCQABgIQoAASAAEAACAAHgwAoAAYAAEAAIAASAAEAA/PL6/ppwWy7Ezv9t+E7M/m+jFgGAABAACAAEgABAAAgABAACQAAgAASAAPB9RwAIAASAABAAvu8IAAGAhSgABIDvOwJAAGAhCgAB4PuOABAALHj4/BzwnRALAkAAYMkJAHwnBIAAmBYAb69pqOyS83PAd6LEz4HxBAACwLLHd0IACAABgCXn54DvhAAQAAIAS04ACADfCQEgAAQAlpwAEADeBgJAAGDJCQAB4G0gAAQAlpwAEADeBgJAAGDJCQAB4G0gAAQAlpwAEADeBgJAAAgAS04ACABvAwEgAASAZSXGzNGbQgAIAMvKshIA5uhNIQCwrCwrAYA3hQDAsrKsBADeFAIAy8qyEgCYBQIAy8qyEgDmaBYIACwrBIA5mgUCAMsKAWCOZoEAwLJCAJijWQgAAYBlZRYCwBzNQgAIACwrsxAA5mgWAkAAYFmZhQDwphAAAgDLyizM0ZtCAAgALCuzMEdvCgEgALCszMIcvSkEgADAshIA5uhNIQAEAJaVADBHbwoBIAAsK8tKAJijN4UAEACWlWUlAMzRm0IAGJJlZVkJALwpBACWlWUlAPCmEABYVpaVAMCbQgBgWVlWAsAczQIBgGWFADBHs2DRALi7oqHhy8rPuMwszNGboiYBgGVlFgLAHM1CAAgALCuzEADmaBYCQABgWZmFADBHsxAAAgDLyiwEgDeFABAAWFZmYY7eFAJAAGBZmYU5elMIAAGAZWUW5uhNIQAEAJaVADBHbwoBIAAsK8tKAJijN4UAEACWlWUlAMzRm0IACADLyrISAOboTSEAsKwsKwGAN4UAwLKyrAQA3hQCAMvKshIAmAUCAMvKshIA5mgWCAAsKwSAOZoFAgDLCgFgjmaBAMCyQgCYo1kIAAGAZWUWAsAczUIACAAsK7MQAOZoFgJgUgC8OvyPpJ/Ry8rPuM4szNGboiYBgGVlFgLAHM1CAAgALCuzEADmaBYCQABgWZmFADBHsxAAAgDLyiwEgDeFABAAWFZmYY7eFAJAAGBZmYU5elMIAAGAZWUW5uhNIQAEAJaVADBHbwoBIAAsK8tKAJijN4UAEACWlWUlAMzRm0IACADLyrISAOboTSEAsKwsKwGAN0VaANxe0dDwZeVnXGYW5uhNUZMAwLIyCwFgjmYhAAQAlpVZCABzNAsBIACwrMxCAJijWQgAAYBlZRYCwJtCAAgALCuzMEdvCgEgALCszMIcvSkEgADAsjILc/SmEABPD4BLGhq/rPyMq8zCHL0pahIAWFZmIQDM0SwEgADAsjILAWCOZiEABACWlVkIAHM0CwEgALCszEIAeFMIAAGAZWUW5uhNIQAEAJaVWZijN4UAEABYVmZhjt4UAkAAYFkJAHP0phAAAsCysqwEgDl6UwgAAWBZWVYCwBy9KQSAALCsLCsBYI7eFAIAy8qyEgB4UwgALCvLSgDgTSEAsKwsKwGAWSAAsKwsKwFgjmaBAMCyQgCYo1kgALCsEADmaBYIACwrBIA5moUAEADgcAgAEAACAASAAAABIAAcBQfCrM3XfM1aAAgAS8PSMGvzNV+zFgACwNKwNMzafM3XrAWAALA0LA2zNl/zNWsBIAAsDUvDrM3XfM1aADwqAG4umWCZpWFWrWdtPt4y4wgALA2zNl/zNWsBIACwNMzafM3XrAWAALA0LA2zNl/zNWsBIAAsDUvDrM3XfM1aAAgAS8PSMGvzNV+zFgACwNKwNMzafM3XrAWAALA0LA2zNl/zNWsBIAAsDUvDrM3XfM1aAAgAS8PSMGvz9ZbNWgAIAEvD0jBr8/WWEQACwNKwNMzafL1lBACWhqUhAPCWEQBYGpaGAMBbRgBgaSAA8JYRAFgaCAC8ZQQAlgYCwHy9ZRYMgJc3F0ywytIwq96zNh9vmXEEAJaGWZuv+Zq1ABAAWBpmbb7ma9YCQABYGpaGWZuv+Zq1ABAAloalYdbma75mLQAEgKVhaZi1+ZqvWQsAAWBpWBpmbb7ma9YCQABYGpaGWZuv+Zq1ABAAloalYdbma75mLQAEgKVhaZi1+XrLZi0ABIClYWmYtfl6ywgAAWBpWBpmbb7eMgIAS8PSEAB4ywgALA1LQwDgLSMAsDQQAHjLCAAsDQQA3jICAEsDAWC+3jIrBsD1BRMsszTMqvWszcdbZhwBgKVh1uZrvmYtAAQAloZZm6/5mrUAEACWhqVh1uZrvmYtAASApWFpmLX5mq9ZCwABYGlYGmZtvuZr1gJAAIAD4SiAABAAIAAEAAgAAcCWR8fPWACYo1kgALCsEADmaBYIACwrBIA5mgUCAMvKLASAOZqFABAAWFZmIQDM0SwEgADAsjILAWCOZiEABACWlVkIAG8KASAAsKzMwhy9KQSAAMCyMgtz9KYQAAIAy8oszNGbQgAIACwrAWCO3hQCQABYVpaVADBHbwoBIAAsK8tKAJijN4UAEACWlWUlAMzRm0IAYFlZVgIAbwoBgGVlWQkAvCkEAJaVZSUAMAsEAJaVZSUAzNEs6BAA5zQ0fln5GVeZhTl6U9QkALCszEIAmKNZCAABgGVlFgLAHM1CAAgALCuzEADmaBYCQABgWZmFAPCmEAACAMvKLMzRm0IACAAsK7MwR28KASAAsKzMwhy9KQTAkwPg6pyGhi8rP+MyszBHb4qaBACWlVkIAHM0CwEgALCszEIAmKNZCAABgGVlFgLAHM1CAAgALCuzEADeFAJAAGBZmYU5elMIAAGAZWUW5uhNIQAEAJaVWZijN4UAEABYVgLAHL0pBIAAsKwsKwFgjt4UAkAAWFaWlQAwR28KASAALCvLSgCYozeFAMCysqwEAN4UYQHw4vA/kn5GLys/4zqzMEdvipoEAJaVWQgAczQLASAAsKzMQgCYo1kIAAGAZWUWAsAczUIACAAsK7MQAN4UAkAAYFmZhTl6UwgAAYBlZRbm6E0hAAQAlpVZmKM3hQAQAFhWAsAcvSkEgACwrCwrAWCO3hQCQABYVpaVADBHbwoBIAAsK8tKAJijN4UAwLKyrAQA3hQCAMvKshIAeFMIACwry0oAYBYIACwry0oAmKNZIACwrBAA5mgWCAAsKwSAOZoFAgDLCgFgjmYhAAQAlpVZCABzNAsBIACwrMxCAJijWQiAWQFweUZDw5eVn3GZWZijN0VNAgDLyiwEgDmahQAQAFhWZiEAzNEsBIAAwLIyCwFgjmYhAAQAlpVZCABvCgEgALCszMIcvSkEgADAsjILc/SmEAACAMvKLMzRm0IACAAsKwFgjt4UAkAAWFaWlQAwR28KASAALCvLSgCYozeFABAAlpVlJQDM0ZtCAGBZWVYCAG8KAYBlZVkJALwpBACWlWUlADALBACWlWUlAMzRLBAAWFYIAHM0CwQAlhUCwBzNAgGAZYUAMEezEAACAMvKLASAOZqFABAAWFZmIQDM0SwEgADAsjILAeBNIQAEAJaVWZijN4UAEABYVmZhjt4UAkAAYFmZhTl6UwgAAcAiR8fPAd8JASAABACWnADAd0IACAABgCUnAASAt4EAEABYcgJAAHgbCAABgCUnAASAt4EAEABYcgJAAHgbCAABgCUnAASAt4EAEABYcgJAAHgbCAABIAAsewSAt4EA+DsALs5oqOyS83PAd6LEz4HxBAACwLLHd0IACAABgCXn54DvhAAQAAKAsFiw7En6TtgvAkAAIAAEAAIAASAAEAACAAGAABAACAABIAB83xEAAgALUQAIAN93BIAAwEIUAALA9x0BcPwAeH6xJ9yWC7Hzfxu+E7P/26hFACAABAACAAEgABAAAgABgAAQAAgAASAAfN8RAAIAASAABIDvOwJAAGAhCgAB4PuOABAAWIgCQAD4viMABAAWogAQAL7vCAABgIUoAASAAEAACAAsRAEgAAQAAkAAIAAQAAIAASAAEAAIAAGAAABxQ0oAgAAQAAgABAAIAABAAAAAlQLgx0cEAEDY8RcAACAABAAACAABAAACQAAAgAAQAAAgAAQAAAgAAEAAAADNA+B8DwAciQAAAAEgAABAAAgAABAAMwNABABAzeP/RwD4KwAAhP32LwAAQAAIAAAQAAIAAASAAAAAASACAGDh/weAAACA0ADwzwAAEPbnfwEAAAJABABAyp//BQAAhAaAfwYAgLA//4/9K8ApAPBAm//2LwAAQAAIAABICQARAACBx18AAIAAEAAAIABEAACsdPwfFQD+CgAAYb/9CwAAEAAiAABS/vzvrwAAEPjbv78CAEDob//+CgAAgb/9+ysAAIT+9i8AACA0AEQAAAQefwEAAKEBMDQCzk4BIM4Sx18AAIAAEAEAUPD4DwkAfwUAgLDf/v0VAABCf/vfIgKeHX4wANDVssdfAABAaACIAAAIPP6jA0AEAOD4Fw0AfwUAgLDf/v0VAABCf/sXAQAQevxFAACEHn8BAAChASACACDw+G8RACIAAMe/YACIAAAIPP4iAADHP/T4bxUAIgCAxONfOgD8FQAAARB4/EUAAI5/6PH3TwEAOP6hASACAHD8A4+/CADA8Q89/ltHgBAAoMvhX/74bx0AIgCADse/RQDMiYAdAByN4y8CAHD8HX8RAIDj7/iXjAAhAED1w9/++M8KABEAQOXjHxEAIgAAxz/w+M+OACEAQJXDH3f8RQAAjn/o8a8QAT9DYL8DINDs+3PiIwIAcPxFgBAAoOnhd/wLR4AQAHD4Hf/gCBACAA6/4x8cAUIAwOF3/IMjQAgAOPyOvxAAwOF3+BMjQAwAOPqOf3gEiAEAR9/xD48AMQCQd/QdfyEgBgDCjr7DLwIEAUDIwXf8RYAwAAg59I6/EBANAA2PucMvAgDA8RcCAODwiwAAHH8fIQCAw+8jBABw+H1EAACOv48QAMDh9xECADj8PkIAAIffRwgA4PD7iAEAHH0fIQCAw+8jBgBw9H2EAIDD7+MjBgAcfR8fQQDg4Pv4CAIAB9/HRxAAOPg+PuIAwJH38REOAA55j8938wJEgv5YPvUAAAAASUVORK5CYII=";

// src/ui/studio.js
function renderStudioHtml({ turnstileSiteKey = "", allowPublicSignup = true } = {}) {
  const safeSiteKey = String(turnstileSiteKey || "").replace(/[^a-zA-Z0-9_-]/g, "");
  const signupFlag = allowPublicSignup ? "true" : "false";
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="dark" data-accent="emerald">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Free AI Gateway — Yasser Abbas Haroon</title>
  <meta name="author" content="Yasser Abbas Haroon" />
  <meta name="description" content="منصة الذكاء الاصطناعي الفضائية ثلاثية الأبعاد وائتلاف النماذج المتعددة." />
  <meta name="theme-color" content="#070d0c" id="metaThemeColor" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="Free AI" />
  <meta name="application-name" content="Free AI Gateway" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
  <link rel="icon" type="image/svg+xml" href="/icon-192.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=IBM+Plex+Mono:wght@400;600&display=swap" rel="stylesheet" />
  ${safeSiteKey ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>' : ""}
  <style>
    :root {
      --bg-base: #070d0c;
      --bg-surface: #0c1513;
      --bg-elevated: #12201d;
      --bg-hover: #182b27;
      --bg-input: #09110f;
      --bg-topbar: rgba(12, 21, 19, 0.88);
      --bg-user-bubble: #102620;
      --border-subtle: rgba(148, 179, 168, 0.12);
      --border-strong: rgba(148, 179, 168, 0.24);
      --text-primary: #eef6f3;
      --text-secondary: #98b3aa;
      --text-muted: #658077;
      --accent: #10b981;
      --accent-hover: #059669;
      --accent-ink: #04130e;
      --accent-rgb: 16, 185, 129;
      --accent-2-rgb: 6, 182, 212;
      --accent-soft: rgba(16, 185, 129, 0.14);
      --accent-border: rgba(16, 185, 129, 0.42);
      --success: #10b981;
      --success-soft: rgba(16, 185, 129, 0.14);
      --warn: #f59e0b;
      --warn-soft: rgba(245, 158, 11, 0.14);
      --danger: #ef4444;
      --danger-soft: rgba(239, 68, 68, 0.14);
      --space-1: 4px;
      --space-2: 8px;
      --space-4: 16px;
      --space-6: 24px;
      --space-8: 32px;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --shadow-surface: 0 1px 2px rgba(0, 0, 0, 0.24);
      --shadow-overlay: 0 20px 48px -12px rgba(0, 0, 0, 0.62);
      --font-sans: 'Cairo', system-ui, -apple-system, sans-serif;
      --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;
      --font-size-base: 15px;
      --sidebar-w: 288px;
      --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
    }

    html[data-theme="light"] {
      --bg-base: #f6f9f8;
      --bg-surface: #ffffff;
      --bg-elevated: #eef4f1;
      --bg-hover: #e3ede8;
      --bg-input: #f2f6f4;
      --bg-topbar: rgba(255, 255, 255, 0.9);
      --bg-user-bubble: #e6f5ef;
      --border-subtle: rgba(15, 35, 28, 0.09);
      --border-strong: rgba(15, 35, 28, 0.18);
      --text-primary: #0d1f19;
      --text-secondary: #435e55;
      --text-muted: #6b857c;
      --accent-ink: #ffffff;
      --shadow-surface: 0 1px 2px rgba(15, 35, 28, 0.05);
      --shadow-overlay: 0 20px 44px -12px rgba(15, 35, 28, 0.16);
    }

    html[data-accent="cyan"] {
      --accent: #06b6d4;
      --accent-hover: #0891b2;
      --accent-rgb: 6, 182, 212;
      --accent-2-rgb: 16, 185, 129;
      --accent-soft: rgba(6, 182, 212, 0.14);
      --accent-border: rgba(6, 182, 212, 0.42);
      --bg-user-bubble: rgba(6, 182, 212, 0.12);
    }
    html[data-accent="amber"] {
      --accent: #d97706;
      --accent-hover: #b45309;
      --accent-ink: #ffffff;
      --accent-rgb: 217, 119, 6;
      --accent-2-rgb: 245, 158, 11;
      --accent-soft: rgba(217, 119, 6, 0.14);
      --accent-border: rgba(217, 119, 6, 0.42);
      --bg-user-bubble: rgba(217, 119, 6, 0.12);
    }
    html[data-accent="indigo"] {
      --accent: #6366f1;
      --accent-hover: #4f46e5;
      --accent-ink: #ffffff;
      --accent-rgb: 99, 102, 241;
      --accent-2-rgb: 6, 182, 212;
      --accent-soft: rgba(99, 102, 241, 0.14);
      --accent-border: rgba(99, 102, 241, 0.42);
      --bg-user-bubble: rgba(99, 102, 241, 0.12);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      height: 100%;
      height: 100dvh;
      background: var(--bg-base);
      color: var(--text-primary);
      font-family: var(--font-sans);
      font-size: var(--font-size-base);
      line-height: 1.6;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
    }
    button, input, textarea, select { font-family: inherit; color: inherit; }
    button {
      cursor: pointer;
      border: none;
      background: transparent;
      touch-action: manipulation;
    }
    button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, a:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    .tabular { font-variant-numeric: tabular-nums; }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(148, 179, 168, 0.22); border-radius: 8px; }
    ::-webkit-scrollbar-thumb:hover { background: rgba(148, 179, 168, 0.38); }

    @media (display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui), (display-mode: window-controls-overlay) {
      .pwa-install-trigger { display: none !important; }
    }
    body.pwa-installed .pwa-install-trigger { display: none !important; }

    /* Spatial 3D App Shell & Innovative 3D Orbital Sidebar */
    .app-shell {
      display: flex;
      height: 100dvh;
      width: 100vw;
      overflow: hidden;
      perspective: 1400px;
      background: var(--bg-base);
    }

    .sidebar-scrim {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(4, 10, 8, 0.64);
      z-index: 75;
    }

    .sidebar {
      position: relative;
      width: var(--sidebar-w);
      min-width: var(--sidebar-w);
      height: 100%;
      background: var(--bg-surface);
      border-inline-end: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      z-index: 80;
      transform-style: preserve-3d;
      transform: perspective(1200px) rotateY(var(--sb-ry, 0deg));
      transition: width 0.22s var(--ease-out), min-width 0.22s var(--ease-out), transform 0.2s var(--ease-out);
      overflow: hidden;
    }
    #sidebar3dCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0.55;
      z-index: 0;
    }
    .sidebar > *:not(#sidebar3dCanvas) {
      position: relative;
      z-index: 1;
    }

    body.sidebar-collapsed .sidebar {
      --sidebar-w: 76px;
      width: 76px;
      min-width: 76px;
    }
    body.sidebar-collapsed .sb-hide-collapsed {
      display: none !important;
    }
    body.sidebar-collapsed .sidebar-top {
      padding: 16px 12px;
      align-items: center;
    }
    body.sidebar-collapsed .nav-3d-item {
      justify-content: center;
      padding: 0;
      width: 48px;
      margin-inline: auto;
    }
    body.sidebar-collapsed .sidebar-new-btn {
      width: 48px;
      padding: 0;
      margin-inline: auto;
    }
    body.sidebar-collapsed .sidebar-account-card {
      justify-content: center;
      padding: 8px;
    }

    .sidebar-top {
      padding: 16px 16px 12px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      border-bottom: 1px solid var(--border-subtle);
    }
    .brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .brand-ident {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    .brand-cube-3d {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--bg-elevated);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      display: grid;
      place-items: center;
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 14px;
      flex-shrink: 0;
      transform: translateZ(10px);
      box-shadow: var(--shadow-surface);
    }
    .brand-name {
      font-size: 15px;
      font-weight: 700;
      line-height: 1.25;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .brand-ver {
      font-size: 11px;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    .icon-btn-3d {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: transform 0.16s var(--ease-out), background-color 0.16s, color 0.16s, border-color 0.16s;
    }
    .icon-btn-3d:hover {
      background: var(--bg-hover);
      color: var(--text-primary);
      border-color: var(--border-strong);
      transform: translateY(-1px);
    }
    .icon-btn-3d svg { width: 18px; height: 18px; }

    .sidebar-new-btn {
      width: 100%;
      height: 40px;
      border-radius: var(--radius-md);
      background: var(--accent);
      color: var(--accent-ink);
      font-weight: 700;
      font-size: 13.5px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: transform 0.16s var(--ease-out), background-color 0.16s;
    }
    .sidebar-new-btn:hover {
      background: var(--accent-hover);
      color: #ffffff;
      transform: translateY(-1px);
    }
    .sidebar-new-btn svg { width: 17px; height: 17px; flex-shrink: 0; }

    /* 3D Spatial Navigation Sections inside Sidebar */
    .sidebar-nav {
      padding: 12px 12px 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      border-bottom: 1px solid var(--border-subtle);
    }
    .nav-3d-item {
      height: 40px;
      padding: 0 12px;
      border-radius: var(--radius-md);
      border: 1px solid transparent;
      color: var(--text-secondary);
      font-size: 13.5px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: start;
      transform: perspective(640px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(0);
      transition: transform 0.16s var(--ease-out), background-color 0.16s, color 0.16s, border-color 0.16s;
    }
    .nav-3d-item svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      color: var(--text-muted);
      transition: color 0.16s, transform 0.16s var(--ease-out);
    }
    .nav-3d-item:hover {
      background: var(--bg-elevated);
      color: var(--text-primary);
      border-color: var(--border-subtle);
    }
    .nav-3d-item:hover svg {
      color: var(--accent);
      transform: scale(1.06);
    }
    .nav-3d-item.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--text-primary);
      font-weight: 700;
    }
    .nav-3d-item.active svg {
      color: var(--accent);
    }
    .nav-badge {
      margin-inline-start: auto;
      font-family: var(--font-mono);
      font-size: 10.5px;
      padding: 1px 6px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      color: var(--text-muted);
      border: 1px solid var(--border-subtle);
    }

    /* Isolated Task Sessions Stack inside Sidebar */
    .sidebar-sessions {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 12px 12px 8px;
      gap: 8px;
    }
    .section-micro-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 4px;
      font-size: 11.5px;
      font-weight: 700;
      color: var(--text-muted);
    }
    .session-filter-tabs {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 3px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
    }
    .session-filter-btn {
      height: 28px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 600;
      color: var(--text-secondary);
      white-space: nowrap;
      transition: background-color 0.15s, color 0.15s;
    }
    .session-filter-btn.active {
      background: var(--bg-elevated);
      color: var(--text-primary);
      font-weight: 700;
    }
    .search-projects-input {
      width: 100%;
      height: 34px;
      padding: 0 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12.5px;
    }
    .projects-list {
      flex: 1;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .project-item {
      min-height: 36px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 10px;
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      font-size: 13px;
      cursor: pointer;
      transition: background-color 0.15s, color 0.15s;
    }
    .project-item:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .project-item.active { background: var(--bg-hover); color: var(--text-primary); font-weight: 600; }
    .project-title { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .project-actions { display: flex; gap: 2px; opacity: 0; transition: opacity 0.15s; }
    .project-item:hover .project-actions, .project-item.active .project-actions { opacity: 1; }
    .icon-mini-btn {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      display: grid;
      place-items: center;
      color: var(--text-muted);
      font-size: 12px;
    }
    .icon-mini-btn:hover { background: var(--bg-surface); color: var(--text-primary); }
    .icon-mini-btn.danger:hover { background: var(--danger-soft); color: var(--danger); }

    /* Sidebar Bottom: User Account Trigger + Single Exclusive Copyright */
    .sidebar-bottom {
      margin-top: auto;
      padding: 12px;
      border-top: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--bg-surface);
    }
    .sidebar-account-card {
      width: 100%;
      min-height: 44px;
      padding: 8px 10px;
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      text-align: start;
      transition: background-color 0.16s, border-color 0.16s, transform 0.16s var(--ease-out);
    }
    .sidebar-account-card:hover {
      background: var(--bg-hover);
      border-color: var(--border-strong);
      transform: translateY(-1px);
    }
    .account-avatar {
      width: 28px;
      height: 28px;
      border-radius: var(--radius-sm);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      font-weight: 700;
      font-size: 12.5px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .account-meta {
      flex: 1;
      min-width: 0;
    }
    .account-name {
      font-size: 12.5px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .account-role-line {
      font-size: 11px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sidebar-copyright-only {
      text-align: center;
      font-size: 11px;
      color: var(--text-muted);
      letter-spacing: 0.01em;
      padding-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Minimalist 3D Spatial Workspace */
    .workspace {
      flex: 1;
      min-width: 0;
      height: 100%;
      display: flex;
      flex-direction: column;
      background: var(--bg-base);
      transform-style: preserve-3d;
    }
    .topbar {
      height: 56px;
      padding: 0 24px;
      border-bottom: 1px solid var(--border-subtle);
      background: var(--bg-topbar);
      backdrop-filter: blur(12px);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-shrink: 0;
    }
    .topbar-start, .topbar-end {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .mobile-menu-btn { display: none; }
    .active-section-title {
      font-size: 15px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .engine-pill {
      height: 32px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--text-secondary);
      transition: border-color 0.15s, background-color 0.15s;
    }
    .engine-pill:hover {
      background: var(--bg-elevated);
      border-color: var(--border-strong);
      color: var(--text-primary);
    }
    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--success);
      flex-shrink: 0;
    }
    .status-dot.offline { background: var(--warn); }

    .new-chat-top-btn {
      height: 36px;
      padding: 0 14px;
      border-radius: var(--radius-sm);
      background: var(--accent);
      color: var(--accent-ink);
      font-size: 12.5px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
      transition: background-color 0.16s, transform 0.16s var(--ease-out);
    }
    .new-chat-top-btn:hover {
      background: var(--accent-hover);
      color: #ffffff;
      transform: translateY(-1px);
    }

    .btn-ghost-sm {
      height: 32px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
      font-weight: 600;
      color: var(--text-primary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      white-space: nowrap;
      transition: background-color 0.15s, border-color 0.15s;
    }
    .btn-ghost-sm:hover { background: var(--bg-hover); border-color: var(--border-strong); }
    .btn-ghost-sm.accent {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }

    .workspace-view { flex: 1; display: none; min-height: 0; overflow: hidden; }
    .workspace-view.active { display: flex; }

    .split-area { flex: 1; display: flex; min-height: 0; width: 100%; overflow: hidden; }
    .chat-pane { position: relative; flex: 1; display: flex; flex-direction: column; min-width: 0; height: 100%; }

    .drop-overlay {
      display: none;
      position: absolute;
      inset: 16px;
      z-index: 60;
      border-radius: var(--radius-lg);
      border: 2px dashed var(--accent);
      background: rgba(7, 13, 12, 0.86);
      color: var(--text-primary);
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 12px;
      font-weight: 700;
    }
    .chat-pane.drag-over .drop-overlay { display: flex; }

    /* Compact Isolated Session Strip (auto-hidden when 0-1 sessions) */
    .session-tabs-bar {
      display: none;
      align-items: center;
      gap: 8px;
      padding: 8px 24px;
      border-bottom: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      overflow-x: auto;
      white-space: nowrap;
      scrollbar-width: none;
      flex-shrink: 0;
    }
    .session-tabs-bar.has-multiple { display: flex; }
    .session-tabs-bar::-webkit-scrollbar { display: none; }
    .session-tab-chip {
      height: 28px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      font-size: 12px;
      font-weight: 600;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 200px;
      flex-shrink: 0;
    }
    .session-tab-chip span.t-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .session-tab-chip.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--text-primary);
    }
    .session-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
    .session-dot.done { background: var(--text-muted); }

    .messages-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 24px 24px 16px;
    }
    .messages-inner {
      max-width: 820px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    /* Full-Stage 3D Holographic Command Core & Minimalist 4-Tile Spatial Launchpad */
    .scifi-deck {
      max-width: 780px;
      margin: 8px auto 0;
      display: flex;
      flex-direction: column;
      gap: 24px;
      perspective: 1200px;
    }
    .holo-stage {
      position: relative;
      width: 100%;
      height: 224px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      cursor: grab;
      transform-style: preserve-3d;
      box-shadow: var(--shadow-surface);
    }
    .holo-stage:active { cursor: grabbing; }
    #neural3dCanvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    .holo-hud-top {
      position: absolute;
      top: 12px;
      inset-inline: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      pointer-events: none;
    }
    .holo-pill {
      padding: 4px 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-base);
      border: 1px solid var(--border-subtle);
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: var(--text-secondary);
    }
    .holo-mode-bar {
      position: absolute;
      bottom: 12px;
      inset-inline-start: 16px;
      display: inline-flex;
      gap: 4px;
      padding: 3px;
      border-radius: var(--radius-sm);
      background: var(--bg-base);
      border: 1px solid var(--border-subtle);
    }
    .holo-mode-btn {
      height: 24px;
      padding: 0 10px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 600;
      color: var(--text-secondary);
    }
    .holo-mode-btn.active {
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 700;
    }

    .deck-heading {
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }
    .deck-heading h2 {
      font-size: 22px;
      font-weight: 700;
      line-height: 1.35;
      margin-bottom: 4px;
    }
    .deck-heading p {
      font-size: 13.5px;
      color: var(--text-secondary);
    }

    .deck-grid-3d {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      perspective: 1000px;
    }
    .deck-btn-3d {
      min-height: 88px;
      padding: 16px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      align-items: flex-start;
      gap: 14px;
      text-align: start;
      transform-style: preserve-3d;
      transform: perspective(800px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
      transition: transform 0.16s var(--ease-out), border-color 0.16s, background-color 0.16s;
      box-shadow: var(--shadow-surface);
    }
    .deck-btn-3d:hover {
      background: var(--bg-elevated);
      border-color: var(--accent-border);
    }
    .deck-icon-wrap {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-md);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      display: grid;
      place-items: center;
      flex-shrink: 0;
      transform: translateZ(14px);
    }
    .deck-btn-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      transform: translateZ(8px);
    }
    .deck-btn-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-primary);
    }
    .deck-btn-desc {
      font-size: 12px;
      color: var(--text-secondary);
      line-height: 1.45;
    }

    /* Spatial 3D Messages */
    .msg {
      display: flex;
      flex-direction: column;
      gap: 6px;
      animation: msgEnter 0.18s var(--ease-out);
    }
    @keyframes msgEnter {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .msg.user { align-items: flex-start; }
    .msg.assistant { align-items: stretch; }
    .msg-bubble {
      border-radius: var(--radius-lg);
      padding: 16px 20px;
      max-width: 100%;
      word-wrap: break-word;
      box-shadow: var(--shadow-surface);
    }
    .msg.user .msg-bubble {
      background: var(--bg-user-bubble);
      border: 1px solid var(--accent-border);
      max-width: 85%;
      white-space: pre-wrap;
    }
    .msg.assistant .msg-bubble {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
    }
    .user-vision-thumb {
      display: block;
      max-width: 240px;
      max-height: 180px;
      border-radius: var(--radius-md);
      margin-bottom: 8px;
      border: 1px solid var(--border-subtle);
    }
    .stream-cursor {
      display: inline-block;
      width: 7px;
      height: 15px;
      background: var(--accent);
      margin-inline-start: 4px;
      vertical-align: middle;
      animation: blink 0.8s steps(2) infinite;
    }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

    .sources-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 12px;
    }
    .source-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-size: 11.5px;
      text-decoration: none;
    }
    .source-pill:hover { border-color: var(--accent); color: var(--text-primary); }
    .source-idx {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      background: var(--accent-soft);
      color: var(--accent);
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 700;
      display: grid;
      place-items: center;
    }

    .md-content { max-width: 74ch; }
    .md-content h1, .md-content h2, .md-content h3 { margin: 16px 0 8px; font-weight: 700; line-height: 1.35; }
    .md-content h1 { font-size: 19px; }
    .md-content h2 { font-size: 17px; }
    .md-content h3 { font-size: 15.5px; }
    .md-content p { margin-bottom: 10px; }
    .md-content p:last-child { margin-bottom: 0; }
    .md-content ul, .md-content ol { padding-inline-start: 22px; margin-bottom: 10px; }
    .md-content li { margin-bottom: 4px; }
    .md-content hr { border: none; border-top: 1px solid var(--border-subtle); margin: 16px 0; }
    .md-content a { color: var(--accent); text-decoration: underline; }
    .md-content blockquote {
      border-inline-start: 3px solid var(--accent);
      padding: 8px 14px;
      margin: 10px 0;
      background: var(--accent-soft);
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
    }
    .md-content code {
      font-family: var(--font-mono);
      font-size: 13px;
      background: var(--bg-elevated);
      padding: 2px 6px;
      border-radius: 5px;
      direction: ltr;
      unicode-bidi: embed;
    }
    .md-content table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13.5px; font-variant-numeric: tabular-nums; }
    .md-content th, .md-content td { border: 1px solid var(--border-subtle); padding: 8px 10px; text-align: start; }
    .md-content th { background: var(--bg-elevated); font-weight: 700; }

    .code-block-wrap {
      margin: 12px 0;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      background: #070d0c;
      direction: ltr;
      text-align: left;
    }
    .code-block-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: #0d1815;
      border-bottom: 1px solid rgba(148, 179, 168, 0.14);
      font-family: var(--font-mono);
      font-size: 12px;
      color: #98b3aa;
    }
    .code-block-wrap pre {
      padding: 14px;
      overflow-x: auto;
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 1.55;
      color: #e4f2ed;
    }
    .code-block-wrap pre code { background: transparent; padding: 0; }

    .think-box {
      margin-bottom: 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      padding: 8px 12px;
      font-size: 12.5px;
      color: var(--text-secondary);
    }
    .think-box summary { cursor: pointer; font-weight: 700; }
    .think-box pre { margin-top: 8px; white-space: pre-wrap; font-family: inherit; font-size: 12px; }

    .live-app-card {
      margin-top: 16px;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border-strong);
      background: var(--bg-surface);
      overflow: hidden;
    }
    .live-app-bar {
      padding: 10px 14px;
      background: var(--bg-elevated);
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .live-app-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 700;
    }
    .live-cloud-pill {
      padding: 2px 8px;
      border-radius: var(--radius-sm);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      font-size: 11px;
      font-weight: 700;
    }
    .live-app-frame {
      width: 100%;
      height: 296px;
      border: 0;
      background: #ffffff;
      display: block;
    }
    .live-app-actions {
      padding: 10px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      border-top: 1px solid var(--border-subtle);
    }
    .btn-open-artifact {
      height: 32px;
      padding: 0 14px;
      border-radius: var(--radius-sm);
      background: var(--accent);
      color: var(--accent-ink);
      font-weight: 700;
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
    }
    .btn-open-artifact:hover { background: var(--accent-hover); color: #ffffff; }

    .media-card {
      margin-top: 12px;
      border-radius: var(--radius-md);
      overflow: hidden;
      background: #070d0c;
      border: 1px solid var(--border-subtle);
    }
    .media-stage { width: 100%; max-height: 460px; display: flex; align-items: center; justify-content: center; background: #050a09; }
    .media-stage img, .media-stage canvas, .media-stage video { max-width: 100%; max-height: 460px; display: block; object-fit: contain; }
    .media-controls {
      padding: 12px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-elevated);
    }
    .overlay-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      font-size: 12.5px;
    }
    .overlay-controls input, .overlay-controls select {
      height: 34px;
      padding: 0 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-strong);
      font-size: 13px;
    }
    .overlay-controls input { flex: 1; min-width: 140px; }

    .msg-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      padding: 0 4px;
      font-size: 11.5px;
      color: var(--text-muted);
    }
    .meta-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 8px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-family: var(--font-mono);
      font-size: 11px;
      font-variant-numeric: tabular-nums;
    }
    .meta-pill.byok {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }
    .meta-pill.failover {
      background: var(--warn-soft);
      border-color: rgba(245, 158, 11, 0.35);
      color: var(--warn);
      cursor: pointer;
    }
    .meta-action-btn {
      height: 24px;
      padding: 0 8px;
      border-radius: 6px;
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-size: 11px;
      font-weight: 600;
    }
    .meta-action-btn:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .failover-trace {
      margin-top: 4px;
      padding: 8px 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--text-secondary);
      direction: ltr;
      text-align: left;
      display: none;
    }
    .failover-trace.open { display: block; }

    /* Clean Spatial Floating Composer Capsule */
    .composer-wrap {
      padding: 12px 24px 16px;
      background: var(--bg-base);
      flex-shrink: 0;
    }
    .composer-inner {
      max-width: 820px;
      margin: 0 auto;
    }
    .attach-preview-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
    .attach-chip {
      display: none;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-strong);
      font-size: 12px;
    }
    .attach-chip.visible { display: inline-flex; }
    .attach-chip img { width: 36px; height: 36px; border-radius: 6px; object-fit: cover; }

    .inline-img-opts {
      display: none;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      margin-bottom: 8px;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
    }
    .inline-img-opts.visible { display: flex; }
    .inline-img-opts select {
      height: 30px;
      padding: 0 8px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
    }

    .composer-capsule-3d {
      background: var(--bg-surface);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: var(--shadow-surface);
      transition: border-color 0.16s, transform 0.16s var(--ease-out);
    }
    .composer-capsule-3d:focus-within {
      border-color: var(--accent);
      transform: translateY(-1px);
    }
    .composer-row-main {
      display: flex;
      align-items: flex-end;
      gap: 8px;
    }
    .composer-row-main textarea {
      flex: 1;
      resize: none;
      border: none;
      background: transparent;
      min-height: 28px;
      max-height: 160px;
      font-size: 15px;
      line-height: 1.55;
      padding: 4px;
    }
    .composer-row-main textarea:focus { outline: none; }

    .composer-controls-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      padding-top: 6px;
      border-top: 1px solid var(--border-subtle);
    }
    .composer-controls-group {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .compact-select {
      height: 30px;
      padding: 0 8px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 11.5px;
      font-weight: 600;
      color: var(--text-secondary);
      cursor: pointer;
    }
    .compact-select:hover { color: var(--text-primary); border-color: var(--border-strong); }
    .compact-select.intel-moa {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
      font-weight: 700;
    }

    .toggle-pill {
      height: 30px;
      padding: 0 10px;
      border-radius: var(--radius-sm);
      font-size: 11.5px;
      font-weight: 600;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: background-color 0.15s, color 0.15s, border-color 0.15s;
    }
    .toggle-pill svg { width: 14px; height: 14px; }
    .toggle-pill:hover { color: var(--text-primary); border-color: var(--border-strong); }
    .toggle-pill.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
      font-weight: 700;
    }

    .btn-tool {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .btn-tool:hover { color: var(--text-primary); background: var(--bg-hover); }
    .btn-tool.recording { background: var(--danger); color: #ffffff; border-color: transparent; }
    .btn-send {
      width: 40px;
      height: 36px;
      border-radius: var(--radius-sm);
      background: var(--accent);
      color: var(--accent-ink);
      display: grid;
      place-items: center;
      flex-shrink: 0;
      transition: background-color 0.15s, transform 0.15s var(--ease-out);
    }
    .btn-send:hover { background: var(--accent-hover); color: #ffffff; }
    .btn-send:disabled { opacity: 0.45; cursor: not-allowed; }

    /* Artifact Drawer */
    .artifact-drawer {
      width: 0;
      border-inline-start: 1px solid transparent;
      background: var(--bg-surface);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: width 0.22s var(--ease-out);
      flex-shrink: 0;
    }
    .artifact-drawer.open { width: 48%; min-width: 380px; border-inline-start-color: var(--border-subtle); }
    .artifact-drawer.fullscreen { position: fixed; inset: 0; width: 100% !important; min-width: 0 !important; z-index: 450; }
    .drawer-header {
      padding: 10px 16px;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: var(--bg-elevated);
    }
    .drawer-title { font-weight: 700; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .drawer-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .drawer-body { flex: 1; position: relative; background: #ffffff; overflow: hidden; }
    .drawer-body iframe { width: 100%; height: 100%; border: none; background: #ffffff; }
    .drawer-code {
      display: none;
      width: 100%;
      height: 100%;
      overflow: auto;
      padding: 16px;
      background: #070d0c;
      color: #e4f2ed;
      font-family: var(--font-mono);
      font-size: 12.5px;
      line-height: 1.55;
      direction: ltr;
      text-align: left;
      white-space: pre;
    }
    .drawer-body.show-code iframe { display: none; }
    .drawer-body.show-code .drawer-code { display: block; }

    /* Dedicated Secondary Views (Image Studio, Arena, Cloud Apps) */
    .studio-scroll { flex: 1; overflow-y: auto; padding: 24px; width: 100%; }
    .studio-grid { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: 360px 1fr; gap: 24px; }
    .panel-box {
      padding: 20px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-shadow: var(--shadow-surface);
    }
    .panel-box h3 { font-size: 16px; font-weight: 700; }
    .chip-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .ratio-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
    .opt-btn {
      height: 36px;
      padding: 0 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
    }
    .opt-btn.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
      font-weight: 700;
    }
    .studio-stage {
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      min-height: 360px;
      display: flex;
      flex-direction: column;
    }
    .studio-canvas-wrap {
      flex: 1;
      min-height: 320px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-input);
    }
    .studio-canvas-wrap img, .studio-canvas-wrap canvas { max-width: 100%; max-height: 440px; object-fit: contain; }
    .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: 8px; }
    .gallery-thumb {
      aspect-ratio: 1;
      border-radius: var(--radius-sm);
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      cursor: pointer;
    }
    .gallery-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }

    .arena-wrap { max-width: 1120px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
    .arena-controls { display: grid; grid-template-columns: 1fr 1fr auto; gap: 12px; align-items: end; }
    .arena-columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .arena-card {
      padding: 16px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-height: 240px;
    }
    .arena-card.winner { border-color: var(--accent); background: var(--accent-soft); }
    .arena-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 10px; border-bottom: 1px solid var(--border-subtle); }

    .apps-grid {
      max-width: 1120px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 16px;
    }
    .hosted-app-tile {
      padding: 16px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: var(--shadow-surface);
    }

    /* Forms & Buttons */
    .field-wrap { margin-bottom: 12px; text-align: start; }
    .field-wrap label { display: block; font-size: 12px; color: var(--text-secondary); margin-bottom: 4px; font-weight: 600; }
    .field-input {
      width: 100%;
      height: 42px;
      padding: 0 12px;
      background: var(--bg-input);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      font-size: 14px;
    }
    .field-input.ltr { direction: ltr; text-align: left; font-family: var(--font-mono); }
    .field-pass-wrap { position: relative; display: flex; align-items: center; }
    .field-pass-wrap .field-input { padding-right: 40px; }
    .pass-eye-btn {
      position: absolute;
      right: 6px;
      width: 32px;
      height: 32px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
    }
    .pass-eye-btn:hover { background: var(--bg-elevated); color: var(--text-primary); }

    .btn-primary {
      width: 100%;
      height: 42px;
      border-radius: var(--radius-md);
      background: var(--accent);
      color: var(--accent-ink);
      font-weight: 700;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: background-color 0.16s;
    }
    .btn-primary:hover { background: var(--accent-hover); color: #ffffff; }
    .btn-primary:disabled { opacity: 0.55; cursor: not-allowed; }

    /* Auth Overlay */
    .login-overlay {
      position: fixed;
      inset: 0;
      z-index: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: rgba(7, 13, 12, 0.88);
      backdrop-filter: blur(12px);
      overflow-y: auto;
    }
    .login-overlay.hidden { display: none; }
    .login-card {
      position: relative;
      width: 100%;
      max-width: 432px;
      background: var(--bg-surface);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      padding: 32px 24px 24px;
      box-shadow: var(--shadow-overlay);
      text-align: center;
    }
    .login-close-btn {
      position: absolute;
      top: 12px;
      inset-inline-end: 12px;
      display: none;
    }
    .brand-mark {
      width: 48px;
      height: 48px;
      margin: 0 auto 12px;
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--accent-border);
      display: grid;
      place-items: center;
      color: var(--accent);
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 18px;
    }
    .login-card h1 { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
    .login-card p.lead { color: var(--text-secondary); font-size: 12.5px; margin-bottom: 16px; }
    .auth-tabs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 4px;
      margin-bottom: 16px;
    }
    .auth-tab {
      height: 32px;
      border-radius: var(--radius-sm);
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-secondary);
    }
    .auth-tab.active { background: var(--accent); color: var(--accent-ink); font-weight: 700; }
    .remember-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin: 8px 0 14px;
      font-size: 12.5px;
      color: var(--text-secondary);
      text-align: start;
    }
    .remember-label { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
    .remember-label input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--accent); }
    .auth-hint { font-size: 11.5px; color: var(--text-muted); margin-top: 6px; line-height: 1.5; }
    .login-err { margin-top: 10px; font-size: 13px; color: var(--danger); min-height: 20px; }

    /* Unified Settings Hub & Clean Modals */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 700;
      background: rgba(4, 10, 8, 0.72);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-card {
      width: 100%;
      max-width: 820px;
      max-height: 88dvh;
      background: var(--bg-surface);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-overlay);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      animation: modalIn 0.16s var(--ease-out);
    }
    @keyframes modalIn {
      from { opacity: 0; transform: scale(0.97) translateY(4px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    .modal-head {
      padding: 16px 20px;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .modal-head h3 { font-size: 16px; font-weight: 700; }
    .modal-body { padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; }

    /* 2-Column Unified Settings Layout */
    .settings-shell {
      display: flex;
      flex: 1;
      min-height: 460px;
      max-height: calc(88dvh - 60px);
      overflow: hidden;
    }
    .settings-rail {
      width: 216px;
      min-width: 216px;
      padding: 16px 12px;
      background: var(--bg-input);
      border-inline-end: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 4px;
      overflow-y: auto;
    }
    .settings-tab-btn {
      height: 40px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      font-size: 13px;
      font-weight: 600;
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 10px;
      text-align: start;
    }
    .settings-tab-btn svg { width: 17px; height: 17px; flex-shrink: 0; }
    .settings-tab-btn:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .settings-tab-btn.active {
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 700;
    }
    .settings-pane-wrap {
      flex: 1;
      padding: 20px 24px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .settings-pane { display: none; flex-direction: column; gap: 16px; }
    .settings-pane.active { display: flex; }
    .settings-group {
      padding: 16px;
      border-radius: var(--radius-md);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .settings-group-title { font-size: 14px; font-weight: 700; }
    .settings-group-desc { font-size: 12px; color: var(--text-secondary); }

    .segmented-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 8px;
    }
    .seg-btn {
      height: 38px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .seg-btn.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent);
      font-weight: 700;
    }
    .swatch-dot { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }

    .quota-summary-banner {
      padding: 16px;
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .quota-big { font-family: var(--font-mono); font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; }
    .analytics-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
    .analytics-kpi { padding: 12px; border-radius: var(--radius-sm); background: var(--bg-surface); border: 1px solid var(--border-subtle); text-align: center; }
    .analytics-kpi-val { font-family: var(--font-mono); font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
    .analytics-kpi-lbl { font-size: 11px; color: var(--text-muted); }

    .quota-card { padding: 12px 14px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-subtle); display: flex; flex-direction: column; gap: 6px; }
    .quota-card.clickable { cursor: pointer; }
    .quota-card.clickable:hover { border-color: var(--border-strong); }
    .quota-card.active-manual { border-color: var(--accent); background: var(--accent-soft); }
    .quota-bar { height: 4px; background: rgba(148, 179, 168, 0.16); border-radius: 4px; overflow: hidden; }
    .quota-bar-fill { height: 100%; background: var(--success); border-radius: 4px; }
    .model-provider-tag { font-size: 10.5px; padding: 1px 6px; border-radius: 4px; background: var(--bg-elevated); color: var(--text-secondary); font-family: var(--font-mono); }

    .badge-status { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: var(--radius-sm); }
    .badge-status.ready { background: var(--success-soft); color: var(--success); }
    .badge-status.cooldown { background: var(--warn-soft); color: var(--warn); }
    .badge-status.exhausted, .badge-status.suspended { background: var(--danger-soft); color: var(--danger); }
    .badge-status.unconfigured { background: var(--bg-elevated); color: var(--text-muted); }

    .mode-switch { display: inline-flex; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 2px; gap: 2px; }
    .mode-switch button { height: 28px; padding: 0 10px; border-radius: 6px; font-size: 11.5px; font-weight: 600; color: var(--text-secondary); }
    .mode-switch button.active { background: var(--accent); color: var(--accent-ink); font-weight: 700; }

    .admin-table { width: 100%; border-collapse: collapse; font-size: 12.5px; font-variant-numeric: tabular-nums; }
    .admin-table th, .admin-table td { padding: 8px 10px; border-bottom: 1px solid var(--border-subtle); text-align: start; }
    .admin-table th { color: var(--text-muted); font-weight: 700; background: var(--bg-surface); }
    .admin-num-input { width: 68px; height: 30px; padding: 0 6px; border-radius: 6px; background: var(--bg-surface); border: 1px solid var(--border-strong); font-family: var(--font-mono); font-size: 12px; text-align: center; }

    .skills-cat-title { font-size: 12.5px; font-weight: 700; color: var(--accent); margin: 8px 0 6px; padding-bottom: 4px; border-bottom: 1px solid var(--border-subtle); }
    .skills-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .skill-item-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
      padding: 12px;
      border-radius: var(--radius-md);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      text-align: start;
      transition: border-color 0.15s, transform 0.15s var(--ease-out);
    }
    .skill-item-btn:hover { border-color: var(--accent); transform: translateY(-1px); }
    .skill-cmd-tag { font-family: var(--font-mono); font-size: 11.5px; font-weight: 700; color: var(--accent); }

    .install-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 4px; }
    .install-tab { height: 34px; border-radius: 6px; font-size: 12.5px; font-weight: 600; color: var(--text-secondary); }
    .install-tab.active { background: var(--accent); color: var(--accent-ink); font-weight: 700; }
    .install-step-list { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
    .install-step { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; border-radius: var(--radius-sm); background: var(--bg-surface); border: 1px solid var(--border-subtle); font-size: 12.5px; }
    .install-step-num { width: 22px; height: 22px; border-radius: 50%; background: var(--accent-soft); color: var(--accent); font-weight: 700; font-size: 11.5px; display: grid; place-items: center; flex-shrink: 0; }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    }
    body.motion-off .deck-btn-3d, body.motion-off .nav-3d-item, body.motion-off .sidebar {
      transform: none !important;
    }

    @media (max-width: 960px) {
      .sidebar {
        position: fixed;
        top: 0;
        bottom: 0;
        inset-inline-start: 0;
        transform: translateX(100%);
      }
      html[dir="ltr"] .sidebar { transform: translateX(-100%); }
      .sidebar.open { transform: translateX(0) !important; }
      .sidebar-scrim.open { display: block; }
      .mobile-menu-btn { display: inline-flex; }
      .desktop-only { display: none !important; }
      .topbar { padding: 0 12px; height: 52px; }
      .messages-scroll { padding: 16px 12px 12px; }
      .holo-stage { height: 184px; }
      .deck-grid-3d { grid-template-columns: 1fr; gap: 10px; }
      .composer-wrap { padding: 8px 12px 12px; }
      .composer-row-main textarea { font-size: 16px; }
      .studio-scroll { padding: 16px 12px; }
      .studio-grid, .arena-controls, .arena-columns, .skills-grid { grid-template-columns: 1fr; }
      .analytics-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .artifact-drawer.open { position: fixed; inset: 0; width: 100%; min-width: 0; z-index: 220; }
      .settings-shell { flex-direction: column; }
      .settings-rail {
        width: 100%;
        min-width: 0;
        flex-direction: row;
        overflow-x: auto;
        border-inline-end: none;
        border-bottom: 1px solid var(--border-subtle);
        padding: 8px 12px;
      }
      .settings-tab-btn { white-space: nowrap; flex-shrink: 0; }
      .settings-pane-wrap { padding: 16px; }
    }
  </style>
</head>
<body>

  <!-- AUTH OVERLAY -->
  <div id="loginOverlay" class="login-overlay hidden">
    <div class="login-card">
      <button type="button" id="closeLoginOverlayBtn" class="icon-btn-3d login-close-btn" aria-label="إغلاق">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <div class="brand-mark">{I}</div>
      <h1>Free AI Gateway</h1>
      <p class="lead" data-i18n="authLead">الواجهة الفضائية ثلاثية الأبعاد وائتلاف النماذج · v7.0</p>

      <div class="auth-tabs" id="authTabs">
        <button type="button" class="auth-tab active" data-auth-tab="login" data-i18n="tabLogin">دخول حساب</button>
        <button type="button" class="auth-tab" data-auth-tab="register" id="registerTabBtn" data-i18n="tabRegister">حساب جديد</button>
        <button type="button" class="auth-tab" data-auth-tab="owner" data-i18n="tabOwner">دخول المالك</button>
      </div>

      <form id="authForm" novalidate>
        <div id="authFieldsLogin">
          <div class="field-wrap">
            <label for="loginEmail" data-i18n="lblEmail">البريد الإلكتروني</label>
            <input id="loginEmail" name="email" class="field-input ltr" type="email" placeholder="name@example.com" autocomplete="username email" />
          </div>
          <div class="field-wrap">
            <label for="loginPassword" data-i18n="lblPassOrOwner">كلمة المرور أو مفتاح المالك</label>
            <div class="field-pass-wrap">
              <input id="loginPassword" name="password" class="field-input ltr" type="password" placeholder="••••••••" autocomplete="current-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="loginPassword" aria-label="إظهار أو إخفاء كلمة المرور">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div id="authFieldsRegister" style="display:none;">
          <div class="field-wrap">
            <label for="regName" data-i18n="lblFullName">الاسم الكامل</label>
            <input id="regName" name="name" class="field-input" type="text" placeholder="الاسم" autocomplete="name" />
          </div>
          <div class="field-wrap">
            <label for="regEmail" data-i18n="lblEmail">البريد الإلكتروني</label>
            <input id="regEmail" name="reg_email" class="field-input ltr" type="email" placeholder="name@example.com" autocomplete="email" />
          </div>
          <div class="field-wrap">
            <label for="regPassword" data-i18n="lblPassMin">كلمة المرور (8 أحرف على الأقل)</label>
            <div class="field-pass-wrap">
              <input id="regPassword" name="new_password" class="field-input ltr" type="password" placeholder="••••••••" autocomplete="new-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="regPassword" aria-label="إظهار أو إخفاء كلمة المرور">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div id="authFieldsOwner" style="display:none;">
          <div class="field-wrap">
            <label for="ownerEmail" data-i18n="lblOwnerEmail">البريد الإلكتروني للمالك</label>
            <input id="ownerEmail" name="owner_email" class="field-input ltr" type="email" placeholder="yasser55h85@gmail.com" autocomplete="username email" />
          </div>
          <div class="field-wrap">
            <label for="ownerGatewayKey" data-i18n="lblOwnerKey">مفتاح المالك الرئيسي (GATEWAY_KEY)</label>
            <div class="field-pass-wrap">
              <input id="ownerGatewayKey" name="owner_key" class="field-input ltr" type="password" placeholder="fag_owner_..." autocomplete="current-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="ownerGatewayKey" aria-label="إظهار أو إخفاء المفتاح">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <div class="auth-hint" data-i18n="ownerHint">تسجيل دخول دائم محفوظ على جهازك حتى تطلب تسجيل الخروج.</div>
          </div>
        </div>

        <div class="remember-row">
          <label class="remember-label">
            <input id="rememberLoginCheck" type="checkbox" checked />
            <span data-i18n="rememberPerm">حفظ البريد وتسجيل دخول دائم</span>
          </label>
        </div>

        <div id="turnstileBox" style="margin: 8px 0;"></div>

        <button type="submit" id="authSubmitBtn" class="btn-primary" data-i18n="btnSignIn">دخول إلى المنصة</button>
        <div id="loginErr" class="login-err"></div>
      </form>

      <div style="margin-top:16px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
        <button id="loginInstallBtn" type="button" class="btn-ghost-sm accent pwa-install-trigger" data-i18n="btnInstallApp">تثبيت التطبيق</button>
        <a href="/presentation" target="_blank" rel="noopener" class="btn-ghost-sm" style="text-decoration:none;" data-i18n="btnPresentation">العرض التقديمي</a>
      </div>
    </div>
  </div>

  <!-- SPATIAL 3D SHELL -->
  <div class="app-shell">
    <div id="sidebarScrim" class="sidebar-scrim"></div>

    <!-- INNOVATIVE 3D ORBITAL SPINE SIDEBAR -->
    <aside id="sidebar" class="sidebar" aria-label="القائمة الرئيسية">
      <canvas id="sidebar3dCanvas"></canvas>

      <div class="sidebar-top">
        <div class="brand-row">
          <div class="brand-ident">
            <div class="brand-cube-3d">{I}</div>
            <div class="sb-hide-collapsed" style="min-width:0;">
              <div class="brand-name">Free AI Gateway</div>
              <div class="brand-ver">Spatial 3D · v7.0</div>
            </div>
          </div>
          <button id="collapseSidebarBtn" class="icon-btn-3d desktop-only" type="button" title="طي أو توسيع الشريط الجانبي ثلاثي الأبعاد" aria-label="طي الشريط الجانبي">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
          </button>
        </div>

        <button id="newProjectBtn" class="sidebar-new-btn" type="button" title="بدء محادثة جديدة معزولة (Alt+N)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span class="sb-hide-collapsed" data-i18n="newChat">محادثة جديدة</span>
        </button>
      </div>

      <!-- ALL PRIMARY SECTIONS IN SIDEBAR -->
      <nav class="sidebar-nav" id="sidebarNav" aria-label="أقسام المنصة">
        <button type="button" class="nav-3d-item active" data-view="chat" data-nav-idx="0" title="المحادثة الذكية">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navChat">المحادثة الذكية</span>
        </button>
        <button type="button" class="nav-3d-item" data-view="imageStudio" data-nav-idx="1" title="استوديو الصور">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navImages">استوديو الصور</span>
        </button>
        <button type="button" class="nav-3d-item" data-view="arena" data-nav-idx="2" title="ساحة المقارنة">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="8" height="16" rx="2"/><rect x="13" y="4" width="8" height="16" rx="2"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navArena">ساحة المقارنة</span>
        </button>
        <button type="button" class="nav-3d-item" data-view="apps" data-nav-idx="3" title="تطبيقاتي السحابية">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navApps">تطبيقاتي السحابية</span>
          <span id="hostedAppsCountBadge" class="nav-badge sb-hide-collapsed tabular">0</span>
        </button>
        <button type="button" class="nav-3d-item" data-open-skills="1" data-nav-idx="4" title="مركز المهارات">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navSkills">مركز المهارات</span>
          <span class="nav-badge sb-hide-collapsed tabular">18</span>
        </button>
      </nav>

      <!-- ISOLATED SESSIONS STACK -->
      <div class="sidebar-sessions sb-hide-collapsed">
        <div class="section-micro-head">
          <span data-i18n="lblSessions">الجلسات المعزولة</span>
          <span id="projectCountLabel" class="tabular">0</span>
        </div>
        <div class="session-filter-tabs" id="sessionFilterTabs" role="tablist">
          <button type="button" class="session-filter-btn active" data-sess-filter="active" id="filterActiveBtn">الحالية (0)</button>
          <button type="button" class="session-filter-btn" data-sess-filter="done" id="filterDoneBtn">المنفّذة (0)</button>
          <button type="button" class="session-filter-btn" data-sess-filter="all" id="filterAllBtn">الكل</button>
        </div>
        <input id="projectSearchInput" class="search-projects-input" type="search" data-i18n-placeholder="phSearchSessions" placeholder="بحث في الجلسات..." />
        <div id="projectsList" class="projects-list"></div>
      </div>

      <!-- SIDEBAR BOTTOM: USER SETTINGS TRIGGER & SINGLE EXCLUSIVE COPYRIGHT -->
      <div class="sidebar-bottom">
        <button id="sidebarAccountBtn" class="sidebar-account-card" type="button" title="الحساب والإعدادات">
          <div style="display:flex; align-items:center; gap:10px; min-width:0; flex:1;">
            <div id="sidebarAvatar" class="account-avatar">Y</div>
            <div class="account-meta sb-hide-collapsed">
              <div id="sidebarUserName" class="account-name">جاري التحميل...</div>
              <div class="account-role-line">
                <span id="sidebarUserRole">USER</span>
                <span>·</span>
                <span data-i18n="lblSettingsShort">الإعدادات</span>
              </div>
            </div>
          </div>
          <svg class="sb-hide-collapsed" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>

        <div id="sidebarCopyright" class="sidebar-copyright-only sb-hide-collapsed">
          © 2026 Yasser Abbas Haroon
        </div>
      </div>
    </aside>

    <!-- MINIMALIST 3D WORKSPACE -->
    <main class="workspace">
      <header class="topbar">
        <div class="topbar-start">
          <button id="mobileMenuBtn" class="icon-btn-3d mobile-menu-btn" type="button" aria-label="القائمة">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <span id="activeViewTitle" class="active-section-title" data-i18n="navChat">المحادثة الذكية</span>
          <button id="openQuotaModalBtn" class="engine-pill desktop-only" type="button" title="إعدادات الذكاء والنماذج والحصص">
            <span id="netStatusDot" class="status-dot"></span>
            <span id="activeRoutingLabel" class="tabular">Auto</span>
          </button>
        </div>

        <div class="topbar-end">
          <button id="projectSysPromptBtn" class="btn-ghost-sm desktop-only" type="button" style="display:none;" data-i18n="btnSessionPersona">تعليمات الجلسة</button>
          <button id="exportProjectMdBtn" class="btn-ghost-sm desktop-only" type="button" style="display:none;" data-i18n="btnExportMd">تصدير</button>
          <button id="installPwaBtn" class="btn-ghost-sm accent pwa-install-trigger" type="button" data-i18n="btnInstallShort">تثبيت</button>
          <button id="topNewChatBtn" class="new-chat-top-btn" type="button">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span data-i18n="newChat">محادثة جديدة</span>
          </button>
          <button id="openSettingsBtn" class="icon-btn-3d" type="button" title="الإعدادات والحساب والمظهر واللغة" aria-label="الإعدادات">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
        </div>
      </header>

      <!-- VIEW 1: MINIMALIST 3D SPATIAL CHAT & MOA ENGINE -->
      <div id="viewChat" class="workspace-view active">
        <div class="split-area">
          <section class="chat-pane" id="chatDropZone">
            <div class="drop-overlay">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <div data-i18n="dropHint">أفلت الصورة أو الملف هنا للتحليل الفوري</div>
            </div>

            <div id="sessionTabsBar" class="session-tabs-bar"></div>

            <div id="messagesScroll" class="messages-scroll">
              <div id="messagesContainer" class="messages-inner"></div>
            </div>

            <div class="composer-wrap">
              <div class="composer-inner">
                <div id="inlineImageOpts" class="inline-img-opts">
                  <span style="color:var(--text-secondary); font-weight:700;" data-i18n="imgOptsLbl">خيارات الصورة:</span>
                  <select id="chatImgEngine">
                    <option value="auto">المحرك: تلقائي</option>
                    <option value="flux-1-schnell">FLUX.1 Schnell (12B)</option>
                    <option value="leonardo-lucid">Leonardo Lucid HD</option>
                    <option value="leonardo-phoenix">Leonardo Phoenix 1.0</option>
                  </select>
                  <select id="chatImgStyle">
                    <option value="auto">النمط: تلقائي</option>
                    <option value="photo">واقعي سينمائي</option>
                    <option value="logo">شعار وهوية</option>
                    <option value="render3d">ثلاثي الأبعاد 3D</option>
                    <option value="arch">تصميم معماري</option>
                    <option value="art">لوحة فنية</option>
                  </select>
                  <select id="chatImgRatio">
                    <option value="1:1">1:1</option>
                    <option value="16:9">16:9</option>
                    <option value="9:16">9:16</option>
                    <option value="4:3">4:3</option>
                  </select>
                </div>

                <div class="attach-preview-row">
                  <div id="visionPreviewBar" class="attach-chip">
                    <img id="visionPreviewImg" src="" alt="صورة" />
                    <span id="visionPreviewLabel">صورة جاهزة للتحليل</span>
                    <button id="clearVisionBtn" type="button" class="btn-ghost-sm">إزالة</button>
                  </div>
                  <div id="filePreviewBar" class="attach-chip">
                    <span>ملف: <strong id="filePreviewName">file.txt</strong></span>
                    <button id="clearFileBtn" type="button" class="btn-ghost-sm">إزالة</button>
                  </div>
                </div>

                <div class="composer-capsule-3d">
                  <div class="composer-row-main">
                    <input id="visionFileInput" type="file" accept="image/*" style="display:none;" />
                    <input id="docFileInput" type="file" accept=".txt,.md,.csv,.json,.js,.ts,.py,.html,.css,.sql,.xml,.pdf" style="display:none;" />
                    <button id="attachImageBtn" class="btn-tool" type="button" title="إرفاق صورة للتحليل البصري (Vision)">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                    </button>
                    <button id="attachDocBtn" class="btn-tool" type="button" title="إرفاق ملف أو مستند">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                    </button>
                    <textarea id="promptInput" rows="1" data-i18n-placeholder="phPrompt" placeholder="اكتب سؤالك، أو اطلب بناء تطبيق حي، أو فعّل ائتلاف النماذج MoA..."></textarea>
                    <button id="micBtn" class="btn-tool" type="button" title="إملاء صوتي">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
                    </button>
                    <button id="sendBtn" class="btn-send" type="button" title="إرسال">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
                    </button>
                  </div>

                  <div class="composer-controls-bar">
                    <div class="composer-controls-group">
                      <select id="intelModeSelect" class="compact-select" aria-label="مستوى الذكاء">
                        <option value="auto" data-i18n="intelAuto">الذكاء: توجيه ذكي</option>
                        <option value="deep" data-i18n="intelDeep">الذكاء: استدلال وتدقيق عميق</option>
                        <option value="moa" data-i18n="intelMoa">الذكاء: ائتلاف النماذج MoA (3 نماذج)</option>
                      </select>

                      <select id="taskModeSelect" class="compact-select" aria-label="نوع المهمة">
                        <option value="auto" data-i18n="modeAuto">المهمة: تلقائي</option>
                        <option value="code" data-i18n="modeCode">بناء واستضافة تطبيق حي</option>
                        <option value="image" data-i18n="modeImage">توليد صورة HD</option>
                        <option value="document" data-i18n="modeDoc">وثيقة A4 / PDF</option>
                        <option value="video" data-i18n="modeVideo">فيديو قصير</option>
                      </select>

                      <select id="personaSelect" class="compact-select" aria-label="التخصص">
                        <option value="general">التخصص: شامل</option>
                        <option value="architect">مهندس برمجيات</option>
                        <option value="researcher">باحث علمي</option>
                        <option value="designer">مدير إبداعي</option>
                        <option value="security">أمن سيبراني</option>
                        <option value="translator">مترجم محترف</option>
                      </select>
                    </div>

                    <div class="composer-controls-group">
                      <button type="button" id="webSearchToggle" class="toggle-pill" title="بحث حي على الإنترنت بالمصادر">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                        <span data-i18n="btnLiveWeb">ويب حي</span>
                      </button>
                      <button type="button" id="openSkillsToolbarBtn" class="toggle-pill" title="مركز الـ 18 مهارة التخصصية">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <span data-i18n="btnSkillsShort">المهارات</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- LIVE ARTIFACT & CLOUD HOSTED APP DRAWER -->
          <aside id="artifactDrawer" class="artifact-drawer">
            <div class="drawer-header">
              <div id="drawerTitle" class="drawer-title">معاينة التطبيق الحي</div>
              <div class="drawer-actions">
                <button id="publishHostedBtn" class="btn-ghost-sm accent" type="button">رابط حي</button>
                <button id="tabPreviewBtn" class="btn-ghost-sm" type="button">معاينة</button>
                <button id="tabCodeBtn" class="btn-ghost-sm" type="button">الكود</button>
                <button id="copyArtifactBtn" class="btn-ghost-sm" type="button">نسخ</button>
                <button id="downloadHtmlBtn" class="btn-ghost-sm" type="button">HTML</button>
                <button id="exportPdfBtn" class="btn-open-artifact" type="button">PDF</button>
                <button id="fullscreenDrawerBtn" class="btn-ghost-sm" type="button" title="ملء الشاشة">ملء</button>
                <button id="closeDrawerBtn" class="btn-ghost-sm" type="button">إغلاق</button>
              </div>
            </div>
            <div id="drawerBody" class="drawer-body">
              <iframe id="artifactIframe" sandbox="allow-scripts allow-forms allow-modals"></iframe>
              <pre id="artifactCodePre" class="drawer-code"></pre>
            </div>
          </aside>
        </div>
      </div>

      <!-- VIEW 2: PRO IMAGE STUDIO -->
      <div id="viewImageStudio" class="workspace-view">
        <div class="studio-scroll">
          <div class="studio-grid">
            <div class="panel-box">
              <h3 data-i18n="navImages">استوديو الصور (FLUX &amp; Leonardo)</h3>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioImgPrompt">وصف الصورة (بالعربية أو الإنجليزية)</label>
                <textarea id="studioImgPrompt" rows="4" class="field-input" style="height:auto; padding:10px 12px; resize:vertical;" placeholder="وصف المشهد أو الشعار أو التصميم ثلاثي الأبعاد..."></textarea>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioImgEngine">محرك التوليد</label>
                <select id="studioImgEngine" class="field-input" style="height:38px;">
                  <option value="auto">تلقائي ذكي</option>
                  <option value="flux-1-schnell">FLUX.1 Schnell (12B)</option>
                  <option value="leonardo-lucid">Leonardo Lucid Origin HD</option>
                  <option value="leonardo-phoenix">Leonardo Phoenix 1.0</option>
                </select>
              </div>
              <div>
                <div style="font-size:12px; color:var(--text-secondary); font-weight:600; margin-bottom:6px;">النمط الفني</div>
                <div class="chip-grid" id="studioStyleGrid">
                  <button type="button" class="opt-btn active" data-img-style="auto">تلقائي</button>
                  <button type="button" class="opt-btn" data-img-style="photo">واقعي سينمائي</button>
                  <button type="button" class="opt-btn" data-img-style="logo">شعار وهوية</button>
                  <button type="button" class="opt-btn" data-img-style="render3d">ثلاثي الأبعاد 3D</button>
                  <button type="button" class="opt-btn" data-img-style="arch">معماري</button>
                  <button type="button" class="opt-btn" data-img-style="art">لوحة فنية</button>
                </div>
              </div>
              <div>
                <div style="font-size:12px; color:var(--text-secondary); font-weight:600; margin-bottom:6px;">الأبعاد</div>
                <div class="ratio-grid" id="studioRatioGrid">
                  <button type="button" class="opt-btn active" data-img-ratio="1:1">1:1</button>
                  <button type="button" class="opt-btn" data-img-ratio="16:9">16:9</button>
                  <button type="button" class="opt-btn" data-img-ratio="9:16">9:16</button>
                  <button type="button" class="opt-btn" data-img-ratio="4:3">4:3</button>
                </div>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioOverlayText">نص عربي فوق الصورة (اختياري)</label>
                <div style="display:flex; gap:8px;">
                  <input id="studioOverlayText" class="field-input" style="height:36px;" placeholder="العنوان العربي..." />
                  <select id="studioOverlayPos" class="field-input" style="height:36px; width:96px;">
                    <option value="bottom">أسفل</option>
                    <option value="center">وسط</option>
                    <option value="top">أعلى</option>
                  </select>
                </div>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioNegPrompt">عناصر مستبعدة (اختياري)</label>
                <input id="studioNegPrompt" class="field-input" style="height:36px;" placeholder="ضبابي، إضاءة ضعيفة..." />
              </div>
              <button type="button" id="studioGenerateImgBtn" class="btn-primary">توليد الصورة عالية الدقة</button>
              <div id="studioImgErr" style="font-size:12.5px; color:var(--danger); min-height:18px;"></div>
            </div>

            <div style="display:flex; flex-direction:column; gap:16px;">
              <div class="studio-stage">
                <div class="studio-canvas-wrap" id="studioStageArea">
                  <div style="text-align:center; color:var(--text-muted); padding:24px;">
                    <div style="font-size:15px; font-weight:700; color:var(--text-secondary); margin-bottom:4px;">منصة العرض الفوري</div>
                    <div style="font-size:12.5px;">اكتب وصف الصورة واختر المحرك والنمط لبدء التوليد.</div>
                  </div>
                </div>
                <div class="media-controls" id="studioStageControls" style="display:none;">
                  <span id="studioStageMeta" class="meta-pill">FLUX.1 Schnell</span>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" id="studioSendToVisionBtn" class="btn-ghost-sm">إرسال للتحليل البصري</button>
                    <button type="button" id="studioDownloadBtn" class="btn-open-artifact">تحميل PNG</button>
                  </div>
                </div>
              </div>

              <div class="panel-box">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <h3>معرض الجلسة</h3>
                  <span id="studioGalleryCount" class="meta-pill tabular">0</span>
                </div>
                <div id="studioGalleryGrid" class="gallery-grid">
                  <div style="font-size:12.5px; color:var(--text-muted);">تظهر الصور المولّدة هنا.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- VIEW 3: DUAL-MODEL ARENA -->
      <div id="viewArena" class="workspace-view">
        <div class="studio-scroll">
          <div class="arena-wrap">
            <div class="panel-box">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div>
                  <h3 data-i18n="navArena">ساحة المقارنة الحية بين النماذج</h3>
                  <p style="font-size:12.5px; color:var(--text-secondary);">اختبر نموذجين بالتوازي على نفس المهمة وقارن الدقة والسرعة.</p>
                </div>
                <button type="button" id="arenaDeepToggle" class="toggle-pill">استدلال عميق</button>
              </div>
              <div class="arena-controls">
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="arenaModelA">النموذج الأول (A)</label>
                  <select id="arenaModelA" class="field-input" style="height:38px;"></select>
                </div>
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="arenaModelB">النموذج الثاني (B)</label>
                  <select id="arenaModelB" class="field-input" style="height:38px;"></select>
                </div>
                <button type="button" id="arenaRunBtn" class="btn-primary" style="height:38px; padding:0 20px; width:auto;">بدء المقارنة</button>
              </div>
              <textarea id="arenaPromptInput" rows="3" class="field-input" style="height:auto; padding:10px 12px; resize:vertical;" placeholder="اكتب مسألة برمجية أو علمية أو هندسية للمقارنة..."></textarea>
            </div>

            <div class="arena-columns">
              <div class="arena-card" id="arenaCardA">
                <div class="arena-card-head">
                  <div><strong id="arenaTitleA">النموذج الأول</strong> <span id="arenaMetaA" class="meta-pill">--</span></div>
                  <button type="button" class="btn-ghost-sm accent" data-arena-vote="A">اختيار كأفضل</button>
                </div>
                <div id="arenaBodyA" class="md-content" style="color:var(--text-muted); font-size:13.5px;">بانتظار بدء المقارنة...</div>
              </div>
              <div class="arena-card" id="arenaCardB">
                <div class="arena-card-head">
                  <div><strong id="arenaTitleB">النموذج الثاني</strong> <span id="arenaMetaB" class="meta-pill">--</span></div>
                  <button type="button" class="btn-ghost-sm accent" data-arena-vote="B">اختيار كأفضل</button>
                </div>
                <div id="arenaBodyB" class="md-content" style="color:var(--text-muted); font-size:13.5px;">بانتظار بدء المقارنة...</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- VIEW 4: MY HOSTED CLOUD APPS -->
      <div id="viewApps" class="workspace-view">
        <div class="studio-scroll">
          <div style="max-width:1120px; margin:0 auto 16px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
            <div>
              <h3 style="font-size:17px; font-weight:700;" data-i18n="navApps">تطبيقاتي السحابية المستضافة</h3>
              <p style="font-size:12.5px; color:var(--text-secondary);">كل تطبيق أو أداة تطلب بناءها في المحادثة تُستضاف تلقائياً برابط سحابي مستقل (/app/:id).</p>
            </div>
            <button type="button" id="buildNewAppCtaBtn" class="new-chat-top-btn">بناء تطبيق سحابي جديد</button>
          </div>
          <div id="hostedAppsGrid" class="apps-grid"></div>
        </div>
      </div>
    </main>
  </div>

  <!-- UNIFIED SETTINGS HUB MODAL (ACCOUNTS · APPEARANCE & 3D · LANGUAGE · INTELLIGENCE & MODELS · KEYS & INSTALL · ADMIN) -->
  <div id="settingsModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:880px;">
      <div class="modal-head">
        <h3 data-i18n="settingsTitle">الإعدادات وتفضيلات الحساب</h3>
        <button id="closeSettingsModalBtn" class="btn-ghost-sm" type="button" data-i18n="btnClose">إغلاق</button>
      </div>
      <div class="settings-shell">
        <nav class="settings-rail" id="settingsRail" role="tablist">
          <button type="button" class="settings-tab-btn active" data-set-tab="account">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span data-i18n="setAccount">الحساب والدخول</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="appearance">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>
            <span data-i18n="setAppearance">المظهر و 3D</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="language">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span data-i18n="setLanguage">اللغة والمنطقة</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="intelligence">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            <span data-i18n="setIntel">الذكاء والنماذج</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="keys">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
            <span data-i18n="setKeys">المفاتيح والتثبيت</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="admin" id="settingsAdminTabBtn" style="display:none;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span data-i18n="setAdmin">إدارة المنصة</span>
          </button>
        </nav>

        <div class="settings-pane-wrap">
          <!-- TAB 1: ACCOUNT & AUTH -->
          <div class="settings-pane active" id="setPane-account">
            <div class="settings-group">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div>
                  <div class="settings-group-title" id="setAccHeadline">الحساب النشط</div>
                  <div class="settings-group-desc" id="setAccSubline">--</div>
                </div>
                <span id="setAccRoleBadge" class="badge-status ready">USER</span>
              </div>
              <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:10px;">
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="profNameInput" data-i18n="lblFullName">الاسم المعروض</label>
                  <input id="profNameInput" class="field-input" type="text" />
                </div>
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="profEmailInput" data-i18n="lblEmail">البريد الإلكتروني</label>
                  <input id="profEmailInput" class="field-input ltr" type="email" />
                </div>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span id="profSaveMsg" style="font-size:12px; color:var(--success);"></span>
                <button type="button" id="saveProfileBtn" class="btn-open-artifact" data-i18n="btnSaveChanges">حفظ التعديلات</button>
              </div>
            </div>

            <div class="settings-group" id="passwordChangeGroup">
              <div class="settings-group-title" data-i18n="lblChangePass">تحديث كلمة المرور</div>
              <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:10px;">
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="curPassInput">كلمة المرور الحالية</label>
                  <input id="curPassInput" class="field-input ltr" type="password" placeholder="••••••••" />
                </div>
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="newPassInput">كلمة المرور الجديدة (8+ أحرف)</label>
                  <input id="newPassInput" class="field-input ltr" type="password" placeholder="••••••••" />
                </div>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span id="passSaveMsg" style="font-size:12px; color:var(--text-secondary);"></span>
                <button type="button" id="savePasswordBtn" class="btn-ghost-sm accent">تحديث كلمة المرور</button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title" data-i18n="lblSessionActions">الحسابات والجلسة</div>
              <div class="settings-group-desc">تسجيل الدخول مفعل بشكل دائم على هذا الجهاز ولا ينتهي إلا عند اختيار تسجيل الخروج.</div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" id="switchAccountBtn" class="btn-ghost-sm" data-i18n="btnSwitchAccount">تبديل الحساب أو إنشاء حساب</button>
                <button type="button" id="logoutBtn" class="btn-ghost-sm" style="color:var(--danger); border-color:rgba(239,68,68,0.3);" data-i18n="btnSignOut">تسجيل الخروج</button>
              </div>
            </div>
          </div>

          <!-- TAB 2: APPEARANCE & 3D ENGINE -->
          <div class="settings-pane" id="setPane-appearance">
            <div class="settings-group">
              <div class="settings-group-title" data-i18n="lblThemeMode">وضع المظهر</div>
              <div class="segmented-row" id="themeModePicker">
                <button type="button" class="seg-btn active" data-theme-pick="dark">داكن (Dark)</button>
                <button type="button" class="seg-btn" data-theme-pick="light">نهاري (Light)</button>
                <button type="button" class="seg-btn" data-theme-pick="system">تلقائي حسب الجهاز</button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title" data-i18n="lblAccentColor">لون الهوية الأساسي (Solid Accent)</div>
              <div class="segmented-row" id="accentColorPicker">
                <button type="button" class="seg-btn active" data-accent-pick="emerald"><span class="swatch-dot" style="background:#10b981;"></span><span>زمردي</span></button>
                <button type="button" class="seg-btn" data-accent-pick="cyan"><span class="swatch-dot" style="background:#06b6d4;"></span><span>سيان</span></button>
                <button type="button" class="seg-btn" data-accent-pick="amber"><span class="swatch-dot" style="background:#d97706;"></span><span>ذهبي</span></button>
                <button type="button" class="seg-btn" data-accent-pick="indigo"><span class="swatch-dot" style="background:#6366f1;"></span><span>نيلي</span></button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">محرك الأبعاد الثلاثية (3D Spatial Simulation)</div>
              <div class="settings-group-desc">اختر شكل النواة ثلاثية الأبعاد ومستوى الحركة الفضائية للواجهة والشريط الجانبي.</div>
              <div class="segmented-row" id="settingsHoloPicker">
                <button type="button" class="seg-btn active" data-holo-mode="neural">نواة عصبية 3D</button>
                <button type="button" class="seg-btn" data-holo-mode="orbit">مدار ذكي 3D</button>
                <button type="button" class="seg-btn" data-holo-mode="matrix">مصفوفة توروس 3D</button>
              </div>
              <div class="segmented-row" id="motionLevelPicker">
                <button type="button" class="seg-btn active" data-motion-pick="full">تفاعل 3D كامل</button>
                <button type="button" class="seg-btn" data-motion-pick="off">تقليل الحركة</button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">حجم الخط</div>
              <div class="segmented-row" id="fontScalePicker">
                <button type="button" class="seg-btn" data-font-pick="14px">صغير (14px)</button>
                <button type="button" class="seg-btn active" data-font-pick="15px">قياسي (15px)</button>
                <button type="button" class="seg-btn" data-font-pick="16.5px">كبير (16.5px)</button>
              </div>
            </div>
          </div>

          <!-- TAB 3: LANGUAGE & REGION -->
          <div class="settings-pane" id="setPane-language">
            <div class="settings-group">
              <div class="settings-group-title">لغة الواجهة والاتجاه (UI Language &amp; Direction)</div>
              <div class="settings-group-desc">تبديل فوري لاتجاه ونصوص الواجهة بين العربية (RTL) والإنجليزية (LTR).</div>
              <div class="segmented-row" id="uiLangPicker">
                <button type="button" class="seg-btn active" data-lang-pick="ar">العربية (RTL)</button>
                <button type="button" class="seg-btn" data-lang-pick="en">English (LTR)</button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">لغة إجابات الذكاء الاصطناعي</div>
              <div class="segmented-row" id="respLangPicker">
                <button type="button" class="seg-btn active" data-resplang-pick="auto">تلقائي حسب لغة سؤالي</button>
                <button type="button" class="seg-btn" data-resplang-pick="ar">العربية دائماً</button>
                <button type="button" class="seg-btn" data-resplang-pick="en">English Always</button>
              </div>
            </div>
          </div>

          <!-- TAB 4: INTELLIGENCE, MOA, MODELS & MEMORY -->
          <div class="settings-pane" id="setPane-intelligence">
            <div class="settings-group">
              <div class="settings-group-title">مستوى الكفاءة والذكاء التوليدي</div>
              <div class="settings-group-desc">وضع «ائتلاف النماذج MoA» يشغّل حتى 3 نماذج رائدة بالتوازي ثم يدقّق ويدمج أفضل إجابة موحّدة للتفوق في المهام الهندسية والعلمية.</div>
              <div class="segmented-row" id="settingsIntelPicker">
                <button type="button" class="seg-btn active" data-intel-pick="auto">توجيه ذكي سريع</button>
                <button type="button" class="seg-btn" data-intel-pick="deep">استدلال وتدقيق ذاتي</button>
                <button type="button" class="seg-btn" data-intel-pick="moa">ائتلاف النماذج MoA</button>
              </div>
            </div>

            <div class="settings-group">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <div class="settings-group-title">النماذج والحصص الحية</div>
                <button id="resetCooldownsBtn" class="btn-ghost-sm" type="button" style="display:none;">إعادة ضبط التهدئة</button>
              </div>
              <div id="quotaModalBody" style="display:flex; flex-direction:column; gap:10px;"></div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">الذاكرة الذاتية وحزمة العمل بدون إنترنت</div>
              <div id="brainModalBody" style="display:flex; flex-direction:column; gap:10px;"></div>
            </div>
          </div>

          <!-- TAB 5: API KEYS, BYOK VAULT, SDK & INSTALL -->
          <div class="settings-pane" id="setPane-keys">
            <div id="vaultModalBody" style="display:flex; flex-direction:column; gap:12px;"></div>

            <div class="settings-group pwa-install-trigger" id="settingsInstallGroup">
              <div class="settings-group-title">تثبيت التطبيق المستقل (Windows · Android · iPhone)</div>
              <div id="installOsBadge" style="font-size:12px; color:var(--accent); font-weight:700;"></div>
              <div class="install-tabs" id="installTabs">
                <button type="button" class="install-tab active" data-install-os="windows">Windows</button>
                <button type="button" class="install-tab" data-install-os="android">Android</button>
                <button type="button" class="install-tab" data-install-os="ios">iPhone / iPad</button>
              </div>
              <div id="installPanelBody"></div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">الربط البرمجي والعرض التقديمي</div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" id="openApiDocsSubBtn" class="btn-ghost-sm accent">عرض أمثلة OpenAI SDK &amp; cURL</button>
                <a href="/presentation" target="_blank" rel="noopener" class="btn-ghost-sm" style="text-decoration:none;">فتح العرض التقديمي التفاعلي</a>
              </div>
              <div id="apiModalBody" style="display:none; flex-direction:column; gap:10px; margin-top:8px;"></div>
            </div>
          </div>

          <!-- TAB 6: ADMIN -->
          <div class="settings-pane" id="setPane-admin">
            <div id="adminModalBody" style="display:flex; flex-direction:column; gap:12px;"></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 18-SKILL COMMAND MATRIX MODAL -->
  <div id="skillsModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:780px;">
      <div class="modal-head">
        <h3 data-i18n="navSkills">مركز المهارات التخصصية (18 مهارة)</h3>
        <button id="closeSkillsModalBtn" class="btn-ghost-sm" type="button" data-i18n="btnClose">إغلاق</button>
      </div>
      <div id="skillsModalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- PROJECT SYSTEM PROMPT MODAL -->
  <div id="sysPromptModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:520px;">
      <div class="modal-head">
        <h3>تعليمات الجلسة الخاصة</h3>
        <button id="closeSysPromptBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div class="modal-body">
        <p style="font-size:13px; color:var(--text-secondary);">خصّص سلوك المحرك داخل هذه الجلسة المعزولة فقط.</p>
        <textarea id="sysPromptTextarea" rows="5" class="field-input" style="height:auto; padding:12px;"></textarea>
        <button id="saveSysPromptBtn" type="button" class="btn-primary">حفظ التعليمات</button>
      </div>
    </div>
  </div>

  <script>
    (function () {
      const TURNSTILE_SITE_KEY = '${safeSiteKey}';
      const ALLOW_PUBLIC_SIGNUP = ${signupFlag};

      const I18N = {
        ar: {
          authLead: 'الواجهة الفضائية ثلاثية الأبعاد وائتلاف النماذج · v7.0',
          tabLogin: 'دخول حساب',
          tabRegister: 'حساب جديد',
          tabOwner: 'دخول المالك',
          lblEmail: 'البريد الإلكتروني',
          lblPassOrOwner: 'كلمة المرور أو مفتاح المالك',
          lblFullName: 'الاسم الكامل',
          lblPassMin: 'كلمة المرور (8 أحرف على الأقل)',
          lblOwnerEmail: 'البريد الإلكتروني للمالك',
          lblOwnerKey: 'مفتاح المالك الرئيسي (GATEWAY_KEY)',
          ownerHint: 'تسجيل دخول دائم محفوظ على جهازك حتى تطلب تسجيل الخروج.',
          rememberPerm: 'حفظ البريد وتسجيل دخول دائم',
          btnSignIn: 'دخول إلى المنصة',
          btnInstallApp: 'تثبيت التطبيق',
          btnInstallShort: 'تثبيت',
          btnPresentation: 'العرض التقديمي',
          newChat: 'محادثة جديدة',
          navChat: 'المحادثة الذكية',
          navImages: 'استوديو الصور',
          navArena: 'ساحة المقارنة',
          navApps: 'تطبيقاتي السحابية',
          navSkills: 'مركز المهارات',
          lblSessions: 'الجلسات المعزولة',
          phSearchSessions: 'بحث في الجلسات...',
          lblSettingsShort: 'الإعدادات',
          btnSessionPersona: 'تعليمات الجلسة',
          btnExportMd: 'تصدير',
          dropHint: 'أفلت الصورة أو الملف هنا للتحليل الفوري',
          imgOptsLbl: 'خيارات الصورة:',
          phPrompt: 'اكتب سؤالك، أو اطلب بناء تطبيق حي، أو فعّل ائتلاف النماذج MoA...',
          intelAuto: 'الذكاء: توجيه ذكي',
          intelDeep: 'الذكاء: استدلال وتدقيق عميق',
          intelMoa: 'الذكاء: ائتلاف النماذج MoA (3 نماذج)',
          modeAuto: 'المهمة: تلقائي',
          modeCode: 'بناء واستضافة تطبيق حي',
          modeImage: 'توليد صورة HD',
          modeDoc: 'وثيقة A4 / PDF',
          modeVideo: 'فيديو قصير',
          btnLiveWeb: 'ويب حي',
          btnSkillsShort: 'المهارات',
          settingsTitle: 'الإعدادات وتفضيلات الحساب',
          btnClose: 'إغلاق',
          setAccount: 'الحساب والدخول',
          setAppearance: 'المظهر و 3D',
          setLanguage: 'اللغة والمنطقة',
          setIntel: 'الذكاء والنماذج',
          setKeys: 'المفاتيح والتثبيت',
          setAdmin: 'إدارة المنصة',
          btnSaveChanges: 'حفظ التعديلات',
          lblChangePass: 'تحديث كلمة المرور',
          lblSessionActions: 'الحسابات والجلسة',
          btnSwitchAccount: 'تبديل الحساب أو إنشاء حساب',
          btnSignOut: 'تسجيل الخروج',
          lblThemeMode: 'وضع المظهر',
          lblAccentColor: 'لون الهوية الأساسي',
          filterActive: 'الحالية',
          filterDone: 'المنفّذة',
          filterAll: 'الكل',
          deckHeadline: 'نواة الذكاء الفضائية ثلاثية الأبعاد وائتلاف النماذج',
          deckSub: 'تعاون متزامن بين النماذج الرائدة (MoA)، استضافة تطبيقات سحابية فورية برابط حي، توليد صور 3D/HD، وعزل كامل للجلسات.',
          cardMoaTitle: 'ائتلاف النماذج الخارق (MoA)',
          cardMoaDesc: 'تشغيل 3 نماذج بالتوازي مع تدقيق وتحكيم علمي في إجابة واحدة',
          cardAppTitle: 'بناء واستضافة تطبيق سحابي حي',
          cardAppDesc: 'تصميم وتشغيل موقع أو أداة كاملة برابط سحابي مباشر فوراً',
          cardImgTitle: 'استوديو الصور ثلاثي الأبعاد HD',
          cardImgDesc: 'توليد شعارات وخرائط ومشاهد عبر FLUX.1 و Leonardo',
          cardSkillTitle: 'مصفوفة 18 مهارة هندسية واستراتيجية',
          cardSkillDesc: '/MOA · /ARCHITECTURE · /BLUEPRINT · /SECURITY · /SWOT',
        },
        en: {
          authLead: '3D Spatial Interface & Mixture-of-Agents Engine · v7.0',
          tabLogin: 'Sign In',
          tabRegister: 'Create Account',
          tabOwner: 'Owner Access',
          lblEmail: 'Email Address',
          lblPassOrOwner: 'Password or Owner Key',
          lblFullName: 'Display Name',
          lblPassMin: 'Password (8+ characters)',
          lblOwnerEmail: 'Owner Email',
          lblOwnerKey: 'Master Owner Key (GATEWAY_KEY)',
          ownerHint: 'Persistent sign-in saved on your device until you sign out.',
          rememberPerm: 'Remember email & stay signed in',
          btnSignIn: 'Enter Workspace',
          btnInstallApp: 'Install App',
          btnInstallShort: 'Install',
          btnPresentation: 'Presentation',
          newChat: 'New Chat',
          navChat: 'Smart Chat',
          navImages: 'Image Studio',
          navArena: 'Model Arena',
          navApps: 'Hosted Cloud Apps',
          navSkills: 'Skills Center',
          lblSessions: 'Isolated Sessions',
          phSearchSessions: 'Search sessions...',
          lblSettingsShort: 'Settings',
          btnSessionPersona: 'Session Rules',
          btnExportMd: 'Export',
          dropHint: 'Drop image or file here for instant analysis',
          imgOptsLbl: 'Image Options:',
          phPrompt: 'Ask anything, build a live cloud app, or run MoA multi-model synthesis...',
          intelAuto: 'Intel: Smart Router',
          intelDeep: 'Intel: Deep Verification',
          intelMoa: 'Intel: MoA Council (3 Models)',
          modeAuto: 'Task: Auto',
          modeCode: 'Build & Host Live App',
          modeImage: 'Generate HD Image',
          modeDoc: 'A4 / PDF Document',
          modeVideo: 'Short Video',
          btnLiveWeb: 'Live Web',
          btnSkillsShort: 'Skills',
          settingsTitle: 'Settings & Account Preferences',
          btnClose: 'Close',
          setAccount: 'Account & Sign-In',
          setAppearance: 'Appearance & 3D',
          setLanguage: 'Language & Region',
          setIntel: 'Intelligence & Models',
          setKeys: 'API Keys & Install',
          setAdmin: 'Platform Admin',
          btnSaveChanges: 'Save Changes',
          lblChangePass: 'Update Password',
          lblSessionActions: 'Accounts & Session',
          btnSwitchAccount: 'Switch or Create Account',
          btnSignOut: 'Sign Out',
          lblThemeMode: 'Theme Mode',
          lblAccentColor: 'Solid Brand Accent',
          filterActive: 'Active',
          filterDone: 'Done',
          filterAll: 'All',
          deckHeadline: '3D Spatial Intelligence & Mixture-of-Agents',
          deckSub: 'Parallel multi-model verification (MoA), instant live cloud app hosting (/app/:id), FLUX HD studio, and isolated sessions.',
          cardMoaTitle: 'Mixture-of-Agents Council (MoA)',
          cardMoaDesc: 'Run 3 frontier models in parallel with cross-verified synthesis',
          cardAppTitle: 'Build & Host Live Cloud App',
          cardAppDesc: 'Generate and deploy a full interactive web app at a live URL',
          cardImgTitle: '3D & HD Image Studio',
          cardImgDesc: 'Create renders, maps, and brand logos via FLUX.1 & Leonardo',
          cardSkillTitle: '18 Engineering & Strategy Skills',
          cardSkillDesc: '/MOA · /ARCHITECTURE · /BLUEPRINT · /SECURITY · /SWOT',
        },
      };

      const state = {
        user: null,
        todayUsage: null,
        hasByok: false,
        authTab: 'login',
        turnstileToken: '',
        turnstileWidgetId: null,
        workspaceView: 'chat',
        settingsTab: 'account',
        uiLang: 'ar',
        responseLang: 'auto',
        themePref: 'dark',
        accentPref: 'emerald',
        motionPref: 'full',
        fontScale: '15px',
        sidebarCollapsed: false,
        sidebarFocusIdx: 0,
        intelligenceMode: 'auto',
        personaId: 'general',
        webSearch: false,
        studioStyle: 'auto',
        studioRatio: '1:1',
        studioGallery: [],
        studioActiveImage: null,
        arenaDeep: false,
        projects: [],
        hostedApps: [],
        activeProjectId: null,
        sessionFilter: 'active',
        projectSearchQuery: '',
        pendingImageDataUrl: null,
        pendingFile: null,
        messages: [],
        status: null,
        routingMode: 'auto',
        selectedModel: 'auto',
        taskMode: 'auto',
        holoMode: 'neural',
        sending: false,
        currentArtifact: null,
        recognition: null,
        isRecording: false,
        deferredPwaPrompt: null,
        installOsTab: 'windows',
      };

      const $ = (id) => document.getElementById(id);
      const loginOverlay = $('loginOverlay');
      const authForm = $('authForm');
      const loginErr = $('loginErr');
      const authSubmitBtn = $('authSubmitBtn');
      const projectsList = $('projectsList');
      const messagesContainer = $('messagesContainer');
      const messagesScroll = $('messagesScroll');
      const promptInput = $('promptInput');
      const sendBtn = $('sendBtn');
      const micBtn = $('micBtn');
      const artifactDrawer = $('artifactDrawer');
      const drawerBody = $('drawerBody');
      const artifactIframe = $('artifactIframe');
      const artifactCodePre = $('artifactCodePre');
      const drawerTitle = $('drawerTitle');

      function readPref(k) {
        try { return window.localStorage.getItem(k) || ''; } catch { return ''; }
      }
      function writePref(k, v) {
        try {
          if (v !== '' && v !== null && v !== undefined) window.localStorage.setItem(k, String(v));
          else window.localStorage.removeItem(k);
        } catch {}
      }
      function tStr(key) {
        const pack = I18N[state.uiLang] || I18N.ar;
        return pack[key] || I18N.ar[key] || key;
      }

      // Theme, Accent, Font, Motion & Language Preferences
      function resolveEffectiveTheme(pref) {
        if (pref === 'system') {
          return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        }
        return pref === 'light' ? 'light' : 'dark';
      }

      function applyAppearancePrefs() {
        const effTheme = resolveEffectiveTheme(state.themePref);
        document.documentElement.setAttribute('data-theme', effTheme);
        document.documentElement.setAttribute('data-accent', state.accentPref);
        document.documentElement.style.setProperty('--font-size-base', state.fontScale);
        document.body.classList.toggle('motion-off', state.motionPref === 'off');
        document.body.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
        const meta = $('metaThemeColor');
        if (meta) meta.setAttribute('content', effTheme === 'light' ? '#f6f9f8' : '#070d0c');

        document.querySelectorAll('[data-theme-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-theme-pick') === state.themePref);
        });
        document.querySelectorAll('[data-accent-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-accent-pick') === state.accentPref);
        });
        document.querySelectorAll('[data-motion-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-motion-pick') === state.motionPref);
        });
        document.querySelectorAll('[data-font-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-font-pick') === state.fontScale);
        });
      }

      function applyLanguage(lang) {
        state.uiLang = lang === 'en' ? 'en' : 'ar';
        writePref('fag_ui_lang', state.uiLang);
        document.documentElement.lang = state.uiLang;
        document.documentElement.dir = state.uiLang === 'en' ? 'ltr' : 'rtl';
        document.querySelectorAll('[data-i18n]').forEach((el) => {
          const k = el.getAttribute('data-i18n');
          if (k) el.textContent = tStr(k);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
          const k = el.getAttribute('data-i18n-placeholder');
          if (k) el.setAttribute('placeholder', tStr(k));
        });
        document.querySelectorAll('[data-lang-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-lang-pick') === state.uiLang);
        });
        document.querySelectorAll('[data-resplang-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-resplang-pick') === state.responseLang);
        });
        updateActiveViewHeader();
        syncSessionFilterButtons();
        if (!state.messages.length) renderMessages();
      }

      function setIntelligenceMode(mode) {
        state.intelligenceMode = ['auto', 'deep', 'moa'].includes(mode) ? mode : 'auto';
        writePref('fag_intel_mode', state.intelligenceMode);
        const sel = $('intelModeSelect');
        if (sel) {
          sel.value = state.intelligenceMode;
          sel.classList.toggle('intel-moa', state.intelligenceMode === 'moa');
        }
        document.querySelectorAll('[data-intel-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-intel-pick') === state.intelligenceMode);
        });
        renderStatusUI();
      }

      // Hydrate saved UI preferences
      state.themePref = readPref('fag_theme_pref') || 'dark';
      state.accentPref = readPref('fag_accent_pref') || 'emerald';
      state.motionPref = readPref('fag_motion_pref') || 'full';
      state.fontScale = readPref('fag_font_scale') || '15px';
      state.uiLang = readPref('fag_ui_lang') === 'en' ? 'en' : 'ar';
      state.responseLang = readPref('fag_resp_lang') || 'auto';
      state.sidebarCollapsed = readPref('fag_sb_collapsed') === '1';
      state.holoMode = readPref('fag_holo_mode') || 'neural';
      applyAppearancePrefs();
      setIntelligenceMode(readPref('fag_intel_mode') || 'auto');

      $('collapseSidebarBtn')?.addEventListener('click', () => {
        state.sidebarCollapsed = !state.sidebarCollapsed;
        writePref('fag_sb_collapsed', state.sidebarCollapsed ? '1' : '');
        applyAppearancePrefs();
      });

      // PWA Registration & Auto-Hide Install Trigger When Installed
      const PWA_INSTALLED_KEY = 'fag_pwa_installed';
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      }

      function detectPlatformOs() {
        const ua = navigator.userAgent || '';
        if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
        if (/Android/i.test(ua)) return 'android';
        return 'windows';
      }

      function isStandaloneInstalled() {
        const qs = new URLSearchParams(window.location.search);
        if (qs.get('source') === 'pwa') {
          writePref(PWA_INSTALLED_KEY, '1');
          return true;
        }
        const mediaInstalled =
          window.matchMedia('(display-mode: standalone)').matches ||
          window.matchMedia('(display-mode: fullscreen)').matches ||
          window.matchMedia('(display-mode: window-controls-overlay)').matches ||
          window.navigator.standalone === true ||
          (document.referrer || '').startsWith('android-app://');
        if (mediaInstalled) {
          writePref(PWA_INSTALLED_KEY, '1');
          return true;
        }
        return readPref(PWA_INSTALLED_KEY) === '1';
      }

      function syncInstallButtonsVisibility() {
        const installed = isStandaloneInstalled();
        document.body.classList.toggle('pwa-installed', installed);
        document.querySelectorAll('.pwa-install-trigger').forEach((el) => {
          el.style.display = installed ? 'none' : '';
        });
      }
      syncInstallButtonsVisibility();
      try {
        window.matchMedia('(display-mode: standalone)').addEventListener('change', syncInstallButtonsVisibility);
      } catch {}
      window.addEventListener('appinstalled', () => {
        writePref(PWA_INSTALLED_KEY, '1');
        state.deferredPwaPrompt = null;
        syncInstallButtonsVisibility();
      });

      function renderInstallPanel(os) {
        state.installOsTab = os;
        document.querySelectorAll('#installTabs .install-tab').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-install-os') === os);
        });
        const detected = detectPlatformOs();
        const osLabel = detected === 'ios' ? 'iPhone / iPad' : detected === 'android' ? 'Android' : 'Windows / Desktop';
        const badge = $('installOsBadge');
        if (badge) badge.textContent = isStandaloneInstalled() ? 'التطبيق مثبّت ويعمل بنافذة مستقلة' : 'النظام المكتشف: ' + osLabel;

        const body = $('installPanelBody');
        if (!body) return;
        const hasNativePrompt = Boolean(state.deferredPwaPrompt);

        if (os === 'windows') {
          body.innerHTML =
            (hasNativePrompt ? '<button type="button" id="triggerNativeInstallBtn" class="btn-primary" style="margin-top:8px;">تثبيت فوري كتطبيق Windows</button>' : '') +
            '<a href="/install/windows.bat" download="Install-FreeAI-Gateway-Windows.bat" class="btn-ghost-sm accent" style="margin-top:8px; width:100%; height:38px; text-decoration:none;">تحميل مثبّت سطح المكتب لويندوز 10/11 (.bat)</a>' +
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div>حمّل ملف <code>Install-FreeAI-Gateway-Windows.bat</code> وشغّله لإنشاء اختصار سطح المكتب وقائمة ابدأ تلقائياً.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div>أو اضغط أيقونة التثبيت في شريط عنوان Edge أو Chrome.</div></div>' +
            '</div>';
        } else if (os === 'android') {
          body.innerHTML =
            (hasNativePrompt ? '<button type="button" id="triggerNativeInstallBtn" class="btn-primary" style="margin-top:8px;">تثبيت فوري كتطبيق Android</button>' : '') +
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div>افتح الرابط في متصفح <strong>Google Chrome</strong>.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div>من قائمة المتصفح العلوية اختر <strong>تثبيت التطبيق (Install app)</strong>.</div></div>' +
            '</div>';
        } else {
          body.innerHTML =
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div>افتح الرابط في متصفح <strong>Safari</strong> على iPhone أو iPad.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div>اضغط زر <strong>المشاركة (Share)</strong> ثم اختر <strong>إضافة إلى الشاشة الرئيسية</strong>.</div></div>' +
            '</div>';
        }

        $('triggerNativeInstallBtn')?.addEventListener('click', async () => {
          if (!state.deferredPwaPrompt) return;
          state.deferredPwaPrompt.prompt();
          const choice = await state.deferredPwaPrompt.userChoice;
          state.deferredPwaPrompt = null;
          if (choice && choice.outcome === 'accepted') {
            writePref(PWA_INSTALLED_KEY, '1');
            syncInstallButtonsVisibility();
          } else {
            renderInstallPanel(state.installOsTab);
          }
        });
      }

      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        state.deferredPwaPrompt = e;
        if (readPref(PWA_INSTALLED_KEY) === '1' && !window.matchMedia('(display-mode: standalone)').matches) {
          writePref(PWA_INSTALLED_KEY, '');
          syncInstallButtonsVisibility();
        }
      });

      $('installPwaBtn')?.addEventListener('click', () => openSettingsModal('keys'));
      $('loginInstallBtn')?.addEventListener('click', () => {
        openSettingsModal('keys');
      });
      $('installTabs')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-install-os]');
        if (btn) renderInstallPanel(btn.getAttribute('data-install-os'));
      });

      // Turnstile
      function initTurnstileWidget() {
        if (!TURNSTILE_SITE_KEY || state.turnstileWidgetId !== null) return;
        const box = $('turnstileBox');
        if (!box) return;
        if (window.turnstile && typeof window.turnstile.render === 'function') {
          state.turnstileWidgetId = window.turnstile.render(box, {
            sitekey: TURNSTILE_SITE_KEY,
            theme: 'dark',
            callback: (token) => { state.turnstileToken = token || ''; },
            'expired-callback': () => { state.turnstileToken = ''; },
          });
        } else {
          setTimeout(initTurnstileWidget, 400);
        }
      }
      function resetTurnstileWidget() {
        state.turnstileToken = '';
        if (state.turnstileWidgetId !== null && window.turnstile && typeof window.turnstile.reset === 'function') {
          try { window.turnstile.reset(state.turnstileWidgetId); } catch {}
        }
      }
      if (TURNSTILE_SITE_KEY) initTurnstileWidget();

      // Permanent Session & Authenticated API Client
      const SAVED_EMAIL_KEY = 'fag_saved_email';
      const SAVED_TAB_KEY = 'fag_saved_auth_tab';
      const SESSION_RECOVERY_KEY = 'fag_session_recovery_v6';
      const CACHED_USER_KEY = 'fag_auth_profile_v6';

      function getAuthHeaders(extra = {}) {
        const headers = { ...extra };
        const recTok = readPref(SESSION_RECOVERY_KEY);
        if (recTok && recTok.startsWith('fag_s1.') && !headers['X-Session-Token']) {
          headers['X-Session-Token'] = recTok;
        }
        return headers;
      }

      async function apiFetch(path, options = {}) {
        const headers = getAuthHeaders(options.headers || {});
        if (options.body && typeof options.body === 'string' && !headers['Content-Type']) {
          headers['Content-Type'] = 'application/json';
        }
        const res = await fetch(path, { ...options, headers, credentials: 'same-origin' });
        const contentType = res.headers.get('Content-Type') || '';
        const data = contentType.includes('application/json') ? await res.json() : await res.text();
        if (!res.ok) {
          const msg = data?.error?.message || (typeof data === 'string' ? data : 'Request failed');
          const err = new Error(msg);
          err.status = res.status;
          throw err;
        }
        return data;
      }

      if (!ALLOW_PUBLIC_SIGNUP && $('registerTabBtn')) {
        $('registerTabBtn').style.display = 'none';
      }

      function hydrateSavedLoginPrefs() {
        const savedEmail = readPref(SAVED_EMAIL_KEY);
        if (savedEmail) {
          if ($('loginEmail') && !$('loginEmail').value) $('loginEmail').value = savedEmail;
          if ($('ownerEmail') && !$('ownerEmail').value) $('ownerEmail').value = savedEmail;
        }
        const savedTab = readPref(SAVED_TAB_KEY);
        if (savedTab === 'owner' || savedTab === 'login') setAuthTab(savedTab);
      }

      function setAuthTab(tab) {
        state.authTab = tab;
        loginErr.textContent = '';
        document.querySelectorAll('#authTabs .auth-tab').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-auth-tab') === tab);
        });
        $('authFieldsLogin').style.display = tab === 'login' ? 'block' : 'none';
        $('authFieldsRegister').style.display = tab === 'register' ? 'block' : 'none';
        $('authFieldsOwner').style.display = tab === 'owner' ? 'block' : 'none';
        authSubmitBtn.textContent = tab === 'register'
          ? (state.uiLang === 'en' ? 'Create Account & Enter' : 'إنشاء حساب جديد والدخول')
          : tab === 'owner'
          ? (state.uiLang === 'en' ? 'Owner Sign In' : 'دخول المالك (Admin)')
          : tStr('btnSignIn');
      }

      $('authTabs').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-auth-tab]');
        if (btn) setAuthTab(btn.getAttribute('data-auth-tab'));
      });

      authForm.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('[data-toggle-vis]');
        if (!toggleBtn) return;
        const input = $(toggleBtn.getAttribute('data-toggle-vis'));
        if (input) input.type = input.type === 'password' ? 'text' : 'password';
      });

      $('closeLoginOverlayBtn')?.addEventListener('click', () => {
        if (state.user) loginOverlay.classList.add('hidden');
      });

      function cleanInputSecret(val) {
        return String(val || '').replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069\\uFEFF\\r\\n]/g, '').trim();
      }

      function persistVerifiedSession(authData, rememberMe = true) {
        if (rememberMe && authData?.user) {
          writePref(CACHED_USER_KEY, JSON.stringify(authData.user));
          if (authData.sessionRecoveryToken && authData.sessionRecoveryToken.startsWith('fag_s1.')) {
            writePref(SESSION_RECOVERY_KEY, authData.sessionRecoveryToken);
          }
        } else if (!rememberMe) {
          writePref(CACHED_USER_KEY, '');
          writePref(SESSION_RECOVERY_KEY, '');
        }
      }

      function clearPersistedSession() {
        writePref(CACHED_USER_KEY, '');
        writePref(SESSION_RECOVERY_KEY, '');
      }

      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        loginErr.textContent = '';
        const rememberMe = Boolean($('rememberLoginCheck')?.checked);
        let payload = {};
        let endpoint = '/api/auth/login';
        let emailToRemember = '';

        if (state.authTab === 'register') {
          endpoint = '/api/auth/register';
          const regEmail = cleanInputSecret($('regEmail').value).toLowerCase();
          const regPassword = $('regPassword').value || '';
          if (!regEmail || !regEmail.includes('@')) {
            loginErr.textContent = 'يرجى إدخال بريد إلكتروني صحيح.';
            return;
          }
          if (regPassword.length < 8) {
            loginErr.textContent = 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.';
            return;
          }
          emailToRemember = regEmail;
          payload = {
            displayName: $('regName').value.trim(),
            email: regEmail,
            password: regPassword,
            rememberMe,
            turnstileToken: state.turnstileToken || undefined,
          };
        } else if (state.authTab === 'owner') {
          const ownerKey = cleanInputSecret($('ownerGatewayKey').value);
          const ownerEmail = cleanInputSecret($('ownerEmail')?.value || '').toLowerCase();
          if (!ownerKey) {
            loginErr.textContent = 'يرجى إدخال مفتاح المالك الرئيسي.';
            return;
          }
          emailToRemember = ownerEmail;
          payload = { gatewayKey: ownerKey, email: ownerEmail || undefined, rememberMe };
        } else {
          const loginEmail = cleanInputSecret($('loginEmail').value).toLowerCase();
          const loginPassword = $('loginPassword').value || '';
          if (!loginPassword) {
            loginErr.textContent = 'يرجى إدخال كلمة المرور أو مفتاح المالك.';
            return;
          }
          if (!loginEmail && !cleanInputSecret(loginPassword).startsWith('fag_')) {
            loginErr.textContent = 'يرجى إدخال البريد الإلكتروني.';
            return;
          }
          emailToRemember = loginEmail;
          payload = {
            email: loginEmail,
            password: loginPassword,
            rememberMe,
            turnstileToken: state.turnstileToken || undefined,
          };
        }

        authSubmitBtn.disabled = true;
        try {
          const authData = await apiFetch(endpoint, { method: 'POST', body: JSON.stringify(payload) });
          if (rememberMe) {
            if (emailToRemember) writePref(SAVED_EMAIL_KEY, emailToRemember);
            else if (authData?.user?.email && !authData.user.email.endsWith('.local')) writePref(SAVED_EMAIL_KEY, authData.user.email);
            writePref(SAVED_TAB_KEY, state.authTab === 'register' ? 'login' : state.authTab);
          } else {
            writePref(SAVED_EMAIL_KEY, '');
          }
          persistVerifiedSession(authData, rememberMe);
          await bootStudio(authData);
          loginOverlay.classList.add('hidden');
          $('settingsModal')?.classList.remove('open');
        } catch (err) {
          loginErr.textContent = err.message || 'تعذر تسجيل الدخول.';
          resetTurnstileWidget();
        } finally {
          authSubmitBtn.disabled = false;
        }
      });

      $('logoutBtn').addEventListener('click', async () => {
        await apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
        clearPersistedSession();
        state.user = null;
        state.projects = [];
        state.messages = [];
        state.activeProjectId = null;
        $('settingsModal').classList.remove('open');
        $('closeLoginOverlayBtn').style.display = 'none';
        resetTurnstileWidget();
        hydrateSavedLoginPrefs();
        loginOverlay.classList.remove('hidden');
      });

      $('switchAccountBtn')?.addEventListener('click', () => {
        $('settingsModal').classList.remove('open');
        if ($('closeLoginOverlayBtn')) $('closeLoginOverlayBtn').style.display = state.user ? 'inline-flex' : 'none';
        loginOverlay.classList.remove('hidden');
      });

      function localCacheKey() {
        return 'fag_local_cache_v6:' + (state.user?.id || 'anon');
      }
      function saveLocalHistoryBackup() {
        if (!state.user) return;
        try {
          const raw = window.localStorage.getItem(localCacheKey());
          const store = raw ? JSON.parse(raw) : { projects: [], messagesByProject: {} };
          if (state.projects.length) store.projects = state.projects.slice(0, 50);
          if (state.activeProjectId && state.messages.length) {
            store.messagesByProject[state.activeProjectId] = state.messages.slice(-60).map((m) => ({
              ...m,
              mediaMeta: m.mediaMeta?.imageDataUrl && m.mediaMeta.imageDataUrl.length > 180000
                ? { ...m.mediaMeta, imageDataUrl: '' }
                : m.mediaMeta,
            }));
          }
          window.localStorage.setItem(localCacheKey(), JSON.stringify(store));
        } catch {}
      }
      function readLocalHistoryBackup() {
        if (!state.user) return { projects: [], messagesByProject: {} };
        try {
          const raw =
            window.localStorage.getItem(localCacheKey()) ||
            window.localStorage.getItem('fag_local_cache_v3:' + (state.user?.id || 'anon'));
          return raw ? JSON.parse(raw) : { projects: [], messagesByProject: {} };
        } catch {
          return { projects: [], messagesByProject: {} };
        }
      }

      function applyUserToHeaderUI(user) {
        if (!user) return;
        state.user = user;
        const disp = user.displayName || user.email || 'User';
        $('sidebarUserName').textContent = disp;
        $('sidebarUserName').title = user.email || disp;
        $('sidebarAvatar').textContent = String(disp).trim().charAt(0).toUpperCase() || 'U';
        const roleTxt = user.role === 'admin' ? 'ADMIN' : state.hasByok ? 'BYOK' : 'USER';
        $('sidebarUserRole').textContent = roleTxt;
        const isAdmin = user.role === 'admin';
        if ($('settingsAdminTabBtn')) $('settingsAdminTabBtn').style.display = isAdmin ? 'flex' : 'none';
        if ($('resetCooldownsBtn')) $('resetCooldownsBtn').style.display = isAdmin ? 'inline-flex' : 'none';
        if ($('setAccHeadline')) $('setAccHeadline').textContent = disp;
        if ($('setAccSubline')) $('setAccSubline').textContent = user.email || '';
        if ($('setAccRoleBadge')) $('setAccRoleBadge').textContent = roleTxt;
        if ($('profNameInput')) $('profNameInput').value = user.displayName || '';
        if ($('profEmailInput')) $('profEmailInput').value = user.email && !user.email.endsWith('.local') ? user.email : '';
        if ($('passwordChangeGroup')) $('passwordChangeGroup').style.display = user.id === 'owner-admin' ? 'none' : 'flex';
      }

      // Unified Settings Hub Controller
      function openSettingsModal(tab = 'account') {
        closeMobileSidebar();
        setSettingsTab(tab);
        $('settingsModal').classList.add('open');
        if (tab === 'intelligence') {
          loadStatus();
          renderBrainModal();
        } else if (tab === 'keys') {
          loadVaultIntoSettings();
          renderInstallPanel(detectPlatformOs());
        } else if (tab === 'admin' && state.user?.role === 'admin') {
          loadAdminIntoSettings();
        }
      }

      function setSettingsTab(tab) {
        state.settingsTab = tab;
        document.querySelectorAll('#settingsRail .settings-tab-btn').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-set-tab') === tab);
        });
        document.querySelectorAll('.settings-pane').forEach((p) => {
          p.classList.toggle('active', p.id === 'setPane-' + tab);
        });
        if (tab === 'intelligence') {
          renderQuotaModal();
          renderBrainModal();
        } else if (tab === 'keys') {
          loadVaultIntoSettings();
          renderInstallPanel(detectPlatformOs());
        } else if (tab === 'admin' && state.user?.role === 'admin') {
          loadAdminIntoSettings();
        }
      }

      $('openSettingsBtn')?.addEventListener('click', () => openSettingsModal('account'));
      $('sidebarAccountBtn')?.addEventListener('click', () => openSettingsModal('account'));
      $('openQuotaModalBtn')?.addEventListener('click', () => openSettingsModal('intelligence'));
      $('closeSettingsModalBtn')?.addEventListener('click', () => $('settingsModal').classList.remove('open'));
      $('settingsModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'settingsModal') $('settingsModal').classList.remove('open');
      });
      $('settingsRail')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-set-tab]');
        if (btn) setSettingsTab(btn.getAttribute('data-set-tab'));
      });

      // Account Profile & Password Updates inside Settings
      $('saveProfileBtn')?.addEventListener('click', async () => {
        const msg = $('profSaveMsg');
        msg.style.color = 'var(--text-secondary)';
        msg.textContent = 'جاري الحفظ...';
        try {
          const res = await apiFetch('/api/user/profile', {
            method: 'PATCH',
            body: JSON.stringify({
              displayName: $('profNameInput').value.trim(),
              email: $('profEmailInput').value.trim() || undefined,
            }),
          });
          if (res?.user) {
            persistVerifiedSession(res, true);
            applyUserToHeaderUI(res.user);
            if (res.user.email && !res.user.email.endsWith('.local')) {
              writePref(SAVED_EMAIL_KEY, res.user.email);
            }
          }
          msg.style.color = 'var(--success)';
          msg.textContent = 'تم تحديث بيانات الحساب بنجاح.';
        } catch (err) {
          msg.style.color = 'var(--danger)';
          msg.textContent = err.message || 'تعذر تحديث البيانات.';
        }
      });

      $('savePasswordBtn')?.addEventListener('click', async () => {
        const msg = $('passSaveMsg');
        msg.style.color = 'var(--text-secondary)';
        msg.textContent = 'جاري التحديث...';
        try {
          await apiFetch('/api/user/password', {
            method: 'POST',
            body: JSON.stringify({
              currentPassword: $('curPassInput').value,
              newPassword: $('newPassInput').value,
            }),
          });
          $('curPassInput').value = '';
          $('newPassInput').value = '';
          msg.style.color = 'var(--success)';
          msg.textContent = 'تم تغيير كلمة المرور بنجاح.';
        } catch (err) {
          msg.style.color = 'var(--danger)';
          msg.textContent = err.message || 'تعذر تغيير كلمة المرور.';
        }
      });

      // Appearance, 3D, and Language Controls inside Settings
      $('themeModePicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-theme-pick]')?.getAttribute('data-theme-pick');
        if (!v) return;
        state.themePref = v;
        writePref('fag_theme_pref', v);
        applyAppearancePrefs();
      });
      $('accentColorPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-accent-pick]')?.getAttribute('data-accent-pick');
        if (!v) return;
        state.accentPref = v;
        writePref('fag_accent_pref', v);
        applyAppearancePrefs();
      });
      $('motionLevelPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-motion-pick]')?.getAttribute('data-motion-pick');
        if (!v) return;
        state.motionPref = v;
        writePref('fag_motion_pref', v);
        applyAppearancePrefs();
      });
      $('fontScalePicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-font-pick]')?.getAttribute('data-font-pick');
        if (!v) return;
        state.fontScale = v;
        writePref('fag_font_scale', v);
        applyAppearancePrefs();
      });
      $('uiLangPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-lang-pick]')?.getAttribute('data-lang-pick');
        if (v) applyLanguage(v);
      });
      $('respLangPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-resplang-pick]')?.getAttribute('data-resplang-pick');
        if (!v) return;
        state.responseLang = v;
        writePref('fag_resp_lang', v);
        applyLanguage(state.uiLang);
      });
      $('settingsIntelPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-intel-pick]')?.getAttribute('data-intel-pick');
        if (v) setIntelligenceMode(v);
      });

      // Boot & Data Loading
      async function init() {
        applyLanguage(state.uiLang);
        syncInstallButtonsVisibility();
        hydrateSavedLoginPrefs();
        mountSidebar3DSpine();

        const qs = new URLSearchParams(window.location.search);
        const qsMode = qs.get('mode');
        if (qsMode && ['auto', 'code', 'document', 'image', 'video'].includes(qsMode)) setTaskMode(qsMode);
        const qsView = qs.get('view');
        if (qsView && ['chat', 'imageStudio', 'arena', 'apps'].includes(qsView)) switchWorkspace(qsView);

        let cachedUser = null;
        try {
          const rawUser = readPref(CACHED_USER_KEY);
          if (rawUser) cachedUser = JSON.parse(rawUser);
        } catch {}

        if (cachedUser && cachedUser.id) {
          applyUserToHeaderUI(cachedUser);
          const local = readLocalHistoryBackup();
          if (Array.isArray(local.projects) && local.projects.length) state.projects = local.projects;
          renderProjectsList();
          renderSessionTabsBar();
          renderMessages();
          loginOverlay.classList.add('hidden');
        }

        try {
          const me = await apiFetch('/api/auth/me');
          if (me?.sessionRecoveryToken) persistVerifiedSession(me, true);
          else if (me?.user && cachedUser) writePref(CACHED_USER_KEY, JSON.stringify(me.user));
          await bootStudio(me);
          loginOverlay.classList.add('hidden');
        } catch (err) {
          if (err && (err.status === 401 || err.status === 403)) {
            clearPersistedSession();
            state.user = null;
            loginOverlay.classList.remove('hidden');
          } else if (!cachedUser) {
            loginOverlay.classList.remove('hidden');
          }
        }
      }

      async function bootStudio(initialData = null) {
        const me = initialData && initialData.user ? initialData : await apiFetch('/api/auth/me');
        state.todayUsage = me.todayUsage || state.todayUsage;
        state.hasByok = Boolean(me.hasByok);
        applyUserToHeaderUI(me.user);
        await Promise.all([loadStatus(), loadProjects(), loadHostedApps()]);
        renderSessionTabsBar();
        renderMessages();
      }

      async function loadStatus() {
        try {
          state.status = await apiFetch('/api/status');
          state.hasByok = Boolean(state.status.hasByok);
          state.todayUsage = state.status.userUsage || state.todayUsage;
          renderStatusUI();
        } catch {}
      }

      async function loadHostedApps() {
        try {
          const data = await apiFetch('/api/apps');
          state.hostedApps = data.apps || [];
          if ($('hostedAppsCountBadge')) $('hostedAppsCountBadge').textContent = String(state.hostedApps.length);
          renderHostedAppsView();
        } catch {}
      }

      function renderHostedAppsView() {
        const grid = $('hostedAppsGrid');
        if (!grid) return;
        if (!state.hostedApps.length) {
          grid.innerHTML =
            '<div class="panel-box" style="grid-column: 1 / -1; text-align:center; padding:32px;">' +
              '<div style="font-size:15px; font-weight:700; margin-bottom:4px;">لا توجد تطبيقات سحابية منشورة بعد</div>' +
              '<div style="font-size:13px; color:var(--text-secondary);">اطلب في المحادثة تصميم أي موقع أو لوحة تحكم أو حاسبة ليتم استضافته هنا تلقائياً برابط حي.</div>' +
            '</div>';
          return;
        }
        grid.innerHTML = state.hostedApps.map((app) => {
          const liveHref = window.location.origin + '/app/' + encodeURIComponent(app.id);
          return '<div class="hosted-app-tile">' +
            '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">' +
              '<strong style="font-size:14px;">' + escapeHtml(app.title || 'تطبيق سحابي') + '</strong>' +
              '<span class="live-cloud-pill">LIVE</span>' +
            '</div>' +
            '<div style="font-family:var(--font-mono); font-size:11.5px; color:var(--text-muted); direction:ltr; text-align:left; overflow:hidden; text-overflow:ellipsis;">/app/' + escapeHtml(app.id) + '</div>' +
            '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">' +
              '<a class="btn-open-artifact" href="' + escapeAttr(liveHref) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">فتح التطبيق</a>' +
              '<button type="button" class="btn-ghost-sm" data-copy-text="' + escapeAttr(liveHref) + '">نسخ الرابط</button>' +
              '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-del-hosted-app="' + escapeAttr(app.id) + '">حذف</button>' +
            '</div>' +
          '</div>';
        }).join('');
      }

      $('hostedAppsGrid')?.addEventListener('click', async (e) => {
        const delId = e.target.closest('[data-del-hosted-app]')?.getAttribute('data-del-hosted-app');
        if (!delId) return;
        if (!confirm('حذف هذا التطبيق المستضاف؟')) return;
        await apiFetch('/api/apps/' + encodeURIComponent(delId), { method: 'DELETE' }).catch(() => {});
        await loadHostedApps();
      });
      $('buildNewAppCtaBtn')?.addEventListener('click', () => {
        startNewIsolatedChat();
        setTaskMode('code');
        promptInput.focus();
      });

      // Isolated Sessions & Projects
      async function loadProjects() {
        try {
          const data = await apiFetch('/api/projects');
          const serverProjects = (data.projects || []).map((p) => ({
            ...p,
            session_status: p.session_status === 'done' ? 'done' : 'active',
          }));
          const local = readLocalHistoryBackup();
          const map = new Map();
          if (!state.status?.bindings?.db) {
            for (const p of local.projects || []) {
              map.set(p.id, { ...p, session_status: p.session_status === 'done' ? 'done' : 'active' });
            }
          }
          for (const p of serverProjects) {
            const localCopy = (local.projects || []).find((lp) => lp.id === p.id);
            map.set(p.id, {
              ...p,
              session_status: p.session_status || localCopy?.session_status || 'active',
            });
          }
          state.projects = Array.from(map.values()).sort((a, b) => (b.updated_at || 0) - (a.updated_at || 0));
          renderProjectsList();
          renderSessionTabsBar();
          updateProjectToolbar();
          saveLocalHistoryBackup();
        } catch {
          const local = readLocalHistoryBackup();
          if (local.projects?.length) {
            state.projects = local.projects;
            renderProjectsList();
            renderSessionTabsBar();
          }
        }
      }

      function updateProjectToolbar() {
        const hasActive = Boolean(state.activeProjectId) && state.workspaceView === 'chat';
        $('projectSysPromptBtn').style.display = hasActive ? 'inline-flex' : 'none';
        $('exportProjectMdBtn').style.display = hasActive ? 'inline-flex' : 'none';
        updateActiveViewHeader();
      }

      function updateActiveViewHeader() {
        const titleEl = $('activeViewTitle');
        if (!titleEl) return;
        if (state.workspaceView === 'imageStudio') {
          titleEl.textContent = tStr('navImages');
        } else if (state.workspaceView === 'arena') {
          titleEl.textContent = tStr('navArena');
        } else if (state.workspaceView === 'apps') {
          titleEl.textContent = tStr('navApps');
        } else {
          const proj = state.activeProjectId ? state.projects.find((p) => p.id === state.activeProjectId) : null;
          titleEl.textContent = proj?.title || tStr('navChat');
        }
      }

      async function selectProject(projectId) {
        switchWorkspace('chat');
        state.activeProjectId = projectId;
        closeMobileSidebar();
        closeArtifactDrawer();
        renderProjectsList();
        renderSessionTabsBar();
        updateProjectToolbar();
        const local = readLocalHistoryBackup();
        try {
          const data = await apiFetch('/api/projects/' + encodeURIComponent(projectId) + '/messages');
          state.messages = data.messages || [];
          renderMessages();
          saveLocalHistoryBackup();
        } catch (err) {
          const localProj = state.projects.find((p) => p.id === projectId);
          const localMsgs = local.messagesByProject?.[projectId] || [];
          state.messages = localMsgs;
          renderMessages();
          if (err?.status === 404 && localProj) {
            apiFetch('/api/projects/restore', {
              method: 'POST',
              body: JSON.stringify({
                id: projectId,
                title: localProj.title,
                systemPrompt: localProj.system_prompt || '',
                sessionStatus: localProj.session_status || 'active',
                messages: localMsgs,
              }),
            }).catch(() => {});
          }
        }
      }

      function startNewIsolatedChat() {
        switchWorkspace('chat');
        state.activeProjectId = null;
        state.messages = [];
        closeArtifactDrawer();
        closeMobileSidebar();
        if (state.sessionFilter === 'done') {
          state.sessionFilter = 'active';
          syncSessionFilterButtons();
        }
        renderProjectsList();
        renderSessionTabsBar();
        updateProjectToolbar();
        renderMessages();
        promptInput.focus();
      }

      function syncSessionFilterButtons() {
        const activeCount = state.projects.filter((p) => p.session_status !== 'done').length;
        const doneCount = state.projects.filter((p) => p.session_status === 'done').length;
        if ($('filterActiveBtn')) $('filterActiveBtn').textContent = tStr('filterActive') + ' (' + activeCount + ')';
        if ($('filterDoneBtn')) $('filterDoneBtn').textContent = tStr('filterDone') + ' (' + doneCount + ')';
        if ($('filterAllBtn')) $('filterAllBtn').textContent = tStr('filterAll');
        document.querySelectorAll('#sessionFilterTabs .session-filter-btn').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-sess-filter') === state.sessionFilter);
        });
      }

      $('sessionFilterTabs')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-sess-filter]');
        if (!btn) return;
        state.sessionFilter = btn.getAttribute('data-sess-filter') || 'active';
        syncSessionFilterButtons();
        renderProjectsList();
      });

      async function toggleSessionDoneStatus(projectId) {
        const proj = state.projects.find((p) => p.id === projectId);
        if (!proj) return;
        const nextStatus = proj.session_status === 'done' ? 'active' : 'done';
        proj.session_status = nextStatus;
        proj.updated_at = Date.now();
        saveLocalHistoryBackup();
        renderProjectsList();
        renderSessionTabsBar();
        try {
          await apiFetch('/api/projects/' + encodeURIComponent(projectId), {
            method: 'PATCH',
            body: JSON.stringify({ sessionStatus: nextStatus }),
          });
        } catch (err) {
          if (err?.status === 404) {
            const local = readLocalHistoryBackup();
            await apiFetch('/api/projects/restore', {
              method: 'POST',
              body: JSON.stringify({
                id: projectId,
                title: proj.title,
                systemPrompt: proj.system_prompt || '',
                sessionStatus: nextStatus,
                messages: local.messagesByProject?.[projectId] || [],
              }),
            }).catch(() => {});
          }
        }
      }

      function renderSessionTabsBar() {
        const bar = $('sessionTabsBar');
        if (!bar) return;
        const activeSessions = state.projects.filter((p) => p.session_status !== 'done').slice(0, 7);
        const currentProj = state.activeProjectId ? state.projects.find((p) => p.id === state.activeProjectId) : null;
        if (currentProj && !activeSessions.some((p) => p.id === currentProj.id)) activeSessions.unshift(currentProj);

        const showStrip = activeSessions.length >= 2 || Boolean(currentProj);
        bar.classList.toggle('has-multiple', showStrip);
        if (!showStrip) {
          bar.innerHTML = '';
          return;
        }

        let html = '';
        if (currentProj) {
          const isDone = currentProj.session_status === 'done';
          html +=
            '<button type="button" class="session-tab-chip" data-toggle-done="' + escapeAttr(currentProj.id) + '">' +
              '<span>' + (isDone ? 'إعادة للحالية' : 'تمييز كمنفّذة ✓') + '</span>' +
            '</button>';
        }
        for (const p of activeSessions) {
          const isCur = p.id === state.activeProjectId;
          const isDone = p.session_status === 'done';
          html +=
            '<button type="button" class="session-tab-chip' + (isCur ? ' active' : '') + '" data-select-session="' + escapeAttr(p.id) + '">' +
              '<span class="session-dot' + (isDone ? ' done' : '') + '"></span>' +
              '<span class="t-label">' + escapeHtml(p.title) + '</span>' +
            '</button>';
        }
        bar.innerHTML = html;
      }

      $('sessionTabsBar')?.addEventListener('click', async (e) => {
        const doneId = e.target.closest('[data-toggle-done]')?.getAttribute('data-toggle-done');
        if (doneId) { await toggleSessionDoneStatus(doneId); return; }
        const selId = e.target.closest('[data-select-session]')?.getAttribute('data-select-session');
        if (selId) await selectProject(selId);
      });

      $('projectSearchInput').addEventListener('input', (e) => {
        state.projectSearchQuery = e.target.value.trim().toLowerCase();
        renderProjectsList();
      });

      function renderProjectsList() {
        syncSessionFilterButtons();
        const q = state.projectSearchQuery;
        let filtered = state.projects;
        if (state.sessionFilter === 'active') filtered = filtered.filter((p) => p.session_status !== 'done');
        else if (state.sessionFilter === 'done') filtered = filtered.filter((p) => p.session_status === 'done');
        if (q) filtered = filtered.filter((p) => String(p.title || '').toLowerCase().includes(q));

        $('projectCountLabel').textContent = String(filtered.length);
        if (!filtered.length) {
          projectsList.innerHTML = '<div style="padding:16px 8px; font-size:12px; color:var(--text-muted); text-align:center;">لا توجد جلسات في هذا القسم</div>';
          return;
        }
        projectsList.innerHTML = filtered.map((p) => {
          const active = p.id === state.activeProjectId ? ' active' : '';
          const isDone = p.session_status === 'done';
          return '<div class="project-item' + active + '" data-pid="' + escapeAttr(p.id) + '">' +
            '<span class="project-title" title="' + escapeAttr(p.title) + '">' + (isDone ? '✓ ' : '') + escapeHtml(p.title) + '</span>' +
            '<div class="project-actions">' +
              '<button type="button" class="icon-mini-btn" data-mark-status="' + escapeAttr(p.id) + '" title="' + (isDone ? 'إعادة للحالية' : 'نقل للمنفّذة') + '">' + (isDone ? '↺' : '✓') + '</button>' +
              '<button type="button" class="icon-mini-btn" data-rename="' + escapeAttr(p.id) + '" title="تسمية">✎</button>' +
              '<button type="button" class="icon-mini-btn danger" data-delete="' + escapeAttr(p.id) + '" title="حذف">✕</button>' +
            '</div>' +
          '</div>';
        }).join('');
      }

      projectsList.addEventListener('click', async (e) => {
        const statusId = e.target.closest('[data-mark-status]')?.getAttribute('data-mark-status');
        if (statusId) { e.stopPropagation(); await toggleSessionDoneStatus(statusId); return; }
        const renameId = e.target.closest('[data-rename]')?.getAttribute('data-rename');
        if (renameId) {
          e.stopPropagation();
          const proj = state.projects.find((p) => p.id === renameId);
          const nextTitle = prompt('اسم الجلسة:', proj?.title || '');
          if (nextTitle && nextTitle.trim()) {
            if (proj) { proj.title = nextTitle.trim(); saveLocalHistoryBackup(); }
            await apiFetch('/api/projects/' + encodeURIComponent(renameId), { method: 'PATCH', body: JSON.stringify({ title: nextTitle.trim() }) }).catch(() => {});
            await loadProjects();
          }
          return;
        }
        const deleteId = e.target.closest('[data-delete]')?.getAttribute('data-delete');
        if (deleteId) {
          e.stopPropagation();
          if (!confirm('حذف هذه الجلسة؟')) return;
          state.projects = state.projects.filter((p) => p.id !== deleteId);
          try {
            const raw = window.localStorage.getItem(localCacheKey());
            if (raw) {
              const store = JSON.parse(raw);
              store.projects = (store.projects || []).filter((p) => p.id !== deleteId);
              if (store.messagesByProject) delete store.messagesByProject[deleteId];
              window.localStorage.setItem(localCacheKey(), JSON.stringify(store));
            }
          } catch {}
          await apiFetch('/api/projects/' + encodeURIComponent(deleteId), { method: 'DELETE' }).catch(() => {});
          if (state.activeProjectId === deleteId) {
            state.activeProjectId = null;
            state.messages = [];
            closeArtifactDrawer();
            updateProjectToolbar();
            renderMessages();
          }
          await loadProjects();
          return;
        }
        const item = e.target.closest('[data-pid]');
        if (item) await selectProject(item.getAttribute('data-pid'));
      });

      $('newProjectBtn').addEventListener('click', startNewIsolatedChat);
      $('topNewChatBtn')?.addEventListener('click', startNewIsolatedChat);

      $('projectSysPromptBtn').addEventListener('click', () => {
        const proj = state.projects.find((p) => p.id === state.activeProjectId);
        $('sysPromptTextarea').value = proj?.system_prompt || '';
        $('sysPromptModal').classList.add('open');
      });
      $('closeSysPromptBtn').addEventListener('click', () => $('sysPromptModal').classList.remove('open'));
      $('saveSysPromptBtn').addEventListener('click', async () => {
        if (!state.activeProjectId) return;
        await apiFetch('/api/projects/' + encodeURIComponent(state.activeProjectId), {
          method: 'PATCH',
          body: JSON.stringify({ systemPrompt: $('sysPromptTextarea').value.trim() }),
        });
        $('sysPromptModal').classList.remove('open');
        await loadProjects();
      });

      $('exportProjectMdBtn').addEventListener('click', async () => {
        if (!state.activeProjectId) return;
        const res = await fetch('/api/projects/' + encodeURIComponent(state.activeProjectId) + '/export?format=md', {
          headers: getAuthHeaders(),
          credentials: 'same-origin',
        });
        if (!res.ok) return;
        const url = URL.createObjectURL(new Blob([await res.text()], { type: 'text/markdown;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'session-' + state.activeProjectId.slice(0, 8) + '.md';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      });

      // Sidebar Section Navigation
      function switchWorkspace(view) {
        state.workspaceView = view;
        document.querySelectorAll('#sidebarNav .nav-3d-item[data-view]').forEach((b) => {
          const isMatch = b.getAttribute('data-view') === view;
          b.classList.toggle('active', isMatch);
          if (isMatch) state.sidebarFocusIdx = Number(b.getAttribute('data-nav-idx') || 0);
        });
        $('viewChat').classList.toggle('active', view === 'chat');
        $('viewImageStudio').classList.toggle('active', view === 'imageStudio');
        $('viewArena').classList.toggle('active', view === 'arena');
        $('viewApps').classList.toggle('active', view === 'apps');
        if (view === 'apps') loadHostedApps();
        updateProjectToolbar();
        closeMobileSidebar();
      }

      $('sidebarNav').addEventListener('click', (e) => {
        const skillsBtn = e.target.closest('[data-open-skills]');
        if (skillsBtn) {
          state.sidebarFocusIdx = 4;
          closeMobileSidebar();
          openSkillsModal();
          return;
        }
        const navBtn = e.target.closest('[data-view]');
        if (navBtn) switchWorkspace(navBtn.getAttribute('data-view'));
      });

      $('sidebarNav').addEventListener('pointerover', (e) => {
        const item = e.target.closest('[data-nav-idx]');
        if (item) state.sidebarFocusIdx = Number(item.getAttribute('data-nav-idx') || 0);
      });

      // Composer Selectors & Toggles
      $('intelModeSelect').addEventListener('change', (e) => setIntelligenceMode(e.target.value));
      function setTaskMode(mode) {
        state.taskMode = mode;
        if ($('taskModeSelect')) $('taskModeSelect').value = mode;
        const inlineOpts = $('inlineImageOpts');
        if (inlineOpts) inlineOpts.classList.toggle('visible', mode === 'image');
      }
      $('taskModeSelect').addEventListener('change', (e) => setTaskMode(e.target.value));
      $('personaSelect').addEventListener('change', (e) => { state.personaId = e.target.value || 'general'; });
      $('webSearchToggle').addEventListener('click', () => {
        state.webSearch = !state.webSearch;
        $('webSearchToggle').classList.toggle('active', state.webSearch);
      });

      // Vision & Document Attachments
      function setPendingVisionDataUrl(dataUrl, label) {
        state.pendingImageDataUrl = dataUrl;
        $('visionPreviewImg').src = dataUrl;
        $('visionPreviewLabel').textContent = label || 'صورة جاهزة للتحليل';
        $('visionPreviewBar').classList.add('visible');
      }

      function attachVisionImageFile(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const rawUrl = String(reader.result || '');
          const img = new Image();
          img.onload = () => {
            try {
              const maxDim = 1280;
              let w = img.width, h = img.height;
              if (w > maxDim || h > maxDim) {
                const r = Math.min(maxDim / w, maxDim / h);
                w = Math.round(w * r);
                h = Math.round(h * r);
              }
              const c = document.createElement('canvas');
              c.width = w; c.height = h;
              c.getContext('2d').drawImage(img, 0, 0, w, h);
              setPendingVisionDataUrl(c.toDataURL('image/jpeg', 0.85), 'صورة (' + w + '×' + h + ')');
            } catch {
              if (/^data:image\\/(jpeg|jpg|png|webp);base64,/i.test(rawUrl)) setPendingVisionDataUrl(rawUrl, 'صورة جاهزة للتحليل');
            }
          };
          img.src = rawUrl;
        };
        reader.readAsDataURL(file);
      }

      async function attachDocumentFile(file) {
        if (!file) return;
        try {
          let content = '';
          if (file.name.toLowerCase().endsWith('.pdf')) {
            const buf = new Uint8Array(await file.arrayBuffer());
            const raw = new TextDecoder('latin1').decode(buf);
            const chunks = raw.match(/\\(([^()]{3,200})\\)/g) || [];
            content = chunks.map((c) => c.slice(1, -1)).join(' ').replace(/\\s+/g, ' ').trim();
            if (!content) content = '[ملف PDF ممسوح ضوئياً — أرفق لقطة شاشة كصورة لتحليله بصرياً]';
          } else {
            content = await file.text();
          }
          state.pendingFile = { name: file.name, content: content.slice(0, 22000) };
          $('filePreviewName').textContent = file.name + ' (' + Math.ceil(content.length / 1024) + ' KB)';
          $('filePreviewBar').classList.add('visible');
        } catch {}
      }

      $('attachImageBtn').addEventListener('click', () => $('visionFileInput').click());
      $('clearVisionBtn').addEventListener('click', () => {
        state.pendingImageDataUrl = null;
        $('visionFileInput').value = '';
        $('visionPreviewBar').classList.remove('visible');
      });
      $('visionFileInput').addEventListener('change', (e) => { if (e.target.files?.[0]) attachVisionImageFile(e.target.files[0]); });

      $('attachDocBtn').addEventListener('click', () => $('docFileInput').click());
      $('clearFileBtn').addEventListener('click', () => {
        state.pendingFile = null;
        $('docFileInput').value = '';
        $('filePreviewBar').classList.remove('visible');
      });
      $('docFileInput').addEventListener('change', (e) => { if (e.target.files?.[0]) attachDocumentFile(e.target.files[0]); });

      const dropZone = $('chatDropZone');
      if (dropZone) {
        dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
        dropZone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropZone.classList.remove('drag-over');
          const file = e.dataTransfer?.files?.[0];
          if (!file) return;
          if ((file.type || '').startsWith('image/')) attachVisionImageFile(file);
          else attachDocumentFile(file);
        });
      }
      promptInput.addEventListener('paste', (e) => {
        const items = e.clipboardData?.items || [];
        for (let i = 0; i < items.length; i++) {
          if (items[i].type && items[i].type.startsWith('image/')) {
            const blob = items[i].getAsFile();
            if (blob) { attachVisionImageFile(blob); e.preventDefault(); break; }
          }
        }
      });

      // Dedicated Image Studio
      $('studioStyleGrid').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-img-style]');
        if (!btn) return;
        state.studioStyle = btn.getAttribute('data-img-style');
        document.querySelectorAll('#studioStyleGrid .opt-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });
      $('studioRatioGrid').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-img-ratio]');
        if (!btn) return;
        state.studioRatio = btn.getAttribute('data-img-ratio');
        document.querySelectorAll('#studioRatioGrid .opt-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });

      function renderStudioStage(item) {
        state.studioActiveImage = item;
        $('studioStageArea').innerHTML =
          '<canvas id="studioOverlayCanvas" style="display:none;"></canvas>' +
          '<img id="studioRawImg" src="' + escapeAttr(item.imageUrl) + '" alt="Generated image" crossorigin="anonymous" />';
        $('studioStageControls').style.display = 'flex';
        $('studioStageMeta').textContent = (item.modelLabel || 'Image AI') + ' · ' + (item.aspectRatio || '1:1');

        const rawImg = $('studioRawImg');
        const redrawStudio = () => {
          const txt = ($('studioOverlayText')?.value || '').trim();
          const pos = $('studioOverlayPos')?.value || 'bottom';
          const canvas = $('studioOverlayCanvas');
          if (!rawImg || !canvas || !rawImg.naturalWidth) return;
          if (!txt) { canvas.style.display = 'none'; rawImg.style.display = 'block'; return; }
          const w = rawImg.naturalWidth, h = rawImg.naturalHeight;
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(rawImg, 0, 0, w, h);
          const bandH = Math.round(h * 0.22);
          let yBand = h - bandH, yText = h - Math.round(bandH * 0.44);
          if (pos === 'top') { yBand = 0; yText = Math.round(bandH * 0.56); }
          else if (pos === 'center') { yBand = Math.round((h - bandH) / 2); yText = Math.round(h / 2); }
          ctx.fillStyle = 'rgba(7, 13, 12, 0.72)';
          ctx.fillRect(0, yBand, w, bandH);
          ctx.font = '700 ' + Math.max(28, Math.round(w * 0.07)) + 'px Cairo, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
          ctx.fillStyle = '#ffffff';
          ctx.fillText(txt, w / 2, yText, w * 0.88);
          rawImg.style.display = 'none'; canvas.style.display = 'block';
        };
        if (rawImg.complete && rawImg.naturalWidth > 0) redrawStudio();
        else rawImg.addEventListener('load', redrawStudio, { once: true });
        $('studioOverlayText').oninput = redrawStudio;
        $('studioOverlayPos').onchange = redrawStudio;
      }

      function renderStudioGallery() {
        $('studioGalleryCount').textContent = String(state.studioGallery.length);
        if (!state.studioGallery.length) return;
        $('studioGalleryGrid').innerHTML = state.studioGallery.map((g, i) =>
          '<div class="gallery-thumb" data-gal-idx="' + i + '"><img src="' + escapeAttr(g.imageUrl) + '" alt="Gallery" /></div>'
        ).join('');
      }
      $('studioGalleryGrid').addEventListener('click', (e) => {
        const el = e.target.closest('[data-gal-idx]');
        if (el && state.studioGallery[Number(el.getAttribute('data-gal-idx'))]) {
          renderStudioStage(state.studioGallery[Number(el.getAttribute('data-gal-idx'))]);
        }
      });

      $('studioGenerateImgBtn').addEventListener('click', async () => {
        const prompt = $('studioImgPrompt').value.trim();
        if (!prompt) { $('studioImgErr').textContent = 'اكتب وصفاً للصورة أولاً.'; return; }
        $('studioImgErr').textContent = '';
        const btn = $('studioGenerateImgBtn');
        btn.disabled = true;
        btn.textContent = 'جاري التوليد...';
        try {
          const res = await apiFetch('/api/media/image', {
            method: 'POST',
            body: JSON.stringify({
              prompt,
              engine: $('studioImgEngine').value,
              style: state.studioStyle,
              aspectRatio: state.studioRatio,
              negativePrompt: $('studioNegPrompt').value.trim(),
            }),
          });
          if (res.overlayText && !$('studioOverlayText').value.trim()) $('studioOverlayText').value = res.overlayText;
          state.studioGallery.unshift(res);
          renderStudioStage(res);
          renderStudioGallery();
          loadStatus();
        } catch (err) {
          $('studioImgErr').textContent = err.message || 'تعذر توليد الصورة.';
        } finally {
          btn.disabled = false;
          btn.textContent = 'توليد الصورة عالية الدقة';
        }
      });

      $('studioDownloadBtn').addEventListener('click', () => {
        const canvas = $('studioOverlayCanvas');
        const img = $('studioRawImg');
        const txt = ($('studioOverlayText')?.value || '').trim();
        const a = document.createElement('a');
        a.download = 'studio-' + Date.now() + '.png';
        a.href = (txt && canvas && canvas.width > 0) ? canvas.toDataURL('image/png') : (img?.src || '');
        a.click();
      });

      $('studioSendToVisionBtn').addEventListener('click', () => {
        const img = $('studioRawImg');
        if (!img?.src) return;
        if (img.src.startsWith('data:image/')) {
          setPendingVisionDataUrl(img.src, 'صورة من الاستوديو للتحليل');
        } else {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth || 512; c.height = img.naturalHeight || 512;
          c.getContext('2d').drawImage(img, 0, 0);
          setPendingVisionDataUrl(c.toDataURL('image/jpeg', 0.88), 'صورة من الاستوديو للتحليل');
        }
        switchWorkspace('chat');
        promptInput.focus();
      });

      // Dual-Model Arena
      $('arenaDeepToggle').addEventListener('click', () => {
        state.arenaDeep = !state.arenaDeep;
        $('arenaDeepToggle').classList.toggle('active', state.arenaDeep);
      });
      $('viewArena').addEventListener('click', (e) => {
        const vote = e.target.closest('[data-arena-vote]')?.getAttribute('data-arena-vote');
        if (!vote) return;
        $('arenaCardA').classList.toggle('winner', vote === 'A');
        $('arenaCardB').classList.toggle('winner', vote === 'B');
      });
      $('arenaRunBtn').addEventListener('click', async () => {
        const prompt = $('arenaPromptInput').value.trim();
        if (!prompt) return;
        const btn = $('arenaRunBtn');
        btn.disabled = true;
        btn.textContent = 'جاري المقارنة...';
        $('arenaCardA').classList.remove('winner');
        $('arenaCardB').classList.remove('winner');
        $('arenaBodyA').innerHTML = '<span style="color:var(--text-secondary);">جاري تشغيل النموذج الأول...</span>';
        $('arenaBodyB').innerHTML = '<span style="color:var(--text-secondary);">جاري تشغيل النموذج الثاني...</span>';
        try {
          const res = await apiFetch('/api/arena', {
            method: 'POST',
            body: JSON.stringify({
              prompt,
              modelA: $('arenaModelA').value,
              modelB: $('arenaModelB').value,
              personaId: state.personaId,
              deepThinking: state.arenaDeep,
              imageDataUrl: state.pendingImageDataUrl || undefined,
            }),
          });
          const renderSide = (side, titleEl, metaEl, bodyEl) => {
            titleEl.textContent = side.modelLabel || side.model;
            if (!side.ok) {
              metaEl.textContent = 'خطأ';
              bodyEl.innerHTML = '<span style="color:var(--danger);">' + escapeHtml(side.error || 'تعذر التشغيل') + '</span>';
              return;
            }
            metaEl.textContent = (side.latencyMs ? (side.latencyMs / 1000).toFixed(1) + 's' : '') + (side.tokens ? ' · ' + side.tokens + ' tok' : '');
            const think = side.reasoning ? '<details class="think-box"><summary>مسار الاستدلال</summary><pre>' + escapeHtml(side.reasoning) + '</pre></details>' : '';
            bodyEl.innerHTML = think + renderMarkdown(side.content);
          };
          renderSide(res.left, $('arenaTitleA'), $('arenaMetaA'), $('arenaBodyA'));
          renderSide(res.right, $('arenaTitleB'), $('arenaMetaB'), $('arenaBodyB'));
          loadStatus();
        } catch (err) {
          $('arenaBodyA').textContent = err.message || 'تعذر تشغيل المقارنة.';
        } finally {
          btn.disabled = false;
          btn.textContent = 'بدء المقارنة';
        }
      });

      // Status, Models & Quotas inside Settings
      function renderStatusUI() {
        const st = state.status;
        const intelTag = state.intelligenceMode === 'moa' ? 'MoA · 3 نماذج' : state.intelligenceMode === 'deep' ? 'استدلال عميق' : '';
        if (!st) {
          if ($('activeRoutingLabel')) $('activeRoutingLabel').textContent = intelTag || 'Auto';
          return;
        }
        const baseText = state.routingMode === 'auto'
          ? 'Auto · ' + st.readyCount + ' نماذج'
          : (st.models.find((m) => m.id === state.selectedModel)?.label || state.selectedModel);
        if ($('activeRoutingLabel')) {
          $('activeRoutingLabel').textContent = intelTag ? intelTag + ' · ' + baseText : baseText;
        }

        const selA = $('arenaModelA'), selB = $('arenaModelB');
        if (selA && selB && selA.options.length === 0) {
          const ready = st.models.filter((m) => m.configured);
          const list = ready.length >= 2 ? ready : st.models;
          const optsHtml = list.map((m) => '<option value="' + escapeAttr(m.id) + '">' + escapeHtml(m.label + ' (' + m.providerLabel + ')') + '</option>').join('');
          selA.innerHTML = optsHtml;
          selB.innerHTML = optsHtml;
          if (list.length >= 2) { selA.value = list[0].id; selB.value = list[1].id; }
        }

        if ($('settingsModal').classList.contains('open') && state.settingsTab === 'intelligence') {
          renderQuotaModal();
        }
      }

      function renderQuotaModal() {
        const st = state.status;
        const container = $('quotaModalBody');
        if (!container) return;
        if (!st) {
          container.innerHTML = '<div style="font-size:12.5px; color:var(--text-muted);">جاري تحميل حالة النماذج...</div>';
          return;
        }
        const an = st.analytics || {};
        const textCards = st.models.map((m) => {
          const isManualSel = state.routingMode === 'manual' && state.selectedModel === m.id;
          const badgeLabel = m.status === 'ready' ? 'جاهز' : m.status === 'cooldown' ? 'تهدئة' : m.status === 'exhausted' ? 'استُنفد' : 'غير مربوط';
          const visBadge = m.supportsVision ? ' <span class="model-provider-tag">Vision</span>' : '';
          return '<div class="quota-card clickable' + (isManualSel ? ' active-manual' : '') + '" data-pick-model="' + escapeAttr(m.id) + '">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
              '<div><strong>' + escapeHtml(m.label) + '</strong> <span class="model-provider-tag">' + escapeHtml(m.providerLabel) + '</span>' + visBadge + '</div>' +
              '<span class="badge-status ' + m.status + '">' + badgeLabel + '</span>' +
            '</div>' +
            '<div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary);" class="tabular">' +
              '<span>' + escapeHtml(m.notes || '') + '</span>' +
              '<span style="font-family:var(--font-mono);">' + m.remaining.toLocaleString('en-US') + ' / ' + m.dailyLimit.toLocaleString('en-US') + '</span>' +
            '</div>' +
            '<div class="quota-bar"><div class="quota-bar-fill" style="width:' + (m.configured ? m.percentLeft : 0) + '%"></div></div>' +
          '</div>';
        }).join('');

        container.innerHTML =
          '<div class="quota-summary-banner">' +
            '<div><div class="quota-big">' + st.totalRemaining.toLocaleString('en-US') + '</div><div style="font-size:12px; color:var(--text-secondary);">طلب متبقٍ اليوم من أصل ' + st.configuredDailyLimit.toLocaleString('en-US') + '</div></div>' +
            '<div class="mode-switch"><button type="button" id="modalAutoBtn" class="' + (state.routingMode === 'auto' ? 'active' : '') + '">تلقائي Auto</button><button type="button" id="modalManualBtn" class="' + (state.routingMode === 'manual' ? 'active' : '') + '">يدوي Manual</button></div>' +
          '</div>' +
          '<div class="analytics-grid">' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalTokens || 0).toLocaleString('en-US') + '</div><div class="analytics-kpi-lbl">توكن اليوم</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + st.readyCount + '</div><div class="analytics-kpi-lbl">نماذج نشطة</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.cacheHits || 0) + '</div><div class="analytics-kpi-lbl">ذاكرة فورية</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + (an.avgLatencyMs ? an.avgLatencyMs + 'ms' : '—') + '</div><div class="analytics-kpi-lbl">متوسط السرعة</div></div>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:8px;">' + textCards + '</div>';

        $('modalAutoBtn')?.addEventListener('click', () => { state.routingMode = 'auto'; state.selectedModel = 'auto'; renderStatusUI(); renderQuotaModal(); });
        $('modalManualBtn')?.addEventListener('click', () => {
          state.routingMode = 'manual';
          if (state.selectedModel === 'auto' && st.models.length) {
            state.selectedModel = (st.models.find((m) => m.configured) || st.models[0]).id;
          }
          renderStatusUI();
          renderQuotaModal();
        });
      }

      $('quotaModalBody')?.addEventListener('click', (e) => {
        const card = e.target.closest('[data-pick-model]');
        if (!card) return;
        state.routingMode = 'manual';
        state.selectedModel = card.getAttribute('data-pick-model');
        renderStatusUI();
        renderQuotaModal();
      });
      $('resetCooldownsBtn')?.addEventListener('click', async () => {
        await apiFetch('/api/cooldown/reset', { method: 'POST', body: '{}' });
        await loadStatus();
      });

      // Personal API Keys & AES-256-GCM BYOK Vault inside Settings
      async function loadVaultIntoSettings() {
        const box = $('vaultModalBody');
        if (!box) return;
        box.innerHTML = '<div style="font-size:12.5px; color:var(--text-secondary);">جاري تحميل المفاتيح...</div>';
        try {
          const [keysRes, byokRes] = await Promise.all([apiFetch('/api/user/keys'), apiFetch('/api/user/byok')]);
          const keys = keysRes.keys || [];
          const configuredMap = new Map((byokRes.configured || []).map((b) => [b.provider, b]));
          const providerMeta = [
            { id: 'google', label: 'Google AI Studio (GEMINI_KEY)', hint: '14,400 طلب/يوم + Gemini TTS' },
            { id: 'groq', label: 'Groq LPU (GROQ_KEY)', hint: 'GPT-OSS 120B + Llama 3.3' },
            { id: 'nvidia', label: 'NVIDIA NIM (NVIDIA_KEY)', hint: 'Nemotron 3 Ultra 550B' },
            { id: 'openrouter', label: 'OpenRouter (OPENROUTER_KEY)', hint: 'نماذج :free الإضافية' },
            { id: 'kilo', label: 'Kilo AI (KILO_KEY)', hint: 'بوابة برمجة إضافية' },
            { id: 'huggingface', label: 'Hugging Face (HF_TOKEN)', hint: 'توليد فيديو LTX' },
          ];

          const byokHtml = providerMeta.map((p) => {
            const cur = configuredMap.get(p.id);
            return '<div class="quota-card">' +
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
                '<div><strong>' + escapeHtml(p.label) + '</strong><div style="font-size:11.5px; color:var(--text-muted);">' + escapeHtml(p.hint) + '</div></div>' +
                (cur ? '<span class="badge-status ready">' + escapeHtml(cur.keyHint) + '</span>' : '<span class="badge-status unconfigured">مشترك</span>') +
              '</div>' +
              '<div style="display:flex; gap:6px; margin-top:4px;">' +
                '<input type="password" class="field-input ltr" style="height:34px; font-size:12.5px;" id="byokIn-' + p.id + '" placeholder="مفتاح خاص للتشفير بـ AES-256-GCM..." />' +
                '<button type="button" class="btn-ghost-sm accent" data-save-byok="' + p.id + '">حفظ</button>' +
                (cur ? '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-del-byok="' + p.id + '">حذف</button>' : '') +
              '</div>' +
            '</div>';
          }).join('');

          const apiKeysHtml = keys.length
            ? keys.map((k) =>
                '<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 10px; border-radius:8px; background:var(--bg-surface); border:1px solid var(--border-subtle); font-size:12.5px;">' +
                  '<div><strong>' + escapeHtml(k.name) + '</strong> <span style="font-family:var(--font-mono); color:var(--text-muted);">' + escapeHtml(k.keyPrefix) + '</span></div>' +
                  '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-revoke-key="' + escapeAttr(k.id) + '">إلغاء</button>' +
                '</div>'
              ).join('')
            : '<div style="font-size:12px; color:var(--text-muted);">لا توجد مفاتيح OpenAI شخصية بعد.</div>';

          box.innerHTML =
            '<div class="settings-group">' +
              '<div class="settings-group-title">مفاتيح OpenAI الشخصية (fag_sk_...)</div>' +
              '<div class="settings-group-desc">اربط حسابك بأي أداة برمجية تدعم بروتوكول OpenAI مع عزل كامل لبياناتك.</div>' +
              '<div style="display:flex; gap:8px;">' +
                '<input id="newApiKeyName" class="field-input" style="height:36px;" placeholder="اسم المفتاح (مثال: Cursor)" />' +
                '<button type="button" id="createPersonalKeyBtn" class="btn-open-artifact">توليد مفتاح</button>' +
              '</div>' +
              '<div id="newKeyRevealBox"></div>' +
              '<div style="display:flex; flex-direction:column; gap:6px;">' + apiKeysHtml + '</div>' +
            '</div>' +
            '<div class="settings-group">' +
              '<div class="settings-group-title">خزنة المزودين المشفّرة (BYOK · AES-256-GCM)</div>' +
              '<div style="display:flex; flex-direction:column; gap:8px;">' + byokHtml + '</div>' +
            '</div>';
        } catch {
          box.innerHTML = '<div style="font-size:12.5px; color:var(--danger);">تعذر تحميل الخزنة.</div>';
        }
      }

      $('vaultModalBody')?.addEventListener('click', async (e) => {
        if (e.target.id === 'createPersonalKeyBtn') {
          const name = $('newApiKeyName').value.trim() || 'مفتاح شخصي';
          const res = await apiFetch('/api/user/keys', { method: 'POST', body: JSON.stringify({ name }) });
          await loadVaultIntoSettings();
          $('newKeyRevealBox').innerHTML =
            '<div style="padding:10px 12px; border-radius:8px; background:var(--success-soft); border:1px solid var(--accent-border); direction:ltr; text-align:left; font-family:var(--font-mono); font-size:12px;">' +
              '<div style="color:var(--success); font-weight:700; margin-bottom:4px;">انسخ المفتاح الآن (يظهر مرة واحدة):</div>' +
              '<div style="word-break:break-all;">' + escapeHtml(res.key.rawKey) + '</div>' +
              '<button type="button" class="btn-ghost-sm" style="margin-top:6px;" data-copy-text="' + escapeAttr(res.key.rawKey) + '">نسخ</button>' +
            '</div>';
          return;
        }
        const revokeId = e.target.closest('[data-revoke-key]')?.getAttribute('data-revoke-key');
        if (revokeId) {
          await apiFetch('/api/user/keys/' + encodeURIComponent(revokeId), { method: 'DELETE' });
          await loadVaultIntoSettings();
          return;
        }
        const saveProv = e.target.closest('[data-save-byok]')?.getAttribute('data-save-byok');
        if (saveProv) {
          const val = ($('byokIn-' + saveProv)?.value || '').trim();
          if (!val) return;
          await apiFetch('/api/user/byok', { method: 'PUT', body: JSON.stringify({ provider: saveProv, apiKey: val }) });
          await Promise.all([loadVaultIntoSettings(), loadStatus()]);
          return;
        }
        const delProv = e.target.closest('[data-del-byok]')?.getAttribute('data-del-byok');
        if (delProv) {
          await apiFetch('/api/user/byok/' + encodeURIComponent(delProv), { method: 'DELETE' });
          await Promise.all([loadVaultIntoSettings(), loadStatus()]);
        }
      });

      $('openApiDocsSubBtn')?.addEventListener('click', () => {
        const box = $('apiModalBody');
        if (!box) return;
        const isHidden = box.style.display === 'none';
        box.style.display = isHidden ? 'flex' : 'none';
        if (!isHidden) return;
        const baseUrl = window.location.origin + '/v1';
        const nl = String.fromCharCode(10);
        const pySnippet = [
          'from openai import OpenAI',
          'client = OpenAI(base_url="' + baseUrl + '", api_key="fag_sk_YOUR_KEY")',
          'res = client.chat.completions.create(model="auto", messages=[{"role":"user","content":"مرحباً"}])',
          'print(res.choices[0].message.content)',
        ].join(nl);
        box.innerHTML =
          '<div class="code-block-wrap"><div class="code-block-head"><span>Python OpenAI SDK</span><button type="button" class="btn-ghost-sm" data-copy-text="' + escapeAttr(pySnippet) + '">نسخ</button></div><pre><code>' + escapeHtml(pySnippet) + '</code></pre></div>';
      });

      // Admin Panel inside Settings
      async function loadAdminIntoSettings() {
        const box = $('adminModalBody');
        if (!box) return;
        box.innerHTML = '<div style="font-size:12.5px; color:var(--text-secondary);">جاري تحميل بيانات الإدارة...</div>';
        try {
          const data = await apiFetch('/api/admin/overview');
          const an = data.analytics || {};
          const users = data.users || [];
          const rows = users.map((u) => {
            const isOwner = u.id === 'owner-admin';
            return '<tr>' +
              '<td><strong>' + escapeHtml(u.displayName) + '</strong><div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">' + escapeHtml(u.email) + '</div></td>' +
              '<td><span class="badge-status ' + (u.status === 'active' ? 'ready' : 'suspended') + '">' + (u.status === 'active' ? 'نشط' : 'معلّق') + '</span> · ' + escapeHtml(u.role) + '</td>' +
              '<td style="font-family:var(--font-mono);">' + (u.todayUsage?.textCount || 0) + ' نص · ' + (u.todayUsage?.imageCount || 0) + ' صورة</td>' +
              '<td><input type="number" class="admin-num-input" id="admText-' + escapeAttr(u.id) + '" value="' + u.dailyTextLimit + '" /></td>' +
              '<td>' +
                '<button type="button" class="btn-ghost-sm" data-adm-save="' + escapeAttr(u.id) + '">حفظ</button> ' +
                (!isOwner ? '<button type="button" class="btn-ghost-sm" style="color:' + (u.status === 'active' ? 'var(--danger)' : 'var(--success)') + ';" data-adm-toggle="' + escapeAttr(u.id) + '" data-next-status="' + (u.status === 'active' ? 'suspended' : 'active') + '">' + (u.status === 'active' ? 'تعليق' : 'تفعيل') + '</button>' : '') +
              '</td>' +
            '</tr>';
          }).join('');
          box.innerHTML =
            '<div class="analytics-grid">' +
              '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalUsers || users.length) + '</div><div class="analytics-kpi-lbl">المستخدمون</div></div>' +
              '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalRequests || 0) + '</div><div class="analytics-kpi-lbl">طلبات اليوم</div></div>' +
              '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.cacheHits || 0) + '</div><div class="analytics-kpi-lbl">الكاش</div></div>' +
              '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalTokens || 0).toLocaleString('en-US') + '</div><div class="analytics-kpi-lbl">التوكن</div></div>' +
            '</div>' +
            '<div style="overflow-x:auto;"><table class="admin-table"><thead><tr><th>المستخدم</th><th>الحالة</th><th>استهلاك اليوم</th><th>حد الرسائل</th><th>إجراءات</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
        } catch {
          box.innerHTML = '<div style="font-size:12.5px; color:var(--danger);">تعذر تحميل لوحة الإدارة.</div>';
        }
      }

      $('adminModalBody')?.addEventListener('click', async (e) => {
        const saveUid = e.target.closest('[data-adm-save]')?.getAttribute('data-adm-save');
        if (saveUid) {
          const lim = Number($('admText-' + saveUid)?.value || 60);
          await apiFetch('/api/admin/users/' + encodeURIComponent(saveUid), { method: 'PATCH', body: JSON.stringify({ dailyTextLimit: lim }) });
          await loadAdminIntoSettings();
          return;
        }
        const toggleBtn = e.target.closest('[data-adm-toggle]');
        if (toggleBtn) {
          await apiFetch('/api/admin/users/' + encodeURIComponent(toggleBtn.getAttribute('data-adm-toggle')), {
            method: 'PATCH',
            body: JSON.stringify({ status: toggleBtn.getAttribute('data-next-status') }),
          });
          await loadAdminIntoSettings();
        }
      });

      // Keyboard Shortcuts
      document.addEventListener('keydown', (e) => {
        if (e.altKey && (e.key === 'n' || e.key === 'N')) {
          e.preventDefault();
          startNewIsolatedChat();
        }
        if (e.key === 'Escape') {
          $('settingsModal')?.classList.remove('open');
          $('skillsModal')?.classList.remove('open');
          $('sysPromptModal')?.classList.remove('open');
          if (state.user) loginOverlay.classList.add('hidden');
        }
      });

      // Self-Learning Memory & Offline Engine
      const MEMORY_STORAGE_KEY = 'fag_self_memory_v4';
      const OFFLINE_PACK_KEY = 'fag_offline_pack_v4';

      function getUserMemoryList() {
        try {
          const arr = JSON.parse(window.localStorage.getItem(MEMORY_STORAGE_KEY) || '[]');
          return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string' && x.trim()) : [];
        } catch { return []; }
      }
      function saveUserMemoryList(list) {
        try { window.localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(list.slice(0, 20))); } catch {}
      }
      function addUserMemoryRule(rule) {
        const clean = String(rule || '').trim().slice(0, 200);
        if (!clean) return;
        const cur = getUserMemoryList();
        if (!cur.includes(clean)) { cur.unshift(clean); saveUserMemoryList(cur); }
      }
      function getStoredOfflinePack() {
        try {
          const raw = window.localStorage.getItem(OFFLINE_PACK_KEY);
          return raw ? JSON.parse(raw) : null;
        } catch { return null; }
      }
      async function syncOfflinePack(silent = false) {
        try {
          const res = await fetch('/api/offline-pack', { credentials: 'same-origin' });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const pack = await res.json();
          window.localStorage.setItem(OFFLINE_PACK_KEY, JSON.stringify({ ...pack, cachedAt: Date.now() }));
          if (!silent) renderBrainModal();
          return pack;
        } catch {
          return getStoredOfflinePack();
        }
      }

      function updateNetworkBadge() {
        const dot = $('netStatusDot');
        if (dot) dot.classList.toggle('offline', navigator.onLine === false);
      }
      window.addEventListener('online', () => { updateNetworkBadge(); syncOfflinePack(true); });
      window.addEventListener('offline', updateNetworkBadge);
      updateNetworkBadge();

      function tryOfflineMath(input) {
        const clean = String(input || '').replace(/[×x]/gi, '*').replace(/[÷]/g, '/').replace(/[^0-9+\\-*/().%\\s]/g, ' ').trim();
        if (!clean || !/[0-9]/.test(clean) || !/[+\\-*/%]/.test(clean)) return null;
        const expr = clean.replace(/\\s+/g, '');
        if (!/^[0-9+\\-*/().%]+$/.test(expr) || expr.length > 80) return null;
        let pos = 0;
        const parseExpr = () => {
          let val = parseTerm();
          while (pos < expr.length && (expr[pos] === '+' || expr[pos] === '-')) {
            const op = expr[pos++];
            val = op === '+' ? val + parseTerm() : val - parseTerm();
          }
          return val;
        };
        const parseTerm = () => {
          let val = parseFactor();
          while (pos < expr.length && (expr[pos] === '*' || expr[pos] === '/' || expr[pos] === '%')) {
            const op = expr[pos++];
            const r = parseFactor();
            val = op === '*' ? val * r : op === '/' ? val / r : val % r;
          }
          return val;
        };
        const parseFactor = () => {
          if (expr[pos] === '+') { pos++; return parseFactor(); }
          if (expr[pos] === '-') { pos++; return -parseFactor(); }
          if (expr[pos] === '(') { pos++; const v = parseExpr(); if (expr[pos] === ')') pos++; return v; }
          const start = pos;
          while (pos < expr.length && /[0-9.]/.test(expr[pos])) pos++;
          const num = Number(expr.slice(start, pos));
          if (!Number.isFinite(num)) throw new Error('NaN');
          return num;
        };
        try {
          const result = parseExpr();
          if (pos !== expr.length || !Number.isFinite(result)) return null;
          return { expr, result: Number(result.toFixed(6)) };
        } catch { return null; }
      }

      function normalizeSearchTokens(text) {
        return String(text || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
          .replace(/[^a-z0-9\\u0600-\\u06FF\\s]/g, ' ').split(/\\s+/).filter((t) => t.length >= 2);
      }

      function answerOfflineLocally(query) {
        const mathHit = tryOfflineMath(query);
        if (mathHit) return '### النتيجة المحلية (بدون إنترنت)\\n\\n**المعادلة:** \`' + mathHit.expr + '\`\\n\\n**الناتج:** \`' + mathHit.result + '\`';
        const qTokens = normalizeSearchTokens(query);
        const pack = getStoredOfflinePack();
        const entries = (pack && Array.isArray(pack.entries)) ? pack.entries : [];
        const scored = [];
        for (const e of entries) {
          const hay = normalizeSearchTokens(e.title + ' ' + (e.tags || []).join(' ') + ' ' + e.content);
          let score = 0;
          for (const t of qTokens) {
            if (hay.includes(t)) score += 3;
            else if (hay.some((h) => h.startsWith(t) || t.startsWith(h))) score += 1;
          }
          if (score > 0) scored.push({ score, title: e.title, category: e.category, content: e.content });
        }
        scored.sort((a, b) => b.score - a.score);
        const top = scored.slice(0, 2);
        if (top.length > 0) {
          return '### إجابة المحرك المحلي (بدون إنترنت)\\n\\n' + top.map((item) => '#### ' + item.title + ' (' + item.category + ')\\n' + item.content).join('\\n\\n---\\n\\n');
        }
        return '### وضع العمل بدون إنترنت\\n\\nالاتصال منقطع حالياً؛ يمكنك استخدام الحاسبة الرياضية والبحث في المراجع المحفوظة (' + entries.length + ') أو تصفح جلساتك السابقة.';
      }

      function renderBrainModal() {
        const box = $('brainModalBody');
        if (!box) return;
        const memList = getUserMemoryList();
        const pack = getStoredOfflinePack();
        const packCount = pack?.entries?.length || 0;
        const memHtml = memList.length
          ? memList.map((rule, idx) =>
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; border-radius:8px; background:var(--bg-surface); border:1px solid var(--border-subtle); font-size:12.5px;">' +
                '<span>' + escapeHtml(rule) + '</span>' +
                '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-del-mem="' + idx + '">حذف</button>' +
              '</div>'
            ).join('')
          : '<div style="font-size:12px; color:var(--text-muted);">لا توجد قواعد مخصصة محفوظة بعد.</div>';

        box.innerHTML =
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">' +
            '<span style="font-size:12.5px; color:var(--text-secondary);">حزمة المعرفة المحلية: <strong>' + packCount + ' مرجعاً</strong></span>' +
            '<button type="button" id="downloadOfflinePackBtn" class="btn-ghost-sm accent">تحديث حزمة الأوفلاين</button>' +
          '</div>' +
          '<div style="display:flex; gap:8px;">' +
            '<input id="newMemoryInput" class="field-input" style="height:36px; font-size:13px;" placeholder="أضف تفضيلاً دائماً يتذكره المحرك في كل جلسة..." />' +
            '<button type="button" id="addMemoryRuleBtn" class="btn-open-artifact">حفظ</button>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:6px;">' + memHtml + '</div>';
      }

      $('brainModalBody')?.addEventListener('click', async (e) => {
        if (e.target.id === 'downloadOfflinePackBtn') {
          e.target.disabled = true;
          await syncOfflinePack(false);
          return;
        }
        if (e.target.id === 'addMemoryRuleBtn') {
          const val = ($('newMemoryInput')?.value || '').trim();
          if (val) { addUserMemoryRule(val); renderBrainModal(); }
          return;
        }
        const delIdx = e.target.closest('[data-del-mem]')?.getAttribute('data-del-mem');
        if (delIdx !== null && delIdx !== undefined) {
          const cur = getUserMemoryList();
          cur.splice(Number(delIdx), 1);
          saveUserMemoryList(cur);
          renderBrainModal();
        }
      });
      if (navigator.onLine !== false && !getStoredOfflinePack()) syncOfflinePack(true);

      // 18-Skill Command Matrix
      let cachedSkillsList = null;
      async function openSkillsModal() {
        $('skillsModal').classList.add('open');
        if (!cachedSkillsList) {
          $('skillsModalBody').innerHTML = '<div style="text-align:center; padding:24px; color:var(--text-secondary);">جاري تحميل المهارات...</div>';
          try {
            const res = await fetch('/api/skills', { credentials: 'same-origin' });
            const data = await res.json();
            cachedSkillsList = data.skills || [];
          } catch { cachedSkillsList = []; }
        }
        const groups = {};
        for (const s of cachedSkillsList) {
          if (!groups[s.category]) groups[s.category] = [];
          groups[s.category].push(s);
        }
        const html = Object.keys(groups).map((cat) =>
          '<div>' +
            '<div class="skills-cat-title">' + escapeHtml(cat) + '</div>' +
            '<div class="skills-grid">' +
              groups[cat].map((s) =>
                '<button type="button" class="skill-item-btn" data-run-skill="' + escapeAttr(s.placeholder) + '" data-skill-cmd="' + escapeAttr(s.cmd) + '">' +
                  '<span class="skill-cmd-tag">' + escapeHtml(s.cmd) + '</span>' +
                  '<strong style="font-size:13px;">' + escapeHtml(s.title) + '</strong>' +
                  '<span style="font-size:11.5px; color:var(--text-secondary);">' + escapeHtml(s.placeholder) + '</span>' +
                '</button>'
              ).join('') +
            '</div>' +
          '</div>'
        ).join('');
        $('skillsModalBody').innerHTML = html;
      }

      $('openSkillsToolbarBtn')?.addEventListener('click', openSkillsModal);
      $('closeSkillsModalBtn')?.addEventListener('click', () => $('skillsModal').classList.remove('open'));
      $('skillsModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'skillsModal') $('skillsModal').classList.remove('open');
      });
      $('skillsModalBody')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-run-skill]');
        if (!btn) return;
        const sample = btn.getAttribute('data-run-skill') || '';
        const cmd = btn.getAttribute('data-skill-cmd') || '';
        $('skillsModal').classList.remove('open');
        switchWorkspace('chat');
        if (cmd === '/MOA') setIntelligenceMode('moa');
        promptInput.value = sample;
        autoResizeTextarea();
        promptInput.focus();
      });

      // Innovative 3D Orbital Spine Canvas inside Sidebar
      function mountSidebar3DSpine() {
        const canvas = $('sidebar3dCanvas');
        const sidebar = $('sidebar');
        if (!canvas || !sidebar) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let phase = 0;
        let focusY = 148;
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        sidebar.addEventListener('pointermove', (ev) => {
          if (state.motionPref === 'off' || ev.pointerType === 'touch' || window.innerWidth <= 960) return;
          const r = sidebar.getBoundingClientRect();
          const nx = ((ev.clientX - r.left) / Math.max(1, r.width)) - 0.5;
          sidebar.style.setProperty('--sb-ry', (nx * 2.4).toFixed(2) + 'deg');
        });
        sidebar.addEventListener('pointerleave', () => {
          sidebar.style.setProperty('--sb-ry', '0deg');
        });

        function renderSpine() {
          if (!document.body.contains(canvas)) return;
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const w = sidebar.clientWidth || 288;
          const h = sidebar.clientHeight || 720;
          if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          if (state.motionPref !== 'off') phase += state.sending ? 0.045 : 0.018;
          const targetY = 136 + (state.sidebarFocusIdx || 0) * 44;
          focusY += (targetY - focusY) * 0.12;

          const rgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '16, 185, 129';
          const rgb2 = getComputedStyle(document.documentElement).getPropertyValue('--accent-2-rgb').trim() || '6, 182, 212';
          const spineX = document.documentElement.dir === 'ltr' ? w - 18 : 18;
          const amp = state.sidebarCollapsed ? 8 : 11;

          // 3D Double-Helix Orbital Spine
          const rungs = 24;
          for (let i = 0; i < rungs; i++) {
            const y = (i / (rungs - 1)) * h;
            const ang = phase + i * 0.42;
            const xA = spineX + Math.sin(ang) * amp;
            const zA = Math.cos(ang);
            const xB = spineX + Math.sin(ang + Math.PI) * amp;
            const distFocus = Math.abs(y - focusY);
            const glow = Math.max(0.06, 0.34 - distFocus / 220);

            ctx.strokeStyle = 'rgba(' + rgb + ', ' + (glow * 0.65).toFixed(3) + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(xA, y);
            ctx.lineTo(xB, y);
            ctx.stroke();

            const rA = 1.3 + (zA + 1) * 0.65;
            ctx.fillStyle = 'rgba(' + (i % 2 === 0 ? rgb : rgb2) + ', ' + Math.min(0.75, glow + 0.12).toFixed(3) + ')';
            ctx.beginPath();
            ctx.arc(xA, y, rA, 0, Math.PI * 2);
            ctx.fill();
          }

          // Active 3D Orbital Focus Beacon tracking hovered/selected sidebar section
          const beaconGrad = ctx.createRadialGradient(spineX, focusY, 1, spineX, focusY, 34);
          beaconGrad.addColorStop(0, 'rgba(' + rgb + ', 0.34)');
          beaconGrad.addColorStop(1, 'rgba(' + rgb + ', 0)');
          ctx.fillStyle = beaconGrad;
          ctx.beginPath();
          ctx.arc(spineX, focusY, 34, 0, Math.PI * 2);
          ctx.fill();

          if (!reduced) requestAnimationFrame(renderSpine);
        }
        renderSpine();
      }

      // Main 3D Holographic Command Core
      let holoAnimId = null;
      let holoPulses = [];

      function trigger3dEnergyBurst(count = 6) {
        for (let i = 0; i < count; i++) {
          holoPulses.push({ idx: Math.floor(Math.random() * 240), p: 0, speed: 0.032 + Math.random() * 0.025 });
        }
      }

      function mountNeural3DCore() {
        if (holoAnimId) { cancelAnimationFrame(holoAnimId); holoAnimId = null; }
        const canvas = $('neural3dCanvas');
        const stage = $('holoStage');
        if (!canvas || !stage) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let rotY = 0.42, rotX = 0.24, velY = 0.0065, velX = 0.0015;
        let dragging = false, lastX = 0, lastY = 0;

        const pts = [];
        const N = 64;
        const golden = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < N; i++) {
          const y = 1 - (i / (N - 1)) * 2;
          const r = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = golden * i;
          pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
        }

        const edges = [];
        for (let i = 0; i < N; i++) {
          for (let j = i + 1; j < N; j++) {
            const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, dz = pts[i].z - pts[j].z;
            if (dx * dx + dy * dy + dz * dz < 0.34) edges.push([i, j]);
          }
        }

        const onDown = (cx, cy, target) => {
          if (target && target.closest && target.closest('[data-holo-mode]')) return;
          dragging = true; lastX = cx; lastY = cy;
          trigger3dEnergyBurst(7);
        };
        const onMove = (cx, cy) => {
          if (!dragging) return;
          const dx = cx - lastX, dy = cy - lastY;
          lastX = cx; lastY = cy;
          rotY += dx * 0.011;
          rotX = Math.max(-1.25, Math.min(1.25, rotX + dy * 0.011));
          velY = dx * 0.002; velX = dy * 0.002;
        };
        const onUp = () => { dragging = false; };

        stage.onmousedown = (e) => onDown(e.clientX, e.clientY, e.target);
        window.addEventListener('mousemove', (e) => { if (dragging) onMove(e.clientX, e.clientY); });
        window.addEventListener('mouseup', onUp);
        stage.ontouchstart = (e) => { if (e.touches[0]) onDown(e.touches[0].clientX, e.touches[0].clientY, e.target); };
        stage.ontouchmove = (e) => { if (dragging && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY); };
        stage.ontouchend = onUp;

        let t = 0;
        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function project3D(x, y, z, cosY, sinY, cosX, sinX, cx, cy, radius, fov) {
          const x1 = x * cosY - z * sinY;
          const z1 = x * sinY + z * cosY;
          const y2 = y * cosX - z1 * sinX;
          const z2 = y * sinX + z1 * cosX;
          const sc = fov / (fov + z2);
          return { px: cx + x1 * radius * sc, py: cy + y2 * radius * sc, z: z2, sc };
        }

        function drawFrame() {
          if (!document.body.contains(canvas)) { holoAnimId = null; return; }
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const cw = stage.clientWidth || 360;
          const ch = stage.clientHeight || 200;
          if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
            canvas.width = Math.round(cw * dpr);
            canvas.height = Math.round(ch * dpr);
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, cw, ch);

          const paused = state.motionPref === 'off';
          const speedBoost = paused ? 0 : (state.sending ? 2.1 : 1);
          t += 0.017 * speedBoost;
          if (!dragging && !paused) {
            rotY += velY * speedBoost;
            rotX += velX;
            velY += (0.0064 - velY) * 0.03;
            velX += (0.0013 - velX) * 0.03;
          }
          if (!paused && Math.random() < (state.sending ? 0.34 : 0.12) && edges.length) {
            holoPulses.push({ idx: Math.floor(Math.random() * edges.length), p: 0, speed: 0.036 * Math.max(1, speedBoost) });
          }

          const cx = cw / 2, cy = ch / 2;
          const radius = Math.min(cw, ch) * 0.33;
          const fov = 3.25;
          const rootStyle = getComputedStyle(document.documentElement);
          const primaryRgb = navigator.onLine === false ? '245, 158, 11' : (rootStyle.getPropertyValue('--accent-rgb').trim() || '16, 185, 129');
          const secondaryRgb = rootStyle.getPropertyValue('--accent-2-rgb').trim() || '6, 182, 212';

          // Perspective spatial floor grid
          ctx.strokeStyle = 'rgba(' + primaryRgb + ', 0.08)';
          ctx.lineWidth = 0.75;
          const floorY = ch * 0.84;
          for (let g = -4; g <= 4; g++) {
            ctx.beginPath();
            ctx.moveTo(cx + g * 26, floorY - 16);
            ctx.lineTo(cx + g * 68, ch);
            ctx.stroke();
          }

          // Subtle ambient radial halo inside 3D canvas
          const aura = ctx.createRadialGradient(cx, cy, 3, cx, cy, radius * 1.48);
          aura.addColorStop(0, 'rgba(' + primaryRgb + ', 0.24)');
          aura.addColorStop(0.55, 'rgba(' + secondaryRgb + ', 0.07)');
          aura.addColorStop(1, 'rgba(' + primaryRgb + ', 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 1.48, 0, Math.PI * 2);
          ctx.fill();

          const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
          const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

          // 3 gyroscopic orbital rings + orbiting AI model nodes
          for (let ring = 0; ring < 3; ring++) {
            ctx.beginPath();
            const rMul = ring === 0 ? 1.2 : ring === 1 ? 1.4 : 1.56;
            const tilt = ring === 0 ? 0.65 : ring === 1 ? -0.76 : 0.14;
            const spin = ring === 0 ? t * 0.6 : ring === 1 ? -t * 0.45 : t * 0.3;
            for (let s = 0; s <= 64; s++) {
              const a = (s / 64) * Math.PI * 2 + spin;
              const pr = project3D(
                Math.cos(a) * rMul,
                Math.sin(a) * rMul * Math.sin(tilt),
                Math.sin(a) * rMul * Math.cos(tilt),
                cosY, sinY, cosX, sinX, cx, cy, radius, fov
              );
              if (s === 0) ctx.moveTo(pr.px, pr.py); else ctx.lineTo(pr.px, pr.py);
            }
            ctx.strokeStyle = 'rgba(' + (ring === 1 ? secondaryRgb : primaryRgb) + ', ' + (ring === 2 ? '0.2' : '0.32') + ')';
            ctx.lineWidth = 1;
            ctx.stroke();

            const satA = spin * 1.7 + ring * 2.1;
            const satP = project3D(
              Math.cos(satA) * rMul,
              Math.sin(satA) * rMul * Math.sin(tilt),
              Math.sin(satA) * rMul * Math.cos(tilt),
              cosY, sinY, cosX, sinX, cx, cy, radius, fov
            );
            ctx.fillStyle = 'rgba(' + secondaryRgb + ', 0.92)';
            ctx.beginPath();
            ctx.arc(satP.px, satP.py, 3.1 * satP.sc, 0, Math.PI * 2);
            ctx.fill();
          }

          const mode = state.holoMode || 'neural';
          const activePts = pts.map((p, i) => {
            if (mode === 'matrix') {
              const u = (i / N) * Math.PI * 4 + t * 0.9;
              const tube = 0.34, R = 0.88;
              const v = (i % 8) * (Math.PI / 4) + t;
              return {
                x: (R + tube * Math.cos(v)) * Math.cos(u * 0.5),
                y: tube * Math.sin(v) * 1.3,
                z: (R + tube * Math.cos(v)) * Math.sin(u * 0.5),
              };
            }
            if (mode === 'orbit') {
              const band = (i % 4) * 0.28 + 0.42;
              const ang = i * 0.65 + t * (0.4 + (i % 3) * 0.2);
              return { x: Math.cos(ang) * band, y: ((i / N) - 0.5) * 1.15, z: Math.sin(ang) * band };
            }
            const pulseScale = 1 + Math.sin(t * 2.2 + i * 0.3) * 0.032;
            return { x: p.x * pulseScale, y: p.y * pulseScale, z: p.z * pulseScale };
          });

          const proj = activePts.map((p) => project3D(p.x, p.y, p.z, cosY, sinY, cosX, sinX, cx, cy, radius, fov));

          ctx.lineWidth = 0.85;
          for (let k = 0; k < edges.length; k++) {
            const a = proj[edges[k][0]], b = proj[edges[k][1]];
            const depth = Math.max(0.08, Math.min(0.62, (1.45 - (a.z + b.z) * 0.5) * 0.32));
            ctx.strokeStyle = 'rgba(' + primaryRgb + ', ' + depth.toFixed(2) + ')';
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }

          for (let pi = holoPulses.length - 1; pi >= 0; pi--) {
            const pl = holoPulses[pi];
            pl.p += pl.speed || 0.04;
            if (pl.p >= 1 || !edges.length) { holoPulses.splice(pi, 1); continue; }
            const ed = edges[pl.idx % edges.length];
            const a = proj[ed[0]], b = proj[ed[1]];
            ctx.fillStyle = 'rgba(' + primaryRgb + ', 0.95)';
            ctx.beginPath();
            ctx.arc(a.px + (b.px - a.px) * pl.p, a.py + (b.py - a.py) * pl.p, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }

          for (let i = 0; i < proj.length; i++) {
            const p = proj[i];
            const alpha = Math.max(0.22, Math.min(1, (1.55 - p.z) * 0.54));
            ctx.fillStyle = i % 5 === 0 ? 'rgba(' + secondaryRgb + ', ' + alpha.toFixed(2) + ')' : 'rgba(' + primaryRgb + ', ' + alpha.toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(p.px, p.py, Math.max(1.4, 2.8 * p.sc), 0, Math.PI * 2);
            ctx.fill();
          }

          if (!reducedMotion) holoAnimId = requestAnimationFrame(drawFrame);
        }
        drawFrame();

        // Bind pointer-tracked 3D tilt on spatial launch cards & sidebar items
        document.querySelectorAll('.deck-btn-3d, .nav-3d-item').forEach((card) => {
          card.addEventListener('pointermove', (ev) => {
            if (state.motionPref === 'off' || ev.pointerType === 'touch') return;
            const r = card.getBoundingClientRect();
            const nx = ((ev.clientX - r.left) / Math.max(1, r.width)) - 0.5;
            const ny = ((ev.clientY - r.top) / Math.max(1, r.height)) - 0.5;
            const deg = card.classList.contains('nav-3d-item') ? 4.5 : 6.5;
            card.style.setProperty('--rx', (-ny * deg).toFixed(2) + 'deg');
            card.style.setProperty('--ry', (nx * deg).toFixed(2) + 'deg');
          });
          const reset = () => {
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
          };
          card.addEventListener('pointerleave', reset);
          card.addEventListener('pointerdown', reset);
        });
      }

      document.addEventListener('click', (e) => {
        const modeBtn = e.target.closest('[data-holo-mode]');
        if (modeBtn) {
          state.holoMode = modeBtn.getAttribute('data-holo-mode') || 'neural';
          writePref('fag_holo_mode', state.holoMode);
          document.querySelectorAll('[data-holo-mode]').forEach((b) => {
            b.classList.toggle('active', b.getAttribute('data-holo-mode') === state.holoMode);
          });
          trigger3dEnergyBurst(8);
          return;
        }
        const copyBtn = e.target.closest('[data-copy-text]');
        if (copyBtn) {
          navigator.clipboard.writeText(copyBtn.getAttribute('data-copy-text'));
          const old = copyBtn.textContent;
          copyBtn.textContent = 'تم ✓';
          setTimeout(() => { copyBtn.textContent = old; }, 1200);
        }
      });

      // Messages, Embedded Live Cloud Apps & Streaming
      function renderSourcesStrip(sources) {
        if (!Array.isArray(sources) || !sources.length) return '';
        return '<div class="sources-strip">' + sources.map((s, i) =>
          '<a class="source-pill" href="' + escapeAttr(s.url) + '" target="_blank" rel="noopener noreferrer" title="' + escapeAttr(s.snippet || s.title) + '">' +
            '<span class="source-idx">' + (s.index || (i + 1)) + '</span>' +
            '<span>' + escapeHtml(s.domain || s.title || 'مصدر') + '</span>' +
          '</a>'
        ).join('') + '</div>';
      }

      function hydrateLiveAppFrames() {
        document.querySelectorAll('iframe[data-live-app-idx]').forEach((frame) => {
          const idx = Number(frame.getAttribute('data-live-app-idx'));
          const art = state.messages[idx]?.failover?.artifact;
          if (art?.code && frame.getAttribute('data-hydrated') !== '1') {
            frame.srcdoc = art.code;
            frame.setAttribute('data-hydrated', '1');
          }
        });
      }

      function renderMessages() {
        if (!state.messages.length) {
          const onlineLabel = navigator.onLine === false ? 'OFFLINE' : 'SPATIAL 3D · v7.0';
          const curMode = state.holoMode || 'neural';
          const modeLabels = state.uiLang === 'en'
            ? { neural: '3D Core', orbit: 'Orbital', matrix: 'Matrix' }
            : { neural: 'نواة 3D', orbit: 'مدار ذكي', matrix: 'مصفوفة' };

          messagesContainer.innerHTML =
            '<div class="scifi-deck">' +
              '<div class="holo-stage" id="holoStage" title="اسحب لتدوير النواة الفضائية ثلاثية الأبعاد">' +
                '<canvas id="neural3dCanvas"></canvas>' +
                '<div class="holo-hud-top">' +
                  '<span class="holo-pill">' + onlineLabel + '</span>' +
                  '<span class="holo-pill">' + (state.intelligenceMode === 'moa' ? 'MOA COUNCIL ACTIVE' : 'MULTI-MODEL · LIVE HOST') + '</span>' +
                '</div>' +
                '<div class="holo-mode-bar">' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'neural' ? ' active' : '') + '" data-holo-mode="neural">' + modeLabels.neural + '</button>' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'orbit' ? ' active' : '') + '" data-holo-mode="orbit">' + modeLabels.orbit + '</button>' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'matrix' ? ' active' : '') + '" data-holo-mode="matrix">' + modeLabels.matrix + '</button>' +
                '</div>' +
              '</div>' +

              '<div class="deck-heading">' +
                '<h2>' + escapeHtml(tStr('deckHeadline')) + '</h2>' +
                '<p>' + escapeHtml(tStr('deckSub')) + '</p>' +
              '</div>' +

              '<div class="deck-grid-3d">' +
                '<button type="button" class="deck-btn-3d" data-activate-moa="1" data-starter-mode="auto" data-starter="/MOA صمّم خطة هندسية واقتصادية متكاملة لإطلاق منصة رقمية عالية التوسع مع تحليل المخاطر والحلول">' +
                  '<span class="deck-icon-wrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg></span>' +
                  '<div class="deck-btn-copy">' +
                    '<span class="deck-btn-title">' + escapeHtml(tStr('cardMoaTitle')) + '</span>' +
                    '<span class="deck-btn-desc">' + escapeHtml(tStr('cardMoaDesc')) + '</span>' +
                  '</div>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-starter-mode="code" data-starter="ابنِ لي تطبيق إدارة مشاريع ومهام متكاملاً بواجهة عربية نظيفة وإحصائيات وحفظ محلي واستضفه برابط حي مباشر">' +
                  '<span class="deck-icon-wrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>' +
                  '<div class="deck-btn-copy">' +
                    '<span class="deck-btn-title">' + escapeHtml(tStr('cardAppTitle')) + '</span>' +
                    '<span class="deck-btn-desc">' + escapeHtml(tStr('cardAppDesc')) + '</span>' +
                  '</div>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-jump-view="imageStudio">' +
                  '<span class="deck-icon-wrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg></span>' +
                  '<div class="deck-btn-copy">' +
                    '<span class="deck-btn-title">' + escapeHtml(tStr('cardImgTitle')) + '</span>' +
                    '<span class="deck-btn-desc">' + escapeHtml(tStr('cardImgDesc')) + '</span>' +
                  '</div>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-open-modal="skills">' +
                  '<span class="deck-icon-wrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>' +
                  '<div class="deck-btn-copy">' +
                    '<span class="deck-btn-title">' + escapeHtml(tStr('cardSkillTitle')) + '</span>' +
                    '<span class="deck-btn-desc" dir="ltr">' + escapeHtml(tStr('cardSkillDesc')) + '</span>' +
                  '</div>' +
                '</button>' +
              '</div>' +
            '</div>';
          mountNeural3DCore();
          return;
        }
        if (holoAnimId) { cancelAnimationFrame(holoAnimId); holoAnimId = null; }
        messagesContainer.innerHTML = state.messages.map((m, idx) => renderSingleMessage(m, idx)).join('');
        hydrateMediaWidgets();
        hydrateLiveAppFrames();
        scrollToBottom();
      }

      function renderSingleMessage(m, idx) {
        if (m.role === 'user') {
          const thumbUrl = m.mediaMeta?.imageUrl || m.mediaMeta?.imageDataUrl || '';
          const thumbHtml = thumbUrl ? '<img class="user-vision-thumb" src="' + escapeAttr(thumbUrl) + '" alt="صورة مرفقة" />' : '';
          const fileTag = m.mediaMeta?.fileName ? '<div class="meta-pill" style="margin-bottom:6px;">ملف: ' + escapeHtml(m.mediaMeta.fileName) + '</div>' : '';
          const displayContent = m.mediaMeta?.fileName ? String(m.content || '').split('[محتوى الملف المرفق:')[0].trim() : m.content;
          return '<div class="msg user"><div class="msg-bubble">' + thumbHtml + fileTag + escapeHtml(displayContent) + '</div></div>';
        }

        const fo = m.failover || {};
        const sourcesHtml = renderSourcesStrip(fo.webSources);
        const reasoningTitle = fo.moaCouncil ? 'تفاصيل ائتلاف النماذج والاستدلال (MoA)' : 'مسار الاستدلال والتدقيق';
        const reasoningHtml = fo.reasoning
          ? '<details class="think-box"><summary>' + reasoningTitle + '</summary><pre>' + escapeHtml(fo.reasoning) + '</pre></details>'
          : '';

        const artifact = fo.artifact || null;
        let artifactHtml = '';
        if (artifact) {
          const hostedUrl = artifact.liveUrl || artifact.shortUrl || '';
          artifactHtml =
            '<div class="live-app-card">' +
              '<div class="live-app-bar">' +
                '<div class="live-app-title">' +
                  '<span class="live-cloud-pill">' + (hostedUrl ? 'مستضاف سحابياً · مباشر' : 'معاينة حية') + '</span>' +
                  '<span>' + escapeHtml(artifact.title || 'تطبيق سحابي حي') + '</span>' +
                '</div>' +
                '<span style="font-size:11px; color:var(--text-muted);">' + (artifact.printable ? 'وثيقة A4 / PDF' : 'تطبيق كامل تفاعلي') + '</span>' +
              '</div>' +
              '<iframe class="live-app-frame" data-live-app-idx="' + idx + '" sandbox="allow-scripts allow-forms allow-modals" referrerpolicy="no-referrer" title="' + escapeAttr(artifact.title || 'App') + '"></iframe>' +
              '<div class="live-app-actions">' +
                (hostedUrl
                  ? '<a class="btn-open-artifact" href="' + escapeAttr(hostedUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">فتح الرابط الحي المستقل</a>' +
                    '<button type="button" class="btn-ghost-sm accent" data-copy-text="' + escapeAttr(hostedUrl) + '">نسخ الرابط</button>'
                  : '') +
                '<button type="button" class="btn-ghost-sm" data-open-artifact="' + idx + '">ملء الشاشة والكود</button>' +
                '<button type="button" class="btn-ghost-sm" data-dl-artifact="' + idx + '">تحميل HTML</button>' +
              '</div>' +
            '</div>';
        }

        let mediaHtml = '';
        if (m.mediaType === 'image' && m.mediaMeta?.imageUrl) {
          const imgUrl = m.mediaMeta.imageUrl;
          const overlayText = m.mediaMeta.overlayText || '';
          const imgBadge = (m.mediaMeta.modelLabel || 'FLUX & Leonardo HD') + (m.mediaMeta.aspectRatio ? ' · ' + m.mediaMeta.aspectRatio : '');
          mediaHtml =
            '<div class="media-card" data-image-widget="' + idx + '" data-src="' + escapeAttr(imgUrl) + '">' +
              '<div class="media-stage"><canvas id="imgCanvas-' + idx + '" style="display:none;"></canvas><img id="imgRaw-' + idx + '" src="' + escapeAttr(imgUrl) + '" alt="Generated image" crossorigin="anonymous" /></div>' +
              '<div class="overlay-controls"><span style="color:var(--text-secondary); font-weight:600;">نص عربي:</span><input type="text" id="overlayInput-' + idx + '" value="' + escapeAttr(overlayText) + '" placeholder="أضف نصاً عربياً..." /><select id="overlayPos-' + idx + '"><option value="bottom">أسفل</option><option value="center">وسط</option><option value="top">أعلى</option></select></div>' +
              '<div class="media-controls"><span class="meta-pill">' + escapeHtml(imgBadge) + '</span><button type="button" class="btn-open-artifact" data-dl-image="' + idx + '">تحميل PNG</button></div>' +
            '</div>';
        } else if (m.mediaType === 'video' && m.mediaMeta?.videoUrl) {
          const vidUrl = m.mediaMeta.videoUrl;
          const audUrl = m.mediaMeta.audioUrl || '';
          mediaHtml =
            '<div class="media-card" data-video-widget="' + idx + '">' +
              '<div class="media-stage"><video id="vidEl-' + idx + '" src="' + escapeAttr(vidUrl) + '" controls playsinline crossorigin="anonymous"></video></div>' +
              (audUrl ? '<audio id="audEl-' + idx + '" src="' + escapeAttr(audUrl) + '" crossorigin="anonymous" preload="auto"></audio>' : '') +
              '<div class="media-controls">' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap;"><span class="meta-pill">LTX-Video</span>' + (audUrl ? '<span class="meta-pill byok">Gemini TTS</span>' : '') + '</div>' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap;">' + (audUrl ? '<button type="button" class="btn-open-artifact" data-mux-video="' + idx + '">دمج وتحميل</button>' : '') + '<a class="btn-ghost-sm" href="' + escapeAttr(vidUrl) + '" download="ltx-video.mp4" style="text-decoration:none;">MP4</a></div>' +
              '</div>' +
            '</div>';
        }

        const modelLabel = fo.modelLabel || m.model || 'AI';
        const latencyLabel = m.latencyMs ? (m.latencyMs < 1000 ? m.latencyMs + 'ms' : (m.latencyMs / 1000).toFixed(1) + 's') : '';
        const skipped = Number(fo.skippedCount || 0);
        const traceText = Array.isArray(fo.attempts) ? fo.attempts.map((a) => a.label + (a.ok ? ' ✓ (' + a.ms + 'ms)' : ' ✕ (' + (a.reason || 'Error') + ')')).join(' -> ') : '';
        const isLastAssistant = idx === state.messages.length - 1;

        const metaHtml =
          '<div class="msg-meta">' +
            '<span class="meta-pill' + (fo.moaCouncil ? ' byok' : '') + '">' + escapeHtml(modelLabel) + '</span>' +
            (fo.usedByok ? '<span class="meta-pill byok">BYOK</span>' : '') +
            (fo.cacheHit ? '<span class="meta-pill byok">ذاكرة فورية</span>' : '') +
            (Array.isArray(fo.webSources) && fo.webSources.length ? '<span class="meta-pill byok">ويب · ' + fo.webSources.length + '</span>' : '') +
            (latencyLabel ? '<span class="meta-pill">' + latencyLabel + '</span>' : '') +
            (skipped > 0 ? '<button type="button" class="meta-pill failover" data-toggle-trace="trace-' + idx + '">مسار التبديل ' + skipped + '</button>' : '') +
            '<button type="button" class="meta-action-btn" data-copy-text="' + escapeAttr(m.content) + '">نسخ</button>' +
            '<button type="button" class="meta-action-btn" data-fb-improve="' + idx + '">تحسين وتعلّم</button>' +
            (m.mediaType !== 'video' ? '<button type="button" class="meta-action-btn" data-tts-msg="' + idx + '">استماع</button>' : '') +
            (isLastAssistant && state.activeProjectId ? '<button type="button" class="meta-action-btn" data-regenerate="1">إعادة التوليد</button>' : '') +
          '</div>' +
          (skipped > 0 ? '<div id="trace-' + idx + '" class="failover-trace">' + escapeHtml(traceText) + '</div>' : '');

        return '<div class="msg assistant"><div class="msg-bubble">' + sourcesHtml + reasoningHtml + '<div class="md-content">' + renderMarkdown(m.content) + '</div>' + artifactHtml + mediaHtml + '</div>' + metaHtml + '</div>';
      }

      messagesContainer.addEventListener('click', async (e) => {
        const fbImproveBtn = e.target.closest('[data-fb-improve]');
        if (fbImproveBtn) {
          const rule = prompt('أضف قاعدة يتذكرها المحرك لتحسين ردوده دائماً:', 'قدّم إجابات دقيقة ومنظمة مع أمثلة عملية مباشرة');
          if (rule && rule.trim()) {
            addUserMemoryRule(rule.trim());
            if (state.activeProjectId) await sendMessage({ regenerate: true });
          }
          return;
        }
        const openModalKey = e.target.closest('[data-open-modal]')?.getAttribute('data-open-modal');
        if (openModalKey === 'skills') { openSkillsModal(); return; }
        const jumpView = e.target.closest('[data-jump-view]')?.getAttribute('data-jump-view');
        if (jumpView) { switchWorkspace(jumpView); return; }
        const previewBtn = e.target.closest('[data-preview-code]');
        if (previewBtn) {
          const code = previewBtn.getAttribute('data-preview-code') || '';
          if (code) openArtifactDrawer({ title: 'تطبيق تفاعلي حي', code, printable: false });
          return;
        }
        const starter = e.target.closest('[data-starter]');
        if (starter) {
          if (starter.getAttribute('data-activate-moa') === '1') setIntelligenceMode('moa');
          setTaskMode(starter.getAttribute('data-starter-mode') || 'auto');
          promptInput.value = starter.getAttribute('data-starter');
          autoResizeTextarea();
          await sendMessage();
          return;
        }
        if (e.target.closest('[data-regenerate]')) { await sendMessage({ regenerate: true }); return; }
        const ttsIdx = e.target.closest('[data-tts-msg]')?.getAttribute('data-tts-msg');
        if (ttsIdx !== null && ttsIdx !== undefined) {
          const btn = e.target.closest('[data-tts-msg]');
          const msg = state.messages[Number(ttsIdx)];
          if (!msg?.content) return;
          const old = btn.textContent;
          btn.disabled = true; btn.textContent = 'جاري النطق...';
          try {
            const plain = String(msg.content).replace(/[#*\`>_]/g, '').slice(0, 700);
            const res = await apiFetch('/api/media/tts', { method: 'POST', body: JSON.stringify({ text: plain }) });
            await new Audio(res.audioUrl).play();
          } catch (err) {
            alert(err.message || 'تعذر تشغيل الصوت.');
          } finally { btn.disabled = false; btn.textContent = old; }
          return;
        }
        const artIdx = e.target.closest('[data-open-artifact]')?.getAttribute('data-open-artifact');
        if (artIdx !== null && artIdx !== undefined) {
          const msg = state.messages[Number(artIdx)];
          if (msg?.failover?.artifact) openArtifactDrawer(msg.failover.artifact);
          return;
        }
        const dlArtIdx = e.target.closest('[data-dl-artifact]')?.getAttribute('data-dl-artifact');
        if (dlArtIdx !== null && dlArtIdx !== undefined) {
          const art = state.messages[Number(dlArtIdx)]?.failover?.artifact;
          if (art?.code) {
            const url = URL.createObjectURL(new Blob([art.code], { type: 'text/html;charset=utf-8' }));
            const a = document.createElement('a');
            a.href = url;
            a.download = (art.title || 'cloud-app').replace(/[^\\w\\u0600-\\u06FF-]+/g, '-') + '.html';
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 3000);
          }
          return;
        }
        const traceId = e.target.closest('[data-toggle-trace]')?.getAttribute('data-toggle-trace');
        if (traceId) { $(traceId)?.classList.toggle('open'); return; }
        const dlImgIdx = e.target.closest('[data-dl-image]')?.getAttribute('data-dl-image');
        if (dlImgIdx !== null && dlImgIdx !== undefined) { downloadCompositedImage(Number(dlImgIdx)); return; }
        const muxIdx = e.target.closest('[data-mux-video]')?.getAttribute('data-mux-video');
        if (muxIdx !== null && muxIdx !== undefined) { await muxAndDownloadVideoWithAudio(Number(muxIdx), e.target.closest('[data-mux-video]')); }
      });

      function hydrateMediaWidgets() {
        document.querySelectorAll('[data-image-widget]').forEach((wrap) => {
          const idx = Number(wrap.getAttribute('data-image-widget'));
          const img = $('imgRaw-' + idx);
          const input = $('overlayInput-' + idx);
          const posSel = $('overlayPos-' + idx);
          if (!img || !input) return;
          const redraw = () => renderImageWithArabicText(idx);
          if (img.complete && img.naturalWidth > 0) redraw();
          else img.addEventListener('load', redraw, { once: true });
          input.addEventListener('input', redraw);
          posSel.addEventListener('change', redraw);
        });
        document.querySelectorAll('[data-video-widget]').forEach((wrap) => {
          const idx = Number(wrap.getAttribute('data-video-widget'));
          const vid = $('vidEl-' + idx), aud = $('audEl-' + idx);
          if (!vid || !aud) return;
          vid.addEventListener('play', () => { aud.currentTime = Math.min(vid.currentTime, aud.duration || 0); aud.play().catch(() => {}); });
          vid.addEventListener('pause', () => aud.pause());
          vid.addEventListener('seeked', () => { aud.currentTime = Math.min(vid.currentTime, aud.duration || 0); });
        });
      }

      function renderImageWithArabicText(idx) {
        const img = $('imgRaw-' + idx), canvas = $('imgCanvas-' + idx);
        const text = ($('overlayInput-' + idx)?.value || '').trim();
        const pos = $('overlayPos-' + idx)?.value || 'bottom';
        if (!img || !canvas || !img.naturalWidth) return;
        if (!text) { canvas.style.display = 'none'; img.style.display = 'block'; return; }
        const w = img.naturalWidth, h = img.naturalHeight;
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const bandH = Math.round(h * 0.22);
        let yBand = h - bandH, yText = h - Math.round(bandH * 0.44);
        if (pos === 'top') { yBand = 0; yText = Math.round(bandH * 0.56); }
        else if (pos === 'center') { yBand = Math.round((h - bandH) / 2); yText = Math.round(h / 2); }
        ctx.fillStyle = 'rgba(7, 13, 12, 0.72)';
        ctx.fillRect(0, yBand, w, bandH);
        ctx.font = '700 ' + Math.max(28, Math.round(w * 0.072)) + 'px Cairo, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(text, w / 2, yText, w * 0.88);
        img.style.display = 'none'; canvas.style.display = 'block';
      }

      function downloadCompositedImage(idx) {
        const canvas = $('imgCanvas-' + idx), img = $('imgRaw-' + idx);
        const text = ($('overlayInput-' + idx)?.value || '').trim();
        const a = document.createElement('a');
        a.download = 'image-' + Date.now() + '.png';
        a.href = (text && canvas && canvas.width > 0) ? canvas.toDataURL('image/png') : (img?.src || '');
        a.click();
      }

      async function muxAndDownloadVideoWithAudio(idx, btn) {
        const vid = $('vidEl-' + idx), aud = $('audEl-' + idx);
        if (!vid || !aud) return;
        const old = btn.textContent;
        btn.disabled = true; btn.textContent = 'جاري الدمج...';
        try {
          const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const dest = audioCtx.createMediaStreamDestination();
          const audBuf = await audioCtx.decodeAudioData(await (await fetch(aud.src)).arrayBuffer());
          const srcNode = audioCtx.createBufferSource();
          srcNode.buffer = audBuf; srcNode.connect(dest);
          vid.currentTime = 0; vid.muted = true;
          const combined = new MediaStream([...vid.captureStream().getVideoTracks(), ...dest.stream.getAudioTracks()]);
          const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus') ? 'video/webm;codecs=vp9,opus' : 'video/webm';
          const recorder = new MediaRecorder(combined, { mimeType: mime });
          const chunks = [];
          recorder.ondataavailable = (ev) => { if (ev.data.size > 0) chunks.push(ev.data); };
          const done = new Promise((r) => { recorder.onstop = () => r(new Blob(chunks, { type: mime })); });
          recorder.start(); srcNode.start(0); await vid.play();
          await new Promise((r) => { vid.onended = r; setTimeout(r, Math.max(6000, (vid.duration || 5) * 1000 + 800)); });
          recorder.stop(); try { srcNode.stop(); } catch {} await audioCtx.close(); vid.muted = false;
          const url = URL.createObjectURL(await done);
          const a = document.createElement('a'); a.href = url; a.download = 'video-' + Date.now() + '.webm'; a.click();
          setTimeout(() => URL.revokeObjectURL(url), 4000);
        } catch (err) { alert(err.message || 'تعذر الدمج.'); }
        finally { btn.disabled = false; btn.textContent = old; }
      }

      // Artifact & Live Cloud Hosting Drawer
      function openArtifactDrawer(artifact) {
        state.currentArtifact = artifact;
        drawerTitle.textContent = artifact.title || 'معاينة التطبيق الحي';
        drawerBody.classList.remove('show-code');
        artifactIframe.srcdoc = artifact.code;
        artifactCodePre.textContent = artifact.code;
        const pubBtn = $('publishHostedBtn');
        if (pubBtn) pubBtn.textContent = artifact.liveUrl ? 'فتح الرابط الحي' : 'نشر رابط حي';
        artifactDrawer.classList.add('open');
      }
      function closeArtifactDrawer() {
        artifactDrawer.classList.remove('open', 'fullscreen');
        artifactIframe.srcdoc = '';
      }
      $('closeDrawerBtn').addEventListener('click', closeArtifactDrawer);
      $('fullscreenDrawerBtn').addEventListener('click', () => artifactDrawer.classList.toggle('fullscreen'));
      $('tabPreviewBtn').addEventListener('click', () => drawerBody.classList.remove('show-code'));
      $('tabCodeBtn').addEventListener('click', () => drawerBody.classList.add('show-code'));
      $('publishHostedBtn').addEventListener('click', async () => {
        if (!state.currentArtifact) return;
        const btn = $('publishHostedBtn');
        if (state.currentArtifact.liveUrl) {
          window.open(state.currentArtifact.liveUrl, '_blank', 'noopener');
          return;
        }
        btn.disabled = true;
        btn.textContent = 'جاري النشر...';
        try {
          const res = await apiFetch('/api/apps/publish', {
            method: 'POST',
            body: JSON.stringify({
              projectId: state.activeProjectId || null,
              title: state.currentArtifact.title || 'تطبيق سحابي حي',
              htmlCode: state.currentArtifact.code,
            }),
          });
          if (res?.app?.liveUrl) {
            state.currentArtifact.liveUrl = res.app.liveUrl;
            state.currentArtifact.shortUrl = res.app.shortUrl;
            btn.textContent = 'فتح الرابط الحي';
            loadHostedApps();
            window.open(res.app.liveUrl, '_blank', 'noopener');
          }
        } catch (err) {
          alert(err.message || 'تعذر النشر.');
          btn.textContent = 'رابط حي';
        } finally { btn.disabled = false; }
      });
      $('copyArtifactBtn').addEventListener('click', () => {
        if (!state.currentArtifact) return;
        navigator.clipboard.writeText(state.currentArtifact.code);
        $('copyArtifactBtn').textContent = 'تم ✓';
        setTimeout(() => { $('copyArtifactBtn').textContent = 'نسخ'; }, 1200);
      });
      $('downloadHtmlBtn').addEventListener('click', () => {
        if (!state.currentArtifact) return;
        const url = URL.createObjectURL(new Blob([state.currentArtifact.code], { type: 'text/html;charset=utf-8' }));
        const a = document.createElement('a'); a.href = url;
        a.download = (state.currentArtifact.title || 'artifact').replace(/[^\\w\\u0600-\\u06FF-]+/g, '-') + '.html';
        a.click(); setTimeout(() => URL.revokeObjectURL(url), 3000);
      });
      function sanitizePrintableHtml(rawHtml) {
        try {
          const parser = new DOMParser();
          const doc = parser.parseFromString(String(rawHtml || ''), 'text/html');
          doc.querySelectorAll('script, iframe, object, embed, form, base, meta[http-equiv="refresh"]').forEach((el) => el.remove());
          doc.querySelectorAll('*').forEach((el) => {
            for (const attr of [...el.attributes]) {
              const name = attr.name.toLowerCase();
              const val = String(attr.value || '').trim().toLowerCase();
              if (name.startsWith('on') || ((name === 'href' || name === 'src' || name === 'xlink:href') && /^(javascript|vbscript|data:text\\/html):/.test(val))) {
                el.removeAttribute(attr.name);
              }
            }
          });
          return '<!DOCTYPE html>' + doc.documentElement.outerHTML;
        } catch {
          return String(rawHtml || '').replace(/<script\\b[\\s\\S]*?<\\/script>/gi, '');
        }
      }
      $('exportPdfBtn').addEventListener('click', () => {
        if (!state.currentArtifact) return;
        const safeHtml = sanitizePrintableHtml(state.currentArtifact.code);
        const printHead = '<meta http-equiv="Content-Security-Policy" content="default-src \\'none\\'; style-src \\'unsafe-inline\\' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src data: blob: https:;"><style>@page{size:A4;margin:12mm;}body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}</style>';
        const finalHtml = /<\\/head>/i.test(safeHtml) ? safeHtml.replace(/<\\/head>/i, printHead + '</head>') : printHead + safeHtml;
        const win = window.open('', '_blank', 'width=900,height=1100');
        if (!win) { alert('يرجى السماح بالنوافذ المنبثقة.'); return; }
        win.document.open(); win.document.write(finalHtml); win.document.close(); win.focus();
        setTimeout(() => { win.print(); }, 500);
      });

      // Composer Input, Live 3D Typing Coupling, Voice & SSE Streaming
      function autoResizeTextarea() {
        promptInput.style.height = 'auto';
        promptInput.style.height = Math.min(160, promptInput.scrollHeight) + 'px';
      }
      promptInput.addEventListener('input', () => {
        autoResizeTextarea();
        if (!state.messages.length && state.motionPref !== 'off') trigger3dEnergyBurst(2);
      });
      promptInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
      });
      sendBtn.addEventListener('click', () => sendMessage());

      micBtn.addEventListener('click', () => {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) { alert('المتصفح لا يدعم الإملاء الصوتي.'); return; }
        if (state.isRecording && state.recognition) { state.recognition.stop(); return; }
        const rec = new SpeechRec();
        rec.lang = state.uiLang === 'en' ? 'en-US' : 'ar-SA';
        rec.interimResults = true;
        const baseText = promptInput.value ? promptInput.value + ' ' : '';
        rec.onstart = () => { state.isRecording = true; micBtn.classList.add('recording'); };
        rec.onresult = (ev) => {
          let t = ''; for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript;
          promptInput.value = baseText + t; autoResizeTextarea();
        };
        rec.onend = rec.onerror = () => { state.isRecording = false; micBtn.classList.remove('recording'); };
        state.recognition = rec; rec.start();
      });

      async function sendMessage(opts = {}) {
        const isRegenerate = Boolean(opts && opts.regenerate);
        const text = promptInput.value.trim();
        const attachedImage = isRegenerate ? null : state.pendingImageDataUrl;
        const attachedFile = isRegenerate ? null : state.pendingFile;
        if ((!isRegenerate && !text && !attachedImage && !attachedFile) || state.sending) return;

        const priorHistoryForSnapshot = state.activeProjectId
          ? state.messages.slice(-16).map((m) => ({
              role: m.role,
              content: String(m.content || '').slice(0, 12000),
              model: m.model || null,
            }))
          : [];

        state.sending = true;
        sendBtn.disabled = true;

        if (!isRegenerate) {
          promptInput.value = '';
          autoResizeTextarea();
          state.pendingImageDataUrl = null;
          state.pendingFile = null;
          $('visionFileInput').value = '';
          $('docFileInput').value = '';
          $('visionPreviewBar').classList.remove('visible');
          $('filePreviewBar').classList.remove('visible');
          state.messages.push({
            role: 'user',
            content: text || (attachedFile ? 'تحليل الملف المرفق' : 'تحليل الصورة المرفقة'),
            mediaMeta: attachedImage ? { imageDataUrl: attachedImage } : attachedFile ? { fileName: attachedFile.name } : null,
          });
        } else if (state.messages.length && state.messages[state.messages.length - 1].role === 'assistant') {
          state.messages.pop();
        }
        renderMessages();

        const isMoaRun = state.intelligenceMode === 'moa' || /^\\/moa\\b/i.test(text);
        const initStatusText = state.taskMode === 'image'
          ? 'جاري توليد الصورة عبر FLUX / Leonardo...'
          : isMoaRun
            ? 'جاري تشغيل مجلس ائتلاف النماذج المتعددة (MoA) بالتوازي والتحكيم العلمي...'
            : state.taskMode === 'code'
              ? 'جاري بناء التطبيق وتجهيز الاستضافة السحابية الحية...'
              : state.webSearch
                ? 'جاري البحث الحي في الويب وجمع المصادر...'
                : state.intelligenceMode === 'deep'
                  ? 'جاري الاستدلال والتدقيق الذاتي...'
                  : 'جاري المعالجة...';

        const liveWrap = document.createElement('div');
        liveWrap.id = 'liveStreamMsg';
        liveWrap.className = 'msg assistant';
        liveWrap.innerHTML =
          '<div class="msg-bubble">' +
            '<div id="liveStreamSources"></div>' +
            '<div id="liveStreamThinkWrap"></div>' +
            '<div id="liveStreamContent" class="md-content"><span style="color:var(--text-secondary);">' + escapeHtml(initStatusText) + '</span><span class="stream-cursor"></span></div>' +
          '</div>' +
          '<div id="liveStreamMeta" class="msg-meta"></div>';
        messagesContainer.appendChild(liveWrap);
        scrollToBottom();

        try {
          if (navigator.onLine === false && text) {
            $('liveStreamMsg')?.remove();
            state.messages.push({
              role: 'assistant',
              content: answerOfflineLocally(text),
              model: 'offline-local',
              failover: { modelLabel: 'محرك أوفلاين محلي' },
            });
            renderMessages();
            saveLocalHistoryBackup();
            return;
          }

          const activeProjObj = state.activeProjectId ? state.projects.find((p) => p.id === state.activeProjectId) : null;
          const payload = {
            projectId: state.activeProjectId,
            sessionSnapshot: activeProjObj
              ? {
                  title: activeProjObj.title,
                  systemPrompt: activeProjObj.system_prompt || '',
                  sessionStatus: activeProjObj.session_status || 'active',
                  messages: priorHistoryForSnapshot,
                }
              : undefined,
            message: text,
            imageDataUrl: attachedImage,
            fileAttachment: attachedFile,
            regenerate: isRegenerate,
            mode: state.taskMode,
            model: state.routingMode === 'manual' ? state.selectedModel : 'auto',
            intelligenceMode: state.intelligenceMode,
            deepThinking: state.intelligenceMode === 'deep' || state.intelligenceMode === 'moa',
            responseLang: state.responseLang,
            personaId: state.personaId,
            webSearch: state.webSearch,
            userMemory: getUserMemoryList(),
            imageEngine: $('chatImgEngine')?.value || 'auto',
            imageStyle: $('chatImgStyle')?.value || 'auto',
            imageAspect: $('chatImgRatio')?.value || '1:1',
            withVoiceover: state.taskMode === 'video' ? true : null,
          };

          const res = await fetch('/api/chat/stream', {
            method: 'POST',
            headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
            credentials: 'same-origin',
            body: JSON.stringify(payload),
          });

          if (!res.ok) {
            const errJson = await res.json().catch(() => ({}));
            throw new Error(errJson?.error?.message || 'HTTP ' + res.status);
          }

          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buf = '';
          let streamedText = '';
          let streamedReasoning = '';
          let currentEvent = '';
          let finalData = null;

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });

            let idx;
            while ((idx = buf.indexOf('\\n')) >= 0) {
              const line = buf.slice(0, idx).trim();
              buf = buf.slice(idx + 1);
              if (line.startsWith('event:')) {
                currentEvent = line.slice(6).trim();
              } else if (line.startsWith('data:')) {
                const rawJson = line.slice(5).trim();
                if (!rawJson) continue;
                const evData = JSON.parse(rawJson);
                if (currentEvent === 'sources') {
                  $('liveStreamSources').innerHTML = renderSourcesStrip(evData.sources || []);
                  scrollToBottom();
                } else if (currentEvent === 'meta') {
                  $('liveStreamMeta').innerHTML = '<span class="meta-pill' + (evData.moaCouncil ? ' byok' : '') + '">' + escapeHtml(evData.modelLabel || evData.model) + '</span>';
                } else if (currentEvent === 'reasoning') {
                  streamedReasoning += evData.delta || '';
                  let thinkPre = $('liveStreamThink');
                  if (!thinkPre) {
                    $('liveStreamThinkWrap').innerHTML = '<details class="think-box"><summary>جاري الاستدلال والتدقيق الداخلي...</summary><pre id="liveStreamThink"></pre></details>';
                    thinkPre = $('liveStreamThink');
                  }
                  thinkPre.textContent = streamedReasoning;
                } else if (currentEvent === 'token') {
                  streamedText += evData.delta || '';
                  $('liveStreamContent').innerHTML = renderMarkdown(streamedText) + '<span class="stream-cursor"></span>';
                  scrollToBottom();
                } else if (currentEvent === 'done') {
                  finalData = evData;
                } else if (currentEvent === 'error') {
                  throw new Error(evData.message || 'خطأ أثناء البث');
                }
              }
            }
          }

          if (finalData) {
            state.activeProjectId = finalData.project.id;
            const existingIdx = state.projects.findIndex((p) => p.id === finalData.project.id);
            const projEntry = {
              ...finalData.project,
              session_status: finalData.project.session_status || (existingIdx >= 0 ? state.projects[existingIdx].session_status : 'active') || 'active',
              updated_at: Date.now(),
            };
            if (existingIdx >= 0) state.projects[existingIdx] = projEntry;
            else state.projects.unshift(projEntry);

            if (!isRegenerate) {
              state.messages.pop();
              state.messages.push(finalData.userMessage, finalData.assistantMessage);
            } else {
              state.messages.push(finalData.assistantMessage);
            }
            renderMessages();
            renderProjectsList();
            renderSessionTabsBar();
            updateProjectToolbar();
            saveLocalHistoryBackup();
            if (finalData.artifact) loadHostedApps();
            await Promise.all([loadProjects(), loadStatus()]);
          }
        } catch (err) {
          $('liveStreamMsg')?.remove();
          if (text && (navigator.onLine === false || /Failed to fetch|NetworkError|load failed/i.test(String(err?.message || '')))) {
            state.messages.push({
              role: 'assistant',
              content: answerOfflineLocally(text),
              model: 'offline-local',
              failover: { modelLabel: 'محرك أوفلاين محلي' },
            });
          } else {
            state.messages.push({ role: 'assistant', content: 'تعذر إتمام الطلب: ' + (err.message || 'خطأ غير متوقع'), model: 'gateway' });
          }
          renderMessages();
          saveLocalHistoryBackup();
        } finally {
          state.sending = false;
          sendBtn.disabled = false;
          promptInput.focus();
        }
      }

      // Mobile Sidebar & Safe Markdown Renderer
      function closeMobileSidebar() { $('sidebar').classList.remove('open'); $('sidebarScrim').classList.remove('open'); }
      $('mobileMenuBtn').addEventListener('click', () => { $('sidebar').classList.toggle('open'); $('sidebarScrim').classList.toggle('open'); });
      $('sidebarScrim').addEventListener('click', closeMobileSidebar);

      function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
      function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

      function parseMarkdownTables(text) {
        const lines = text.split('\\n');
        const out = [];
        let i = 0;
        while (i < lines.length) {
          const line = lines[i], next = lines[i + 1] || '';
          if (line.includes('|') && /^\\s*\\|?[\\s:-]+\\|[\\s|:-]+$/.test(next)) {
            const splitRow = (r) => r.trim().replace(/^\\|/, '').replace(/\\|$/, '').split('|').map((c) => c.trim());
            const headers = splitRow(line), rows = [];
            i += 2;
            while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') { rows.push(splitRow(lines[i])); i++; }
            out.push('<table><thead><tr>' + headers.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>');
          } else { out.push(line); i++; }
        }
        return out.join('\\n');
      }

      function renderMarkdown(md) {
        const blocks = [];
        let src = String(md || '').replace(/\\r\\n/g, '\\n');
        src = src.replace(/\`\`\`([a-zA-Z0-9_-]*)\\n([\\s\\S]*?)\`\`\`/g, (_, lang, code) => {
          const idx = blocks.length;
          const isHtml = /^(html|htm)$/i.test(lang || '') && code.trim().length > 40;
          const previewBtn = isHtml ? '<button type="button" class="btn-ghost-sm accent" data-preview-code="' + escapeAttr(code) + '">معاينة حية</button>' : '';
          blocks.push('<div class="code-block-wrap"><div class="code-block-head"><span>' + escapeHtml(lang || 'code') + '</span><div style="display:flex; gap:6px;">' + previewBtn + '<button type="button" class="btn-ghost-sm" data-copy-text="' + escapeAttr(code) + '">نسخ</button></div></div><pre><code>' + escapeHtml(code) + '</code></pre></div>');
          return '@@CODEBLOCK_' + idx + '@@';
        });
        let html = escapeHtml(src);
        html = parseMarkdownTables(html);
        html = html.replace(/^---+$|^\\*\\*\\*+$/gm, '<hr>');
        html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^# (.+)$/gm, '<h1>$1</h1>');
        html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');
        html = html.replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s)"']+)\\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
        html = html.replace(/\`([^\`\\n]+)\`/g, '<code>$1</code>').replace(/\\*\\*([^\\*]+)\\*\\*/g, '<strong>$1</strong>').replace(/\\*([^\\*\\n]+)\\*/g, '<em>$1</em>');
        html = html.replace(/(?:^\\d+\\. .+\\n?)+/gm, (b) => '<ol>' + b.trim().split('\\n').map((l) => '<li>' + l.replace(/^\\d+\\. /, '') + '</li>').join('') + '</ol>');
        html = html.replace(/(?:^[-*] .+\\n?)+/gm, (b) => '<ul>' + b.trim().split('\\n').map((l) => '<li>' + l.replace(/^[-*] /, '') + '</li>').join('') + '</ul>');
        html = html.split(/\\n{2,}/).map((c) => {
          const t = c.trim();
          if (!t) return '';
          if (/^<(h[1-3]|ul|ol|blockquote|div|table|hr)/.test(t) || /^@@CODEBLOCK_\\d+@@$/.test(t)) return t;
          return '<p>' + t.replace(/\\n/g, '<br>') + '</p>';
        }).join('');
        return html.replace(/@@CODEBLOCK_(\\d+)@@/g, (_, i) => blocks[Number(i)] || '');
      }

      function scrollToBottom() { messagesScroll.scrollTop = messagesScroll.scrollHeight; }

      init();
    })();
  </script>
</body>
</html>`;
}
__name(renderStudioHtml, "renderStudioHtml");

// src/api/routes.js
async function handleRequest(request, env, ctx) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const method = request.method.toUpperCase();
  const isLocalHost = url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "[::1]";
  if (url.protocol === "http:" && !isLocalHost && env?.ENFORCE_HTTPS !== "false") {
    const httpsUrl = new URL(request.url);
    httpsUrl.protocol = "https:";
    return new Response(null, {
      status: 308,
      headers: {
        Location: httpsUrl.toString(),
        ...SECURITY_HEADERS
      }
    });
  }
  const isOpenAiApi = path.startsWith("/v1/");
  const secHeaders = buildSecurityHeaders(request);
  const corsHeaders = { ...secHeaders, ...buildCorsHeaders(request, env, isOpenAiApi) };
  if (method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }
  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > GATEWAY_CONFIG.maxRequestBytes) {
    return errorResponse("Request payload exceeds 5 MB limit.", 413, "payload_too_large", corsHeaders);
  }
  const db = createRepository(env);
  const media = createMediaStore(env);
  const signingSecret = getMasterSigningSecret(env);
  if (method === "GET" && (path === "/apple-touch-icon.png" || path === "/icon-192.png" || path === "/icon-512.png")) {
    const b64 = path === "/apple-touch-icon.png" ? ICON_180_PNG_B64 : path === "/icon-192.png" ? ICON_192_PNG_B64 : ICON_512_PNG_B64;
    return new Response(base64ToUint8Array(b64), {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=604800",
        ...secHeaders
      }
    });
  }
  if (method === "GET" && (path === "/favicon.ico" || path === "/icon-192.svg" || path === "/icon-512.svg")) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f1f1a"/><stop offset="100%" stop-color="#07100e"/></linearGradient></defs><rect width="128" height="128" rx="28" fill="url(#g)" stroke="#10b981" stroke-width="4"/><text x="64" y="80" text-anchor="middle" font-family="monospace" font-weight="800" font-size="52" fill="#34d399">{I}</text></svg>';
    return new Response(svg, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=86400",
        ...SECURITY_HEADERS
      }
    });
  }
  if (method === "GET" && path === "/install/windows.bat") {
    const appUrl = url.origin;
    const batLines = [
      "@echo off",
      "chcp 65001 >nul",
      "title Free AI Gateway — Windows Installer (Yasser Abbas Haroon)",
      "echo ------------------------------------------------------------------------",
      "echo   Free AI Gateway v7.0 — Windows Desktop App Installer",
      "echo   Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.",
      "echo ------------------------------------------------------------------------",
      "echo.",
      `set "APP_URL=${appUrl}"`,
      'set "BROWSER="',
      'if exist "%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe" set "BROWSER=%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe"',
      'if not defined BROWSER if exist "%ProgramFiles%\\Microsoft\\Edge\\Application\\msedge.exe" set "BROWSER=%ProgramFiles%\\Microsoft\\Edge\\Application\\msedge.exe"',
      'if not defined BROWSER if exist "%ProgramFiles%\\Google\\Chrome\\Application\\chrome.exe" set "BROWSER=%ProgramFiles%\\Google\\Chrome\\Application\\chrome.exe"',
      'if not defined BROWSER if exist "%LocalAppData%\\Google\\Chrome\\Application\\chrome.exe" set "BROWSER=%LocalAppData%\\Google\\Chrome\\Application\\chrome.exe"',
      "if not defined BROWSER (",
      "  echo Opening in default browser...",
      '  start "" "%APP_URL%"',
      "  exit /b 0",
      ")",
      "echo Creating Desktop and Start Menu shortcuts for standalone app mode...",
      `powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws = New-Object -ComObject WScript.Shell; $d = [Environment]::GetFolderPath('Desktop'); $s = $ws.CreateShortcut("$d\\Free AI Gateway.lnk"); $s.TargetPath = '%BROWSER%'; $s.Arguments = '--app=%APP_URL%'; $s.Description = 'Free AI Gateway - Yasser Abbas Haroon'; $s.Save(); $sm = [Environment]::GetFolderPath('Programs'); $s2 = $ws.CreateShortcut("$sm\\Free AI Gateway.lnk"); $s2.TargetPath = '%BROWSER%'; $s2.Arguments = '--app=%APP_URL%'; $s2.Description = 'Free AI Gateway - Yasser Abbas Haroon'; $s2.Save()"`,
      "echo.",
      "echo Done! Launching Free AI Gateway as a standalone Windows App...",
      'start "" "%BROWSER%" --app="%APP_URL%"',
      "timeout /t 2 >nul"
    ].join("\r\n");
    return new Response(batLines, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": 'attachment; filename="Install-FreeAI-Gateway-Windows.bat"',
        ...SECURITY_HEADERS
      }
    });
  }
  if (method === "GET" && path === "/manifest.webmanifest") {
    const manifest = {
      id: "/",
      name: "Free AI Gateway — Yasser Abbas Haroon",
      short_name: "Free AI",
      description: "بوابة واستوديو الذكاء الاصطناعي الموحّد (Windows · Android · iPhone) — © 2026 Yasser Abbas Haroon",
      start_url: "/?source=pwa",
      scope: "/",
      display: "standalone",
      display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
      orientation: "any",
      dir: "rtl",
      lang: "ar",
      background_color: "#07100e",
      theme_color: "#07100e",
      categories: ["productivity", "utilities", "developer"],
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
        { src: "/icon-192.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }
      ],
      shortcuts: [
        { name: "محادثة جديدة", short_name: "جديد", url: "/?mode=auto", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
        { name: "توليد صورة FLUX", short_name: "صورة", url: "/?mode=image", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
        { name: "سيرة ذاتية PDF", short_name: "CV PDF", url: "/?mode=document", icons: [{ src: "/icon-192.png", sizes: "192x192" }] }
      ]
    };
    return new Response(JSON.stringify(manifest), {
      status: 200,
      headers: {
        "Content-Type": "application/manifest+json; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
        ...SECURITY_HEADERS
      }
    });
  }
  if (method === "GET" && path === "/api/offline-pack") {
    return jsonResponse(OFFLINE_KNOWLEDGE_PACK, 200, {
      ...corsHeaders,
      "Cache-Control": "public, max-age=3600"
    });
  }
  if (method === "GET" && path === "/api/skills") {
    return jsonResponse({ version: GATEWAY_CONFIG.version, skills: BUILTIN_SKILLS }, 200, {
      ...corsHeaders,
      "Cache-Control": "public, max-age=3600"
    });
  }
  if (method === "GET" && path === "/presentation") {
    return new Response(renderPresentationDeckHtml({ appOrigin: url.origin }), {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy": buildHtmlCsp(false),
        "Cache-Control": "public, max-age=300",
        ...secHeaders
      }
    });
  }
  const hostedAppMatch = path.match(/^\/app\/([A-Za-z0-9_-]{3,48})$/);
  if (method === "GET" && hostedAppMatch) {
    await db.init();
    const appId = hostedAppMatch[1];
    const portableParam = url.searchParams.get("p") || "";
    let appRecord = await db.getPublishedApp(appId);
    if (!appRecord && portableParam) {
      const decoded = await decodePortableAppBundle(portableParam, getCandidateSigningSecrets(env));
      if (decoded) {
        appRecord = { id: appId, title: decoded.title, html_code: decoded.htmlCode };
      }
    }
    if (!appRecord) {
      return errorResponse("التطبيق المطلوب غير موجود أو انتهت صلاحية الرابط المؤقت.", 404, "app_not_found", corsHeaders);
    }
    const appShellCsp = [
      "default-src 'none'",
      "script-src 'unsafe-inline'",
      "style-src 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "frame-src 'self' blob: data:",
      "base-uri 'none'",
      "frame-ancestors 'self'"
    ].join("; ");
    const { "X-Frame-Options": _omitXfo, ...appSecHeaders } = secHeaders;
    return new Response(
      renderHostedAppShell({
        appId: appRecord.id,
        title: appRecord.title,
        htmlCode: appRecord.html_code
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Security-Policy": appShellCsp,
          "Referrer-Policy": "no-referrer",
          "Cache-Control": "no-store",
          ...appSecHeaders
        }
      }
    );
  }
  if (method === "GET" && path === "/sw.js") {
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
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-cache",
        ...SECURITY_HEADERS
      }
    });
  }
  if (method === "GET" && (path === "/" || path === "/index.html")) {
    const tsSiteKey = String(env?.TURNSTILE_SITE_KEY || "").trim();
    return new Response(
      renderStudioHtml({
        turnstileSiteKey: tsSiteKey,
        allowPublicSignup: env?.ALLOW_PUBLIC_SIGNUP !== "false"
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Security-Policy": buildHtmlCsp(Boolean(tsSiteKey)),
          "Cache-Control": "no-store",
          ...secHeaders
        }
      }
    );
  }
  if (method === "GET" && path === "/api/health") {
    return jsonResponse(
      {
        ok: true,
        service: GATEWAY_CONFIG.brandName,
        author: GATEWAY_CONFIG.author,
        copyright: GATEWAY_CONFIG.copyright,
        version: GATEWAY_CONFIG.version,
        utcDay: getUtcDayString(),
        multiTenant: true,
        allowPublicSignup: env?.ALLOW_PUBLIC_SIGNUP !== "false",
        turnstileEnabled: Boolean(env?.TURNSTILE_SECRET_KEY),
        gatewayKeyConfigured: Boolean(env?.GATEWAY_KEY && env.GATEWAY_KEY.trim().length > 0),
        bindings: {
          db: db.isPersistent,
          ai: Boolean(env?.AI && typeof env.AI.run === "function"),
          media: media.isPersistent
        },
        configuredProviders: {
          google: Boolean(env?.GEMINI_KEY),
          groq: Boolean(env?.GROQ_KEY),
          nvidia: Boolean(env?.NVIDIA_KEY),
          openrouter: Boolean(env?.OPENROUTER_KEY),
          kilo: Boolean(env?.KILO_KEY),
          cloudflare: Boolean(env?.AI && typeof env.AI.run === "function"),
          huggingface: true
        }
      },
      200,
      corsHeaders
    );
  }
  if (method === "GET" && path.startsWith("/api/media/")) {
    const rawKey = decodeURIComponent(path.slice("/api/media/".length));
    const sigCheck = await verifyMediaSignature(rawKey, url, signingSecret);
    if (!sigCheck.ok) {
      await db.init();
      const auth2 = await authenticateRequest(request, env, db);
      if (!auth2.ok) {
        return errorResponse(sigCheck.reason || "Unauthorized media access.", 401, "authentication_error", corsHeaders);
      }
      if (auth2.user.role !== "admin" && !rawKey.includes(`/${auth2.user.id}/`)) {
        return errorResponse("Forbidden media resource.", 403, "forbidden", corsHeaders);
      }
    }
    return media.serve(rawKey, request);
  }
  await db.init();
  if (path.startsWith("/api/") && !["GET", "HEAD", "OPTIONS"].includes(method)) {
    const csrfCheck = verifyCsrfOrigin(request, env);
    if (!csrfCheck.ok) {
      await db.logRequest({
        endpoint: path,
        taskType: "security_csrf_blocked",
        status: 403
      });
      return errorResponse(csrfCheck.error, 403, "csrf_error", corsHeaders);
    }
  }
  const clientIp = getClientIp(request);
  if (method === "POST" && path === "/api/auth/register") {
    if (env?.ALLOW_PUBLIC_SIGNUP === "false") {
      return errorResponse("التسجيل العام مغلق حالياً من قبل الإدارة.", 403, "signup_disabled", corsHeaders);
    }
    const rl = await db.checkDistributedRateLimit(`signup:${clientIp}`, 10, 60 * 60 * 1e3);
    if (!rl.allowed) {
      await db.logRequest({ endpoint: path, taskType: "security_signup_ratelimit", status: 429 });
      return errorResponse("تم تجاوز حد محاولات التسجيل. حاول لاحقاً.", 429, "rate_limit_error", {
        ...corsHeaders,
        "Retry-After": String(rl.retryAfterSec)
      });
    }
    const body = await parseJsonBody(request);
    const tsCheck = await verifyTurnstileIfConfigured(body?.turnstileToken, clientIp, env);
    if (!tsCheck.ok) return errorResponse(tsCheck.error, 400, "turnstile_failed", corsHeaders);
    const email = cleanCredentialInput(body?.email).toLowerCase();
    const password = String(body?.password || "");
    const displayName = String(body?.displayName || "").trim();
    const rememberMe = body?.rememberMe !== false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return errorResponse("يرجى إدخال بريد إلكتروني صحيح.", 400, "invalid_email", corsHeaders);
    }
    if (password.length < 8) {
      return errorResponse("يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.", 400, "weak_password", corsHeaders);
    }
    try {
      const passwordHash = await hashPassword(password);
      const user = await db.createUser({ email, displayName, passwordHash, role: "user" });
      const ttlMs = rememberMe ? 3650 * 24 * 60 * 60 * 1e3 : 24 * 60 * 60 * 1e3;
      const sess = await db.createSession(user, {
        ip: clientIp,
        userAgent: request.headers.get("User-Agent") || "",
        ttlMs,
        persistent: rememberMe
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
          copyright: GATEWAY_CONFIG.copyright
        },
        201,
        {
          ...corsHeaders,
          "Set-Cookie": buildSessionCookie(sess.rawToken, request, rememberMe ? PERSISTENT_COOKIE_MAX_AGE_SEC : 0)
        }
      );
    } catch (err) {
      return errorResponse(err?.message || "Registration failed.", err?.status || 400, "registration_error", corsHeaders);
    }
  }
  if (method === "POST" && path === "/api/auth/login") {
    const lockout2 = checkAuthLockout(clientIp);
    if (lockout2.locked) {
      await db.logRequest({ endpoint: path, taskType: "security_auth_lockout", status: 429 });
      return errorResponse(`تم إيقاف المحاولات مؤقتاً لمدة ${lockout2.retryAfterSec} ثانية.`, 429, "rate_limit_error", {
        ...corsHeaders,
        "Retry-After": String(lockout2.retryAfterSec)
      });
    }
    const distRl = await db.checkDistributedRateLimit(`login:${clientIp}`, 25, 15 * 60 * 1e3);
    if (!distRl.allowed) {
      await db.logRequest({ endpoint: path, taskType: "security_auth_ratelimit", status: 429 });
      return errorResponse("تم تجاوز عدد محاولات تسجيل الدخول. حاول بعد قليل.", 429, "rate_limit_error", {
        ...corsHeaders,
        "Retry-After": String(distRl.retryAfterSec)
      });
    }
    const body = await parseJsonBody(request);
    const tsCheck = await verifyTurnstileIfConfigured(body?.turnstileToken, clientIp, env);
    if (!tsCheck.ok) return errorResponse(tsCheck.error, 400, "turnstile_failed", corsHeaders);
    const rememberMe = body?.rememberMe !== false;
    const expectedMasterKey = cleanCredentialInput(env?.GATEWAY_KEY);
    const cleanGatewayKey = cleanCredentialInput(body?.gatewayKey);
    const cleanEmail = cleanCredentialInput(body?.email).toLowerCase();
    const rawPassword = String(body?.password || "");
    const cleanPasswordKey = cleanCredentialInput(rawPassword);
    let authedUser = null;
    if (cleanGatewayKey) {
      if (!expectedMasterKey) {
        return errorResponse("GATEWAY_KEY غير مضبوط في إعدادات Worker Secrets.", 503, "config_error", corsHeaders);
      }
      if (await timingSafeEqual(cleanGatewayKey, expectedMasterKey)) {
        authedUser = await db.ensureOwnerAdmin(cleanEmail);
      }
    } else if (cleanPasswordKey && expectedMasterKey && await timingSafeEqual(cleanPasswordKey, expectedMasterKey)) {
      authedUser = await db.ensureOwnerAdmin(cleanEmail);
    } else if (cleanEmail && rawPassword) {
      const userRow = await db.findUserByEmail(cleanEmail);
      if (userRow && await verifyPassword(rawPassword, userRow.password_hash)) {
        if (userRow.status !== "active") {
          await db.logRequest({ userId: userRow.id, endpoint: path, taskType: "security_suspended_login", status: 403 });
          return errorResponse("هذا الحساب معلّق من قبل الإدارة.", 403, "account_suspended", corsHeaders);
        }
        authedUser = await db.findUserById(userRow.id);
      }
    }
    if (!authedUser) {
      recordAuthFailure(clientIp);
      await db.logRequest({ endpoint: path, taskType: "security_auth_failure", status: 401 });
      const hintMsg = cleanGatewayKey ? "مفتاح المالك غير مطابق. تأكد من نسخه كاملاً بدون أحرف ناقصة." : "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
      return errorResponse(hintMsg, 401, "authentication_error", corsHeaders);
    }
    clearAuthFailures(clientIp);
    await db.touchUserLogin(authedUser.id);
    const ttlMs = rememberMe ? 3650 * 24 * 60 * 60 * 1e3 : 24 * 60 * 60 * 1e3;
    const sess = await db.createSession(authedUser, {
      ip: clientIp,
      userAgent: request.headers.get("User-Agent") || "",
      ttlMs,
      persistent: rememberMe
    });
    const [todayUsage, eff] = await Promise.all([
      db.getUserUsageToday(authedUser.id),
      db.getEffectiveUserEnv(authedUser.id)
    ]);
    return jsonResponse(
      {
        authenticated: true,
        user: authedUser,
        todayUsage,
        hasByok: Boolean(eff?.hasByok),
        persistentDb: db.isPersistent,
        sessionRecoveryToken: rememberMe ? sess.rawToken : null,
        copyright: GATEWAY_CONFIG.copyright
      },
      200,
      {
        ...corsHeaders,
        "Set-Cookie": buildSessionCookie(sess.rawToken, request, rememberMe ? PERSISTENT_COOKIE_MAX_AGE_SEC : 0)
      }
    );
  }
  if (method === "POST" && path === "/api/auth/logout") {
    const cookies = parseCookies(request);
    const headerSess = cleanCredentialInput(request.headers.get("X-Session-Token"));
    const tokensToRevoke = [cleanCredentialInput(cookies[SESSION_COOKIE_NAME]), headerSess].filter(Boolean);
    for (const tok of tokensToRevoke) {
      const tokenHash = await sha256Hex(tok);
      await db.deleteSessionByHash(tokenHash);
    }
    return jsonResponse({ ok: true }, 200, {
      ...corsHeaders,
      "Set-Cookie": buildClearSessionCookie(request)
    });
  }
  const lockout = checkAuthLockout(clientIp);
  if (lockout.locked) {
    await db.logRequest({ endpoint: path, taskType: "security_auth_lockout", status: 429 });
    return errorResponse(`Too many failed attempts. Retry after ${lockout.retryAfterSec}s.`, 429, "rate_limit_error", {
      ...corsHeaders,
      "Retry-After": String(lockout.retryAfterSec)
    });
  }
  const auth = await authenticateRequest(request, env, db);
  if (!auth.ok) {
    if (auth.status === 401) {
      recordAuthFailure(clientIp);
      await db.logRequest({ endpoint: path, taskType: "security_auth_failure", status: 401 });
    }
    return errorResponse(auth.error, auth.status, "authentication_error", corsHeaders);
  }
  clearAuthFailures(clientIp);
  if (auth.needsCookieReplant && auth.sessionToken) {
    corsHeaders["Set-Cookie"] = buildSessionCookie(
      auth.sessionToken,
      request,
      auth.persistentSession ? PERSISTENT_COOKIE_MAX_AGE_SEC : 0
    );
  }
  const currentUser = auth.user;
  const { effectiveEnv, hasByok, byokProviders } = await db.getEffectiveUserEnv(currentUser.id);
  try {
    if (method === "GET" && path === "/api/auth/me" || method === "POST" && path === "/api/auth/verify") {
      const todayUsage = await db.getUserUsageToday(currentUser.id);
      const meHeaders = { ...corsHeaders };
      if (auth.authType === "session" && auth.persistentSession && auth.sessionToken) {
        meHeaders["Set-Cookie"] = buildSessionCookie(auth.sessionToken, request, PERSISTENT_COOKIE_MAX_AGE_SEC);
      }
      return jsonResponse(
        {
          authenticated: true,
          authType: auth.authType,
          user: currentUser,
          todayUsage,
          hasByok,
          byokProviders,
          sessionRecoveryToken: auth.authType === "session" && auth.persistentSession ? auth.sessionToken : null,
          service: GATEWAY_CONFIG.brandName,
          author: GATEWAY_CONFIG.author,
          copyright: GATEWAY_CONFIG.copyright
        },
        200,
        meHeaders
      );
    }
    if (method === "PATCH" && path === "/api/user/profile") {
      const body = await parseJsonBody(request);
      const displayName = typeof body?.displayName === "string" ? body.displayName.trim().slice(0, 80) : void 0;
      const email = typeof body?.email === "string" ? cleanCredentialInput(body.email).toLowerCase() : void 0;
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return errorResponse("صيغة البريد الإلكتروني غير صحيحة.", 400, "invalid_email", corsHeaders);
      }
      const updatedUser = await db.updateUserProfile(currentUser.id, { displayName, email });
      if (!updatedUser) return errorResponse("تعذر العثور على الحساب.", 404, "not_found", corsHeaders);
      const sess = await db.createSession(updatedUser, {
        ip: clientIp,
        userAgent: request.headers.get("User-Agent") || "",
        ttlMs: 3650 * 24 * 60 * 60 * 1e3,
        persistent: true
      });
      return jsonResponse(
        {
          ok: true,
          user: updatedUser,
          sessionRecoveryToken: sess.rawToken
        },
        200,
        {
          ...corsHeaders,
          "Set-Cookie": buildSessionCookie(sess.rawToken, request, PERSISTENT_COOKIE_MAX_AGE_SEC)
        }
      );
    }
    if (method === "POST" && path === "/api/user/password") {
      if (currentUser.id === "owner-admin") {
        return errorResponse("حساب المالك الرئيسي محمي بمفتاح GATEWAY_KEY في إعدادات السحابة.", 400, "owner_key_managed", corsHeaders);
      }
      const body = await parseJsonBody(request);
      const currentPassword = String(body?.currentPassword || "");
      const newPassword = String(body?.newPassword || "");
      if (newPassword.length < 8) {
        return errorResponse("يجب أن تتكون كلمة المرور الجديدة من 8 أحرف على الأقل.", 400, "weak_password", corsHeaders);
      }
      const fullRow = await db.findUserByEmail(currentUser.email);
      if (fullRow && fullRow.password_hash && fullRow.password_hash !== "stateless-session") {
        if (!currentPassword || !await verifyPassword(currentPassword, fullRow.password_hash)) {
          return errorResponse("كلمة المرور الحالية غير صحيحة.", 401, "invalid_current_password", corsHeaders);
        }
      }
      const newHash = await hashPassword(newPassword);
      await db.updateUserPassword(currentUser.id, newHash);
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }
    if (method === "GET" && path === "/api/user/keys") {
      const keys = await db.listUserApiKeys(currentUser.id);
      return jsonResponse({ keys }, 200, corsHeaders);
    }
    if (method === "POST" && path === "/api/user/keys") {
      const body = await parseJsonBody(request).catch(() => ({}));
      const created = await db.createUserApiKey(currentUser.id, body?.name || "مفتاح OpenAI شخصي");
      return jsonResponse({ key: created }, 201, corsHeaders);
    }
    const delApiKeyMatch = path.match(/^\/api\/user\/keys\/([^/]+)$/);
    if (method === "DELETE" && delApiKeyMatch) {
      await db.revokeUserApiKey(currentUser.id, decodeURIComponent(delApiKeyMatch[1]));
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }
    if (method === "GET" && path === "/api/user/byok") {
      const keys = await db.listUserProviderKeys(currentUser.id);
      return jsonResponse(
        {
          providers: Object.keys(BYOK_PROVIDER_MAP),
          configured: keys
        },
        200,
        corsHeaders
      );
    }
    if (method === "PUT" && path === "/api/user/byok") {
      const body = await parseJsonBody(request);
      if (!body?.provider || !body?.apiKey) {
        return errorResponse('Fields "provider" and "apiKey" are required.', 400, "invalid_request_error", corsHeaders);
      }
      const saved = await db.setUserProviderKey(currentUser.id, body.provider, body.apiKey);
      return jsonResponse({ ok: true, saved }, 200, corsHeaders);
    }
    const delByokMatch = path.match(/^\/api\/user\/byok\/([^/]+)$/);
    if (method === "DELETE" && delByokMatch) {
      await db.deleteUserProviderKey(currentUser.id, decodeURIComponent(delByokMatch[1]));
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }
    if (path.startsWith("/api/admin/")) {
      if (currentUser.role !== "admin") {
        await db.logRequest({ userId: currentUser.id, endpoint: path, taskType: "security_admin_denied", status: 403 });
        return errorResponse("Admin privileges required.", 403, "forbidden", corsHeaders);
      }
      if (method === "GET" && path === "/api/admin/overview") {
        const [users, analytics] = await Promise.all([db.listUsersAdmin(150), db.getDailyAnalytics()]);
        return jsonResponse(
          {
            author: GATEWAY_CONFIG.author,
            utcDay: getUtcDayString(),
            analytics,
            users
          },
          200,
          corsHeaders
        );
      }
      const adminUserMatch = path.match(/^\/api\/admin\/users\/([^/]+)$/);
      if (method === "PATCH" && adminUserMatch) {
        const targetId = decodeURIComponent(adminUserMatch[1]);
        const body = await parseJsonBody(request) || {};
        if (targetId === "owner-admin" && (body.status === "suspended" || body.role && body.role !== "admin")) {
          return errorResponse("Cannot suspend or demote the primary owner account.", 400, "invalid_request_error", corsHeaders);
        }
        const updated = await db.updateUserAdmin(targetId, body);
        if (!updated) return errorResponse("User not found.", 404, "not_found", corsHeaders);
        return jsonResponse({ user: updated }, 200, corsHeaders);
      }
    }
    if (method === "GET" && path === "/v1/models") {
      const nowSec = Math.floor(Date.now() / 1e3);
      const data = [
        {
          id: "auto",
          object: "model",
          created: nowSec,
          owned_by: "yasser-abbas-haroon",
          description: "Automatic task-aware router with multi-provider failover"
        },
        ...TEXT_MODELS.map((m) => ({
          id: m.id,
          object: "model",
          created: nowSec,
          owned_by: m.provider,
          api_model: m.apiModel,
          configured: isModelConfigured(m, effectiveEnv),
          supports_vision: Boolean(m.supportsVision),
          daily_limit: m.dailyLimit,
          rpm_limit: m.rpmLimit
        })),
        { id: MEDIA_MODELS.image.id, object: "model", created: nowSec, owned_by: "cloudflare", modality: "image" },
        { id: MEDIA_MODELS.tts.id, object: "model", created: nowSec, owned_by: "google", modality: "audio" }
      ];
      return jsonResponse({ object: "list", data }, 200, corsHeaders);
    }
    if (method === "POST" && path === "/v1/chat/completions") {
      const quota = await db.checkUserQuota(currentUser, "text", hasByok);
      if (!quota.allowed) return errorResponse(quota.message, 429, "quota_exceeded", corsHeaders);
      const body = await parseJsonBody(request);
      if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
        return errorResponse('Field "messages" must be a non-empty array.', 400, "invalid_request_error", corsHeaders);
      }
      const lastUserMsg = [...body.messages].reverse().find((m) => m.role === "user")?.content || "";
      const intentInfo = classifyIntent(
        typeof lastUserMsg === "string" ? lastUserMsg : JSON.stringify(lastUserMsg),
        "auto"
      );
      const taskType = intentInfo.intent === "code" || intentInfo.intent === "document" ? intentInfo.intent : "chat";
      if (body.stream === true) {
        const streamMeta = await routeChatCompletionStream({
          env: effectiveEnv,
          db,
          messages: body.messages,
          requestedModel: body.model || "auto",
          taskType,
          temperature: body.temperature,
          maxTokens: body.max_tokens,
          allowFallbackOnManual: body.fallback !== false
        });
        const enc3 = new TextEncoder();
        const created = Math.floor(Date.now() / 1e3);
        const readable = new ReadableStream({
          async start(controller) {
            let fullChars = 0;
            try {
              const roleChunk = {
                id: streamMeta.id,
                object: "chat.completion.chunk",
                created,
                model: streamMeta.model,
                choices: [{ index: 0, delta: { role: "assistant" }, finish_reason: null }]
              };
              controller.enqueue(enc3.encode(`data: ${JSON.stringify(roleChunk)}

`));
              for await (const tok of streamMeta.tokenIterator) {
                if (tok.delta) {
                  fullChars += tok.delta.length;
                  const chunk = {
                    id: streamMeta.id,
                    object: "chat.completion.chunk",
                    created,
                    model: streamMeta.model,
                    choices: [{ index: 0, delta: { content: tok.delta }, finish_reason: null }]
                  };
                  controller.enqueue(enc3.encode(`data: ${JSON.stringify(chunk)}

`));
                }
              }
              const compTokens = Math.max(1, Math.ceil(fullChars / 4));
              const totalTokens = streamMeta.promptTokens + compTokens;
              const endChunk = {
                id: streamMeta.id,
                object: "chat.completion.chunk",
                created,
                model: streamMeta.model,
                choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
                usage: {
                  prompt_tokens: streamMeta.promptTokens,
                  completion_tokens: compTokens,
                  total_tokens: totalTokens
                }
              };
              controller.enqueue(enc3.encode(`data: ${JSON.stringify(endChunk)}

`));
              controller.enqueue(enc3.encode("data: [DONE]\n\n"));
              controller.close();
              const finishTasks = Promise.all([
                db.incrementUsage(streamMeta.model, totalTokens),
                db.incrementUserUsage(currentUser.id, "text", totalTokens),
                db.clearCooldown(streamMeta.model),
                db.logRequest({
                  userId: currentUser.id,
                  endpoint: "/v1/chat/completions",
                  taskType,
                  selectedProvider: streamMeta.model,
                  usedByok: hasByok,
                  attempts: streamMeta.attempts.length,
                  latencyMs: Date.now() - streamMeta.startedAt,
                  status: 200
                })
              ]);
              if (ctx?.waitUntil) ctx.waitUntil(finishTasks);
              else await finishTasks;
            } catch (err) {
              controller.enqueue(
                enc3.encode(`data: ${JSON.stringify({ error: { message: sanitizeErrorMessage(err?.message, effectiveEnv) } })}

`)
              );
              controller.close();
            }
          }
        });
        return new Response(readable, {
          status: 200,
          headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive",
            ...corsHeaders,
            ...SECURITY_HEADERS
          }
        });
      }
      const result = await routeChatCompletion({
        env: effectiveEnv,
        db,
        messages: body.messages,
        requestedModel: body.model || "auto",
        taskType,
        temperature: body.temperature,
        maxTokens: body.max_tokens,
        allowFallbackOnManual: body.fallback !== false
      });
      const postTasks = Promise.all([
        db.incrementUserUsage(currentUser.id, "text", result.usage?.total_tokens || 0),
        db.logRequest({
          userId: currentUser.id,
          endpoint: "/v1/chat/completions",
          taskType,
          selectedProvider: result.model,
          usedByok: hasByok,
          cacheHit: Boolean(result.cacheHit),
          attempts: result.attempts.length,
          latencyMs: result.totalMs,
          status: 200
        })
      ]);
      if (ctx?.waitUntil) ctx.waitUntil(postTasks);
      else await postTasks;
      return jsonResponse(buildOpenAiCompletionPayload(result, hasByok), 200, corsHeaders);
    }
    if (method === "POST" && path === "/v1/images/generations") {
      const quota = await db.checkUserQuota(currentUser, "image", false);
      if (!quota.allowed) return errorResponse(quota.message, 429, "quota_exceeded", corsHeaders);
      const body = await parseJsonBody(request);
      const prompt = String(body?.prompt || "").trim();
      if (!prompt) return errorResponse('Field "prompt" is required.', 400, "invalid_request_error", corsHeaders);
      const responseFormat = body?.response_format === "url" ? "url" : "b64_json";
      const img = await invokeFluxImage(prompt, { steps: body?.steps || 4 }, effectiveEnv);
      await Promise.all([
        db.incrementUsage(MEDIA_MODELS.image.id, 1),
        db.incrementUserUsage(currentUser.id, "image", 0)
      ]);
      if (responseFormat === "url") {
        const stored = await media.save({
          bytes: img.bytes,
          contentType: img.contentType,
          extension: img.extension,
          prefix: `images/${currentUser.id}`,
          customMeta: { model: MEDIA_MODELS.image.id, userId: currentUser.id }
        });
        const signed = stored.key ? await signMediaUrl(stored.key, currentUser.id, signingSecret, 3600) : stored.url;
        return jsonResponse(
          { created: Math.floor(Date.now() / 1e3), model: MEDIA_MODELS.image.id, data: [{ url: signed, revised_prompt: prompt }] },
          200,
          corsHeaders
        );
      }
      return jsonResponse(
        {
          created: Math.floor(Date.now() / 1e3),
          model: MEDIA_MODELS.image.id,
          data: [{ b64_json: uint8ArrayToBase64(img.bytes), revised_prompt: prompt }]
        },
        200,
        corsHeaders
      );
    }
    if (method === "POST" && path === "/v1/audio/speech") {
      const body = await parseJsonBody(request);
      const input = String(body?.input || "").trim();
      if (!input) return errorResponse('Field "input" is required.', 400, "invalid_request_error", corsHeaders);
      const tts = await invokeGeminiTts(input, { voiceName: body?.voice || MEDIA_MODELS.tts.defaultVoice }, effectiveEnv);
      await Promise.all([
        db.incrementUsage(MEDIA_MODELS.tts.id, 1),
        db.incrementUserUsage(currentUser.id, "tts", 0)
      ]);
      return new Response(tts.bytes, {
        status: 200,
        headers: {
          "Content-Type": tts.contentType,
          "Content-Disposition": `inline; filename="speech.${tts.extension}"`,
          ...corsHeaders,
          ...SECURITY_HEADERS
        }
      });
    }
    if (method === "GET" && path === "/api/status") {
      const nowMs = Date.now();
      const day = getUtcDayString();
      const [usageMap, cooldownMap, analytics, userUsage] = await Promise.all([
        db.getUsageMap(day),
        db.getCooldownMap(nowMs),
        db.getDailyAnalytics(day),
        db.getUserUsageToday(currentUser.id, day)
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
        let status = "ready";
        if (!configured) status = "unconfigured";
        else if (remaining <= 0) status = "exhausted";
        else if (inCooldown) status = "cooldown";
        if (configured) {
          totalDailyLimit += m.dailyLimit;
          totalUsed += Math.min(used, m.dailyLimit);
          if (status === "ready") readyCount += 1;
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
          percentLeft: m.dailyLimit > 0 ? Math.round(remaining / m.dailyLimit * 100) : 0,
          status,
          cooldownUntil: inCooldown ? cd.untilTs : null,
          cooldownReason: inCooldown ? cd.reason : null,
          notes: m.notes
        };
      });
      const mediaStatus = Object.values(MEDIA_MODELS).map((mm) => {
        const usage = usageMap.get(mm.id) || { count: 0 };
        const used = usage.count;
        const remaining = Math.max(0, mm.dailyLimit - used);
        let configured = true;
        if (mm.provider === "cloudflare") configured = Boolean(effectiveEnv?.AI && typeof effectiveEnv.AI.run === "function");
        else if (mm.provider === "google") configured = Boolean(effectiveEnv?.GEMINI_KEY);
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
          percentLeft: mm.dailyLimit > 0 ? Math.round(remaining / mm.dailyLimit * 100) : 0,
          notes: mm.notes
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
            ai: Boolean(effectiveEnv?.AI && typeof effectiveEnv.AI.run === "function"),
            media: media.isPersistent
          },
          models,
          media: mediaStatus,
          personas: AGENT_PERSONAS.map(({ id, label, shortDesc }) => ({ id, label, shortDesc })),
          imageEngines: IMAGE_ENGINES.map(({ id, label, notes }) => ({ id, label, notes })),
          imageStyles: Object.entries(IMAGE_STYLE_PRESETS).map(([id, v]) => ({ id, label: v.label })),
          imageRatios: Object.entries(IMAGE_ASPECT_RATIOS).map(([id, v]) => ({ id, label: v.label }))
        },
        200,
        corsHeaders
      );
    }
    if (method === "POST" && path === "/api/cooldown/reset") {
      if (currentUser.role !== "admin") {
        return errorResponse("Admin privileges required to reset global cooldowns.", 403, "forbidden", corsHeaders);
      }
      const body = await parseJsonBody(request).catch(() => ({}));
      if (body?.providerId) await db.clearCooldown(body.providerId);
      else {
        await db.clearAllCooldowns();
        resetRpmWindows();
      }
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }
    if (method === "GET" && path === "/api/apps") {
      const apps = await db.listUserPublishedApps(currentUser.id, 40);
      return jsonResponse({ apps }, 200, corsHeaders);
    }
    if (method === "POST" && path === "/api/apps/publish") {
      const body = await parseJsonBody(request);
      const htmlCode = String(body?.htmlCode || body?.code || "").trim();
      const title = String(body?.title || "تطبيق سحابي حي").trim();
      if (htmlCode.length < 20) {
        return errorResponse("كود التطبيق قصير جداً أو فارغ.", 400, "invalid_app_code", corsHeaders);
      }
      const created = await db.createPublishedApp(currentUser.id, {
        id: body?.id,
        projectId: body?.projectId || null,
        title,
        htmlCode
      });
      const portable = await encodePortableAppBundle({ title: created.title, htmlCode }, signingSecret);
      const shortUrl = `${url.origin}/app/${created.id}`;
      const liveUrl = portable ? `${shortUrl}?p=${encodeURIComponent(portable)}` : shortUrl;
      return jsonResponse(
        {
          app: {
            ...created,
            shortUrl,
            liveUrl
          }
        },
        201,
        corsHeaders
      );
    }
    const appDeleteMatch = path.match(/^\/api\/apps\/([A-Za-z0-9_-]{3,48})$/);
    if (method === "DELETE" && appDeleteMatch) {
      const res = await db.deletePublishedApp(appDeleteMatch[1], currentUser.id);
      if (!res.deleted) {
        return errorResponse(
          res.status === 403 ? "Forbidden: you do not own this published app." : "Published app not found.",
          res.status,
          res.status === 403 ? "forbidden" : "not_found",
          corsHeaders
        );
      }
      return jsonResponse({ ok: true, id: appDeleteMatch[1] }, 200, corsHeaders);
    }
    if (method === "GET" && path === "/api/projects") {
      const projects = await db.listProjects(currentUser.id, 80);
      return jsonResponse({ projects }, 200, corsHeaders);
    }
    if (method === "POST" && path === "/api/projects") {
      const body = await parseJsonBody(request).catch(() => ({}));
      const project = await db.createProject(currentUser.id, {
        id: body?.id,
        title: body?.title || "محادثة جديدة",
        systemPrompt: body?.systemPrompt || "",
        sessionStatus: body?.sessionStatus || "active"
      });
      return jsonResponse({ project }, 201, corsHeaders);
    }
    if (method === "POST" && path === "/api/projects/restore") {
      const body = await parseJsonBody(request).catch(() => ({}));
      const project = await db.restoreProjectSession(currentUser.id, {
        id: body?.id,
        title: body?.title,
        systemPrompt: body?.systemPrompt,
        sessionStatus: body?.sessionStatus,
        messages: body?.messages
      });
      if (!project) return errorResponse("Unable to restore session.", 400, "invalid_session", corsHeaders);
      const messages = await db.listMessages(project.id, currentUser.id, 150);
      return jsonResponse({ project, messages }, 200, corsHeaders);
    }
    const projectExportMatch = path.match(/^\/api\/projects\/([^/]+)\/export$/);
    if (method === "GET" && projectExportMatch) {
      const projectId = decodeURIComponent(projectExportMatch[1]);
      const project = await db.getProject(projectId, currentUser.id);
      if (!project) return errorResponse("Project not found.", 404, "not_found", corsHeaders);
      const messages = await db.listMessages(projectId, currentUser.id, 200);
      const format = url.searchParams.get("format") || "md";
      if (format === "json") {
        return jsonResponse(
          {
            exportedBy: GATEWAY_CONFIG.author,
            copyright: GATEWAY_CONFIG.copyright,
            exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
            project,
            messages
          },
          200,
          corsHeaders
        );
      }
      const mdLines = [
        `# ${project.title}`,
        `> Exported from Free AI Gateway — © 2026 ${GATEWAY_CONFIG.author}`,
        "",
        ...messages.flatMap((m) => [
          `## ${m.role === "user" ? "المستخدم" : `المساعد (${m.model || "AI"})`}`,
          "",
          m.content,
          "",
          "---",
          ""
        ])
      ];
      return new Response(mdLines.join("\n"), {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Content-Disposition": `attachment; filename="project-${projectId.slice(0, 8)}.md"`,
          ...corsHeaders,
          ...SECURITY_HEADERS
        }
      });
    }
    const projectMessagesMatch = path.match(/^\/api\/projects\/([^/]+)\/messages$/);
    if (method === "GET" && projectMessagesMatch) {
      const projectId = decodeURIComponent(projectMessagesMatch[1]);
      const project = await db.getProject(projectId, currentUser.id);
      if (!project) return errorResponse("Project not found.", 404, "not_found", corsHeaders);
      const rawMessages = await db.listMessages(projectId, currentUser.id, 150);
      const messages = await Promise.all(rawMessages.map((m) => resignMessageMedia(m, currentUser.id, signingSecret)));
      return jsonResponse({ project, messages }, 200, corsHeaders);
    }
    const projectIdMatch = path.match(/^\/api\/projects\/([^/]+)$/);
    if (projectIdMatch) {
      const projectId = decodeURIComponent(projectIdMatch[1]);
      if (method === "PATCH") {
        const body = await parseJsonBody(request);
        const updated = await db.updateProject(projectId, currentUser.id, {
          title: body?.title,
          systemPrompt: body?.systemPrompt,
          sessionStatus: body?.sessionStatus
        });
        if (!updated) return errorResponse("Project not found.", 404, "not_found", corsHeaders);
        return jsonResponse({ project: updated }, 200, corsHeaders);
      }
      if (method === "DELETE") {
        const deleted = await db.deleteProject(projectId, currentUser.id);
        if (!deleted) return errorResponse("Project not found.", 404, "not_found", corsHeaders);
        return jsonResponse({ ok: true, id: projectId }, 200, corsHeaders);
      }
    }
    if (method === "POST" && (path === "/api/chat" || path === "/api/chat/stream")) {
      const wantStream = path === "/api/chat/stream";
      const body = await parseJsonBody(request);
      const regenerate = Boolean(body?.regenerate);
      const messageText = String(body?.message || "").trim();
      const fileAttachment = body?.fileAttachment && typeof body.fileAttachment.content === "string" && body.fileAttachment.content.trim() ? {
        name: String(body.fileAttachment.name || "document.txt").slice(0, 80),
        content: body.fileAttachment.content.slice(0, 24e3)
      } : null;
      let validatedVision = null;
      if (body?.imageDataUrl) {
        const check = validateVisionDataUrl(body.imageDataUrl);
        if (!check.ok) return errorResponse(check.error, 400, "invalid_image", corsHeaders);
        validatedVision = { ...check, rawDataUrl: body.imageDataUrl };
      }
      if (!regenerate && !messageText && !validatedVision && !fileAttachment) {
        return errorResponse("Message cannot be empty.", 400, "invalid_request_error", corsHeaders);
      }
      const mode = body?.mode || "auto";
      const requestedModel = body?.model || "auto";
      let project = body?.projectId ? await db.getProject(body.projectId, currentUser.id) : null;
      if (!project && body?.projectId && body?.sessionSnapshot) {
        project = await db.restoreProjectSession(currentUser.id, {
          id: body.projectId,
          title: body.sessionSnapshot.title,
          systemPrompt: body.sessionSnapshot.systemPrompt,
          sessionStatus: body.sessionSnapshot.sessionStatus,
          messages: body.sessionSnapshot.messages
        });
      }
      if (!project) {
        if (regenerate) return errorResponse("Project not found for regeneration.", 404, "not_found", corsHeaders);
        const autoTitle = (messageText || fileAttachment?.name || "تحليل صورة").replace(/\s+/g, " ").slice(0, 48);
        project = await db.createProject(currentUser.id, { title: autoTitle || "محادثة جديدة" });
      } else if (!regenerate && (project.title === "مشروع جديد" || project.title === "محادثة جديدة")) {
        const autoTitle = (messageText || fileAttachment?.name || "تحليل صورة").replace(/\s+/g, " ").slice(0, 48);
        if (autoTitle) project = await db.updateProject(project.id, currentUser.id, { title: autoTitle });
      }
      let storedVision = null;
      if (validatedVision) {
        const imgBytes = base64ToUint8Array(validatedVision.base64Body);
        const saved = await media.save({
          bytes: imgBytes,
          contentType: validatedVision.mime,
          extension: validatedVision.ext,
          prefix: `vision/${currentUser.id}`,
          customMeta: { userId: currentUser.id, type: "vision_input" }
        });
        const signedUrl = saved.key ? await signMediaUrl(saved.key, currentUser.id, signingSecret, 3600) : validatedVision.rawDataUrl;
        storedVision = {
          mediaKey: saved.key,
          imageUrl: signedUrl,
          rawDataUrl: validatedVision.rawDataUrl
        };
      }
      let userMessage = null;
      let effectivePrompt = messageText;
      if (regenerate) {
        await db.deleteLastAssistantMessage(project.id, currentUser.id);
        const existing = await db.listMessages(project.id, currentUser.id, 150);
        const lastUser = [...existing].reverse().find((m) => m.role === "user");
        if (!lastUser) {
          return errorResponse("No previous user prompt found to regenerate.", 400, "invalid_request_error", corsHeaders);
        }
        userMessage = lastUser;
        effectivePrompt = lastUser.content;
      } else {
        const fullStoredContent = fileAttachment ? `${messageText || `حلّل الملف المرفق (${fileAttachment.name}) بالتفصيل.`}

[محتوى الملف المرفق: ${fileAttachment.name}]
\`\`\`
${fileAttachment.content}
\`\`\`` : messageText || "حلّل هذه الصورة المرفقة بالتفصيل.";
        userMessage = await db.addMessage({
          projectId: project.id,
          userId: currentUser.id,
          role: "user",
          content: fullStoredContent,
          mediaType: storedVision ? "vision_input" : fileAttachment ? "document_input" : null,
          mediaKey: storedVision?.mediaKey || null,
          mediaMeta: storedVision ? { imageUrl: storedVision.imageUrl, storedInR2: Boolean(storedVision.mediaKey) } : fileAttachment ? { fileName: fileAttachment.name, chars: fileAttachment.content.length } : null
        });
        effectivePrompt = fullStoredContent;
      }
      const intentInfo = storedVision || fileAttachment ? { intent: "chat", overlayText: null, wantsVoiceover: false } : classifyIntent(effectivePrompt, mode);
      if (intentInfo.intent === "image") {
        const quota2 = await db.checkUserQuota(currentUser, "image", false);
        if (!quota2.allowed) return errorResponse(quota2.message, 429, "quota_exceeded", corsHeaders);
        const prevMsgs = await db.getContextMessages(project.id, currentUser.id);
        const recentContext = prevMsgs.slice(-5, -1).map((m) => `${m.role}: ${typeof m.content === "string" ? m.content.slice(0, 260) : ""}`).join("\n");
        const imgResult = await generateSmartImage({
          env: effectiveEnv,
          db,
          media,
          prompt: effectivePrompt,
          engine: body?.imageEngine || "auto",
          style: body?.imageStyle || "auto",
          aspectRatio: body?.imageAspect || "1:1",
          steps: body?.steps || 4,
          negativePrompt: body?.negativePrompt || "",
          recentContext,
          userId: currentUser.id
        });
        await db.incrementUserUsage(currentUser.id, "image", 0);
        const caption = imgResult.overlayText ? `تم توليد الصورة بنجاح عبر **${imgResult.modelLabel}** (${imgResult.aspectRatio}) مع تجهيز النص العربي «${imgResult.overlayText}» بخط عربي نقي.` : `تم توليد الصورة بنجاح عبر **${imgResult.modelLabel}** (${imgResult.aspectRatio}).`;
        const assistantMessage2 = await db.addMessage({
          projectId: project.id,
          userId: currentUser.id,
          role: "assistant",
          content: caption,
          provider: "cloudflare",
          model: imgResult.model,
          latencyMs: imgResult.latencyMs,
          mediaType: "image",
          mediaKey: imgResult.mediaKey,
          mediaMeta: {
            imageUrl: imgResult.imageUrl,
            enhancedPrompt: imgResult.enhancedPrompt,
            overlayText: imgResult.overlayText,
            aspectRatio: imgResult.aspectRatio,
            style: imgResult.style,
            modelLabel: imgResult.modelLabel,
            storedInR2: imgResult.storedInR2
          }
        });
        const payload = { project, userMessage, assistantMessage: assistantMessage2, media: imgResult };
        return wantStream ? singleEventSseResponse(payload, corsHeaders) : jsonResponse(payload, 200, corsHeaders);
      }
      if (intentInfo.intent === "video") {
        const quota2 = await db.checkUserQuota(currentUser, "video", false);
        if (!quota2.allowed) return errorResponse(quota2.message, 429, "quota_exceeded", corsHeaders);
        const vidResult = await generateSmartVideo({
          env: effectiveEnv,
          db,
          media,
          prompt: effectivePrompt,
          withVoiceover: body?.withVoiceover ?? null,
          userId: currentUser.id
        });
        await db.incrementUserUsage(currentUser.id, "video", 0);
        const caption = vidResult.audioUrl ? `تم إنتاج مقطع الفيديو (5 ثوانٍ) عبر **${vidResult.modelLabel}** مع تعليق صوتي عربي عبر **Gemini TTS**:

> ${vidResult.narrationAr}` : `تم إنتاج مقطع الفيديو (5 ثوانٍ) عبر **${vidResult.modelLabel}**.`;
        const assistantMessage2 = await db.addMessage({
          projectId: project.id,
          userId: currentUser.id,
          role: "assistant",
          content: caption,
          provider: "huggingface",
          model: vidResult.model,
          latencyMs: vidResult.latencyMs,
          mediaType: "video",
          mediaKey: vidResult.mediaKey,
          mediaMeta: {
            videoUrl: vidResult.videoUrl,
            audioUrl: vidResult.audioUrl,
            audioKey: vidResult.audioKey,
            narrationAr: vidResult.narrationAr,
            ttsWarning: vidResult.ttsWarning,
            enhancedPrompt: vidResult.enhancedPrompt
          }
        });
        const payload = { project, userMessage, assistantMessage: assistantMessage2, media: vidResult };
        return wantStream ? singleEventSseResponse(payload, corsHeaders) : jsonResponse(payload, 200, corsHeaders);
      }
      const quota = await db.checkUserQuota(currentUser, "text", hasByok);
      if (!quota.allowed) return errorResponse(quota.message, 429, "quota_exceeded", corsHeaders);
      const personaId = String(body?.personaId || "general");
      const deepThinking = Boolean(body?.deepThinking);
      const slashSkillMatch = resolveSlashSkill(effectivePrompt);
      const requestedIntel = String(body?.intelligenceMode || (body?.moaCouncil ? "moa" : deepThinking ? "deep" : "auto"));
      const intelligenceMode = slashSkillMatch?.forceMoa ? "moa" : ["auto", "deep", "moa"].includes(requestedIntel) ? requestedIntel : "auto";
      const responseLang = ["auto", "ar", "en"].includes(String(body?.responseLang || "")) ? String(body.responseLang) : "auto";
      const effectiveTaskType = slashSkillMatch?.forceCodeArtifact ? "code" : intentInfo.intent;
      const wantWebSearch = (Boolean(body?.webSearch) || Boolean(intentInfo.autoWebSearch)) && !storedVision;
      const memItems = Array.isArray(body?.userMemory) ? body.userMemory.map((x) => String(x || "").trim().slice(0, 200)).filter(Boolean).slice(0, 15) : [];
      const skillBlock = slashSkillMatch ? `[مهارة متخصصة مفعّلة: ${slashSkillMatch.skill.cmd} — ${slashSkillMatch.skill.title}]
${slashSkillMatch.skill.prompt}` : "";
      const memOnlyBlock = memItems.length ? `الذاكرة الذاتية والتفضيلات المكتسبة للمستخدم (التزم بها بدقة في ردك):
${memItems.map((m, i) => `${i + 1}. ${m}`).join("\n")}` : "";
      const userMemoryBlock = [skillBlock, memOnlyBlock].filter(Boolean).join("\n\n");
      let webSources = [];
      let webContextBlock = "";
      if (wantWebSearch && messageText) {
        const searchRes = await performLiveWebSearch(messageText, 5);
        webSources = searchRes.sources;
        webContextBlock = searchRes.contextBlock;
      }
      const contextMessages = await db.getContextMessages(project.id, currentUser.id);
      if (storedVision && contextMessages.length > 0) {
        const lastIdx = contextMessages.length - 1;
        if (contextMessages[lastIdx].role === "user") {
          contextMessages[lastIdx] = {
            role: "user",
            content: [
              { type: "text", text: contextMessages[lastIdx].content },
              { type: "image_url", image_url: { url: storedVision.rawDataUrl } }
            ]
          };
        }
      }
      if (project.system_prompt) {
        contextMessages.unshift({ role: "system", content: project.system_prompt });
      }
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
          injectStudioSystemPrompt: !project.system_prompt
        });
        const enc3 = new TextEncoder();
        const readable = new ReadableStream({
          async start(controller) {
            let rawText = "";
            let rawReasoning = "";
            try {
              controller.enqueue(
                enc3.encode(
                  `event: meta
data: ${JSON.stringify({
                    project,
                    userMessage,
                    model: streamMeta.model,
                    modelLabel: streamMeta.modelLabel,
                    providerLabel: streamMeta.providerLabel,
                    skippedCount: streamMeta.skippedCount,
                    attempts: streamMeta.attempts,
                    moaCouncil: streamMeta.moaCouncil || null,
                    usedByok: hasByok,
                    webSources
                  })}

`
                )
              );
              if (webSources.length > 0) {
                controller.enqueue(enc3.encode(`event: sources
data: ${JSON.stringify({ sources: webSources })}

`));
              }
              for await (const tok of streamMeta.tokenIterator) {
                if (tok.reasoningDelta) {
                  rawReasoning += tok.reasoningDelta;
                  controller.enqueue(enc3.encode(`event: reasoning
data: ${JSON.stringify({ delta: tok.reasoningDelta })}

`));
                }
                if (tok.delta) {
                  rawText += tok.delta;
                  controller.enqueue(enc3.encode(`event: token
data: ${JSON.stringify({ delta: tok.delta })}

`));
                }
              }
              const latencyMs = Date.now() - streamMeta.startedAt;
              const parsed = splitReasoningTags(rawText, rawReasoning || null);
              const toolImg2 = extractToolImageDirective(parsed.content);
              let finalContent = toolImg2.cleanText;
              let autoMediaType = null;
              let autoMediaKey = null;
              let autoMediaMeta = null;
              if (toolImg2.imagePrompt) {
                try {
                  const imgRes = await generateSmartImage({
                    env: effectiveEnv,
                    db,
                    media,
                    prompt: toolImg2.imagePrompt,
                    engine: body?.imageEngine || "auto",
                    style: body?.imageStyle || "auto",
                    aspectRatio: body?.imageAspect || "1:1",
                    userId: currentUser.id
                  });
                  autoMediaType = "image";
                  autoMediaKey = imgRes.mediaKey;
                  autoMediaMeta = {
                    imageUrl: imgRes.imageUrl,
                    enhancedPrompt: imgRes.enhancedPrompt,
                    overlayText: imgRes.overlayText,
                    aspectRatio: imgRes.aspectRatio,
                    style: imgRes.style,
                    modelLabel: imgRes.modelLabel,
                    storedInR2: imgRes.storedInR2
                  };
                  if (!finalContent) {
                    finalContent = `تم توليد الصورة المطلوبة عبر **${imgRes.modelLabel}**.`;
                  }
                } catch {
                }
              }
              const rawArtifact = extractInteractiveArtifact(finalContent, intentInfo.intent);
              finalContent = stripHostingExcuses(finalContent, Boolean(rawArtifact));
              const artifact = await publishLiveArtifact(rawArtifact, {
                db,
                userId: currentUser.id,
                projectId: project.id,
                origin: url.origin,
                signingSecret
              });
              const totalTokens = streamMeta.promptTokens + Math.max(1, Math.ceil(finalContent.length / 4));
              const assistantMessage2 = await db.addMessage({
                projectId: project.id,
                userId: currentUser.id,
                role: "assistant",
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
                  usedByok: hasByok
                }
              });
              await Promise.all([
                db.incrementUsage(streamMeta.model, totalTokens),
                db.incrementUserUsage(currentUser.id, "text", totalTokens),
                db.clearCooldown(streamMeta.model),
                db.logRequest({
                  userId: currentUser.id,
                  endpoint: "/api/chat/stream",
                  taskType: intentInfo.intent,
                  selectedProvider: streamMeta.model,
                  usedByok: hasByok,
                  attempts: streamMeta.attempts.length,
                  latencyMs,
                  status: 200
                })
              ]);
              controller.enqueue(
                enc3.encode(
                  `event: done
data: ${JSON.stringify({
                    project,
                    userMessage,
                    assistantMessage: assistantMessage2,
                    artifact,
                    webSources,
                    moaCouncil: streamMeta.moaCouncil || null
                  })}

`
                )
              );
              controller.close();
            } catch (err) {
              controller.enqueue(
                enc3.encode(
                  `event: error
data: ${JSON.stringify({
                    message: sanitizeErrorMessage(err?.message || "Stream interrupted", effectiveEnv)
                  })}

`
                )
              );
              controller.close();
            }
          }
        });
        return new Response(readable, {
          status: 200,
          headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive",
            ...corsHeaders,
            ...SECURITY_HEADERS
          }
        });
      }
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
        enableCache: !regenerate && !project.system_prompt && !wantWebSearch && !userMemoryBlock && intelligenceMode !== "moa"
      });
      const toolImg = extractToolImageDirective(completion.content);
      let finalSyncContent = stripHostingExcuses(toolImg.cleanText, Boolean(completion.artifact));
      const publishedSyncArtifact = await publishLiveArtifact(completion.artifact, {
        db,
        userId: currentUser.id,
        projectId: project.id,
        origin: url.origin,
        signingSecret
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
            engine: body?.imageEngine || "auto",
            style: body?.imageStyle || "auto",
            aspectRatio: body?.imageAspect || "1:1",
            userId: currentUser.id
          });
          syncMediaType = "image";
          syncMediaKey = imgRes.mediaKey;
          syncMediaMeta = {
            imageUrl: imgRes.imageUrl,
            enhancedPrompt: imgRes.enhancedPrompt,
            overlayText: imgRes.overlayText,
            aspectRatio: imgRes.aspectRatio,
            style: imgRes.style,
            modelLabel: imgRes.modelLabel,
            storedInR2: imgRes.storedInR2
          };
          if (!finalSyncContent) {
            finalSyncContent = `تم توليد الصورة المطلوبة عبر **${imgRes.modelLabel}**.`;
          }
        } catch {
        }
      }
      const assistantMessage = await db.addMessage({
        projectId: project.id,
        userId: currentUser.id,
        role: "assistant",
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
          usedByok: hasByok
        }
      });
      const logPromise = Promise.all([
        db.incrementUserUsage(currentUser.id, "text", completion.usage?.total_tokens || 0),
        db.logRequest({
          userId: currentUser.id,
          endpoint: "/api/chat",
          taskType: completion.taskType,
          selectedProvider: completion.model,
          usedByok: hasByok,
          cacheHit: Boolean(completion.cacheHit),
          attempts: completion.attempts.length,
          latencyMs: completion.totalMs,
          status: 200
        })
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
            usedByok: hasByok
          }
        },
        200,
        corsHeaders
      );
    }
    if (method === "POST" && path === "/api/arena") {
      const quota = await db.checkUserQuota(currentUser, "text", hasByok);
      if (!quota.allowed) return errorResponse(quota.message, 429, "quota_exceeded", corsHeaders);
      const body = await parseJsonBody(request);
      const prompt = String(body?.prompt || "").trim();
      let imageDataUrl = null;
      if (body?.imageDataUrl) {
        const check = validateVisionDataUrl(body.imageDataUrl);
        if (!check.ok) return errorResponse(check.error, 400, "invalid_image", corsHeaders);
        imageDataUrl = body.imageDataUrl;
      }
      if (!prompt && !imageDataUrl) {
        return errorResponse("Prompt or image is required for Arena comparison.", 400, "invalid_request_error", corsHeaders);
      }
      const arena = await runArenaComparison({
        env: effectiveEnv,
        db,
        prompt,
        modelA: body?.modelA || "cf-gemma-4-26b",
        modelB: body?.modelB || "cf-gpt-oss-120b",
        personaId: body?.personaId || "general",
        deepThinking: Boolean(body?.deepThinking),
        imageDataUrl
      });
      const totalTokens = (arena.left?.tokens || 0) + (arena.right?.tokens || 0);
      await db.incrementUserUsage(currentUser.id, "text", totalTokens);
      return jsonResponse(arena, 200, corsHeaders);
    }
    if (method === "POST" && path === "/api/media/image") {
      const quota = await db.checkUserQuota(currentUser, "image", false);
      if (!quota.allowed) return errorResponse(quota.message, 429, "quota_exceeded", corsHeaders);
      const body = await parseJsonBody(request);
      if (!body?.prompt) return errorResponse('Field "prompt" is required.', 400, "invalid_request_error", corsHeaders);
      const res = await generateSmartImage({
        env: effectiveEnv,
        db,
        media,
        prompt: body.prompt,
        engine: body.engine || "auto",
        style: body.style || "auto",
        aspectRatio: body.aspectRatio || "1:1",
        steps: body.steps || 4,
        negativePrompt: body.negativePrompt || "",
        userId: currentUser.id
      });
      await db.incrementUserUsage(currentUser.id, "image", 0);
      return jsonResponse(res, 200, corsHeaders);
    }
    if (method === "POST" && path === "/api/media/video") {
      const quota = await db.checkUserQuota(currentUser, "video", false);
      if (!quota.allowed) return errorResponse(quota.message, 429, "quota_exceeded", corsHeaders);
      const body = await parseJsonBody(request);
      if (!body?.prompt) return errorResponse('Field "prompt" is required.', 400, "invalid_request_error", corsHeaders);
      const res = await generateSmartVideo({ env: effectiveEnv, db, media, prompt: body.prompt, withVoiceover: body.withVoiceover ?? null, userId: currentUser.id });
      await db.incrementUserUsage(currentUser.id, "video", 0);
      return jsonResponse(res, 200, corsHeaders);
    }
    if (method === "POST" && path === "/api/media/tts") {
      const body = await parseJsonBody(request);
      if (!body?.text) return errorResponse('Field "text" is required.', 400, "invalid_request_error", corsHeaders);
      const res = await generateArabicVoiceover({ env: effectiveEnv, db, media, text: body.text, voiceName: body.voiceName, userId: currentUser.id });
      await db.incrementUserUsage(currentUser.id, "tts", 0);
      return jsonResponse(res, 200, corsHeaders);
    }
    return errorResponse(`Route not found: ${method} ${path}`, 404, "not_found", corsHeaders);
  } catch (err) {
    const status = err?.status && err.status >= 400 && err.status < 600 ? err.status : 500;
    const msg = sanitizeErrorMessage(err?.message || "Internal Gateway Error", effectiveEnv);
    return errorResponse(msg, status, err?.code || "gateway_error", corsHeaders);
  }
}
__name(handleRequest, "handleRequest");
async function parseJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
__name(parseJsonBody, "parseJsonBody");
async function resignMessageMedia(m, userId, signingSecret) {
  if (!m?.mediaMeta) return m;
  const meta = { ...m.mediaMeta };
  if (m.mediaKey) {
    const signed = await signMediaUrl(m.mediaKey, userId, signingSecret, 3600);
    if (m.mediaType === "image" || m.mediaType === "vision_input") meta.imageUrl = signed;
    else if (m.mediaType === "video") meta.videoUrl = signed;
  }
  if (meta.audioKey) {
    meta.audioUrl = await signMediaUrl(meta.audioKey, userId, signingSecret, 3600);
  }
  return { ...m, mediaMeta: meta };
}
__name(resignMessageMedia, "resignMessageMedia");
function singleEventSseResponse(payload, corsHeaders) {
  const enc3 = new TextEncoder();
  const body = enc3.encode(`event: done
data: ${JSON.stringify(payload)}

`);
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      ...corsHeaders,
      ...SECURITY_HEADERS
    }
  });
}
__name(singleEventSseResponse, "singleEventSseResponse");
async function publishLiveArtifact(artifact, { db, userId, projectId, origin, signingSecret }) {
  if (!artifact || !artifact.code) return artifact;
  try {
    const created = await db.createPublishedApp(userId, {
      projectId,
      title: artifact.title || "تطبيق سحابي حي",
      htmlCode: artifact.code
    });
    const portable = await encodePortableAppBundle({ title: created.title, htmlCode: artifact.code }, signingSecret);
    const shortUrl = `${origin}/app/${created.id}`;
    const liveUrl = portable ? `${shortUrl}?p=${encodeURIComponent(portable)}` : shortUrl;
    return {
      ...artifact,
      appId: created.id,
      shortUrl,
      liveUrl
    };
  } catch {
    return artifact;
  }
}
__name(publishLiveArtifact, "publishLiveArtifact");
function buildOpenAiCompletionPayload(result, usedByok = false) {
  return {
    id: result.id,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1e3),
    model: result.model,
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: result.content,
          ...result.reasoning ? { reasoning_content: result.reasoning } : {}
        },
        finish_reason: result.finishReason || "stop"
      }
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
      author: GATEWAY_CONFIG.author
    }
  };
}
__name(buildOpenAiCompletionPayload, "buildOpenAiCompletionPayload");

// src/index.js
var index_default = {
  async fetch(request, env, ctx) {
    return handleRequest(request, env, ctx);
  }
};
export {
  index_default as default,
  resetMemoryStoreForTests
};
