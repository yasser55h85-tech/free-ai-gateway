/**
 * Resilient AI Router, True SSE Streaming, Smart Cache & Multimodal Pipelines
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 */

import { GATEWAY_CONFIG, IMAGE_STYLE_PRESETS, MEDIA_MODELS, getPersonaById } from '../config/models.js';
import { buildCandidateChain, classifyIntent } from './classifier.js';
import { sha256Hex, signMediaUrl } from './crypto.js';
import {
  ProviderError,
  estimateTokens,
  invokeGeminiTts,
  invokeImageEngine,
  invokeLtxVideo,
  invokeTextModel,
  invokeTextModelStream,
} from './providers.js';
import { recordRpmUsage } from './rpm.js';
import { getMasterSigningSecret, sanitizeErrorMessage } from './security.js';
import { repairAndEnhanceHtmlArtifact, stripHostingExcuses, wrapSvgAsInteractiveHtml } from './app-host.js';

const AGENT_CORE_DIRECTIVE =
  'أنت المحرك الذكي في منصة Free AI Gateway v7.0 (تطوير Yasser Abbas Haroon). ' +
  'لديك بيئة تنفيذ واستضافة سحابية مدمجة مباشرةً في المنصة على Cloudflare Edge: ' +
  '1) توليد الصور والخرائط والشعارات عالية الدقة (FLUX & Leonardo HD)، 2) البحث الحي على الويب بالمصادر، 3) تحليل الصور والملفات (Vision)، 4) بناء واستضافة وتشغيل تطبيقات الويب والمواقع والمخططات الهندسية والوثائق فوراً برابط استضافة سحابي مباشر (/app/:id) ومعاينة تفاعلية حية داخل المحادثة. ' +
  'قاعدة صارمة لا استثناء فيها: يُمنع منعاً باتاً القول «أعيش داخل بيئة معالجة» أو «ليس لدي خادم استضافة Web Hosting» أو «لا أستطيع رفع الملفات وإعطاءك رابط» أو «انسخ الكود واحفظه في ملف index.html» أو «لا أستطيع إنشاء صور». ' +
  'عند طلب أي تطبيق أو موقع أو نظام أو أداة أو لوحة تحكم، اكتب التطبيق الكامل المتكامل القابل للتشغيل الفوري بدون أي اختصار داخل كتلة ```html ... ``` وستقوم المنصة تلقائياً بتشغيله واستضافته برابط سحابي حي مباشر للمستخدم. ' +
  'إذا طلب المستخدم صورة أو خارطة أو شعاراً أو تصميماً بصرياً أو سأل «أين الصورة»، أدرج في نهاية ردك السطر التالي حرفياً ليقوم المحرك بتوليد الصورة فوراً: [[TOOL:IMAGE|prompt_en=Detailed English visual prompt describing the exact image]]. ' +
  'التزم بالدقة العلمية والبرمجية العالية، وتجنب المقدمات الإنشائية والحشو.';

const DEEP_REASONING_DIRECTIVE =
  '[بروتوكول الاستدلال العميق والتدقيق الذاتي]\n' +
  'قبل كتابة الإجابة النهائية، نفّذ داخل وسم <think>...</think> أربع خطوات مختصرة ودقيقة:\n' +
  '1) تفكيك المطلوب والشروط الصريحة والضمنية.\n' +
  '2) التحقق الرياضي والمنطقي والبرمجي خطوة بخطوة.\n' +
  '3) فحص الحالات الحدية والأخطاء المحتملة وتصحيحها.\n' +
  '4) هيكلة المخرج النهائي بأعلى وضوح وكفاءة.\n' +
  'ثم قدّم بعد إغلاق </think> المخرج النهائي المتكامل مباشرةً بدون تكرار مسودة التفكير.';

