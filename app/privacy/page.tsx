import { Shell, PageHero } from '@/components/Shell';
export const metadata = { title: 'Privacy' };
export default function P() {
  return (<Shell><PageHero eyebrow="Legal" title="Privacy" sub="Template text. Have counsel review before launch." />
    <div className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-lg text-neutral-700">
      <p>This page is a placeholder for SourceSeek's Privacy. Replace it with reviewed legal text before accepting real customers.</p>
      <p>Summary of current behaviour: account data, search history and API key hashes are stored in Supabase with row-level security. Payments are handled by Stripe; card details never touch our servers. Queries are forwarded to a third-party search provider to produce results.</p>
    </div></Shell>);
}
