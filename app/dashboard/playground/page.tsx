'use client';
import { useState } from 'react';
import { CATEGORIES } from '@/lib/categories';
interface R { title: string; url: string; highlights: string[] }
export default function Playground() {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('web');
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const [out, setOut] = useState<{ answer: string; results: R[]; latencyMs: number; remaining: number } | null>(null);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(''); setOut(null);
    try {
      const r = await fetch('/api/search', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ query: q, category: cat }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Search failed'); setOut(j);
    } catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  }
  const curl = `curl -X POST ${typeof window !== 'undefined' ? window.location.origin : ''}/api/search \\\n  -H "Authorization: Bearer YOUR_KEY" -H "Content-Type: application/json" \\\n  -d '${JSON.stringify({ query: q || 'your query', category: cat })}'`;
  return (<div className="max-w-4xl space-y-6">
    <h1 className="text-4xl">Playground</h1>
    <form onSubmit={go} className="space-y-3 border border-neutral-200 bg-white p-5">
      <div className="flex flex-wrap gap-2">{CATEGORIES.map((c) => <button type="button" key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 font-mono text-xs uppercase ${cat === c ? 'bg-brand text-white' : 'bg-paper hover:bg-neutral-200'}`}>{c}</button>)}</div>
      <div className="flex gap-2"><input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask anything…" required minLength={2} maxLength={500} /><button className="btn-black" disabled={busy}>{busy ? 'Searching…' : 'Search'}</button></div>
    </form>
    {err && <p role="alert" className="border border-red-200 bg-red-50 p-4 text-red-700">{err}</p>}
    {busy && <div className="animate-pulse border border-neutral-200 bg-white p-8 text-neutral-400">Retrieving sources…</div>}
    {out && <div className="space-y-4 fade-in">
      <div className="border border-neutral-200 bg-white p-6"><div className="eyebrow mb-3 text-neutral-400">Answer · {out.latencyMs}ms · {out.remaining} credits left</div><p className="whitespace-pre-wrap text-lg leading-relaxed">{out.answer}</p></div>
      <div className="border border-neutral-200 bg-white">{out.results.length ? out.results.map((r, i) => (
        <div key={i} className="border-b border-neutral-100 p-5 last:border-0"><a href={r.url} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline">{r.title || r.url}</a>
          {r.highlights.map((h, j) => <p key={j} className="mt-2 bg-mint/30 px-2 py-1 text-sm">{h}</p>)}</div>)) : <p className="p-5 text-neutral-500">No sources were returned for this query.</p>}</div>
    </div>}
    <details className="border border-neutral-200 bg-white p-4"><summary className="cursor-pointer font-medium">Copy as cURL</summary><pre className="mt-3 overflow-x-auto bg-paper p-4 font-mono text-xs">{curl}</pre></details>
  </div>);
}