const STUDIO_SYSTEM_PROMPTS = {
  chat: `${AGENT_CORE_DIRECTIVE}\nقدّم إجابات دقيقة ومباشرة ومنظمة باستخدام العناوين والجداول والخطوات العملية والأكواد عند الحاجة. وإذا طلب المستخدم بناء تطبيق أو أداة عملية، قدّم ملف HTML كاملاً داخل \`\`\`html ... \`\`\` ليتم تشغيله واستضافته فوراً في المنصة.`,
  code:
    `${AGENT_CORE_DIRECTIVE}\nأنت مهندس برمجيات ومعماري أنظمة خبير. عندما يطلب المستخدم صفحة ويب أو تطبيقاً متكاملاً أو نظام إدارة أو حاسبة أو لوحة تحكم أو خريطة تفاعلية، ابنِ ملف HTML5 كاملاً ومستقلاً يعمل فوراً داخل كتلة \`\`\`html ... \`\`\` بتصميم نظيف متجاوب ودعم RTL وحفظ البيانات محلياً وتفاعل كامل ومعالجة أخطاء دون أي كود ناقص، لأن المنصة تستضيفه وتشغّله تلقائياً برابط سحابي حي مباشر.`,
  document:
    `${AGENT_CORE_DIRECTIVE}\nأنت مصمم وثائق وخبير موارد بشرية وكتابة تقارير رسمية. عند طلب سيرة ذاتية (CV) أو تقرير للطباعة بصيغة PDF، أنشئ صفحة HTML كاملة منسّقة لمقاس A4 داخل كتلة \`\`\`html ... \`\`\` مع @media print جاهزة للتصدير الفوري إلى PDF.`,
};

export function extractToolImageDirective(text = '') {
  const src = String(text || '');
  const match = src.match(/\[\[\s*TOOL\s*:\s*IMAGE\s*\|\s*(?:prompt_en\s*=\s*)?([^\]]+?)\s*\]\]/i);
  if (!match) return { cleanText: src, imagePrompt: null };
  const imagePrompt = String(match[1] || '').trim();
  const cleanText = src.replace(match[0], '').trim();
  return { cleanText, imagePrompt: imagePrompt.length >= 4 ? imagePrompt : null };
}

function resolveLanguageDirective(responseLang = 'auto') {
  if (responseLang === 'en') {
    return 'Language preference: Respond clearly and naturally in English (unless the user explicitly asks to translate into another language).';
  }
  if (responseLang === 'ar') {
    return 'تفضيل اللغة: أجب دائماً باللغة العربية الفصحى الواضحة والسلسة (إلا إذا طلب المستخدم صراحةً لغة أخرى).';
  }
  return 'أجب بنفس لغة رسالة المستخدم (العربية الواضحة عند السؤال بالعربية، والإنجليزية الدقيقة عند السؤال بالإنجليزية).';
}

function resolveSystemPrompt(taskType, personaId, webContextBlock = '', userMemoryBlock = '', { deepThinking = false, responseLang = 'auto' } = {}) {
  let base = STUDIO_SYSTEM_PROMPTS[taskType] || STUDIO_SYSTEM_PROMPTS.chat;
  if (personaId && personaId !== 'general' && taskType === 'chat') {
    base = `${AGENT_CORE_DIRECTIVE}\n\n${getPersonaById(personaId).prompt}`;
  }
  const sections = [base, resolveLanguageDirective(responseLang)];
  if (deepThinking) sections.push(DEEP_REASONING_DIRECTIVE);
  if (userMemoryBlock) sections.push(userMemoryBlock);
  if (webContextBlock) sections.push(webContextBlock);
  return sections.join('\n\n');
}

function messagesContainImage(messages) {
  if (!Array.isArray(messages)) return false;
  return messages.some(
    (m) => Array.isArray(m?.content) && m.content.some((p) => p?.type === 'image_url' && p?.image_url?.url)
  );
}

async function computeCacheKey({ messages, taskType, requestedModel, personaId = 'general', deepThinking = false, intelligenceMode = 'auto', responseLang = 'auto' }) {
  const nonSys = (messages || []).filter((m) => m.role !== 'system');
  if (nonSys.length !== 1 || nonSys[0].role !== 'user' || typeof nonSys[0].content !== 'string') {
    return null;
  }
  const prompt = nonSys[0].content.trim();
  if (prompt.length < 4 || prompt.length > 600) return null;
  return sha256Hex(`v7|${taskType}|${requestedModel}|${personaId}|${intelligenceMode}|${responseLang}|${deepThinking ? '1' : '0'}|${prompt.toLowerCase()}`);
}

