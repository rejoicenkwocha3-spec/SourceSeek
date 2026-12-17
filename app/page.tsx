import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Coverage } from '@/components/Coverage';
import { Faq } from '@/components/Faq';
import { SOLUTIONS } from '@/lib/content';

const Cta = ({ dark }: { dark?: boolean }) => (
  <div className="flex flex-wrap gap-3">
    <Link href="/signup" className={dark ? 'btn-white' : 'btn-black'}>Get started <span aria-hidden>→</span></Link>
    <Link href="/login" className={dark ? 'btn-ghost-blue' : 'btn-gray'}>Sign in</Link>
  </div>
);

export default function Home() {
  return (
    <>
      <div className="bg-brand">
        <div className="bg-deep py-4 text-center font-mono text-[13px] uppercase tracking-[0.15em] text-white">
          SourceSeek is open for sign-ups <Link href="/signup" className="ml-2 inline-block bg-brand px-2 py-0.5">Get started</Link>
        </div>
        <div className="grid-bg">
          <Header />
          <section className="mx-auto max-w-[1400px] px-5 pb-32 pt-20 text-center text-white md:px-10 md:pb-44 md:pt-32">
            <h1 className="fade-in mx-auto max-w-5xl text-[44px] leading-[1.02] sm:text-6xl md:text-[96px]">Real-time web data for AI agents</h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-white/90 md:text-xl">One search API that answers with the sources attached. Pick a vertical, send a query, and let your agent cite what it found.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/signup" className="btn-white">Get started <span aria-hidden>→</span></Link>
              <Link href="/login" className="btn-ghost-blue">Sign in</Link>
            </div>
          </section>
        </div>
      </div>

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-10 lg:grid-cols-2">
          <h2 className="text-4xl leading-tight md:text-6xl">Search built for software that reads.</h2>
          <div>
            <p className="text-xl text-neutral-600">People skim ten blue links. Agents need clean passages, clear provenance and predictable latency. SourceSeek returns a short answer and the evidence in one structured response.</p>
            <div className="mt-8"><Cta /></div>
          </div>
        </div>
        <div className="mt-20 grid border border-neutral-200 sm:grid-cols-3">
          {[['8', 'Search verticals to focus retrieval'], ['1', 'Endpoint for answers and sources'], ['1 credit', 'Per successful search, refunded on failure']].map(([n, l], i) => (
            <div key={l} className={`p-8 md:p-10 ${i ? 'border-t border-neutral-200 sm:border-l sm:border-t-0' : ''}`}>
              <div className="font-serif text-6xl md:text-7xl">{n}</div><div className="mt-3 text-neutral-600">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10 md:pb-32">
        <div className="eyebrow text-brand">Coverage</div>
        <h2 className="mb-12 mt-4 max-w-3xl text-4xl md:text-6xl">Every kind of source, one parameter away.</h2>
        <Coverage />
      </section>

      <section className="border-y border-neutral-200 bg-paper">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <h2 className="max-w-3xl text-4xl md:text-6xl">Why teams build on SourceSeek.</h2>
          <div className="mt-14 grid gap-px bg-neutral-300 md:grid-cols-3">
            {[
              ['Highlights that save tokens', 'Each source arrives with the passages the answer relied on, so your model reads sentences instead of whole pages and your context stays lean.'],
              ['Quality you can audit', 'Every claim in the answer maps back to a source link. Review, cite or reject them in code before your agent acts.'],
              ['Current information', 'Retrieval happens at query time, so answers reflect what is on the web today rather than what a model remembered.'],
            ].map(([t, p], i) => (
              <div key={t} className="bg-paper p-8 md:p-10">
                <div className="eyebrow text-neutral-400">0{i + 1}</div>
                <h3 className="mt-6 text-3xl leading-tight">{t}</h3><p className="mt-4 text-neutral-600">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-3xl text-4xl md:text-6xl">One API, many workloads.</h2>
          <Link href="/solutions/ai-agents" className="btn-gray">Explore solutions →</Link>
        </div>
        <div className="grid border-l border-t border-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} className="group border-b border-r border-neutral-200 p-8 transition hover:bg-paper">
              <div className="eyebrow text-neutral-400">{s.tag}</div>
              <h3 className="mt-6 text-3xl">{s.title}</h3><p className="mt-3 text-neutral-600">{s.summary}</p>
              <div className="mt-6 text-brand opacity-0 transition group-hover:opacity-100">Learn more →</div>
            </Link>
          ))}
          <div className="border-b border-r border-neutral-200 bg-brand p-8 text-white">
            <h3 className="text-3xl">Ship your first query in minutes.</h3>
            <div className="mt-6"><Cta dark /></div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-4xl md:text-5xl">Common questions</h2><Faq />
        </div>
      </section>

      <section className="grid-bg bg-brand text-white">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-2">
          <div><div className="eyebrow">Security & controls</div><h2 className="mt-4 text-4xl md:text-6xl">Sensible security from the first request.</h2>
            <Link href="/contact" className="btn-white mt-10">Talk to us</Link></div>
          <div className="grid gap-10 sm:grid-cols-2">
            {[['Row-level security', 'Database policies keep your history, keys and billing records visible only to you.'],
              ['Hashed API keys', 'Keys are displayed once and stored as one-way hashes. Revoke any key instantly.'],
              ['Encrypted in transit', 'All traffic uses HTTPS. Secrets stay on the server and never reach the browser.'],
              ['Verified payments', 'Plans activate only after signed payment confirmation from our processor.']].map(([t, p]) => (
              <div key={t}><div className="mb-4 h-10 w-10 border border-white/60" /><h3 className="font-sans text-lg font-medium">{t}</h3><p className="mt-2 text-white/75">{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-24 text-center md:px-10 md:py-32">
        <h2 className="mx-auto max-w-4xl text-5xl md:text-7xl">Give your agents the whole web.</h2>
        <div className="mt-10 flex justify-center"><Cta /></div>
      </section>
      <Footer />
    </>
  );
}
