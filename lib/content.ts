export interface Page { slug: string; title: string; tag: string; summary: string; body: { h: string; p: string }[]; bullets: string[] }

export const PRODUCTS: Page[] = [
  { slug: 'search', title: 'Search API', tag: 'Core', summary: 'One endpoint that returns grounded answers and the sources behind them, tuned for agents rather than people.',
    body: [
      { h: 'Built for machines that read', p: 'Every response pairs a short synthesized answer with the source pages that support it, so your agent can cite, verify or dig deeper without a second round trip.' },
      { h: 'Eight search verticals', p: 'Switch between full web, news, companies, research, people, financial, code and legal focus with a single parameter. Each vertical steers retrieval toward the right kind of source.' },
      { h: 'Simple, predictable billing', p: 'One search equals one credit. Allowances reset monthly, and a failed provider call is refunded automatically.' }],
    bullets: ['POST /api/search with a bearer key', 'Answer plus ranked sources', 'Per-source highlight passages', 'Category focus parameter', 'Usage returned on every call'] },
  { slug: 'highlights', title: 'Highlights', tag: 'Efficiency', summary: 'Return only the passages that matter instead of entire pages, so your model spends tokens on signal.',
    body: [
      { h: 'Passages, not pages', p: 'Highlights are the exact sentences the answer relies on, attached to the source that produced them. Feed them straight into your prompt.' },
      { h: 'Lower model spend', p: 'Sending a few relevant sentences instead of full documents keeps context windows small and responses faster.' }],
    bullets: ['Sentence-level grounding', 'Attached to each source', 'Works with every vertical'] },
  { slug: 'playground', title: 'Playground', tag: 'Workspace', summary: 'Try queries in the dashboard, inspect sources and copy the equivalent API call.',
    body: [
      { h: 'Test before you build', p: 'Run any query across any vertical from inside your account and see the answer, sources and latency together.' },
      { h: 'Every search is saved', p: 'History is stored against your account so you can revisit, compare and reuse earlier research.' }],
    bullets: ['Vertical selector', 'Latency readout', 'Searchable history', 'Copy as cURL'] },
  { slug: 'api-keys', title: 'API Keys & Usage', tag: 'Platform', summary: 'Create and revoke keys, watch your monthly allowance and review every call.',
    body: [
      { h: 'Keys you control', p: 'Keys are shown once, stored only as a SHA-256 hash, and can be revoked instantly.' },
      { h: 'Know where credits go', p: 'The usage view shows credits consumed this period, remaining allowance and a log of recent searches by source.' }],
    bullets: ['Up to 10 active keys', 'Hashed at rest', 'Instant revocation', 'Monthly allowance tracking'] },
];

export const SOLUTIONS: Page[] = [
  { slug: 'ai-agents', title: 'AI agents & assistants', tag: 'Agents', summary: 'Give autonomous agents a reliable way to look things up and cite what they found.',
    body: [{ h: 'Grounded decisions', p: 'Agents that can retrieve current information make fewer unsupported claims. Source links let you audit every step.' },
           { h: 'Fits any framework', p: 'A plain HTTPS endpoint with bearer auth works from any language or agent framework.' }],
    bullets: ['Tool-call friendly JSON', 'Source citations', 'Predictable latency budget'] },
  { slug: 'research', title: 'Research & analysis', tag: 'Research', summary: 'Move from a question to a sourced brief in seconds, then keep the trail.',
    body: [{ h: 'From question to brief', p: 'Run a query against research papers or the broader web and keep the cited sources with it.' },
           { h: 'A saved trail', p: 'Every search lands in your history so findings are reproducible and easy to revisit.' }],
    bullets: ['Research & news verticals', 'Saved history', 'Source-by-source highlights'] },
  { slug: 'sales-intelligence', title: 'Sales & company intelligence', tag: 'Go-to-market', summary: 'Enrich leads and prepare for calls using company and people focused search.',
    body: [{ h: 'Know the account', p: 'Company and people verticals bias retrieval toward corporate sites, filings and public professional profiles.' },
           { h: 'Automate the prep', p: 'Call the API from your CRM workflows to attach fresh context to every account.' }],
    bullets: ['Companies & people verticals', 'CRM-friendly API', 'Cited sources'] },
  { slug: 'developer-tools', title: 'Developer tools', tag: 'Engineering', summary: 'Let coding assistants find documentation, issues and repositories on demand.',
    body: [{ h: 'Fresh docs for your copilot', p: 'The code vertical favors repositories, documentation and developer discussions so assistants stop guessing at APIs.' }],
    bullets: ['Code vertical', 'Doc and repo sources', 'Low-latency responses'] },
  { slug: 'finance-legal', title: 'Finance & legal', tag: 'Regulated', summary: 'Source-first retrieval for filings, regulations and rulings where citations are mandatory.',
    body: [{ h: 'Citations by default', p: 'Financial and legal verticals focus retrieval on primary documents and always return the sources behind the summary.' }],
    bullets: ['Financial & legal verticals', 'Primary-source focus', 'Auditable history'] },
];

export const POSTS = [
  { slug: 'grounded-answers-for-agents', title: 'Why agents need grounded answers', date: 'Dec 10, 2026', read: '5 min',
    p: ['Language models are fluent but frozen in time. Without retrieval they guess, and a confident guess is the hardest failure to catch.',
        'Grounding changes the contract. Instead of asking a model what it remembers, you hand it the passages it must rely on. The output becomes checkable: every claim maps to a source.',
        'SourceSeek returns both halves together, a concise answer and the pages behind it, so downstream code can verify before it acts.'] },
  { slug: 'spend-fewer-tokens', title: 'Spending fewer tokens on retrieval', date: 'Dec 3, 2026', read: '4 min',
    p: ['Pasting whole web pages into a prompt is the most common way to burn context. Most of a page is navigation, ads and unrelated text.',
        'Passage-level highlights keep only the sentences that supported the answer. The model sees less, costs less and tends to stay on topic.',
        'Treat highlights as the default input, and fetch full pages only when a task truly needs them.'] },
  { slug: 'choosing-a-vertical', title: 'Choosing the right search vertical', date: 'Nov 24, 2026', read: '3 min',
    p: ['Not every question is a web question. A query about a filing wants primary documents; a query about a library wants repositories and docs.',
        'The category parameter nudges retrieval toward the kinds of sources that fit. Start with web, then narrow when results feel noisy.'] },
];

export const FAQ = [
  { q: 'What does SourceSeek do?', a: 'SourceSeek is a search API and workspace for AI agents. You send a query and receive a concise answer together with the source pages and passages that support it.' },
  { q: 'What does the search cover?', a: 'Eight verticals: full web, news, companies, research papers, people, financial reports, code and legal or regulatory material. Choose one per request.' },
  { q: 'How are searches counted?', a: 'Each successful search uses one credit from your monthly allowance. If the upstream provider fails, the credit is refunded automatically.' },
  { q: 'How do I authenticate API calls?', a: 'Create a key in your dashboard and send it as a Bearer token. Keys are displayed once and stored only as hashes.' },
  { q: 'Can I change plans later?', a: 'Yes. Upgrade from the billing page at any time. Paid access is activated after the payment is confirmed by our payment processor.' },
  { q: 'Do you store my queries?', a: 'Your search history is saved to your account so you can revisit it, and you can delete entries from the dashboard. Row-level security keeps it private to you.' },
];
