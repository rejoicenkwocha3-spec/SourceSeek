import Link from 'next/link';
import { Shell, PageHero } from '@/components/Shell';
import { PLANS } from '@/lib/plans';
import { Faq } from '@/components/Faq';
export const metadata = { title: 'Pricing' };
export default function Pricing() {
  return (
    <Shell>
      <PageHero eyebrow="Pricing" title="Simple plans that scale with your agents" sub="Start free. Upgrade when your volume grows. One search equals one credit." />
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10">
        <div className="grid gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <div key={p.id} className={`flex flex-col p-8 ${p.highlight ? 'bg-brand text-white' : 'bg-white'}`}>
              <div className="eyebrow opacity-70">{p.highlight ? 'Most popular' : p.name}</div>
              <h2 className="mt-5 text-3xl">{p.name}</h2>
              <div className="mt-6 flex items-baseline gap-1"><span className="font-serif text-6xl">${p.price}</span><span className="opacity-70">/mo</span></div>
              <p className="mt-4 opacity-80">{p.blurb}</p>
              <ul className="my-8 flex-1 space-y-3 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-mint" />{f}</li>)}</ul>
              <Link href={p.price ? `/dashboard/billing?plan=${p.id}` : '/signup'} className={p.highlight ? 'btn-white' : 'btn-black'}>{p.price ? `Choose ${p.name}` : 'Get started free'}</Link>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-500">Paid plans are activated automatically after payment is confirmed. Need more volume or a custom agreement? <Link href="/contact" className="text-brand underline">Contact us</Link>.</p>
      </section>
      <section className="bg-paper"><div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:px-10 lg:grid-cols-[1fr_1.6fr]"><h2 className="text-4xl md:text-5xl">Billing questions</h2><Faq /></div></section>
    </Shell>
  );
}
