// SAMPLE DATA for the Round 1 static mockup.
// These numbers are hand-written to show how the forecast screen will look.
// The real forecasting model is built during the build phase (from Dec 11).

// Total sales (taka) per day — past 28 days + next 14 days forecast.
// `actual` is null in the future, `forecast` is null in the past (except the joining point).
function makeDaily() {
  const base = [
    2900, 3100, 2800, 3300, 3600, 4200, 3000,
    3000, 3200, 2900, 3400, 3700, 4300, 3100,
    3100, 3300, 3000, 3500, 3900, 4500, 3200,
    3200, 3400, 3100, 3600, 4000, 4700, 3300,
  ]
  const future = [3500, 3700, 3400, 3900, 4400, 5200, 4800, 5400, 6100, 4200, 3600, 3800, 3900, 3700]
  const rows = base.map((v, i) => ({ day: i - 27, actual: v, forecast: null, band: null }))
  rows[rows.length - 1].forecast = base[base.length - 1]
  rows[rows.length - 1].band = [base[base.length - 1], base[base.length - 1]]
  future.forEach((v, i) => {
    const spread = Math.round(v * (0.06 + i * 0.01))
    rows.push({ day: i + 1, actual: null, forecast: v, band: [v - spread, v + spread] })
  })
  return rows
}

export const dailySales = makeDaily()
export const eidInDays = 10

// Average sales (taka) by weekday. Index 0 = Saturday (Bangladesh week starts Sat).
export const weekdaySales = [
  { bn: 'শনি', en: 'Sat', fullBn: 'শনিবার', fullEn: 'Saturday', value: 3150 },
  { bn: 'রবি', en: 'Sun', fullBn: 'রবিবার', fullEn: 'Sunday', value: 3330 },
  { bn: 'সোম', en: 'Mon', fullBn: 'সোমবার', fullEn: 'Monday', value: 3020 },
  { bn: 'মঙ্গল', en: 'Tue', fullBn: 'মঙ্গলবার', fullEn: 'Tuesday', value: 3480 },
  { bn: 'বুধ', en: 'Wed', fullBn: 'বুধবার', fullEn: 'Wednesday', value: 3850 },
  { bn: 'বৃহ', en: 'Thu', fullBn: 'বৃহস্পতিবার', fullEn: 'Thursday', value: 4480 },
  { bn: 'শুক্র', en: 'Fri', fullBn: 'শুক্রবার', fullEn: 'Friday', value: 3230 },
]

// Per-product demand forecast for the next 7 days (in the product's unit).
// `reason` is the plain-language explanation shown to the shopkeeper.
export const productForecast = [
  { id: 'rice', demand7: 27, reasonBn: 'ঈদের আগে চাহিদা বাড়ছে', reasonEn: 'Demand rising before Eid' },
  { id: 'soy-oil', demand7: 13, reasonBn: 'প্রায় শেষ, রোজ ~২টি বিক্রি', reasonEn: 'Almost out, ~2 sold daily' },
  { id: 'sugar', demand7: 9, reasonBn: '৩ দিনে শেষ হবে', reasonEn: 'Will run out in 3 days' },
  { id: 'detergent', demand7: 5, reasonBn: 'স্টক শেষ, নিয়মিত বিক্রি হয়', reasonEn: 'Out of stock, sells steadily' },
  { id: 'onion', demand7: 12, reasonBn: 'ঈদে বেশি লাগবে', reasonEn: 'More needed for Eid' },
  { id: 'lentil', demand7: 6, reasonBn: 'যথেষ্ট আছে', reasonEn: 'Enough in stock' },
  { id: 'soap', demand7: 4, reasonBn: 'বিক্রি ধীর, এখন কিনবেন না', reasonEn: 'Slow seller, skip for now' },
  { id: 'malt-drink', demand7: 1, reasonBn: 'মাসে ৪টির কম বিক্রি', reasonEn: 'Sells under 4 a month' },
]

// Model quality to show on the summary card (sample).
export const forecastAccuracy = 87
