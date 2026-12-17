import Link from 'next/link';
import { Shell, PageHero } from '@/components/Shell';
export const metadata = { title: 'About' };
export default function About() {
  return (<Shell><PageHero eyebrow="Company" title="We make the web legible to machines" sub="SourceSeek exists so that software agents can find, read and cite information as reliably as a careful researcher." />
    <div className="mx-auto grid max-w-[1400px] gap-px bg-neutral-200 md:grid-cols-3">
      {[['Evidence first', 'An answer without a source is an opinion. Every response ships with the pages behind it.'], ['Small surface, sharp tools', 'One endpoint, a handful of parameters and billing you can predict.'], ['Respect for users', 'Private by default, keys hashed, payments verified before access changes.']].map(([t, p]) => (
        <div key={t} className="bg-white p-10"><h2 className="text-3xl">{t}</h2><p className="mt-4 text-neutral-600">{p}</p></div>))}
    </div>
    <div className="mx-auto max-w-[1400px] px-5 py-20 text-center md:px-10"><h2 className="text-4xl md:text-5xl">Build with us</h2><div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn-black">Get started →</Link><Link href="/contact" className="btn-gray">Contact</Link></div></div></Shell>);
}
