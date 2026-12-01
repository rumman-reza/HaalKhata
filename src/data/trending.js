// SAMPLE DATA for the Round 1 static mockup.
// In the real app this comes from anonymised, aggregated sales across nearby shops.
// No individual shop is ever named.

const nearbyWeek = [
  { id: 'shampoo-mini', bn: 'মিনি প্যাক শ্যাম্পু', en: 'Mini Shampoo Pack', emoji: '🧴', growth: 52, shops: 142, price: 5, inShop: true, hot: true },
  { id: 'noodles', bn: 'ইনস্ট্যান্ট নুডলস', en: 'Instant Noodles', emoji: '🍜', growth: 38, shops: 118, price: 25, inShop: true, hot: true },
  { id: 'dates', bn: 'খেজুর', en: 'Dates', emoji: '🌴', growth: 29, shops: 96, price: 350, perKg: true, inShop: false },
  { id: 'semai', bn: 'সেমাই', en: 'Vermicelli (Semai)', emoji: '🍝', growth: 24, shops: 91, price: 40, inShop: false },
  { id: 'tea', bn: 'চা পাতা', en: 'Tea Leaves', emoji: '🍵', growth: 15, shops: 87, price: 90, inShop: true },
  { id: 'mosquito', bn: 'মশার কয়েল', en: 'Mosquito Coil', emoji: '🌀', growth: 11, shops: 64, price: 60, inShop: false },
]

const nearbyToday = [
  { id: 'dates', bn: 'খেজুর', en: 'Dates', emoji: '🌴', growth: 41, shops: 58, price: 350, perKg: true, inShop: false, hot: true },
  { id: 'semai', bn: 'সেমাই', en: 'Vermicelli (Semai)', emoji: '🍝', growth: 33, shops: 49, price: 40, inShop: false, hot: true },
  { id: 'shampoo-mini', bn: 'মিনি প্যাক শ্যাম্পু', en: 'Mini Shampoo Pack', emoji: '🧴', growth: 18, shops: 44, price: 5, inShop: true },
  { id: 'noodles', bn: 'ইনস্ট্যান্ট নুডলস', en: 'Instant Noodles', emoji: '🍜', growth: 12, shops: 40, price: 25, inShop: true },
]

const allWeek = [
  { id: 'noodles', bn: 'ইনস্ট্যান্ট নুডলস', en: 'Instant Noodles', emoji: '🍜', growth: 44, shops: 2310, price: 25, inShop: true, hot: true },
  { id: 'shampoo-mini', bn: 'মিনি প্যাক শ্যাম্পু', en: 'Mini Shampoo Pack', emoji: '🧴', growth: 37, shops: 2045, price: 5, inShop: true, hot: true },
  { id: 'semai', bn: 'সেমাই', en: 'Vermicelli (Semai)', emoji: '🍝', growth: 31, shops: 1780, price: 40, inShop: false },
  { id: 'dates', bn: 'খেজুর', en: 'Dates', emoji: '🌴', growth: 27, shops: 1622, price: 350, perKg: true, inShop: false },
  { id: 'chanachur', bn: 'চানাচুর', en: 'Chanachur', emoji: '🥜', growth: 14, shops: 1390, price: 30, inShop: true },
]

const allToday = allWeek.map((t) => ({ ...t, growth: Math.round(t.growth * 0.6), shops: Math.round(t.shops * 0.3) }))

export const trending = {
  nearby: { week: nearbyWeek, today: nearbyToday },
  all: { week: allWeek, today: allToday },
}
