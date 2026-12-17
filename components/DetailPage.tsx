import Link from 'next/link';
import { Shell, PageHero } from './Shell';
import type { Page } from '@/lib/content';
export function DetailPage({ page, label, all, base }: { page: Page; label: string; all: Page[]; base: string }) {
  return (
    <Shell>
      <PageHero eyebrow={`${label} · ${page.tag}`} title={page.title} sub={page.summary} />
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 py-20 md:px-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-12">
          {page.body.map((b) => (<div key={b.h}><h2 className="text-3xl md:text-4xl">{b.h}</h2><p className="mt-4 max-w-2xl text-lg text-neutral-600">{b.p}</p></div>))}
          <div className="flex gap-3"><Link href="/signup" className="btn-black">Get started →</Link><Link href="/login" className="btn-gray">Sign in</Link></div>
        </div>
        <aside className="space-y-10">
          <div className="border border-neutral-200 p-6"><div className="eyebrow mb-4 text-neutral-400">Highlights</div>
            <ul className="space-y-3">{page.bullets.map((b) => <li key={b} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-mint" />{b}</li>)}</ul></div>
          <div><div className="eyebrow mb-4 text-neutral-400">More {label.toLowerCase()}</div>
            <ul className="space-y-2">{all.filter((a) => a.slug !== page.slug).map((a) => <li key={a.slug}><Link className="hover:text-brand" href={`${base}/${a.slug}`}>{a.title} →</Link></li>)}</ul></div>
        </aside>
      </div>
    </Shell>
  );
}
