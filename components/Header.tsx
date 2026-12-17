'use client';
import Link from 'next/link';
import { useState } from 'react';
import { PRODUCTS, SOLUTIONS } from '@/lib/content';
import { Logo } from './Logo';

const Chev = () => <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 4l4 4 4-4" /></svg>;

function Drop({ label, items, base }: { label: string; items: { slug: string; title: string; summary: string }[]; base: string }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1.5 px-4 py-6 text-[16px] font-medium">{label} <Chev /></button>
      <div className="invisible absolute left-1/2 top-full z-50 w-[360px] -translate-x-1/2 border border-neutral-200 bg-white p-2 text-ink opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        {items.map((i) => (
          <Link key={i.slug} href={`${base}/${i.slug}`} className="block px-3 py-3 hover:bg-paper">
            <div className="text-[15px] font-medium">{i.title}</div>
            <div className="mt-0.5 text-sm text-neutral-500">{i.summary.slice(0, 80)}…</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header({ variant = 'blue' }: { variant?: 'blue' | 'light' }) {
  const [open, setOpen] = useState(false);
  const blue = variant === 'blue';
  return (
    <header className={`relative z-40 ${blue ? 'text-white' : 'border-b border-neutral-200 bg-white text-ink'}`}>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 md:px-10">
        <Logo dark={blue} />
        <nav className="hidden items-center lg:flex">
          <Drop label="Products" items={PRODUCTS} base="/products" />
          <Drop label="Solutions" items={SOLUTIONS} base="/solutions" />
          <Drop label="Resources" base="" items={[
            { slug: 'docs', title: 'Documentation', summary: 'API reference and quickstart guides.' },
            { slug: 'blog', title: 'Blog', summary: 'Engineering notes and product updates.' },
            { slug: 'about', title: 'About', summary: 'Why we are building SourceSeek.' }]} />
          <Link href="/docs" className="px-4 py-6 text-[16px] font-medium">Docs</Link>
          <Link href="/pricing" className="px-4 py-6 text-[16px] font-medium">Pricing</Link>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className={blue ? 'btn-ghost-blue' : 'btn-gray'}>Sign in</Link>
          <Link href="/signup" className={blue ? 'btn-white' : 'btn-black'}>Get started <span aria-hidden>→</span></Link>
        </div>
        <button className="p-2 lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none">{open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}</svg>
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full bg-white px-5 pb-6 text-ink shadow-xl lg:hidden">
          {[['/products/search', 'Products'], ['/solutions/ai-agents', 'Solutions'], ['/docs', 'Docs'], ['/blog', 'Blog'], ['/pricing', 'Pricing'], ['/about', 'About'], ['/contact', 'Contact']].map(([h, l]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-neutral-100 py-3.5 text-lg">{l}</Link>
          ))}
          <div className="mt-5 flex gap-3"><Link href="/login" className="btn-gray flex-1">Sign in</Link><Link href="/signup" className="btn-black flex-1">Get started</Link></div>
        </div>
      )}
    </header>
  );
}