/**
 * Stage-1 Parallel Mixture-of-Agents (MoA) Proposer Gathering:
 * Dispatches up to 3 distinct frontier models concurrently (or a fast draft pass if 1 model exists)
 * and prepares a critical cross-verification synthesis context for the Lead Judge model.
 */
async function gatherMoaProposerDrafts({ candidates, preparedMessages, temperature, maxTokens, env, db }) {
  const distinctModels = [];
  const seenIds = new Set();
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
          timeoutMs: Math.min(model.timeoutMs || 22000, 16000),
          deepThinking: false,
        },
        env
      );
      const ms = Date.now() - t0;
      const parsed = splitReasoningTags(res.content, res.reasoning);
      await db.incrementUsage(model.id, res.usage?.total_tokens || 0).catch(() => {});
      return {
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ms,
        content: String(parsed.content || '').trim(),
      };
    })
  );

  const drafts = settled
    .filter((s) => s.status === 'fulfilled' && s.value?.content)
    .map((s) => s.value);

  if (drafts.length === 0) {
    return null;
  }

  const judgeModel = distinctModels[0];
  const councilSummary = drafts.map((d, i) => `• المقترح ${i + 1}: ${d.label} (${d.provider} · ${d.ms}ms)`).join('\n');
  const draftsPayload = drafts
    .map((d, i) => `--- [مسودة الوكيل ${i + 1}: ${d.label}] ---\n${d.content.slice(0, 4800)}`)
    .join('\n\n');

  const synthesisInstruction =
    drafts.length >= 2
      ? `[مجلس ائتلاف النماذج المتعددة — Mixture-of-Agents Synthesis]\n` +
        `لقد قامت ${drafts.length} نماذج مستقلة بحل طلب المستخدم بالتوازي:\n\n${draftsPayload}\n\n` +
        `مهمتك بصفتك «كبير المحكّمين والمعماري الرئيسي»:\n` +
        `1) قارن المسودات علمياً ومنطقياً وبرمجياً، واكتشف أي خطأ حسابي أو نقص أو كود غير مكتمل في أي مسودة.\n` +
        `2) ادمج أقوى النقاط من جميع المسودات وأصلح أي ثغرة لتقديم **إجابة نهائية واحدة متكاملة ومتفوقة**.\n` +
        `3) إذا كان المطلوب تطبيقاً أو موقعاً أو أداة، أخرج الكود الكامل المتكامل القابل للتشغيل داخل \`\`\`html ... \`\`\` دون أي اختصار.\n` +
        `4) لا تذكر عبارة «في المسودة الأولى أو الثانية» للمستخدم؛ قدّم الناتج النهائي المصقول مباشرةً.`
      : `[بروتوكول المراجعة الذاتية المزدوجة — Self-Critique & Synthesis]\n` +
        `فيما يلي المسودة الأولية لحل طلب المستخدم:\n\n${draftsPayload}\n\n` +
        `راجع هذه المسودة بصرامة علمية وهندسية، صحّح أي خطأ أو نقص أو حالة حدية، ثم أخرج النسخة النهائية الكاملة والأكثر دقة واحترافية مباشرةً دون الإشارة إلى وجود مسودة سابقة.`;

  const synthesisMessages = [
    ...preparedMessages.slice(0, -1),
    preparedMessages[preparedMessages.length - 1],
    { role: 'system', content: synthesisInstruction },
  ];

  return {
    judgeModel,
    drafts,
    councilSummary,
    synthesisMessages,
    mode: drafts.length >= 2 ? 'multi-model-moa' : 'self-critique-moa',
  };
}

