# হালখাতা · Haalkhata

**A Bangla-first sales book that tells small shopkeepers what to buy, how much, and what to skip, and shows what is selling fast in their neighbourhood.**

Team Down to Earth · Aethermind 2026 · Daily Goods (FMCG) & Retail

**[Try the app](https://haal-khata-zeta.vercel.app)** · open it on your phone, or in a phone-sized browser window

**[Watch the pitch video](https://www.youtube.com/watch?v=-7tsazXNO7I)** · **[See the slides](https://drive.google.com/drive/folders/1GgWaGUGQl2rqq0nP-95oQ7umfP54llbQ)**

![Haalkhata screens: what to buy, order list, sales forecast chart, busiest day and demand vs stock, trending nearby](docs/app-screens.png)

> **Status: Round 1 static mockup.** The screens are real and clickable, but every product, customer, chart, forecast and trending number is hand-written sample data (marked "Sample data" in the app). There is no backend, database or AI/ML code yet. That is built in the build phase (from 11 Dec 2026), as the competition rules require.

## The problem

Neighbourhood shops (*mudi dokan*) decide what to restock from memory and guesswork. Fast sellers run out and sales are lost. Slow sellers pile up, locking cash and shelf space and risking expiry. Credit (*baki*) lives in a paper notebook, and there is no clear picture of what a day earned.

About 97% of Bangladesh's retail trade runs through traditional shops like these (TBS News, 2026). The khata apps we found record sales and baki, but none of them forecast what to buy.

## Our idea

Haalkhata is the digital *hishab khata* a shopkeeper will actually use, and it turns that daily habit into better buying decisions.

1. **Log every sale with a tap.** Picture buttons, Bangla numbers, no typing.
2. **Sales become data.** Stock, profit and baki stay up to date as a side effect.
3. **Data becomes a plain-language forecast.** "Buy 25 kg rice, demand rises before Eid." "Don't buy lentils, you already have enough."
4. **The neighbourhood becomes visible.** Trending shows what nearby shops are selling more of, so the shopkeeper does not miss what the area wants.
5. **Better orders mean more profit.** Less cash stuck in dead stock, fewer empty shelves.

New shops have no history, so forecasts start from anonymised patterns of similar nearby shops and become personal as the shop's own sales build up.

## Main features

| Feature | What it does for the shopkeeper |
| --- | --- |
| **AI restock advice** (মাল অর্ডার) | Shows what to buy, how much and why, for the next 7, 15 or 30 days. Warns what not to buy so cash stays free. Gives an editable order list with estimated cost that can be printed or shared. Charts show past vs forecast sales with the Eid rise, the busiest weekday, and demand vs stock. |
| **Trending nearby** (ট্রেন্ডিং) | Shows what is rising in nearby shops: how fast, how many shops sell it, and the price. Tags what the shop already stocks. One tap adds a product to the order list. No shop is ever named. |
| **Fast selling** | Tap pictures to sell, with live stock and low-stock alerts. Sell loose goods by weight or taka. Cash or baki checkout with a printable memo. |
| **Money at a glance** | Daily summary of sales, profit and cash. Baki ledger shows who owes what, with SMS reminders. |
| **Made for first-time smartphone users** | Bangla first with a one-tap English switch, Bangla digits, large touch targets, and a mobile number plus 4-digit PIN instead of a password. |

## Try it

Open **https://haal-khata-zeta.vercel.app** on a phone, or on a computer in a phone-sized window.

- On the first screen, choose "শুধু ঘুরে দেখুন" (just look around) to skip login.
- Try the **মাল অর্ডার** tab for the forecast and **ট্রেন্ডিং** for trending products.
- Data is kept in memory, so refreshing the page resets the sample data.

## How the forecast will work (planned for the build phase)

This is our own forecasting logic, not a chatbot wrapper. It is not built yet.

- **Learns from each shop's own sales**, and does not mistake stockout days for low demand (an empty shelf is not a slow day).
- **Adds signals:** weekday, season and Eid.
- **Starts simple, then gets smarter:** first a moving average, then gradient-boosted trees (LightGBM) once a shop has enough history.
- **Cold start:** new shops borrow patterns from similar nearby shops.
- **Order = forecast + safety stock − stock in hand.** For example (illustrative): forecast 42 kg + safety stock 8 kg − 12 kg in stock = order 38 kg of sugar.

| Part | Technology | Status |
| --- | --- | --- |
| Web app | React, Tailwind CSS, Recharts, hosted on Vercel | **Built** (this repo) |
| API server | Python, FastAPI | Planned |
| Database | PostgreSQL | Planned |
| Forecast engine | Moving average, then LightGBM | Planned |
| Outside signals | Weekday, season, Eid | Planned |

## Tools and AI disclosure

- **AI assistance (app):** Claude (Anthropic) helped write the frontend code and sample data. Canva's AI design generator was used to explore early UI drafts. The app contains no AI-generated images; product pictures are standard emoji, and `docs/app-screens.png` is a screenshot of the app.
- **AI assistance (video):** Claude wrote the video script and built the motion graphics (an HTML and JavaScript animation rendered to MP4 with Playwright and ffmpeg). The video carries an on-screen label saying it was made with AI.
- **Video sound:** sound effects and background music were generated by our own code (Python, NumPy, SciPy). No stock audio, no lyrics.
- **Video voice-over:** recorded by a human member of our team. No AI voice is used.
- **AI/ML in the product:** none yet. The forecast and trending numbers are sample data.
- **Open-source libraries:** React, Vite, React Router, Tailwind CSS, Recharts, lucide-react. Video tools: Playwright, ffmpeg, NumPy, SciPy.
- **Fonts (SIL Open Font License):** Noto Sans Bengali in the app; DM Sans and Caveat in the video.
- **External APIs:** none.

## License

MIT, see [LICENSE](LICENSE).
