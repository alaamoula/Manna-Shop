# MANNA PERFUMES — Next.js storefront

A frontend migration of the supplied static MANNA PERFUMES landing page into a modular Next.js + React + TypeScript application.

## What's included

- Next.js App Router and React Server Components by default.
- TypeScript with strict checking.
- Tailwind CSS 4 configured through PostCSS.
- Original MANNA logo copied to `public/images/logo.webp`.
- Rebuilt responsive landing page: announcement bar, navigation, hero, collection placeholder, about, contact and footer.
- Accessible mobile navigation.
- Product and cart TypeScript models.
- Zustand cart store with local persistence, ready to connect to real product data.
- Price formatting helper for TND (millimes internally).
- ESLint and Prettier configuration.

## Requirements

- Node.js 20.9 or newer.
- npm.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Before launch

1. Replace `hello@example.com` in `src/components/sections/contact-section.tsx` with the store's real contact address.
2. Add product data and product photography. The supplied HTML did not contain actual products or prices, so the collection intentionally remains an empty-state placeholder.
3. Connect the frontend to a backend or commerce API. No backend, payment processing, authentication, inventory, shipping or order management was included in the supplied ZIP.
4. Validate all prices, stock and order totals on the server before accepting payment.
5. Add the production site URL and any required environment variables.

## Main structure

```text
src/
  app/                 App Router pages, layout and global styles
  components/
    layout/            Header and footer
    sections/          Landing page sections
  features/
    products/          Product domain types
    cart/              Cart domain types
  stores/              Zustand client state
  lib/                 Shared utilities
public/
  images/logo.webp     Original supplied logo
```

## Notes

- The visual design retains the original copy, color palette and section structure while improving responsive behavior and component organization.
- `src/stores/cart-store.ts` is frontend state only. The backend must be authoritative for pricing, inventory, checkout and orders.
- `src/lib/utils.ts` formats TND amounts stored as integer millimes to avoid floating-point price arithmetic.
