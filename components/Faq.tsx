'use client';
import { useState } from 'react';
import { FAQ } from '@/lib/content';
export function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <div className="border-t border-neutral-300">
      {FAQ.map((f, i) => (
        <div key={f.q} className="border-b border-neutral-300">
          <button onClick={() => setO(o === i ? null : i)} className="flex w-full items-center justify-between py-7 text-left font-serif text-2xl" aria-expanded={o === i}>
            {f.q}<span className="text-3xl font-light text-neutral-500">{o === i ? '–' : '+'}</span>
          </button>
          {o === i && <p className="max-w-2xl pb-7 text-lg text-neutral-600 fade-in">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
