/**
 * MULTI-PROVIDER ADAPTERS (TEXT LLMs, FLUX IMAGES, LTX-VIDEO, GEMINI TTS)
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 * Unified execution layer with strict per-call AbortController timeouts,
 * error classification (429 daily vs 429 RPM vs 401 vs 5xx vs timeout),
 * and normalized response contracts.
 */

import { GATEWAY_CONFIG, IMAGE_ASPECT_RATIOS, IMAGE_ENGINES, MEDIA_MODELS } from '../config/models.js';
import { sanitizeErrorMessage } from './security.js';
import { base64ToUint8Array, encodePcmToWav, parseSampleRateFromMime } from './wav.js';

export class ProviderError extends Error {
  constructor(message, { status = 0, code = 'upstream_error', isDailyExhausted = false, isTimeout = false } = {}) {
    super(message);
    this.name = 'ProviderError';
    this.status = status;
    this.code = code;
    this.isDailyExhausted = isDailyExhausted;
    this.isTimeout = isTimeout;
  }
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new ProviderError(`Timeout after ${timeoutMs}ms`, {
        status: 504,
        code: 'timeout',
        isTimeout: true,
      });
    }
    throw new ProviderError(err?.message || 'Network request failed', {
      status: 502,
      code: 'network_error',
    });
  } finally {
    clearTimeout(timer);
  }
}

function detectDailyExhaustion(status, errorBody) {
  if (status !== 429 && status !== 402) return false;
  const lower = String(errorBody || '').toLowerCase();
  return (
    lower.includes('per day') ||
    lower.includes('daily') ||
    lower.includes('rpd') ||
    lower.includes('quota exceeded') ||
    lower.includes('insufficient_quota') ||
    lower.includes('credit')
  );
}

/**
 * Normalizes messages for upstream compatibility:
 * - Folds system messages when a model rejects system role (e.g., Gemma on Google AI Studio).
 * - Flattens image_url parts only if the target model lacks Vision support.
 */
export function normalizeMessagesForModel(messages, model, forceFoldSystem = false) {
  const supportsVision = Boolean(model.supportsVision);
  const foldSystem = forceFoldSystem || model.supportsSystemRole === false;

  const systemParts = [];
  const nonSystem = [];

  for (const raw of messages || []) {
    const role = raw.role || 'user';
    let content = raw.content;

    if (!supportsVision && Array.isArray(content)) {
      const texts = [];
      let hadImage = false;
      for (const part of content) {
        if (part?.type === 'text' && part.text) texts.push(part.text);
        else if (part?.type === 'image_url') hadImage = true;
      }
      content = texts.join('\n') + (hadImage ? '\n[ملاحظة: أرفق المستخدم صورة مع هذا السؤال]' : '');
    }

    if (foldSystem && role === 'system') {
      systemParts.push(typeof content === 'string' ? content : JSON.stringify(content));
    } else {
      nonSystem.push({ role, content });
    }
  }

  if (foldSystem && systemParts.length > 0) {
    const sysPrefix = `[تعليمات النظام]\n${systemParts.join('\n')}\n[نهاية التعليمات]\n\n`;
    const firstUserIdx = nonSystem.findIndex((m) => m.role === 'user');
    if (firstUserIdx >= 0) {
      const target = nonSystem[firstUserIdx];
      if (typeof target.content === 'string') {
        nonSystem[firstUserIdx] = { role: 'user', content: sysPrefix + target.content };
      } else if (Array.isArray(target.content)) {
        nonSystem[firstUserIdx] = {
          role: 'user',
          content: [{ type: 'text', text: sysPrefix }, ...target.content],
        };
      }
    } else {
      nonSystem.unshift({ role: 'user', content: sysPrefix });
    }
  }

  return nonSystem;
}

