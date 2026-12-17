import Link from 'next/link';
import { Logo } from './Logo';
const cols: [string, [string, string][]][] = [
  ['Products', [['Search API', '/products/search'], ['Highlights', '/products/highlights'], ['Playground', '/products/playground'], ['API keys & usage', '/products/api-keys']]],
  ['Solutions', [['AI agents', '/solutions/ai-agents'], ['Research', '/solutions/research'], ['Sales intelligence', '/solutions/sales-intelligence'], ['Developer tools', '/solutions/developer-tools'], ['Finance & legal', '/solutions/finance-legal']]],
  ['Resources', [['Documentation', '/docs'], ['Blog', '/blog'], ['Pricing', '/pricing']]],
  ['Company', [['About', '/about'], ['Contact', '/contact'], ['Privacy', '/privacy'], ['Terms', '/terms']]],
  ['Account', [['Sign in', '/login'], ['Get started', '/signup'], ['Dashboard', '/dashboard']]],
];
export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 md:px-10 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
        <div><Logo /><p className="mt-5 max-w-xs text-sm text-neutral-500">Search infrastructure for AI agents. Grounded answers, with the sources attached.</p></div>
        {cols.map(([t, links]) => (
          <div key={t}>
            <div className="eyebrow mb-4 text-neutral-400">{t}</div>
            <ul className="space-y-2.5">{links.map(([l, h]) => <li key={l}><Link href={h} className="text-[15px] hover:text-brand">{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="border-t border-neutral-200 py-6 text-center text-sm text-neutral-500">© {new Date().getFullYear()} SourceSeek. All rights reserved.</div>
    </footer>
  );
}
