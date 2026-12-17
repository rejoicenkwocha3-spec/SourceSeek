import Link from 'next/link';
import { Shell, PageHero } from '@/components/Shell';
import { POSTS } from '@/lib/content';
export const metadata = { title: 'Blog' };
export default function Blog() {
  return (<Shell><PageHero eyebrow="Resources" title="Notes on search for agents" sub="Engineering write-ups and product updates." />
    <div className="mx-auto grid max-w-[1400px] gap-px bg-neutral-200 px-0 md:grid-cols-3">
      {POSTS.map((p) => (<Link key={p.slug} href={`/blog/${p.slug}`} className="bg-white p-8 hover:bg-paper"><div className="eyebrow text-neutral-400">{p.date} · {p.read}</div><h2 className="mt-6 text-3xl">{p.title}</h2><p className="mt-4 text-neutral-600">{p.p[0]}</p></Link>))}
    </div></Shell>);
}
