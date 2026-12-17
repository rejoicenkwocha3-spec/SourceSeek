import { z } from 'zod';
import { supabaseAdmin } from '@/lib/supabase/server';

import { CATEGORIES } from '@/lib/categories';
export { CATEGORIES };
export const SearchInput = z.object({
  query: z.string().trim().min(2).max(500),
  category: z.enum(CATEGORIES).default('web'),
});
export interface SearchResult { title: string; url: string; domain: string; highlights: string[] }
export interface SearchOutput { answer: string; results: SearchResult[]; latencyMs: number; remaining: number }

const FOCUS: Record<string, string> = {
  web: 'the full public web', news: 'recent news coverage and reputable publishers',
  companies: 'company websites, filings and business directories', research: 'academic papers, preprints and scholarly sources',
  people: 'professional profiles and public biographies of people', financial: 'financial reports, filings and market data',
  code: 'source code repositories, documentation and developer discussions', legal: 'legal and regulatory texts, rulings and agency guidance',
};

export class SearchError extends Error {
  constructor(message: string, public status = 500) { super(message); }
}

export async function runSearch(userId: string, raw: unknown, source: 'dashboard' | 'api'): Promise<SearchOutput> {
  const parsed = SearchInput.safeParse(raw);
  if (!parsed.success) throw new SearchError('Provide a query of 2 to 500 characters.', 400);
  const { query, category } = parsed.data;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new SearchError('Search provider is not configured on this server (GEMINI_API_KEY missing).', 503);

  const admin = supabaseAdmin();
  const { data: remaining, error: cErr } = await admin.rpc('consume_credit', { p_user: userId, p_amount: 1 });
  if (cErr) throw new SearchError('Could not verify usage allowance.', 500);
  if (remaining === -1) throw new SearchError('Monthly search allowance used up. Upgrade your plan to continue.', 402);

  const started = Date.now();
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const prompt = `Search ${FOCUS[category]} and answer the query below with a concise, factual summary (max 180 words). Do not invent facts; rely on retrieved sources.\n\nQuery: ${query}`;
  let json: any;
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], tools: [{ google_search: {} }] }),
      signal: AbortSignal.timeout(45000),
    });
    if (!r.ok) throw new Error(`provider ${r.status}`);
    json = await r.json();
  } catch {
    await admin.rpc('consume_credit', { p_user: userId, p_amount: -1 }); // refund
    throw new SearchError('The search provider failed. You were not charged. Try again.', 502);
  }

  const cand = json?.candidates?.[0];
  const answer: string = (cand?.content?.parts ?? []).map((p: any) => p.text ?? '').join('').trim();
  const gm = cand?.groundingMetadata ?? {};
  const chunks: any[] = gm.groundingChunks ?? [];
  const results: SearchResult[] = chunks.map((c) => ({
    title: c.web?.title ?? 'Source', url: c.web?.uri ?? '', domain: c.web?.title ?? '', highlights: [],
  }));
  for (const s of gm.groundingSupports ?? []) {
    const text = s.segment?.text as string | undefined;
    for (const i of s.groundingChunkIndices ?? []) if (text && results[i] && results[i].highlights.length < 3) results[i].highlights.push(text);
  }
  const latencyMs = Date.now() - started;
  await admin.from('searches').insert({ user_id: userId, query, category, answer, results, latency_ms: latencyMs, source });
  return { answer, results, latencyMs, remaining };
}
