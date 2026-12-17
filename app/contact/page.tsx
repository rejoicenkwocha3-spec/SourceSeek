'use client';
import { useState } from 'react';
import { Shell, PageHero } from '@/components/Shell';
export default function Contact() {
  const [s, setS] = useState<'idle' | 'busy' | 'ok' | string>('idle');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setS('busy');
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(f) });
    setS(r.ok ? 'ok' : (await r.json()).error || 'Failed');
  }
  return (<Shell><PageHero eyebrow="Contact" title="Talk to the team" sub="Questions about volume, security or a custom agreement? Send us a note." />
    <div className="mx-auto max-w-2xl px-5 py-16">
      {s === 'ok' ? <p className="border border-neutral-200 bg-paper p-8 text-xl">Thanks. We received your message and will reply by email.</p> :
        <form onSubmit={submit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2"><div><label className="label">Name</label><input name="name" className="input" /></div><div><label className="label">Company</label><input name="company" className="input" /></div></div>
          <div><label className="label">Email</label><input name="email" type="email" required className="input" /></div>
          <div><label className="label">Message</label><textarea name="message" required minLength={5} rows={6} className="input" /></div>
          {s !== 'idle' && s !== 'busy' && <p className="text-red-600">{s}</p>}
          <button className="btn-black" disabled={s === 'busy'}>{s === 'busy' ? 'Sending…' : 'Send message'}</button>
        </form>}
    </div></Shell>);
}