export async function invokeTextModel(model, messages, options, env) {
  const timeoutMs = options.timeoutMs || model.timeoutMs || GATEWAY_CONFIG.defaultTimeoutMs;
  const temperature = options.temperature ?? GATEWAY_CONFIG.defaultTemperature;
  const maxTokens = options.maxTokens ?? GATEWAY_CONFIG.defaultMaxTokens;
  const deepThinking = Boolean(options.deepThinking);

  if (model.provider === 'cloudflare') {
    const cfMessages = normalizeMessagesForModel(messages, model, false);
    return invokeCloudflareText(model, cfMessages, { temperature, maxTokens, timeoutMs, deepThinking }, env);
  }

  const normalized = normalizeMessagesForModel(messages, model, false);
  try {
    return await invokeOpenAiCompatible(model, normalized, { temperature, maxTokens, timeoutMs }, env);
  } catch (err) {
    if (err?.status === 400 && /developer instruction|system.*not.*enabled|system role/i.test(err.message || '')) {
      const folded = normalizeMessagesForModel(messages, model, true);
      return invokeOpenAiCompatible(model, folded, { temperature, maxTokens, timeoutMs }, env);
    }
    throw err;
  }
}

async function invokeOpenAiCompatible(model, messages, { temperature, maxTokens, timeoutMs }, env) {
  const apiKey = env?.[model.secretEnv];
  if (!apiKey) {
    throw new ProviderError(`Missing secret ${model.secretEnv}`, { status: 401, code: 'missing_key' });
  }

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey.trim()}`,
  };

  if (model.provider === 'openrouter') {
    headers['HTTP-Referer'] = 'https://free-ai-gateway.workers.dev';
    headers['X-Title'] = `${GATEWAY_CONFIG.brandName} by ${GATEWAY_CONFIG.author}`;
  }

  const payload = {
    model: model.apiModel,
    messages,
    temperature,
    max_tokens: maxTokens,
    stream: false,
  };

  const res = await fetchWithTimeout(
    model.endpoint,
    {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    },
    timeoutMs
  );

  if (!res.ok) {
    const errText = sanitizeErrorMessage(await res.text().catch(() => ''), env);
    throw new ProviderError(`HTTP ${res.status}: ${errText}`, {
      status: res.status,
      code: res.status === 429 ? 'rate_limited' : 'http_error',
      isDailyExhausted: detectDailyExhaustion(res.status, errText),
    });
  }

  const data = await res.json();
  const choice = data?.choices?.[0];
  let content = choice?.message?.content;

  if (Array.isArray(content)) {
    content = content.map((part) => (typeof part === 'string' ? part : part?.text || '')).join('');
  }

  const reasoning = choice?.message?.reasoning_content || choice?.message?.reasoning || null;

  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    if (reasoning && typeof reasoning === 'string' && reasoning.trim().length > 0) {
      content = reasoning;
    } else {
      throw new ProviderError('Empty response content from upstream model', {
        status: 502,
        code: 'empty_response',
      });
    }
  }

  const usage = data?.usage || {};
  const promptTokens = Number(usage.prompt_tokens || estimateTokens(messages));
  const completionTokens = Number(usage.completion_tokens || Math.ceil(content.length / 4));

  return {
    content,
    reasoning,
    finishReason: choice?.finish_reason || 'stop',
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: Number(usage.total_tokens || promptTokens + completionTokens),
    },
  };
}

async function invokeCloudflareText(model, messages, { temperature, maxTokens, timeoutMs, deepThinking }, env) {
  if (!env?.AI || typeof env.AI.run !== 'function') {
    throw new ProviderError('Cloudflare Workers AI binding (AI) is not configured.', {
      status: 503,
      code: 'missing_binding',
    });
  }

  const cfPayload = {
    messages,
    temperature,
    max_tokens: maxTokens,
  };
  if (deepThinking && model.supportsReasoning && (model.apiModel.includes('qwen3') || model.apiModel.includes('gpt-oss'))) {
    cfPayload.reasoning_effort = 'high';
  }

  const runPromise = env.AI.run(model.apiModel, cfPayload);

  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(
      () =>
        reject(
          new ProviderError(`Workers AI timeout after ${timeoutMs}ms`, {
            status: 504,
            code: 'timeout',
            isTimeout: true,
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
    const isQuota = msg.toLowerCase().includes('neuron') || msg.toLowerCase().includes('limit');
    throw new ProviderError(msg, {
      status: isQuota ? 429 : 502,
      code: isQuota ? 'rate_limited' : 'workers_ai_error',
      isDailyExhausted: isQuota,
    });
  } finally {
    clearTimeout(timer);
  }

  const choiceMsg = result?.choices?.[0]?.message || null;
  let content =
    typeof result === 'string'
      ? result
      : result?.response || choiceMsg?.content || '';
  if (Array.isArray(content)) {
    content = content.map((p) => (typeof p === 'string' ? p : p?.text || '')).join('');
  }
  const reasoning = choiceMsg?.reasoning_content || choiceMsg?.reasoning || result?.reasoning || null;

  if ((!content || typeof content !== 'string' || content.trim().length === 0) && reasoning) {
    content = reasoning;
  }
  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    throw new ProviderError('Workers AI returned empty response', { status: 502, code: 'empty_response' });
  }

  const promptTokens = Number(result?.usage?.prompt_tokens || estimateTokens(messages));
  const completionTokens = Number(result?.usage?.completion_tokens || Math.ceil(content.length / 4));
  return {
    content,
    reasoning,
    finishReason: result?.choices?.[0]?.finish_reason || 'stop',
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: Number(result?.usage?.total_tokens || promptTokens + completionTokens),
    },
  };
}

/**
 * True Upstream Token-by-Token Streaming Adapter.
 * Establishes upstream stream BEFORE yielding so errors trigger clean failover.
 */
export async function invokeTextModelStream(model, messages, options, env) {
  const timeoutMs = options.timeoutMs || model.timeoutMs || GATEWAY_CONFIG.defaultTimeoutMs;
  const temperature = options.temperature ?? GATEWAY_CONFIG.defaultTemperature;
  const maxTokens = options.maxTokens ?? GATEWAY_CONFIG.defaultMaxTokens;
  const deepThinking = Boolean(options.deepThinking);
  const normalized = normalizeMessagesForModel(messages, model, false);

  if (model.provider === 'cloudflare') {
    if (!env?.AI || typeof env.AI.run !== 'function') {
      throw new ProviderError('Cloudflare Workers AI binding (AI) is not configured.', {
        status: 503,
        code: 'missing_binding',
      });
    }
    const cfPayload = {
      messages: normalized,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    };
    if (deepThinking && model.supportsReasoning && (model.apiModel.includes('qwen3') || model.apiModel.includes('gpt-oss'))) {
      cfPayload.reasoning_effort = 'high';
    }

    let res;
    try {
      res = await env.AI.run(model.apiModel, cfPayload);
    } catch (streamErr) {
      // Some multimodal models prefer non-streaming when receiving large image payloads
      const fallback = await invokeCloudflareText(model, normalized, { temperature, maxTokens, timeoutMs, deepThinking }, env);
      return (async function* () {
        if (fallback.reasoning) yield { delta: '', reasoningDelta: fallback.reasoning };
        const step = 28;
        for (let i = 0; i < fallback.content.length; i += step) {
          yield { delta: fallback.content.slice(i, i + step), reasoningDelta: '' };
        }
      })();
    }

    if (res instanceof ReadableStream) {
      return parseSseReadableStream(res, 'cloudflare');
    }
    const choiceMsg = res?.choices?.[0]?.message || null;
    const text = typeof res === 'string' ? res : res?.response || choiceMsg?.content || '';
    const reasoning = choiceMsg?.reasoning_content || choiceMsg?.reasoning || '';
    if (!text && !reasoning) throw new ProviderError('Workers AI returned empty stream response', { status: 502 });
    return (async function* () {
      if (reasoning) yield { delta: '', reasoningDelta: reasoning };
      const finalOut = text || reasoning;
      const step = 28;
      for (let i = 0; i < finalOut.length; i += step) {
        yield { delta: finalOut.slice(i, i + step), reasoningDelta: '' };
      }
    })();
  }

  const apiKey = env?.[model.secretEnv];
  if (!apiKey) {
    throw new ProviderError(`Missing secret ${model.secretEnv}`, { status: 401, code: 'missing_key' });
  }

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey.trim()}`,
  };
  if (model.provider === 'openrouter') {
    headers['HTTP-Referer'] = 'https://free-ai-gateway.workers.dev';
    headers['X-Title'] = `${GATEWAY_CONFIG.brandName} by ${GATEWAY_CONFIG.author}`;
  }

  const doOpenStream = async (msgs) => {
    const res = await fetchWithTimeout(
      model.endpoint,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: model.apiModel,
          messages: msgs,
          temperature,
          max_tokens: maxTokens,
          stream: true,
        }),
      },
      timeoutMs
    );
    if (!res.ok) {
      const errText = sanitizeErrorMessage(await res.text().catch(() => ''), env);
      throw new ProviderError(`HTTP ${res.status}: ${errText}`, {
        status: res.status,
        code: res.status === 429 ? 'rate_limited' : 'http_error',
        isDailyExhausted: detectDailyExhaustion(res.status, errText),
      });
    }
    if (!res.body) {
      throw new ProviderError('Upstream stream body missing', { status: 502, code: 'empty_stream' });
    }
    return parseSseReadableStream(res.body, 'openai');
  };

  try {
    return await doOpenStream(normalized);
  } catch (err) {
    if (err?.status === 400 && /developer instruction|system.*not.*enabled|system role/i.test(err.message || '')) {
      const folded = normalizeMessagesForModel(messages, model, true);
      return doOpenStream(folded);
    }
    throw err;
  }
}

