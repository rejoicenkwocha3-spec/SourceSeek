# SourceSeek

Search API + dashboard for AI agents. Next.js 14 (App Router), TypeScript, Tailwind, Supabase (auth, Postgres, RLS), Gemini (grounded search), Stripe Payment Links + verified webhook.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in values (see table below).
3. In Supabase SQL editor run `supabase/schema.sql`. In Auth > URL Configuration set Site URL and add `https://YOUR_DOMAIN/**` redirects (incl. `/reset-password`, `/dashboard`).
4. `npm run dev`

## Environment variables
| Name | Where | Purpose |
|---|---|---|
| NEXT_PUBLIC_SITE_URL | public | Canonical URL |
| NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY | public | Supabase client |
| SUPABASE_SERVICE_ROLE_KEY | **server** | API keys, search logging, credits, webhook |
| GEMINI_API_KEY, GEMINI_MODEL | **server** | Grounded search provider (Google Search tool) |
| NEXT_PUBLIC_STRIPE_LINK_STARTER/GROWTH/SCALE | public | Stripe Payment Links ($47/$57/$97) |
| STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET | **server** | Verify `checkout.session.completed` |

## Hostinger deployment (Node.js, not Vercel)
Use Hostinger **Node.js Web App / Business or Cloud hosting** (Node 20+).
1. Hosting panel > Websites > Add website > Node.js Apps > import this GitHub repo.
2. Build command: `npm install && npm run build` ; Start command: `npm start` ; Node 20 or 22; entry/app root: repo root.
3. Add every variable from the table in the panel's Environment Variables (server ones included). Never commit `.env.local`.
4. Point your domain, enable SSL, then set Stripe webhook to `https://YOUR_DOMAIN/api/stripe/webhook` (event `checkout.session.completed`).
`npm start` honours `PORT` as Hostinger sets it. `output: 'standalone'` is also enabled for VPS use (`node .next/standalone/server.js` after copying `public` and `.next/static`).

## Payments
Billing page appends `client_reference_id=<user id>` to the Payment Link. The webhook verifies the Stripe signature, matches amount paid to the plan price, then upgrades the profile. A redirect alone never changes a plan. In Stripe, enable client reference ids on links (default) and keep prices exactly $47/$57/$97.

## Known limitations
- Search needs `GEMINI_API_KEY` (not supplied); without it `/api/search` returns 503. Not tested end to end with live keys.
- Supabase schema must be run manually; auth/DB flows were not tested against the live project from this sandbox.
- Subscriptions are one-time Payment Link purchases here; there is no auto-renew/cancel handling. Credits reset monthly via `consume_credit`, plan downgrade on non-renewal is manual.
- Dashboard areas were designed from public marketing pages only (the reference's app is behind login).
- No reference benchmark/logo/testimonial claims reproduced since they are not true for SourceSeek.