export async function routeChatCompletion({
  env,
  db,
  messages,
  requestedModel = 'auto',
  taskType = 'chat',
  personaId = 'general',
  deepThinking = false,
  intelligenceMode = 'auto',
  responseLang = 'auto',
  webContextBlock = '',
  userMemoryBlock = '',
  temperature = GATEWAY_CONFIG.defaultTemperature,
  maxTokens = GATEWAY_CONFIG.defaultMaxTokens,
  allowFallbackOnManual = true,
  injectStudioSystemPrompt = false,
  enableCache = true,
}) {
  const startedAt = Date.now();
  const hasImageAttachment = messagesContainImage(messages);
  const effectiveDeep = Boolean(deepThinking) || intelligenceMode === 'deep' || intelligenceMode === 'moa';
  const useMoa = intelligenceMode === 'moa' && !hasImageAttachment;

  let cacheKey = null;
  if (enableCache && !useMoa && !hasImageAttachment && !webContextBlock && !userMemoryBlock) {
    cacheKey = await computeCacheKey({
      messages,
      taskType,
      requestedModel,
      personaId,
      deepThinking: effectiveDeep,
      intelligenceMode,
      responseLang,
    });
    if (cacheKey) {
      const cached = await db.getCachedResponse(cacheKey);
      if (cached && cached.content) {
        const artifact = extractInteractiveArtifact(cached.content, taskType);
        const tokens = Math.ceil(cached.content.length / 4);
        return {
          id: `chatcmpl-cache-${crypto.randomUUID().replace(/-/g, '').slice(0, 18)}`,
          content: cached.content,
          reasoning: null,
          finishReason: 'stop',
          usage: { prompt_tokens: 0, completion_tokens: tokens, total_tokens: tokens },
          model: cached.model || 'cache',
          modelLabel: `${cached.model || 'AI'} · ذاكرة فورية`,
          provider: cached.provider || 'cache',
          providerLabel: 'Smart Cache',
          taskType,
          latencyMs: Math.max(1, Date.now() - startedAt),
          totalMs: Math.max(1, Date.now() - startedAt),
          attempts: [{ id: cached.model || 'cache', label: 'Smart Cache', provider: 'D1 Cache', ok: true, ms: 1 }],
          skippedCount: 0,
          cacheHit: true,
          artifact,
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
    hasImageAttachment,
  });

  if (candidates.length === 0) {
    throw new ProviderError(
      'لا يوجد أي مزوّد ذكاء اصطناعي مُهيّأ حالياً. أضف مفتاحاً واحداً على الأقل في أسرار البوابة أو في خزنة «مفاتيحي و BYOK».',
      { status: 503, code: 'no_providers_available' }
    );
  }

  let preparedMessages = Array.isArray(messages) ? [...messages] : [];
  if (injectStudioSystemPrompt && !preparedMessages.some((m) => m.role === 'system')) {
    const sysPrompt = resolveSystemPrompt(taskType, personaId, webContextBlock, userMemoryBlock, {
      deepThinking: effectiveDeep,
      responseLang,
    });
    preparedMessages = [{ role: 'system', content: sysPrompt }, ...preparedMessages];
  } else if (webContextBlock || userMemoryBlock || effectiveDeep) {
    const extra = [
      resolveLanguageDirective(responseLang),
      effectiveDeep ? DEEP_REASONING_DIRECTIVE : '',
      userMemoryBlock,
      webContextBlock,
    ]
      .filter(Boolean)
      .join('\n\n');
    preparedMessages = [{ role: 'system', content: extra }, ...preparedMessages];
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
      db,
    });
    if (moaRes) {
      finalTargetMessages = moaRes.synthesisMessages;
      moaCouncil = {
        mode: moaRes.mode,
        judge: moaRes.judgeModel.label,
        proposers: moaRes.drafts.map((d) => ({ id: d.id, label: d.label, provider: d.provider, ms: d.ms })),
        summary: moaRes.councilSummary,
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
      const mergedReasoning = moaCouncil
        ? `[ائتلاف النماذج MoA — المحكّم: ${model.label}]\n${moaCouncil.summary}${parsed.reasoning ? '\n\n' + parsed.reasoning : ''}`
        : parsed.reasoning;

      attempts.push({
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ok: true,
        ms: latencyMs,
      });

      const artifact = extractInteractiveArtifact(parsed.content, taskType);
      const cleanContent = stripHostingExcuses(parsed.content, Boolean(artifact));

      const postTasks = [
        db.incrementUsage(model.id, result.usage?.total_tokens || 0),
        db.clearCooldown(model.id),
      ];
      if (cacheKey && cleanContent.length <= 16000) {
        postTasks.push(db.setCachedResponse(cacheKey, { content: cleanContent, provider: model.provider, model: model.id }));
      }
      await Promise.all(postTasks);

      return {
        id: `chatcmpl-${crypto.randomUUID().replace(/-/g, '').slice(0, 24)}`,
        content: cleanContent,
        reasoning: mergedReasoning,
        finishReason: result.finishReason || 'stop',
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
        moaCouncil,
      };
    } catch (err) {
      const latencyMs = Date.now() - t0;
      const status = err?.status || 502;
      const reason = err?.isTimeout
        ? 'Timeout'
        : status === 429
        ? 'Rate Limit'
        : status === 401 || status === 403
        ? 'Auth Error'
        : sanitizeErrorMessage(err?.message || 'Failed', env).slice(0, 80);

      attempts.push({
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ok: false,
        status,
        reason,
        ms: latencyMs,
      });

      await db.recordFailure(model.id, {
        status,
        reason,
        isDailyExhausted: Boolean(err?.isDailyExhausted),
      });
    }
  }

  throw new ProviderError(
    `فشلت جميع النماذج المتاحة (${attempts.length} محاولات). يرجى التحقق من المفاتيح أو المحاولة بعد قليل.`,
    { status: 503, code: 'all_providers_failed' }
  );
}

export async function routeChatCompletionStream({
  env,
  db,
  messages,
  requestedModel = 'auto',
  taskType = 'chat',
  personaId = 'general',
  deepThinking = false,
  intelligenceMode = 'auto',
  responseLang = 'auto',
  webContextBlock = '',
  userMemoryBlock = '',
  temperature = GATEWAY_CONFIG.defaultTemperature,
  maxTokens = GATEWAY_CONFIG.defaultMaxTokens,
  allowFallbackOnManual = true,
  injectStudioSystemPrompt = false,
  enableCache = true,
}) {
  const startedAt = Date.now();
  const hasImageAttachment = messagesContainImage(messages);
  const effectiveDeep = Boolean(deepThinking) || intelligenceMode === 'deep' || intelligenceMode === 'moa';
  const useMoa = intelligenceMode === 'moa' && !hasImageAttachment;

  if (enableCache && !useMoa && !hasImageAttachment && !webContextBlock && !userMemoryBlock) {
    const cacheKey = await computeCacheKey({
      messages,
      taskType,
      requestedModel,
      personaId,
      deepThinking: effectiveDeep,
      intelligenceMode,
      responseLang,
    });
    if (cacheKey) {
      const cached = await db.getCachedResponse(cacheKey);
      if (cached && cached.content) {
        const text = cached.content;
        return {
          id: `chatcmpl-cache-${crypto.randomUUID().replace(/-/g, '').slice(0, 18)}`,
          model: cached.model || 'cache',
          modelLabel: `${cached.model || 'AI'} · ذاكرة فورية`,
          provider: cached.provider || 'cache',
          providerLabel: 'Smart Cache',
          taskType,
          startedAt,
          promptTokens: 0,
          cacheHit: true,
          attempts: [{ id: cached.model || 'cache', label: 'Smart Cache', provider: 'D1 Cache', ok: true, ms: 1 }],
          skippedCount: 0,
          tokenIterator: (async function* () {
            const step = 36;
            for (let i = 0; i < text.length; i += step) {
              yield { delta: text.slice(i, i + step), reasoningDelta: '' };
            }
          })(),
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
    hasImageAttachment,
  });

  if (candidates.length === 0) {
    throw new ProviderError('لا يوجد أي مزوّد ذكاء اصطناعي مُهيّأ حالياً.', {
      status: 503,
      code: 'no_providers_available',
    });
  }

  let preparedMessages = Array.isArray(messages) ? [...messages] : [];
  if (injectStudioSystemPrompt && !preparedMessages.some((m) => m.role === 'system')) {
    const sysPrompt = resolveSystemPrompt(taskType, personaId, webContextBlock, userMemoryBlock, {
      deepThinking: effectiveDeep,
      responseLang,
    });
    preparedMessages = [{ role: 'system', content: sysPrompt }, ...preparedMessages];
  } else if (webContextBlock || userMemoryBlock || effectiveDeep) {
    const extra = [
      resolveLanguageDirective(responseLang),
      effectiveDeep ? DEEP_REASONING_DIRECTIVE : '',
      userMemoryBlock,
      webContextBlock,
    ]
      .filter(Boolean)
      .join('\n\n');
    preparedMessages = [{ role: 'system', content: extra }, ...preparedMessages];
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
      db,
    });
    if (moaRes) {
      finalTargetMessages = moaRes.synthesisMessages;
      moaCouncil = {
        mode: moaRes.mode,
        judge: moaRes.judgeModel.label,
        proposers: moaRes.drafts.map((d) => ({ id: d.id, label: d.label, provider: d.provider, ms: d.ms })),
        summary: moaRes.councilSummary,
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
        ms: Date.now() - t0,
      });

      const tokenIterator = moaCouncil
        ? (async function* () {
            yield {
              delta: '',
              reasoningDelta: `[ائتلاف النماذج MoA — المحكّم: ${model.label}]\n${moaCouncil.summary}\n\n`,
            };
            for await (const chunk of upstreamIterator) {
              yield chunk;
            }
          })()
        : upstreamIterator;

      return {
        id: `chatcmpl-${crypto.randomUUID().replace(/-/g, '').slice(0, 24)}`,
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
        tokenIterator,
      };
    } catch (err) {
      const latencyMs = Date.now() - t0;
      const status = err?.status || 502;
      const reason = err?.isTimeout
        ? 'Timeout'
        : status === 429
        ? 'Rate Limit'
        : status === 401 || status === 403
        ? 'Auth Error'
        : sanitizeErrorMessage(err?.message || 'Failed', env).slice(0, 80);

      attempts.push({
        id: model.id,
        label: model.label,
        provider: model.providerLabel,
        ok: false,
        status,
        reason,
        ms: latencyMs,
      });

      await db.recordFailure(model.id, {
        status,
        reason,
        isDailyExhausted: Boolean(err?.isDailyExhausted),
      });
    }
  }

  throw new ProviderError(`فشلت جميع النماذج المتاحة للبث المباشر (${attempts.length} محاولات).`, {
    status: 503,
    code: 'all_providers_failed',
  });
}

