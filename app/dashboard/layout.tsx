import Link from 'next/link';
import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import { Logo } from '@/components/Logo';
import { SignOut } from '@/components/SignOut';
import { planById } from '@/lib/plans';
export const dynamic = 'force-dynamic';

const NAV: [string, string][] = [['/dashboard', 'Overview'], ['/dashboard/playground', 'Playground'], ['/dashboard/history', 'History'], ['/dashboard/keys', 'API keys'], ['/dashboard/billing', 'Billing'], ['/dashboard/notifications', 'Notifications'], ['/dashboard/settings', 'Settings']];

export default async function Layout({ children }: { children: React.ReactNode }) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser(); if (!user) redirect('/login');
  const { data: p } = await sb.from('profiles').select('plan,credits_used,credits_limit').eq('id', user.id).maybeSingle();
  const { count } = await sb.from('notifications').select('id', { count: 'exact', head: true }).eq('read', false);
  const plan = planById(p?.plan);
  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-neutral-200 bg-white p-5 lg:min-h-screen lg:border-b-0 lg:border-r">
        <Logo size={34} />
        <nav className="mt-6 flex gap-1 overflow-x-auto lg:flex-col">
          {NAV.map(([h, l]) => (<Link key={h} href={h} className="flex items-center justify-between whitespace-nowrap px-3 py-2.5 text-[15px] hover:bg-paper">{l}{l === 'Notifications' && !!count && <span className="bg-brand px-1.5 text-xs text-white">{count}</span>}</Link>))}
        </nav>
        <div className="mt-6 hidden border border-neutral-200 p-4 lg:block">
          <div className="eyebrow text-neutral-400">{plan.name} plan</div>
          <div className="mt-2 text-sm">{p?.credits_used ?? 0} / {(p?.credits_limit ?? plan.credits).toLocaleString()} searches</div>
          <div className="mt-2 h-1.5 bg-neutral-200"><div className="h-full bg-brand" style={{ width: `${Math.min(100, ((p?.credits_used ?? 0) / (p?.credits_limit || 1)) * 100)}%` }} /></div>
        </div>
        <div className="mt-4 hidden truncate text-sm text-neutral-500 lg:block">{user.email}</div>
        <div className="mt-2 hidden lg:block"><SignOut /></div>
      </aside>
      <main className="p-5 md:p-10">{children}</main>
    </div>
  );
}
