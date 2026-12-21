# Soshyo (client)

Soshyo is a farm-to-home harvest pre-order platform for Bangladesh. Buyers reserve mangoes, rice, honey and more from verified farmer groups before the harvest is picked, so the farmer gets a fair price and the buyer knows where the food comes from.

- Live site: https://soshyo-client.vercel.app
- Server code: https://github.com/mobarok6042/soshyo-server

## Demo accounts

| Role | Email |
| --- | --- |
| Admin | `mhossen.dev@gmail.com` |
| Operator (verified) | `operator@soshyo.test` |
| User | `user@soshyo.test` |

Admin password: `pJ7kHqVtKfwht9J`

Operator and User password: `Soshyo-9072e682ce51`

## Features

- Email and Google login, with three roles: User, Operator and Admin.
- Search, filters, sorting and pagination on the harvest page, all done on the server and kept in the URL.
- Pre-orders by the kilo with a live price summary, paid through Stripe (test mode) or the SSLCommerz sandbox. The Stripe test card is `4242 4242 4242 4242` with any future date and any CVC.
- Dashboards for buyers (orders, payments), operators (batches, buyers, status updates) and admins (crops, users, transactions, revenue chart).
- Ratings and reviews for delivered orders, with each farm's average on its batch cards.
- PDF invoices for paid orders.
- A season calendar that shows which crop is harvested in which month.

### AI features (Google Gemini)

- **Harvest Assistant** (`/assistant`, for buyers): answers farming questions in English or Bangla (growing, fertilizer, life cycles, pests, storage) and recommends batches that are open right now, with links.
- **Description writer** (Add a Batch, for operators): turns a title and a few keywords into a product description.

## Built with

Next.js, React, TypeScript, Tailwind CSS, daisyUI, BetterAuth, TanStack Query, React Hook Form, Motion, Lenis, Recharts, jsPDF, Sonner and Lucide icons.

## Run it

1. Start [soshyo-server](https://github.com/mobarok6042/soshyo-server) first.
2. `npm install`
3. Copy `.env.example` to `.env.local`.
4. `npm run dev` and open http://localhost:3000.

## Photos

The photos come from Wikimedia Commons under Creative Commons licenses. The credits are on the About page.
