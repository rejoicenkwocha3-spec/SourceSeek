export type PlanId = 'free' | 'starter' | 'growth' | 'scale';
export interface Plan {
  id: PlanId; name: string; price: number; credits: number; blurb: string; link: string; features: string[]; highlight?: boolean;
}
export const PLANS: Plan[] = [
  { id: 'free', name: 'Explorer', price: 0, credits: 100, link: '', blurb: 'Kick the tires with a small monthly allowance.',
    features: ['100 searches per month', 'Full-web search', 'Highlights & summaries', 'Community support'] },
  { id: 'starter', name: 'Starter', price: 47, credits: 3000,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || 'https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00',
    blurb: 'For solo builders shipping their first agent.',
    features: ['3,000 searches per month', 'All search categories', 'Source-grounded answers', 'API keys & usage log', 'Email support'] },
  { id: 'growth', name: 'Growth', price: 57, credits: 10000, highlight: true,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH || 'https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01',
    blurb: 'For product teams running agents in production.',
    features: ['10,000 searches per month', 'Everything in Starter', 'Priority throughput', 'Search history export', 'Priority support'] },
  { id: 'scale', name: 'Scale', price: 97, credits: 40000,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE || 'https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02',
    blurb: 'For high-volume workloads and larger teams.',
    features: ['40,000 searches per month', 'Everything in Growth', 'Highest rate limits', 'Security review on request', 'Dedicated support channel'] },
];
export const planById = (id?: string | null) => PLANS.find((p) => p.id === id) ?? PLANS[0];
