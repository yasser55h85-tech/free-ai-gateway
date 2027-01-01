// Live Web Search Grounding Engine (Zero-Key Edge Search via Wikipedia + DuckDuckGo)
// Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.

async function fetchJsonSafe(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'FreeAIGateway/3.0 (Yasser Abbas Haroon)' },
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchTextSafe(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; FreeAIGateway/3.0)',
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: ctrl.signal,
    });
    if (!res.ok) return '';
    return await res.text();
  } catch {
    return '';
  } finally {
    clearTimeout(timer);
  }
}

function stripTags(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'web';
  }
}

async function searchWikipedia(query, lang) {
  const url = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
    query
  )}&srlimit=3&utf8=1&format=json`;
  const data = await fetchJsonSafe(url, 4000);
  const items = data?.query?.search || [];
  return items.map((item) => ({
    title: item.title,
    url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`,
    snippet: stripTags(item.snippet).slice(0, 260),
    domain: `${lang}.wikipedia.org`,
  }));
}

async function searchDuckDuckGoInstant(query) {
  const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
  const data = await fetchJsonSafe(url, 4000);
  if (!data) return [];
  const out = [];
  if (data.AbstractText && data.AbstractURL) {
    out.push({
      title: data.Heading || query,
      url: data.AbstractURL,
      snippet: String(data.AbstractText).slice(0, 280),
      domain: extractDomain(data.AbstractURL),
    });
  }
  const topics = Array.isArray(data.RelatedTopics) ? data.RelatedTopics : [];
  for (const t of topics) {
    if (out.length >= 3) break;
    if (t?.FirstURL && t?.Text) {
      out.push({
        title: String(t.Text).split(' - ')[0].slice(0, 90),
        url: t.FirstURL,
        snippet: String(t.Text).slice(0, 240),
        domain: extractDomain(t.FirstURL),
      });
    }
  }
  return out;
}

async function searchDuckDuckGoHtml(query) {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
  const html = await fetchTextSafe(url, 4500);
  if (!html) return [];

  const results = [];
  const blockRegex = /<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:class="result__snippet"[^>]*>([\s\S]*?)<\/a>|class="result__snippet"[^>]*>([\s\S]*?)<\/div>)/gi;
  let match;
  while ((match = blockRegex.exec(html)) && results.length < 5) {
    let href = match[1] || '';
    const uddg = href.match(/uddg=([^&]+)/);
    if (uddg) {
      try {
        href = decodeURIComponent(uddg[1]);
      } catch {}
    }
    if (!href.startsWith('http')) continue;
    const title = stripTags(match[2]).slice(0, 120);
    const snippet = stripTags(match[3] || match[4] || '').slice(0, 260);
    if (title) {
      results.push({ title, url: href, snippet, domain: extractDomain(href) });
    }
  }
  return results;
}

/**
 * Runs parallel edge web search and returns deduplicated live sources + formatted LLM context.
 */
export async function performLiveWebSearch(rawQuery, maxResults = 5) {
  const query = String(rawQuery || '').replace(/\s+/g, ' ').trim().slice(0, 220);
  if (!query) return { sources: [], contextBlock: '' };

  const hasArabic = /[\u0600-\u06FF]/.test(query);
  const [ddgHtml, ddgApi, wikiPrimary, wikiSecondary] = await Promise.all([
    searchDuckDuckGoHtml(query),
    searchDuckDuckGoInstant(query),
    searchWikipedia(query, hasArabic ? 'ar' : 'en'),
    hasArabic ? searchWikipedia(query, 'en') : Promise.resolve([]),
  ]);

  const combined = [...ddgHtml, ...ddgApi, ...wikiPrimary, ...wikiSecondary];
  const seen = new Set();
  const sources = [];

  for (const item of combined) {
    if (!item?.url || !item?.title) continue;
    const norm = item.url.replace(/\/$/, '').toLowerCase();
    if (seen.has(norm)) continue;
    seen.add(norm);
    sources.push({
      index: sources.length + 1,
      title: item.title,
      url: item.url,
      snippet: item.snippet || '',
      domain: item.domain || extractDomain(item.url),
    });
    if (sources.length >= maxResults) break;
  }

  if (sources.length === 0) {
    return { sources: [], contextBlock: '' };
  }

  const lines = [
    `[نتائج بحث الويب الحي بتاريخ ${new Date().toISOString().slice(0, 10)}]`,
    'استخدم المصادر التالية للإجابة بدقة واستشهد برقم المصدر مثل [1] أو [2] عند الاقتباس:',
    ...sources.map((s) => `[${s.index}] ${s.title} (${s.domain})\nالرابط: ${s.url}\nالملخص: ${s.snippet}`),
    '[نهاية نتائج البحث]',
  ];

  return {
    sources,
    contextBlock: lines.join('\n\n'),
  };
}