async function* parseSseReadableStream(readable, mode = 'openai') {
  const reader = readable.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let nlIdx;
      while ((nlIdx = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, nlIdx).trim();
        buffer = buffer.slice(nlIdx + 1);
        if (!line || !line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          const parsed = JSON.parse(payload);
          const deltaObj = parsed?.choices?.[0]?.delta || {};
          const delta =
            typeof deltaObj.content === 'string'
              ? deltaObj.content
              : mode === 'cloudflare' && typeof parsed?.response === 'string'
              ? parsed.response
              : '';
          const reasoningDelta =
            typeof deltaObj.reasoning_content === 'string'
              ? deltaObj.reasoning_content
              : typeof deltaObj.reasoning === 'string'
              ? deltaObj.reasoning
              : '';
          if (delta || reasoningDelta) yield { delta, reasoningDelta };
        } catch {
          // ignore keepalive or partial frames
        }
      }
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {}
  }
}

function detectImageMime(bytes) {
  if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return { contentType: 'image/png', extension: 'png' };
  }
  if (bytes.length >= 4 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46) {
    return { contentType: 'image/webp', extension: 'webp' };
  }
  return { contentType: 'image/jpeg', extension: 'jpg' };
}

async function normalizeImageOutput(result) {
  if (result && typeof result.image === 'string') {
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

/**
 * Multi-Engine Image Generator with Automatic Fallback across:
 *   1. @cf/black-forest-labs/flux-1-schnell (uses `steps` 1..8)
 *   2. @cf/leonardo/lucid-origin (custom width/height/guidance)
 *   3. @cf/leonardo/phoenix-1.0 (coherent prompt & negative_prompt)
 */
export async function invokeImageEngine(
  prompt,
  { engine = 'auto', aspectRatio = '1:1', steps = 4, negativePrompt = '', seed } = {},
  env
) {
  if (!env?.AI || typeof env.AI.run !== 'function') {
    throw new ProviderError('Cloudflare Workers AI binding (AI) is required for image generation.', {
      status: 503,
      code: 'missing_binding',
    });
  }

  const ratio = IMAGE_ASPECT_RATIOS[aspectRatio] || IMAGE_ASPECT_RATIOS['1:1'];
  const cleanPrompt = String(prompt || '').slice(0, 2000);

  // Order candidate engines: requested engine first (if specific), then fallbacks
  const requested = IMAGE_ENGINES.find((e) => e.id === engine || e.apiModel === engine);
  const chain = requested
    ? [requested, ...IMAGE_ENGINES.filter((e) => e.id !== requested.id)]
    : aspectRatio !== '1:1'
    ? [IMAGE_ENGINES[1], IMAGE_ENGINES[0], IMAGE_ENGINES[2]]
    : [IMAGE_ENGINES[0], IMAGE_ENGINES[1], IMAGE_ENGINES[2]];

  let lastError = null;
  for (const item of chain) {
    try {
      let payload;
      if (item.mode === 'flux') {
        payload = {
          prompt: cleanPrompt,
          steps: Math.max(1, Math.min(8, Number(steps) || 4)),
          ...(Number.isInteger(seed) ? { seed } : {}),
        };
      } else if (item.mode === 'leonardo-json') {
        payload = {
          prompt: cleanPrompt,
          width: ratio.width,
          height: ratio.height,
          num_steps: Math.max(10, Math.min(30, Number(steps) > 8 ? Number(steps) : 20)),
          guidance: 4.5,
          ...(Number.isInteger(seed) ? { seed } : {}),
        };
      } else {
        payload = {
          prompt: cleanPrompt,
          negative_prompt: negativePrompt || 'blurry, low quality, distorted, watermark, deformed',
          width: ratio.width,
          height: ratio.height,
          num_steps: 20,
          guidance: 4.5,
          ...(Number.isInteger(seed) ? { seed } : {}),
        };
      }

      const raw = await env.AI.run(item.apiModel, payload);
      const img = await normalizeImageOutput(raw);
      if (img && img.bytes.byteLength > 0) {
        return {
          ...img,
          engineId: item.id,
          engineLabel: item.label,
          apiModel: item.apiModel,
        };
      }
      lastError = new ProviderError(`Unexpected empty output from ${item.label}`, { status: 502, code: 'invalid_media' });
    } catch (err) {
      lastError = new ProviderError(sanitizeErrorMessage(err?.message || String(err), env), {
        status: err?.status || 502,
        code: 'image_generation_error',
      });
    }
  }

  throw lastError || new ProviderError('All image generation engines failed.', { status: 502, code: 'image_failed' });
}

// Backwards-compatible alias for /v1/images/generations and tests
export async function invokeFluxImage(prompt, options = {}, env) {
  return invokeImageEngine(prompt, { engine: 'flux-1-schnell', ...options }, env);
}

/**
 * Synthesizes natural Arabic speech using Google Gemini TTS (free tier) and returns a playable WAV buffer.
 */
export async function invokeGeminiTts(text, { voiceName = MEDIA_MODELS.tts.defaultVoice } = {}, env) {
  const apiKey = env?.GEMINI_KEY;
  if (!apiKey) {
    throw new ProviderError('GEMINI_KEY is required for Arabic TTS voiceover.', {
      status: 503,
      code: 'missing_key',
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
          role: 'user',
          parts: [
            {
              text: `اقرأ النص التالي بصوت عربي واضح وطبيعي وبنبرة احترافية بدون أي إضافات:\n\n${String(text).slice(
                0,
                1500
              )}`,
            },
          ],
        },
      ],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voiceName || 'Aoede',
            },
          },
        },
      },
    };

    try {
      const res = await fetchWithTimeout(
        url,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        },
        30000
      );

      if (!res.ok) {
        const errText = sanitizeErrorMessage(await res.text().catch(() => ''), env);
        lastError = new ProviderError(`Gemini TTS HTTP ${res.status}: ${errText}`, {
          status: res.status,
          code: 'tts_error',
          isDailyExhausted: detectDailyExhaustion(res.status, errText),
        });
        continue;
      }

      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find((p) => p?.inlineData?.data);
      if (!audioPart) {
        lastError = new ProviderError('Gemini TTS returned no inline audio data.', {
          status: 502,
          code: 'tts_empty',
        });
        continue;
      }

      const mimeType = audioPart.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
      const rawBytes = base64ToUint8Array(audioPart.inlineData.data);

      // Wrap raw PCM (audio/L16 or audio/pcm) into standard playable WAV container
      if (/l16|pcm/i.test(mimeType)) {
        const sampleRate = parseSampleRateFromMime(mimeType, 24000);
        const wavBytes = encodePcmToWav(rawBytes, sampleRate, 1, 16);
        return {
          bytes: wavBytes,
          contentType: 'audio/wav',
          extension: 'wav',
          model: modelName,
        };
      }

      const ext = mimeType.includes('mpeg') || mimeType.includes('mp3') ? 'mp3' : 'wav';
      return {
        bytes: rawBytes,
        contentType: mimeType,
        extension: ext,
        model: modelName,
      };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new ProviderError('Gemini TTS generation failed.', { status: 502, code: 'tts_error' });
}

