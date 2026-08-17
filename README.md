# Sage Market

A full-stack e-commerce demo built with **Next.js 16 (App Router) + TypeScript
+ Tailwind CSS v4 + Convex**. Both the frontend and backend live inside this
one Next.js project — Convex is the database and server-function layer,
called directly from React components via `useQuery` / `useMutation`.

## What's inside

- **Storefront** — home page (hero, categories, best sellers, promo, testimonials),
  product listing with category filter/search/sort, product detail page, cart, checkout.
- **5 seeded demo accounts** — 1 seller (with an admin-style dashboard) and 4 buyers.
  No passwords: pick an account on `/login` to switch identity instantly.
- **Seller dashboard** (`/seller`) — stats overview, product CRUD (add / edit /
  delete, with a built-in icon picker instead of image uploads), and order
  management with status updates.
- **Buyer flow** — add to cart, checkout with a shipping form, order history at `/orders`.
- Design: a green / white / black palette with pastel category accents, one
  font family (Plus Jakarta Sans) at varied weights, and icon-based product
  art instead of stock photography — so the whole thing looks consistent and
  never depends on external image links.

## 1. Install dependencies

```bash
npm install
```

## 2. Connect Convex

This project needs its own free Convex deployment (the backend can't be
shared between users).

```bash
npx convex dev
```

The first run will:
- open a browser window to log in / create a free Convex account
- ask you to create a new project
- generate `convex/_generated/` (required for the app to type-check and run)
- write `NEXT_PUBLIC_CONVEX_URL` into `.env.local` automatically
- push `convex/schema.ts` and all the functions in `convex/*.ts` to your deployment

Leave this command running in its own terminal tab — it watches `convex/`
and keeps your backend in sync while you develop.

## 3. Run the app

In a second terminal tab:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 4. Seed the demo data

The database starts empty. Go to `/login` — if no accounts exist yet you'll
see a **Seed demo data** button. Click it once to create:

| Role   | Name           | Email                     |
|--------|----------------|---------------------------|
| Seller | Cedric Uwase   | seller@sagemarket.test    |
| Buyer  | Aline Mutesi   | aline@sagemarket.test     |
| Buyer  | Diane Ishimwe  | diane@sagemarket.test     |
| Buyer  | Eric Bahati    | eric@sagemarket.test      |
| Buyer  | Grace Uwimana  | grace@sagemarket.test     |

...plus a 15-product catalog across Electronics, Fashion, Home & Kitchen,
Beauty, Sports, and Accessories. (You can also trigger this manually from the
Convex dashboard by running the `seed:seedDatabase` mutation.)

Click any account card to "sign in" as that user — buyers land on the
storefront, the seller lands on `/seller`.

## Project structure

```
convex/
  schema.ts       <- users, products, cartItems, orders tables
  users.ts        <- list / getById
  products.ts     <- list/filter, CRUD (used by the seller dashboard)
  cart.ts         <- per-user cart: add, setQuantity, remove, clear
  orders.ts       <- checkout, buyer history, seller order management
  seed.ts         <- one-time demo data mutation
src/
  app/            <- routes (home, login, products, cart, checkout, orders, seller/*)
  components/     <- header, footer, hero, product card, product visual, etc.
  context/        <- current-user context (the account switcher)
  lib/            <- category metadata, small utils
```

## Notes

- This is a teaching/demo project: the account switcher has no real
  authentication or password hashing, and checkout doesn't touch a real
  payment processor.
- Product images are rendered as icon tiles (via `lucide-react`) colour-coded
  by category, rather than photos — this keeps the UI fast, licence-free, and
  consistent without depending on any external image host.
- To deploy for real, run `npx convex deploy` for a production Convex
  deployment, then deploy the Next.js app to any Next.js host (Vercel, etc.)
  with `NEXT_PUBLIC_CONVEX_URL` set to your production Convex URL.
