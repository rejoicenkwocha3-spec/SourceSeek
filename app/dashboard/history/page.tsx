import { supabaseServer } from '@/lib/supabase/server';
import { DeleteSearch } from './DeleteSearch';
export const metadata = { title: 'History' };
export default async function History() {
  const { data } = await supabaseServer().from('searches').select('id,query,category,answer,latency_ms,source,created_at').order('created_at', { ascending: false }).limit(100);
  return (<div className="max-w-4xl space-y-6"><h1 className="text-4xl">Search history</h1>
    {data?.length ? data.map((s) => (<details key={s.id} className="border border-neutral-200 bg-white p-5"><summary className="cursor-pointer"><span className="font-medium">{s.query}</span><span className="ml-3 font-mono text-xs uppercase text-neutral-400">{s.category} · {s.source} · {new Date(s.created_at).toLocaleString()}</span></summary>
      <p className="mt-4 whitespace-pre-wrap text-neutral-700">{s.answer}</p><div className="mt-4"><DeleteSearch id={s.id} /></div></details>)) : <p className="text-neutral-500">Nothing here yet.</p>}</div>);
}
