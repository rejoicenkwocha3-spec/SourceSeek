import { Shell, PageHero } from '@/components/Shell';
export const metadata = { title: 'Documentation' };
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto border border-neutral-200 bg-paper p-5 font-mono text-sm leading-7">{children}</pre>;
export default function Docs() {
  return (<Shell><PageHero eyebrow="Documentation" title="Quickstart" sub="Create a key, send a query, read the sources." />
    <div className="mx-auto max-w-3xl space-y-14 px-5 py-16">
      <section><h2 className="text-3xl">1. Get an API key</h2><p className="mt-3 text-neutral-600">Sign up, open <b>API keys</b> in the dashboard and create a key. It is shown once; store it as a secret.</p></section>
      <section><h2 className="text-3xl">2. Make a request</h2><Code>{`curl -X POST https://YOUR_DOMAIN/api/search \\
  -H "Authorization: Bearer ss_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{"query":"latest open source LLMs","category":"web"}'`}</Code></section>
      <section><h2 className="text-3xl">3. Read the response</h2><Code>{`{
  "answer": "Concise grounded summary...",
  "results": [
    { "title": "example.com", "url": "https://...", "domain": "example.com",
      "highlights": ["Passage the answer relied on"] }
  ],
  "latencyMs": 1840,
  "remaining": 2999
}`}</Code></section>
      <section><h2 className="text-3xl">Parameters</h2>
        <table className="mt-4 w-full text-left text-[15px]"><thead><tr className="border-b border-neutral-300 font-mono text-xs uppercase"><th className="py-2">Field</th><th>Type</th><th>Description</th></tr></thead><tbody className="[&_td]:border-b [&_td]:border-neutral-200 [&_td]:py-3 [&_td]:pr-4">
          <tr><td className="font-mono">query</td><td>string</td><td>Required. 2 to 500 characters.</td></tr>
          <tr><td className="font-mono">category</td><td>enum</td><td>web, news, companies, research, people, financial, code, legal. Default web.</td></tr></tbody></table></section>
      <section><h2 className="text-3xl">Errors</h2><ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-600"><li><b>400</b> invalid input</li><li><b>401</b> missing or invalid key</li><li><b>402</b> monthly allowance used up</li><li><b>502</b> upstream provider failed (credit refunded)</li><li><b>503</b> search provider not configured</li></ul></section>
    </div></Shell>);
}