/**
 * Generates a ~5s video clip using Lightricks LTX-Video on Hugging Face Spaces (Gradio v4/v5 API).
 * Dynamically inspects /gradio_api/info to build a schema-accurate argument payload,
 * supports optional HF_TOKEN for higher ZeroGPU quota, and returns binary MP4 bytes.
 */
export async function invokeLtxVideo(prompt, { durationSec = 5, width = 768, height = 512 } = {}, env) {
  const spaceBase = MEDIA_MODELS.video.spaceUrl.replace(/\/$/, '');
  const headers = { 'Content-Type': 'application/json' };
  if (env?.HF_TOKEN && env.HF_TOKEN.trim().length > 0) {
    headers.Authorization = `Bearer ${env.HF_TOKEN.trim()}`;
  }

  // Step 1: Discover live Gradio endpoint & parameter defaults cleanly
  let endpointName = 'text_to_video';
  let payloadData = [
    String(prompt).slice(0, 800),
    'worst quality, inconsistent motion, blurry, jittery, distorted',
    null, // input image
    null, // input video
    height,
    width,
    'text-to-video',
    durationSec,
    9, // frame/step preset
    42, // seed
    true, // randomize seed
    1.0, // guidance
    true, // improve texture
  ];

  try {
    const infoRes = await fetchWithTimeout(`${spaceBase}/gradio_api/info`, { headers }, 10000);
    if (infoRes.ok) {
      const info = await infoRes.json();
      const named = info?.named_endpoints || {};
      const preferredNames = ['/text_to_video', '/generate_video', '/generate', '/predict'];
      const foundKey =
        preferredNames.find((k) => named[k]) ||
        Object.keys(named).find((k) =>
          (named[k]?.parameters || []).some((p) => /prompt/i.test(p?.parameter_name || p?.label || ''))
        );

      if (foundKey && Array.isArray(named[foundKey]?.parameters)) {
        endpointName = foundKey.replace(/^\//, '');
        payloadData = named[foundKey].parameters.map((param) => {
          const pname = String(param.parameter_name || param.label || '').toLowerCase();
          if (pname.includes('negative')) {
            return 'worst quality, inconsistent motion, blurry, jittery, distorted';
          }
          if (pname.includes('prompt')) {
            return String(prompt).slice(0, 800);
          }
          if (pname === 'height' || pname.includes('height')) return height;
          if (pname === 'width' || pname.includes('width')) return width;
          if (pname.includes('duration')) return durationSec;
          if (pname.includes('mode')) return 'text-to-video';
          if (param.parameter_has_default) return param.parameter_default;
          return null;
        });
      }
    }
  } catch {
    // Fall back to canonical endpoint & defaults
  }

  // Step 2: Enqueue inference job via Gradio /gradio_api/call/<endpoint>
  const callUrl = `${spaceBase}/gradio_api/call/${encodeURIComponent(endpointName)}`;
  const startRes = await fetchWithTimeout(
    callUrl,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({ data: payloadData }),
    },
    18000
  );

  if (!startRes.ok) {
    const errText = sanitizeErrorMessage(await startRes.text().catch(() => ''), env);
    throw new ProviderError(`LTX-Video Space error HTTP ${startRes.status}: ${errText}`, {
      status: startRes.status,
      code: 'video_queue_error',
    });
  }

  const { event_id: eventId } = await startRes.json();
  if (!eventId) {
    throw new ProviderError('LTX-Video did not return an event_id.', { status: 502, code: 'video_no_event' });
  }

  // Step 3: Poll SSE stream for completed video artifact URL
  const sseRes = await fetchWithTimeout(
    `${callUrl}/${encodeURIComponent(eventId)}`,
    { headers: env?.HF_TOKEN ? { Authorization: headers.Authorization } : {} },
    55000
  );

  if (!sseRes.ok) {
    throw new ProviderError(`LTX-Video stream HTTP ${sseRes.status}`, {
      status: sseRes.status,
      code: 'video_stream_error',
    });
  }

  const sseText = await sseRes.text();
  const videoUrl = extractGradioMediaUrl(sseText, spaceBase);
  if (!videoUrl) {
    if (/error|quota|zerogpu/i.test(sseText)) {
      throw new ProviderError('LTX-Video ZeroGPU quota or queue is temporarily busy. Try again shortly.', {
        status: 429,
        code: 'video_busy',
      });
    }
    throw new ProviderError('Could not extract video URL from LTX-Video response.', {
      status: 502,
      code: 'video_parse_error',
    });
  }

  // Step 4: Download generated MP4 bytes
  const mediaRes = await fetchWithTimeout(
    videoUrl,
    { headers: env?.HF_TOKEN ? { Authorization: headers.Authorization } : {} },
    30000
  );
  if (!mediaRes.ok) {
    throw new ProviderError(`Failed downloading generated video HTTP ${mediaRes.status}`, {
      status: mediaRes.status,
      code: 'video_download_error',
    });
  }

  const bytes = new Uint8Array(await mediaRes.arrayBuffer());
  return {
    bytes,
    contentType: mediaRes.headers.get('Content-Type') || 'video/mp4',
    extension: 'mp4',
  };
}

