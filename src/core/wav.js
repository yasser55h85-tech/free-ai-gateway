/**
 * ============================================================================
 * BINARY / BASE64 & RIFF-WAV ENCODING UTILITIES
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 * ============================================================================
 * Pure Web-Standard implementation (zero Node dependencies) for Cloudflare Workers.
 * Safely handles multi-megabyte buffers without call-stack overflow and wraps
 * Gemini TTS raw PCM16 (audio/L16;rate=24000) into standard playable WAV files.
 */

export function base64ToUint8Array(base64) {
  const clean = String(base64 || '').replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

export function uint8ArrayToBase64(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const chunkSize = 0x8000; // 32KB chunks prevent call-stack overflow
  let binary = '';
  for (let i = 0; i < u8.length; i += chunkSize) {
    const slice = u8.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(null, slice);
  }
  return btoa(binary);
}

/**
 * Wraps raw signed 16-bit little-endian PCM bytes in a standard 44-byte RIFF/WAV header.
 * @param {Uint8Array} pcmBytes
 * @param {number} sampleRate - default 24000 Hz (Gemini TTS standard)
 * @param {number} numChannels - default 1 (mono)
 * @param {number} bitsPerSample - default 16
 * @returns {Uint8Array}
 */
export function encodePcmToWav(pcmBytes, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const dataSize = pcmBytes.byteLength;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(view, 8, 'WAVE');
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // PCM format chunk size
  view.setUint16(20, 1, true); // AudioFormat = 1 (PCM)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  new Uint8Array(buffer, 44).set(pcmBytes);
  return new Uint8Array(buffer);
}

function writeAscii(view, offset, str) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

/**
 * Extracts sample rate from MIME type like "audio/L16;codec=pcm;rate=24000".
 */
export function parseSampleRateFromMime(mimeType, fallback = 24000) {
  const match = String(mimeType || '').match(/rate=(\d+)/i);
  if (match) {
    const parsed = Number(match[1]);
    if (Number.isFinite(parsed) && parsed >= 8000 && parsed <= 96000) {
      return parsed;
    }
  }
  return fallback;
}
