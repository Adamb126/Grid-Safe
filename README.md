# Grid Safe

Content/marketing site for an Irish backup power business (portable power stations
and home batteries — Anker SOLIX, EcoFlow, Bluetti). Built with Next.js (App
Router), TypeScript and Tailwind CSS. The real store lives on Shopify — this site
drives SEO traffic, runs two interactive calculators, and builds an email list.

Out of scope by design: checkout/cart/payments, user accounts, a CMS/admin panel,
PDF generation, blog comments. See "Where things point" below for how this hands
off to Shopify and a real email provider.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. No environment variables are required to run the site
locally — every integration point (Shopify links, email provider, storm banner,
analytics) has a working default and degrades gracefully when unset.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Environment variables

Copy `.env.example` to `.env.local` and adjust as needed. All are optional for
local development:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used in metadata, OpenGraph and the sitemap. |
| `NEXT_PUBLIC_STORM_BANNER` | `true`/`false` — toggles the sitewide storm banner. See below. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics/GTM measurement ID. Leave blank to skip loading any analytics script. |
| `NEXT_PUBLIC_SHOPIFY_URL` | Base URL of the Shopify storefront that product CTAs link to. |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Vercel KV (Upstash Redis) credentials. Auto-populated when you attach a KV store to the Vercel project. |
| `RESEND_API_KEY` / `RESEND_AUDIENCE_ID` | Not read yet — placeholders for when you wire up a real email provider (see below). |

Vercel Analytics and Speed Insights are already wired in via `@vercel/analytics`
and `@vercel/speed-insights` and need no configuration beyond deploying on Vercel.

## Adding a guide article

Guides are MDX files in `content/guides/*.mdx`, loaded and rendered by
`lib/guides.ts` and `app/guides/[slug]/page.tsx`. To add one:

1. Create `content/guides/your-slug.mdx` with frontmatter:

   ```yaml
   ---
   title: "Your Guide Title"
   description: "One-sentence meta description, under 160 characters."
   date: "2026-07-03"
   keywords: ["keyword one", "keyword two"]
   faq:
     - question: "An FAQ question?"
       answer: "A short answer."
   ---
   ```

2. Write the body in Markdown/MDX below the frontmatter. Don't add an `<h1>` —
   the page template renders `title` as the page heading.
3. Optionally drop in a product CTA at a relevant point using the custom tag:
   `<ProductLink band="1kwh-2kwh" />` — valid `band` values are
   `"500wh-1kwh"`, `"1kwh-2kwh"`, `"2kwh-3.6kwh"`, `"3.6kwh-plus"` (see `lib/config.ts`).
4. The guide appears automatically on `/guides` and gets a static route at
   `/guides/your-slug`, a sitemap entry, and Article JSON-LD. If you include
   `faq`, an FAQPage JSON-LD block and an on-page FAQ section render automatically.

The printable preparedness checklist (`/guides/preparedness-checklist/print`) is
a separate hand-built page (`app/guides/preparedness-checklist/print/page.tsx`),
not MDX — it's a tick-box layout meant to be printed/saved as a PDF from the
browser, not prose.

## Storm banner

A sitewide banner ("Storm coming? Start here") that you switch on during a Met
Éireann warning.

- **Toggle it**: set `NEXT_PUBLIC_STORM_BANNER=true` in your Vercel project's
  environment variables (or `.env.local` locally) and redeploy/restart. Set it
  back to `false` when the warning passes.
- **Edit the message**: `stormBannerMessage` in `lib/config.ts`.
- **Edit the look**: `components/StormBanner.tsx`.

This is a build-time flag (no admin UI), so toggling it in production means an
env var change + redeploy on Vercel — that's normally a couple of minutes.

## Where things point (swap these before launch)

**Shopify links.** Every "Shop now" CTA (`components/ProductCta.tsx`) builds a
URL from `NEXT_PUBLIC_SHOPIFY_URL` + a collection handle defined in
`productTiers` in `lib/config.ts`. Update `NEXT_PUBLIC_SHOPIFY_URL` to your real
storefront domain, and update each `collectionHandle` to match your actual
Shopify collections. UTM params and the recommended band are already appended
as query params for attribution.

**Email capture storage.** `lib/leads.ts` (`saveLead`) and the same file's
`saveContactMessage` write to Vercel KV automatically once
`KV_REST_API_URL`/`KV_REST_API_TOKEN` are set (attach a KV store to the Vercel
project and this happens for you); otherwise they fall back to JSON files under
`.data/` for local development. That local fallback is **not durable** on
Vercel's serverless filesystem — attach KV (or swap in your own database) before
relying on production signups.

**Email provider.** `lib/email-provider.ts` defines an `EmailProvider`
interface. At MVP, `getEmailProvider()` returns a no-op — signups are only
recorded via `saveLead()`. To forward signups to Resend, Mailchimp, etc.,
implement the interface (a commented `ResendProvider` sketch is in the file)
and change `getEmailProvider()` to return it. Nothing in
`app/api/subscribe/route.ts` needs to change.

**Google Analytics.** Set `NEXT_PUBLIC_GA_ID` to your GA4/GTM measurement ID —
`components/GoogleAnalytics.tsx` loads the snippet only when it's set.

## Project structure

```
app/                       Routes (App Router)
  calculator/battery-size/  Battery size calculator page
  calculator/tariff-savings/ Tariff savings calculator page
  guides/                   Guides index, [slug] MDX renderer, printable checklist
  free-guide/, about/, contact/
  api/subscribe/, api/contact/  Email capture + contact form endpoints
  sitemap.ts, robots.ts
components/                 Nav, Footer, StormBanner, both calculators, forms, JSON-LD, etc.
content/guides/*.mdx        The 5 guide articles
lib/
  config.ts                 Site config, storm banner flag, Shopify link builder
  calculators.ts             Pure calculation logic for both calculators
  guides.ts                  MDX loading/parsing
  leads.ts                    Lead/contact storage (KV or file fallback)
  email-provider.ts           Swap-in point for Resend/Mailchimp
```

## SEO

Each page sets its own metadata/OpenGraph via the App Router `metadata` export;
target keywords are noted in a comment at the top of each page file for review.
`app/sitemap.ts` and `app/robots.ts` are generated from the same guide list used
to render pages, so nothing needs manual updates when you add a guide. FAQ
JSON-LD renders on both calculator pages and on any guide with a `faq` block in
its frontmatter; Article JSON-LD renders on every guide page.

## Deploying

Push to a Git repo and import it on [Vercel](https://vercel.com/new) — no build
configuration needed. Set the environment variables above in the Vercel project
settings before going live (at minimum `NEXT_PUBLIC_SITE_URL` and the Shopify/KV
values).
