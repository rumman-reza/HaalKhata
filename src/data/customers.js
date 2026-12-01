// SAMPLE DATA for the Round 1 static mockup. Names and numbers are invented.
// `days` = days since the customer last paid.

export const customers = [
  {
    id: 'karim', bn: 'করিম', en: 'Karim', phone: '01712-345678', due: 3200, days: 45,
    history: [
      { type: 'buy', days: 45, amount: 1450, bn: 'চাল ১০ কেজি, তেল ২টি', en: 'Rice 10kg, Oil x2' },
      { type: 'buy', days: 30, amount: 980, bn: 'ডাল, চিনি, চা পাতা', en: 'Lentils, Sugar, Tea' },
      { type: 'pay', days: 45, amount: 500 },
      { type: 'buy', days: 12, amount: 1270, bn: 'আটা, ডিম, সাবান', en: 'Flour, Eggs, Soap' },
    ],
  },
  {
    id: 'rahim', bn: 'রহিম মিয়া', en: 'Rahim Mia', phone: '01819-112233', due: 2450, days: 12,
    history: [
      { type: 'buy', days: 20, amount: 1600, bn: 'চাল, ডাল, তেল', en: 'Rice, Lentils, Oil' },
      { type: 'pay', days: 12, amount: 1000 },
      { type: 'buy', days: 5, amount: 1850, bn: 'গুঁড়া দুধ, চিনি, বিস্কুট', en: 'Milk powder, Sugar, Biscuits' },
    ],
  },
  {
    id: 'salma', bn: 'সালমা বেগম', en: 'Salma Begum', phone: '01911-987654', due: 1800, days: 38,
    history: [
      { type: 'buy', days: 38, amount: 1800, bn: 'চাল, পেঁয়াজ, মশলা', en: 'Rice, Onion, Spices' },
    ],
  },
  {
    id: 'jamal', bn: 'জামাল', en: 'Jamal', phone: '01556-443322', due: 1200, days: 5,
    history: [
      { type: 'buy', days: 9, amount: 1700, bn: 'তেল, আটা, ডিম', en: 'Oil, Flour, Eggs' },
      { type: 'pay', days: 5, amount: 500 },
    ],
  },
  {
    id: 'nasrin', bn: 'নাসরিন', en: 'Nasrin', phone: '01677-556677', due: 950, days: 2,
    history: [{ type: 'buy', days: 2, amount: 950, bn: 'শ্যাম্পু, সাবান, ডিটারজেন্ট', en: 'Shampoo, Soap, Detergent' }],
  },
  {
    id: 'hasan', bn: 'হাসান', en: 'Hasan', phone: '01722-998877', due: 600, days: 20,
    history: [{ type: 'buy', days: 20, amount: 600, bn: 'নুডলস, চানাচুর, পানি', en: 'Noodles, Chanachur, Water' }],
  },
  {
    id: 'rina', bn: 'রিনা', en: 'Rina', phone: '01399-221100', due: 0, days: 0,
    history: [
      { type: 'buy', days: 15, amount: 400, bn: 'চা পাতা, বিস্কুট', en: 'Tea, Biscuits' },
      { type: 'pay', days: 3, amount: 400 },
    ],
  },
]
