# হালখাতা · Haalkhata

**AI demand forecasting and shop ledger for Bangladesh's neighbourhood grocery shops (mudi dokan).**

Aethermind 2026 · Category 2.3 Daily Goods (FMCG) & Retail

Small shopkeepers guess what to restock, so they run out of fast sellers and lock cash in slow ones. Haalkhata records every sale with a tap, keeps the baki (credit) ledger, and turns that sales history into a plain-language forecast: what to buy, how much, and what not to buy.

> ⚠️ **Round 1 static mockup.** This repository currently contains only a frontend UI prototype.
> Every number, product, customer, chart and forecast shown is **hand-written sample data** (see `src/data/`).
> There is no backend, database, API or AI/ML code yet. Those are built during the official build phase (from 11 Dec 2026, 12:00 PM), as the rules require.

## Screens

| Tab | What it does |
|---|---|
| **লগইন / নতুন একাউন্ট** (Login) | First screen. Mobile number + 4-digit PIN, or create an account (shop name, owner, shop type). Static: nothing is checked or saved; "শুধু ঘুরে দেখুন" skips straight into the demo. |
| **বিক্রি** (Sales) | Picture grid of products with live stock counts. Tap to add; loose items (rice, lentils…) open an amount picker (¼ kg … or by taka). Cart bar → checkout. |
| Checkout | Change quantities, pay **নগদ** (cash) or **বাকি** (credit to a customer), print a memo. |
| **পণ্য** (Products) | Products grouped by category, add a category, **+ নতুন পণ্য** form (name, category, prices, unit, stock, low-stock alert, expiry). |
| **মাল অর্ডার** (Demand forecast) | Past vs forecast sales chart with Eid marker, busiest weekday, demand vs stock per product, "what to buy" list with reasons, overstock warning, shareable order list. |
| **ট্রেন্ডিং** (Trending) | What's selling in nearby shops (anonymised), with growth, "in your shop / not in your shop", add to order list. |
| **বাকি** (Baki) | Credit ledger: total due, customers sorted by amount or age, overdue in red; customer page with call, SMS reminder and "payment received". |
| Header | বাং / EN toggle and a low-stock alert strip that opens a dropdown. |

State lives in memory, so a sale reduces stock and a baki sale adds to the customer's due, but **refreshing resets everything**.

## Run it

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev        # open the printed http://localhost:5173 link
npm run build      # production build into dist/
```

Best viewed in a phone-sized window (Chrome DevTools → device toolbar → 390 × 844).

## Deploy (public mockup link)

**Vercel:** import the GitHub repo → framework *Vite* → deploy. 
**Netlify:** build command `npm run build`, publish directory `dist`. 
Routing uses `HashRouter`, so it works on any static host (including GitHub Pages) without extra config.

## Project structure

```
src/
  pages/        one file per screen
  components/   Layout (header, low-stock strip, bottom nav, toast), shared UI
  data/         SAMPLE data: products, customers, forecast, trending
  i18n/         strings.js — every Bangla and English string
  store/        AppContext — in-memory state and helpers (Bangla digits, taka formatting)
```

To add text, add the same key to both `bn` and `en` in `src/i18n/strings.js`.
Theme colours are in `tailwind.config.js` (cream `#FBF0DC`, sage `#ABAA7A`, mustard `#F0C46A`, ink `#4E4744`).

## Tools, libraries and AI disclosure

As required by rule 7.2:

- **AI assistance:** Claude (Anthropic) was used to help write this frontend code and the sample data. UI design drafts were explored with Canva's AI design generator. No AI-generated images are used in the app; product pictures are standard emoji.
- **Libraries (open source):** React, Vite, React Router, Tailwind CSS, Recharts, lucide-react icons, Noto Sans Bengali font (via @fontsource, SIL Open Font License).

## License

MIT, see [LICENSE](LICENSE).
