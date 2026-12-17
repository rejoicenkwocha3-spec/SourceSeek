import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Shell, PageHero } from '@/components/Shell';
import { POSTS } from '@/lib/content';
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export default function Post({ params }: { params: { slug: string } }) {
  const p = POSTS.find((x) => x.slug === params.slug); if (!p) notFound();
  return (<Shell><PageHero eyebrow={`${p.date} · ${p.read} read`} title={p.title} />
    <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-xl leading-relaxed text-neutral-700">{p.p.map((t, i) => <p key={i}>{t}</p>)}
      <Link href="/blog" className="btn-gray">← All posts</Link></article></Shell>);
}