export function splitReasoningTags(rawContent, explicitReasoning = null) {
  let content = String(rawContent || '');
  let reasoning = explicitReasoning || null;

  const thinkMatch = content.match(/<think>([\s\S]*?)<\/think>/i);
  if (thinkMatch) {
    const extracted = thinkMatch[1].trim();
    reasoning = reasoning ? `${reasoning}\n\n${extracted}` : extracted;
    content = content.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  }
  return { content, reasoning };
}

export function extractInteractiveArtifact(content, taskType = 'chat') {
  const src = String(content || '');
  let code = '';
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

  const titleMatch =
    code.match(/<title>([^<]{1,80})<\/title>/i) ||
    code.match(/<h1[^>]*>([^<]{1,80})<\/h1>/i) ||
    code.match(/<text[^>]*>([^<]{2,60})<\/text>/i);
  const defaultTitle =
    taskType === 'document'
      ? 'مستند جاهز للطباعة / PDF'
      : isSvgOnly
      ? 'مخطط هندسي تفاعلي'
      : 'تطبيق سحابي حي';
  const cleanTitle = titleMatch ? titleMatch[1].trim() : defaultTitle;

  if (isSvgOnly) {
    code = wrapSvgAsInteractiveHtml(code, cleanTitle);
  } else {
    code = repairAndEnhanceHtmlArtifact(code, cleanTitle);
  }

  return {
    type: taskType === 'document' ? 'document' : 'html',
    title: cleanTitle,
    code,
    printable: taskType === 'document' || /سيرة|cv|resume|تقرير|@media\s+print/i.test(code),
  };
}