function extractGradioMediaUrl(sseText, spaceBase) {
  const lines = String(sseText || '').split(/\r?\n/);
  let currentEvent = '';
  for (const line of lines) {
    if (line.startsWith('event:')) {
      currentEvent = line.slice(6).trim();
    } else if (line.startsWith('data:') && (currentEvent === 'complete' || currentEvent === '')) {
      const jsonStr = line.slice(5).trim();
      if (!jsonStr || jsonStr === 'null') continue;
      try {
        const parsed = JSON.parse(jsonStr);
        const url = findVideoUrlDeep(parsed);
        if (url) {
          if (url.startsWith('http://') || url.startsWith('https://')) return url;
          return `${spaceBase}/gradio_api/file=${url.replace(/^\/+/, '')}`;
        }
      } catch {
        // continue scanning lines
      }
    }
  }
  return null;
}

function findVideoUrlDeep(node) {
  if (!node) return null;
  if (typeof node === 'string') {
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
  if (typeof node === 'object') {
    if (typeof node.url === 'string') return node.url;
    if (node.video && typeof node.video.url === 'string') return node.video.url;
    if (typeof node.path === 'string' && /\.mp4$/i.test(node.path)) return node.path;
    for (const val of Object.values(node)) {
      const found = findVideoUrlDeep(val);
      if (found) return found;
    }
  }
  return null;
}

export function estimateTokens(messages) {
  if (!Array.isArray(messages)) return 0;
  let chars = 0;
  for (const m of messages) {
    chars += String(m?.content || '').length + 12;
  }
  return Math.max(1, Math.ceil(chars / 3.8));
}
