import { supabaseServer } from '@/lib/supabase/server';
import { PLANS, planById } from '@/lib/plans';
export const metadata = { title: 'Billing' };
export default async function Billing({ searchParams }: { searchParams: { plan?: string; paid?: string } }) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from('profiles').select('plan,credits_used,credits_limit').eq('id', user!.id).maybeSingle();
  const { data: subs } = await sb.from('subscriptions').select('id,plan,amount_cents,created_at,status').order('created_at', { ascending: false });
  const cur = planById(p?.plan);
  const href = (link: string) => `${link}${link.includes('?') ? '&' : '?'}client_reference_id=${user!.id}&prefilled_email=${encodeURIComponent(user!.email || '')}`;
  return (<div className="max-w-5xl space-y-8"><h1 className="text-4xl">Billing</h1>
    {searchParams.paid && <p className="border border-mint bg-mint/20 p-4">Thanks for your payment. Your plan updates as soon as Stripe confirms it, usually within a minute. Refresh to check.</p>}
    <div className="border border-neutral-200 bg-white p-6"><div className="eyebrow text-neutral-400">Current plan</div><div className="mt-2 font-serif text-4xl">{cur.name}</div><p className="mt-2 text-neutral-600">{p?.credits_used ?? 0} of {(p?.credits_limit ?? cur.credits).toLocaleString()} searches used this period.</p></div>
    <div className="grid gap-4 md:grid-cols-3">{PLANS.filter((x) => x.price > 0).map((pl) => (
      <div key={pl.id} className={`flex flex-col border bg-white p-6 ${searchParams.plan === pl.id ? 'border-brand ring-2 ring-brand' : 'border-neutral-200'}`}>
        <h2 className="text-2xl">{pl.name}</h2><div className="mt-2 font-serif text-4xl">${pl.price}<span className="text-base text-neutral-500">/mo</span></div>
        <p className="mt-2 flex-1 text-sm text-neutral-600">{pl.credits.toLocaleString()} searches per month</p>
        {pl.id === cur.id ? <div className="btn-gray mt-4 cursor-default">Current plan</div> : <a href={href(pl.link)} className="btn-black mt-4">{pl.price > cur.price ? 'Upgrade' : 'Switch'} to {pl.name}</a>}
      </div>))}</div>
    <p className="text-sm text-neutral-500">Plans activate only after Stripe confirms payment to our webhook; returning from checkout alone does not change your plan.</p>
    <div className="border border-neutral-200 bg-white"><div className="border-b border-neutral-200 p-4 font-medium">Payment history</div>
      {subs?.length ? subs.map((s) => <div key={s.id} className="flex justify-between border-b border-neutral-100 p-4 last:border-0"><span className="capitalize">{s.plan}</span><span className="text-neutral-500">${((s.amount_cents ?? 0) / 100).toFixed(2)} · {new Date(s.created_at).toLocaleDateString()}</span></div>) : <p className="p-5 text-neutral-500">No payments yet.</p>}</div></div>);
}