/**
 * Multi-Engine Image Generation Pipeline (FLUX.1 / Leonardo Lucid / Leonardo Phoenix + Arabic Canvas Overlay).
 */
export async function generateSmartImage({
  env,
  db,
  media,
  prompt,
  engine = 'auto',
  style = 'auto',
  aspectRatio = '1:1',
  steps = 4,
  negativePrompt = '',
  recentContext = '',
  userId = 'owner-admin',
}) {
  const startedAt = Date.now();
  const intentInfo = classifyIntent(prompt, 'image');
  let enhancedPrompt = String(prompt || '').trim();
  let overlayText = intentInfo.overlayText;

  try {
    const refineUserText = recentContext
      ? `Previous conversation context:\n${recentContext}\n\nCurrent image request:\n${prompt}`
      : prompt;
    const refine = await routeChatCompletion({
      env,
      db,
      taskType: 'chat',
      requestedModel: 'cf-llama-3.3-70b',
      deepThinking: false,
      maxTokens: 420,
      temperature: 0.3,
      enableCache: false,
      messages: [
        {
          role: 'system',
          content:
            'You are an expert English visual prompt translator for FLUX and Leonardo image models. Translate the user request (Arabic or English) into a strict JSON object with two keys: {"prompt_en": "accurate, vivid English visual description of the EXACT subject requested (e.g. geographic map of Iraq, logo, scene) with NO letters or text inside the image", "overlay_ar": "exact short Arabic brand/title text the user explicitly asked to write on the image, or null if none"}. Output ONLY valid JSON with no markdown.',
        },
        { role: 'user', content: refineUserText },
      ],
    });
    const jsonMatch = refine.content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.prompt_en && typeof parsed.prompt_en === 'string' && !/[\u0600-\u06FF]/.test(parsed.prompt_en)) {
        enhancedPrompt = parsed.prompt_en.trim();
      }
      if (!overlayText && parsed.overlay_ar && typeof parsed.overlay_ar === 'string') {
        overlayText = parsed.overlay_ar.trim();
      }
    }
  } catch {}

  // Safety net: never send untranslated Arabic directly to English-only diffusion models
  if (/[\u0600-\u06FF]/.test(enhancedPrompt)) {
    const fallbackHints = [];
    if (/خارطة|خريطة/i.test(enhancedPrompt)) fallbackHints.push('detailed modern geographic cartographic map illustration');
    if (/العراق/i.test(enhancedPrompt)) fallbackHints.push('of Iraq showing borders, Tigris and Euphrates rivers');
    if (/بغداد/i.test(enhancedPrompt)) fallbackHints.push('of Baghdad city');
    if (/شعار|لوغو|لوجو/i.test(enhancedPrompt)) fallbackHints.push('minimalist luxury emblem logo design');
    if (/قهوة|مقهى/i.test(enhancedPrompt)) fallbackHints.push('golden Arabian coffee cup');
    if (/أسد|اسد/i.test(enhancedPrompt)) fallbackHints.push('majestic golden lion');
    if (/صحراء/i.test(enhancedPrompt)) fallbackHints.push('Arabian desert landscape at golden sunset');
    if (fallbackHints.length > 0) {
      enhancedPrompt = `${fallbackHints.join(', ')}, ultra clean composition, no text, no letters`;
    }
  }

  const stylePreset = IMAGE_STYLE_PRESETS[style] || IMAGE_STYLE_PRESETS.auto;
  const styledPrompt = `${enhancedPrompt}, ${stylePreset.suffix}`;
  const finalPrompt = overlayText
    ? `${styledPrompt}, clean minimalist composition, generous negative space at bottom for typography, strictly NO text, NO letters, NO words, NO watermark`
    : styledPrompt;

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
    customMeta: { model: img.engineId || MEDIA_MODELS.image.id, userId },
  });

  const signedUrl = stored.key
    ? await signMediaUrl(stored.key, userId, getMasterSigningSecret(env), 3600)
    : stored.url;

  await db.incrementUsage(MEDIA_MODELS.image.id, 1);

  return {
    mediaType: 'image',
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
    latencyMs: Date.now() - startedAt,
  };
}

