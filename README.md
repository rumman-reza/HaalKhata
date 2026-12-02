# হালখাতা · Haalkhata

**A Bangla-first sales book that tells small shopkeepers what to buy, how much, and what to skip.**

Aethermind 2026 · Daily Goods (FMCG) & Retail

![Haalkhata screens: sales, what to buy, order list, today's summary, baki ledger](docs/screens.png)

> **Status: Round 1 static mockup.** The screens are real and clickable, but every product, customer, chart and forecast is hand-written sample data. There is no backend, database or AI/ML code yet. That is built in the build phase (from 11 Dec 2026), as the competition rules require.

## The problem

Neighbourhood shops (*mudi dokan*) decide what to restock from memory and guesswork. Fast sellers run out and sales are lost. Slow sellers pile up, locking cash and shelf space and risking expiry. Credit (*baki*) lives in a paper notebook, and there is no clear picture of what a day earned.

## Our idea

Haalkhata is the digital *hishab khata* a shopkeeper will actually use, and it turns that daily habit into better buying decisions.

1. **Log every sale with a tap.** Picture buttons, Bangla numbers, no typing.
2. **Sales become data.** Stock, profit and baki stay up to date as a side effect.
3. **Data becomes a plain-language forecast.** "Buy 25 kg rice, demand rises before Eid." "Don't buy lentils, you already have enough."
4. **Better orders mean more profit.** Less cash stuck in dead stock, fewer empty shelves.

New shops have no history, so forecasts start from anonymised patterns of similar nearby shops and become personal as the shop's own sales build up.

Supports SDG 12 (Responsible Consumption and Production) by cutting overstock and waste, and SDG 8 (Decent Work and Economic Growth) by raising small-shop profit.

## Key features

**AI restock advice (মাল অর্ডার)**
- "What to buy" list with the quantity and a one-line reason for each product, aimed at maximum profit
- "Don't buy now" warning for overstocked items, with the cash they lock up
- Editable order list: change amounts, remove items, add products, then print or share it
- Past vs forecast sales chart with the Eid effect, busiest weekday, and demand vs stock

**Fast selling**
- Picture grid with live stock counts and low-stock alerts
- Loose goods (rice, lentils, oil) sold by weight or by taka
- Cash or baki checkout and a printable memo

**Money at a glance**
- Daily summary (আজকের হিসাব): total sales, profit, cash in hand, everything sold
- Open any past day to see its numbers
- Baki ledger: who owes what, overdue customers in red, SMS reminder, payment received

**Built for first-time smartphone users**
- Bangla first, with a one-tap English switch, Bangla digits and large touch targets
- Mobile number plus 4-digit PIN instead of passwords
- Trending nearby: what other shops (anonymised) are selling more of, added to the order list in one tap

## How the forecast will work (planned for the build phase)

- Models made for items that sell on some days and not others (Croston/TSB), plus gradient boosting for richer patterns
- Features from the Bangladeshi calendar: Eid, salary days, weekdays, weather
- Cold start from pooled data of similar shops
- Orders sized to the shopkeeper's budget, not only to demand

## Run it

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Open the printed link in a phone-sized window (Chrome DevTools → device toolbar → 390 × 844). Choose "শুধু ঘুরে দেখুন" on the first screen to skip login. State is kept in memory, so refreshing resets the sample data.

## Tools and AI disclosure

- **AI assistance:** Claude (Anthropic) helped write the frontend code and sample data. Canva's AI design generator was used to explore early UI drafts. The app contains no AI-generated images; product pictures are standard emoji, and `docs/screens.png` is a screenshot of the app.
- **Open-source libraries:** React, Vite, React Router, Tailwind CSS, Recharts, lucide-react, Noto Sans Bengali (SIL Open Font License).
- **External APIs:** none.

## License

MIT, see [LICENSE](LICENSE).
