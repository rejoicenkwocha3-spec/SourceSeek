import { supabaseServer } from '@/lib/supabase/server';
import { MarkRead } from './MarkRead';
export const metadata = { title: 'Notifications' };
export default async function Notifications() {
  const { data } = await supabaseServer().from('notifications').select('*').order('created_at', { ascending: false }).limit(50);
  return (<div className="max-w-3xl space-y-6"><div className="flex items-center justify-between"><h1 className="text-4xl">Notifications</h1><MarkRead /></div>
    {data?.length ? data.map((n) => (<div key={n.id} className={`border bg-white p-5 ${n.read ? 'border-neutral-200' : 'border-brand'}`}><div className="font-medium">{n.title}</div><p className="text-neutral-600">{n.body}</p><div className="mt-2 font-mono text-xs text-neutral-400">{new Date(n.created_at).toLocaleString()}</div></div>)) : <p className="text-neutral-500">You are all caught up.</p>}</div>);
}
