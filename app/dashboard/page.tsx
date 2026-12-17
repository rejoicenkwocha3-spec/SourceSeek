import Link from 'next/link';
import { supabaseServer } from '@/lib/supabase/server';
import { planById } from '@/lib/plans';
export const metadata = { title: 'Overview' };
export default async function Overview() {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from('profiles').select('*').eq('id', user!.id).maybeSingle();
  const { data: recent } = await sb.from('searches').select('id,query,category,source,latency_ms,created_at').order('created_at', { ascending: false }).limit(8);
  const { count: keys } = await sb.from('api_keys').select('id', { count: 'exact', head: true }).eq('revoked', false);
  const plan = planById(p?.plan); const used = p?.credits_used ?? 0; const limit = p?.credits_limit ?? plan.credits;
  const pct = Math.min(100, (used / Math.max(1, limit)) * 100);
  return (<div className="space-y-8">
    <div><h1 className="text-4xl">Welcome{p?.full_name ? `, ${p.full_name.split(' ')[0]}` : ''}</h1><p className="mt-2 text-neutral-600">Here is where your account stands this month.</p></div>
    <div className="grid gap-4 md:grid-cols-3">
      <div className="border border-neutral-200 bg-white p-6"><div className="eyebrow text-neutral-400">Searches used</div><div className="mt-3 font-serif text-5xl">{used.toLocaleString()}</div><div className="mt-4 h-1.5 bg-neutral-200"><div className="h-full bg-brand" style={{ width: `${pct}%` }} /></div><div className="mt-2 text-sm text-neutral-500">of {limit.toLocaleString()}</div></div>
      <div className="border border-neutral-200 bg-white p-6"><div className="eyebrow text-neutral-400">Plan</div><div className="mt-3 font-serif text-5xl">{plan.name}</div><Link className="mt-4 inline-block text-sm text-brand underline" href="/dashboard/billing">Manage billing</Link></div>
      <div className="border border-neutral-200 bg-white p-6"><div className="eyebrow text-neutral-400">Active API keys</div><div className="mt-3 font-serif text-5xl">{keys ?? 0}</div><Link className="mt-4 inline-block text-sm text-brand underline" href="/dashboard/keys">Manage keys</Link></div>
    </div>
    <div className="flex gap-3"><Link href="/dashboard/playground" className="btn-black">Open playground →</Link><Link href="/docs" className="btn-gray">Read the docs</Link></div>
    <div className="border border-neutral-200 bg-white"><div className="border-b border-neutral-200 p-4 font-medium">Recent searches</div>
      {recent?.length ? recent.map((r) => (<div key={r.id} className="flex items-center justify-between gap-4 border-b border-neutral-100 p-4 last:border-0"><span className="truncate">{r.query}</span><span className="shrink-0 font-mono text-xs uppercase text-neutral-400">{r.category} · {r.source} · {r.latency_ms}ms</span></div>)) : <p className="p-6 text-neutral-500">No searches yet. Try the playground.</p>}
    </div></div>);
}
