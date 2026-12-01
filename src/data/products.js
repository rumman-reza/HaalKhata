// SAMPLE DATA for the Round 1 static mockup. Not real shop data.
// `cost` = what the shop paid per unit (used for profit).
// `loose: true` items are sold by weight/volume (e.g. rice by the kg).

export const categories = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'grain', bn: 'চাল-ডাল', en: 'Rice & Lentils' },
  { id: 'oil', bn: 'তেল', en: 'Oil' },
  { id: 'spice', bn: 'মশলা', en: 'Spices' },
  { id: 'snack', bn: 'বিস্কুট-নাস্তা', en: 'Snacks' },
  { id: 'drink', bn: 'পানীয়', en: 'Drinks' },
  { id: 'soap', bn: 'সাবান-ডিটারজেন্ট', en: 'Soap & Detergent' },
]

export const units = {
  kg: { bn: 'কেজি', en: 'kg' },
  pc: { bn: 'টি', en: 'pc' },
  ltr: { bn: 'লিটার', en: 'L' },
  pack: { bn: 'প্যাকেট', en: 'pack' },
}

export const products = [
  { id: 'rice', cat: 'grain', bn: 'চাল (মিনিকেট)', en: 'Rice (Miniket)', price: 75, cost: 66, unit: 'kg', stock: 2, lowAt: 10, emoji: '🍚', loose: true },
  { id: 'lentil', cat: 'grain', bn: 'মসুর ডাল', en: 'Red Lentils', price: 120, cost: 102, unit: 'kg', stock: 18, lowAt: 5, emoji: '🫘', loose: true },
  { id: 'flour', cat: 'grain', bn: 'আটা', en: 'Wheat Flour', price: 60, cost: 53, unit: 'kg', stock: 14, lowAt: 5, emoji: '🌾', loose: true },
  { id: 'sugar', cat: 'grain', bn: 'চিনি', en: 'Sugar', price: 130, cost: 117, unit: 'kg', stock: 3, lowAt: 5, emoji: '🍬', loose: true },
  { id: 'soy-oil', cat: 'oil', bn: 'সয়াবিন তেল ১ লিটার', en: 'Soybean Oil 1L', price: 185, cost: 170, unit: 'pc', stock: 1, lowAt: 4, emoji: '🛢️' },
  { id: 'mustard-oil', cat: 'oil', bn: 'সরিষার তেল ২৫০ মিলি', en: 'Mustard Oil 250ml', price: 90, cost: 79, unit: 'pc', stock: 10, lowAt: 3, emoji: '🫙' },
  { id: 'salt', cat: 'spice', bn: 'লবণ ১ কেজি', en: 'Salt 1kg', price: 40, cost: 32, unit: 'pc', stock: 24, lowAt: 6, emoji: '🧂' },
  { id: 'turmeric', cat: 'spice', bn: 'হলুদ গুঁড়া', en: 'Turmeric Powder', price: 45, cost: 35, unit: 'pack', stock: 16, lowAt: 5, emoji: '🟡' },
  { id: 'chili', cat: 'spice', bn: 'মরিচ গুঁড়া', en: 'Chili Powder', price: 50, cost: 39, unit: 'pack', stock: 11, lowAt: 5, emoji: '🌶️' },
  { id: 'onion', cat: 'spice', bn: 'পেঁয়াজ', en: 'Onion', price: 80, cost: 68, unit: 'kg', stock: 9, lowAt: 5, emoji: '🧅', loose: true },
  { id: 'biscuit', cat: 'snack', bn: 'বিস্কুট', en: 'Biscuits', price: 20, cost: 16, unit: 'pack', stock: 40, lowAt: 10, emoji: '🍪' },
  { id: 'noodles', cat: 'snack', bn: 'নুডলস', en: 'Instant Noodles', price: 25, cost: 20, unit: 'pack', stock: 30, lowAt: 10, emoji: '🍜' },
  { id: 'chanachur', cat: 'snack', bn: 'চানাচুর', en: 'Chanachur', price: 30, cost: 23, unit: 'pack', stock: 22, lowAt: 8, emoji: '🥜' },
  { id: 'egg', cat: 'snack', bn: 'ডিম (হালি)', en: 'Eggs (4)', price: 55, cost: 50, unit: 'pc', stock: 15, lowAt: 5, emoji: '🥚' },
  { id: 'tea', cat: 'drink', bn: 'চা পাতা', en: 'Tea Leaves', price: 90, cost: 74, unit: 'pack', stock: 12, lowAt: 4, emoji: '🍵' },
  { id: 'milk-powder', cat: 'drink', bn: 'গুঁড়া দুধ', en: 'Milk Powder', price: 210, cost: 189, unit: 'pack', stock: 7, lowAt: 3, emoji: '🥛' },
  { id: 'malt-drink', cat: 'drink', bn: 'মল্ট ড্রিংক', en: 'Malt Drink Jar', price: 420, cost: 370, unit: 'pc', stock: 10, lowAt: 2, emoji: '🫙' },
  { id: 'water', cat: 'drink', bn: 'পানি ৫০০ মিলি', en: 'Water 500ml', price: 20, cost: 14, unit: 'pc', stock: 36, lowAt: 12, emoji: '💧' },
  { id: 'soap', cat: 'soap', bn: 'গায়ে মাখা সাবান', en: 'Bath Soap', price: 55, cost: 44, unit: 'pc', stock: 15, lowAt: 5, emoji: '🧼' },
  { id: 'detergent', cat: 'soap', bn: 'ডিটারজেন্ট ৫০০ গ্রাম', en: 'Detergent 500g', price: 80, cost: 66, unit: 'pack', stock: 0, lowAt: 4, emoji: '🫧' },
  { id: 'shampoo', cat: 'soap', bn: 'মিনি শ্যাম্পু', en: 'Shampoo Sachet', price: 5, cost: 4, unit: 'pc', stock: 60, lowAt: 20, emoji: '🧴' },
  { id: 'dish', cat: 'soap', bn: 'থালা-বাসন সাবান', en: 'Dishwash Bar', price: 35, cost: 29, unit: 'pc', stock: 8, lowAt: 4, emoji: '🍽️' },
]
