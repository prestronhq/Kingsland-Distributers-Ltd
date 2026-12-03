# Kingsland Distributors — kingslanduganda.com

Website for Kingsland Distributors Ltd, Uganda's premier distributor of premium spirits, wine, and champagne. Built with Next.js 16 and deployed on Vercel.

---

## Tech Stack

- **Framework**: Next.js 16.3.6 (App Router, Turbopack)
- **Language**: TypeScript 5 / React 19
- **Styling**: Tailwind CSS v4
- **State**: Zustand 5 (cart + wishlist)
- **Forms**: react-hook-form + Zod + Server Actions
- **Analytics**: Google Analytics 4 via Google Tag Manager (consent-gated)
- **Deployment**: Vercel

---

## Getting Started

```bash
cd kingsland-next
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

Create a `.env.local` file inside `kingsland-next/`:

```bash
# Site
NEXT_PUBLIC_SITE_URL=https://www.kingslanduganda.com

# Analytics
NEXT_PUBLIC_GTM_ID=GTM-TS9DKPSM

# Google Search Console (optional)
NEXT_PUBLIC_GSC_VERIFICATION_CODE=

# WhatsApp enquiries
NEXT_PUBLIC_WHATSAPP_NUMBER=256706119011

# Contact form email (requires Resend)
RESEND_API_KEY=
CONTACT_EMAIL=kingslanddistributors.ug@gmail.com
```

For the **Vercel deployment**, add these same variables under **Project Settings → Environment Variables** (use type **Config**, not Secret, for all `NEXT_PUBLIC_*` variables).

---

## Scripts

```bash
npm run dev       # Dev server (Turbopack)
npm run build     # Production build
npm run start     # Serve production build locally
npm run lint      # ESLint
npm run format    # Prettier
npm run typegen   # Regenerate PageProps types for dynamic routes
```

---

## Project Structure

```
kingsland-next/
├── src/
│   ├── app/            # Pages, layouts, sitemap, robots
│   ├── components/     # UI, layout, product, analytics components
│   ├── actions/        # Server Actions (contact form, enquiry)
│   ├── lib/            # Products data, categories, analytics helpers
│   ├── store/          # Zustand cart + wishlist stores
│   ├── hooks/          # useCart, useWishlist, useAnalytics
│   └── types/          # TypeScript interfaces
├── public/             # Static assets (images, favicons, manifest)
├── next.config.ts
├── vercel.json         # Security headers + cache rules
└── CLAUDE.md           # Detailed technical reference for AI agents
```

---

## Deployment

The project deploys automatically to Vercel on every push to `main`.

- **Live URL**: [kingslanduganda.com](https://www.kingslanduganda.com)
- **Root directory** (Vercel setting): `kingsland-next`
- **Node.js version**: 20

After adding or changing environment variables in Vercel, trigger a redeploy — `NEXT_PUBLIC_*` vars are baked into the bundle at build time and won't update on a running deployment.

---

## Analytics Setup

GA4 tracking runs through Google Tag Manager (`GTM-TS9DKPSM`). The GTM script only loads after a user accepts the cookie consent banner. No tracking occurs before consent.

To verify it's working on the live site:
1. Accept the cookie banner
2. Open the browser console and run `window.dataLayer` — you should see a `gtm.js` entry
3. Use GTM Preview mode to debug individual tag firing