/**
 * Dual-Model Battle Arena: executes two frontier models in parallel on the exact same prompt.
 */
export async function runArenaComparison({
  env,
  db,
  prompt,
  modelA = 'cf-gemma-4-26b',
  modelB = 'cf-gpt-oss-120b',
  personaId = 'general',
  deepThinking = false,
  imageDataUrl = null,
}) {
  const userContent = imageDataUrl
    ? [
        { type: 'text', text: prompt || 'حلّل هذه الصورة بالتفصيل.' },
        { type: 'image_url', image_url: { url: imageDataUrl } },
      ]
    : prompt;

  const messages = [{ role: 'user', content: userContent }];

  const runSide = async (requestedModel) => {
    try {
      const res = await routeChatCompletion({
        env,
        db,
        messages,
        requestedModel,
        taskType: 'chat',
        personaId,
        deepThinking,
        allowFallbackOnManual: true,
        injectStudioSystemPrompt: true,
        enableCache: false,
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
        artifact: res.artifact || null,
      };
    } catch (err) {
      return {
        ok: false,
        model: requestedModel,
        modelLabel: requestedModel,
        error: sanitizeErrorMessage(err?.message || 'Model call failed', env),
      };
    }
  };

  const [left, right] = await Promise.all([runSide(modelA), runSide(modelB)]);
  return { left, right };
}

/**
 * Smart Video + Arabic Voiceover Pipeline (LTX-Video + Gemini TTS + HMAC Signed R2 URLs).
 */
export async function generateSmartVideo({ env, db, media, prompt, withVoiceover = null, userId = 'owner-admin' }) {
  const startedAt = Date.now();
  const intentInfo = classifyIntent(prompt, 'video');
  const wantsVoiceover = withVoiceover !== null ? Boolean(withVoiceover) : intentInfo.wantsVoiceover;

  let videoPromptEn = String(prompt || '').trim();
  let narrationAr = null;

  try {
    const refine = await routeChatCompletion({
      env,
      db,
      taskType: 'chat',
      requestedModel: 'auto',
      maxTokens: 320,
      temperature: 0.5,
      enableCache: false,
      messages: [
        {
          role: 'system',
          content:
            'Convert the user video request into a strict JSON object: {"video_prompt_en": "detailed cinematic 5-second video motion description in English for LTX-Video", "narration_ar": "one short poetic or informative Arabic voiceover sentence fitting 4-5 seconds (8 to 14 Arabic words)"}. Output ONLY valid JSON.',
        },
        { role: 'user', content: prompt },
      ],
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
        ttsError: sanitizeErrorMessage(err?.message || 'TTS unavailable', env),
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
    customMeta: { model: MEDIA_MODELS.video.id, userId },
  });
  const signedVideoUrl = storedVideo.key
    ? await signMediaUrl(storedVideo.key, userId, signingSecret, 3600)
    : storedVideo.url;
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
      customMeta: { model: MEDIA_MODELS.tts.id, userId },
    });
    audioUrl = storedAudio.key
      ? await signMediaUrl(storedAudio.key, userId, signingSecret, 3600)
      : storedAudio.url;
    audioKey = storedAudio.key;
    await db.incrementUsage(MEDIA_MODELS.tts.id, 1);
  } else if (ttsResult?.ttsError) {
    ttsWarning = ttsResult.ttsError;
  }

  return {
    mediaType: 'video',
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
    latencyMs: Date.now() - startedAt,
  };
}

export async function generateArabicVoiceover({ env, db, media, text, voiceName, userId = 'owner-admin' }) {
  const startedAt = Date.now();
  const tts = await invokeGeminiTts(text, { voiceName }, env);
  const stored = await media.save({
    bytes: tts.bytes,
    contentType: tts.contentType,
    extension: tts.extension,
    prefix: `audio/${userId}`,
    customMeta: { model: MEDIA_MODELS.tts.id, userId },
  });
  const signedAudioUrl = stored.key
    ? await signMediaUrl(stored.key, userId, getMasterSigningSecret(env), 3600)
    : stored.url;
  await db.incrementUsage(MEDIA_MODELS.tts.id, 1);

  return {
    audioUrl: signedAudioUrl,
    mediaKey: stored.key,
    model: tts.model || MEDIA_MODELS.tts.id,
    latencyMs: Date.now() - startedAt,
  };
}
