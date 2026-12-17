'use client';
import { useState } from 'react';
const TABS = [
  ['web', 'Full web', 'Broad retrieval across the public web for general questions.'],
  ['people', 'People', 'Public professional profiles and biographies.'],
  ['news', 'News', 'Recent reporting from reputable publishers.'],
  ['companies', 'Companies', 'Corporate sites, directories and business filings.'],
  ['research', 'Research papers', 'Preprints, journals and scholarly sources.'],
  ['financial', 'Financial reports', 'Annual reports, filings and market data.'],
  ['code', 'Code', 'Repositories, documentation and developer threads.'],
  ['legal', 'Legal & regulatory', 'Statutes, rulings and agency guidance.'],
];
export function Coverage() {
  const [i, setI] = useState(0);
  const [k, label, desc] = TABS[i];
  return (
    <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
      <ul>
        {TABS.map(([key, l], n) => (
          <li key={key}>
            <button onClick={() => setI(n)} className={`flex w-full items-center gap-4 py-3 text-left font-mono text-sm uppercase tracking-wider ${n === i ? 'text-ink' : 'text-neutral-400 hover:text-ink'}`}>
              <span className={`h-9 w-1.5 ${n === i ? 'bg-mint' : 'bg-transparent'}`} />{l}
            </button>
          </li>
        ))}
      </ul>
      <div className="grid-bg-light border border-neutral-200 p-8 md:p-12">
        <div className="font-serif text-5xl md:text-6xl">{label}</div>
        <p className="mt-4 max-w-lg text-lg text-neutral-600">{desc}</p>
        <div className="mt-10 border border-neutral-200 bg-white">
          <div className="border-b border-neutral-200 bg-paper px-5 py-3 font-mono text-xs uppercase tracking-widest text-neutral-500">POST /api/search</div>
          <pre className="overflow-x-auto p-5 font-mono text-sm leading-7">{`{\n  "query": "your question",\n  "category": "${k}"\n}`}</pre>
        </div>
      </div>
    </div>
  );
}
