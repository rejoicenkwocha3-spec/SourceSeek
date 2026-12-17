import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabaseAdmin } from '@/lib/supabase/server';
import { PLANS } from '@/lib/plans';
export const dynamic = 'force-dynamic';

/**
 * Verified payment confirmation. Configure a Stripe webhook for `checkout.session.completed`
 * pointing at https://YOUR_DOMAIN/api/stripe/webhook. Payment Links must be created with
 * client_reference_id support (we append ?client_reference_id=<user id> from the billing page).
 * Plan is derived from amount paid, matched against configured plan prices.
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, sk = process.env.STRIPE_SECRET_KEY;
  if (!secret || !sk) return NextResponse.json({ error: 'Stripe not configured' }, { status: 503 });
  const stripe = new Stripe(sk);
  const sig = req.headers.get('stripe-signature') || '';
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await req.text(), sig, secret); }
  catch { return NextResponse.json({ error: 'Bad signature' }, { status: 400 }); }

  if (event.type === 'checkout.session.completed') {
    const s = event.data.object as Stripe.Checkout.Session;
    if (s.payment_status === 'paid' || s.payment_status === 'no_payment_required') {
      const plan = PLANS.find((p) => p.price > 0 && p.price * 100 === s.amount_total);
      const userId = s.client_reference_id;
      if (plan && userId) {
        const admin = supabaseAdmin();
        await admin.from('profiles').update({ plan: plan.id, credits_limit: plan.credits, credits_used: 0,
          period_start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString(),
          stripe_customer_id: typeof s.customer === 'string' ? s.customer : null }).eq('id', userId);
        await admin.from('subscriptions').upsert({ user_id: userId, stripe_session_id: s.id, plan: plan.id, amount_cents: s.amount_total }, { onConflict: 'stripe_session_id' });
        await admin.from('notifications').insert({ user_id: userId, title: `${plan.name} plan activated`, body: `Your allowance is now ${plan.credits.toLocaleString()} searches per month.` });
      }
    }
  }
  return NextResponse.json({ received: true });
}
