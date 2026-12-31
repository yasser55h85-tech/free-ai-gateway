/**
 * ============================================================================
 * CLOUDFLARE R2 MEDIA STORAGE MANAGER (WITH RANGE STREAMING & FALLBACK)
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 * ============================================================================
 * Stores generated FLUX images, LTX-Video MP4s, and Gemini TTS WAV files in
 * Cloudflare R2 (env.MEDIA binding). Supports HTTP Range requests (206 Partial
 * Content) required for smooth HTML5 <video> and <audio> scrubbing.
 * Automatically falls back to inline Base64 Data URIs if R2 is not bound yet.
 */

import { CORS_HEADERS, SECURITY_HEADERS } from './security.js';
import { uint8ArrayToBase64 } from './wav.js';

export function createMediaStore(env) {
  const bucket = env?.MEDIA && typeof env.MEDIA.put === 'function' ? env.MEDIA : null;

  return {
    isPersistent: Boolean(bucket),

    /**
     * Persists binary media bytes to R2 or returns an inline data URI if R2 is unbound.
     */
    async save({ bytes, contentType, extension, prefix = 'media', customMeta = {} }) {
      const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
      const day = new Date().toISOString().slice(0, 10);
      const key = `${prefix}/${day}/${crypto.randomUUID()}.${extension}`;

      if (!bucket) {
        const b64 = uint8ArrayToBase64(u8);
        return {
          key: null,
          url: `data:${contentType};base64,${b64}`,
          storedInR2: false,
          size: u8.byteLength,
          contentType,
        };
      }

      await bucket.put(key, u8, {
        httpMetadata: {
          contentType,
          cacheControl: 'public, max-age=31536000, immutable',
        },
        customMetadata: customMeta,
      });

      return {
        key,
        url: `/api/media/${encodeURIComponent(key)}`,
        storedInR2: true,
        size: u8.byteLength,
        contentType,
      };
    },

    /**
     * Streams a stored media asset from R2 with full HTTP Range support (206 Partial Content).
     */
    async serve(key, request) {
      if (!bucket) {
        return new Response('R2 MEDIA binding is not configured.', {
          status: 404,
          headers: CORS_HEADERS,
        });
      }

      const decodedKey = decodeURIComponent(key);
      if (!decodedKey || decodedKey.includes('..') || decodedKey.startsWith('/')) {
        return new Response('Invalid media key.', { status: 400, headers: CORS_HEADERS });
      }

      const rangeHeader = request.headers.get('Range');
      let object;
      let status = 200;
      const headers = new Headers({
        ...CORS_HEADERS,
        ...SECURITY_HEADERS,
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=86400',
      });

      if (rangeHeader && rangeHeader.startsWith('bytes=')) {
        const headObj = await bucket.head(decodedKey);
        if (!headObj) {
          return new Response('Media not found.', { status: 404, headers: CORS_HEADERS });
        }
        const totalSize = headObj.size;
        const [startStr, endStr] = rangeHeader.replace('bytes=', '').split('-');
        const start = startStr ? parseInt(startStr, 10) : 0;
        const end = endStr ? Math.min(parseInt(endStr, 10), totalSize - 1) : totalSize - 1;

        if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start > end || start >= totalSize) {
          return new Response('Requested Range Not Satisfiable', {
            status: 416,
            headers: { ...CORS_HEADERS, 'Content-Range': `bytes */${totalSize}` },
          });
        }

        const length = end - start + 1;
        object = await bucket.get(decodedKey, { range: { offset: start, length } });
        if (!object) {
          return new Response('Media not found.', { status: 404, headers: CORS_HEADERS });
        }
        status = 206;
        headers.set('Content-Range', `bytes ${start}-${end}/${totalSize}`);
        headers.set('Content-Length', String(length));
      } else {
        object = await bucket.get(decodedKey);
        if (!object) {
          return new Response('Media not found.', { status: 404, headers: CORS_HEADERS });
        }
        headers.set('Content-Length', String(object.size));
      }

      headers.set('Content-Type', object.httpMetadata?.contentType || 'application/octet-stream');
      if (object.httpEtag) {
        headers.set('ETag', object.httpEtag);
      }

      const url = new URL(request.url);
      if (url.searchParams.get('download') === '1') {
        const fileName = decodedKey.split('/').pop() || 'media';
        headers.set('Content-Disposition', `attachment; filename="${fileName}"`);
      }

      return new Response(object.body, { status, headers });
    },
  };
}
