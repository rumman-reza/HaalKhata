// SAMPLE DATA for the Round 1 static mockup: invented sales made earlier today,
// so the "today's summary" screen is not empty on first open. Not real shop data.
import { products } from './products'

const byId = Object.fromEntries(products.map((p) => [p.id, p]))

// [hour, minute, mode, [[productId, qty], ...]]
const raw = [
  [8, 5, 'cash', [['biscuit', 2], ['water', 1]]],
  [8, 20, 'cash', [['rice', 2], ['salt', 1]]],
  [8, 45, 'baki', [['soy-oil', 1], ['lentil', 1], ['sugar', 0.5]]],
  [9, 10, 'cash', [['egg', 2], ['noodles', 3]]],
  [9, 35, 'cash', [['tea', 1], ['biscuit', 4]]],
  [10, 0, 'cash', [['soap', 2], ['shampoo', 6]]],
  [10, 25, 'baki', [['flour', 2], ['egg', 1], ['chili', 1]]],
  [11, 5, 'cash', [['chanachur', 2], ['water', 2]]],
  [11, 40, 'cash', [['milk-powder', 1], ['biscuit', 2]]],
  [12, 15, 'cash', [['onion', 1.5], ['turmeric', 1]]],
  [12, 50, 'cash', [['mustard-oil', 1], ['salt', 1]]],
  [13, 30, 'baki', [['rice', 3], ['lentil', 1]]],
]

export function makeTodaySales() {
  const now = new Date()
  return raw.map(([h, m, mode, items], i) => {
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m).getTime()
    const lines = items.map(([id, qty]) => ({ id, qty, price: byId[id].price, cost: byId[id].cost }))
    return {
      id: `seed-${i}`,
      at,
      mode,
      items: lines,
      total: Math.round(lines.reduce((s, l) => s + l.price * l.qty, 0)),
      sample: true,
    }
  })
}

// Invented sales for the 21 days before today, so "past summaries" can be tried.
// Day 9 is left out on purpose (shop closed), and nothing exists before day 21 (app not used yet).
export const PAST_DAYS = 21
const SKIPPED_DAYS = [9]

function rng(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function makePastSales() {
  const now = new Date()
  const out = []
  for (let back = 1; back <= PAST_DAYS; back++) {
    if (SKIPPED_DAYS.includes(back)) continue
    const rand = rng(back * 7919)
    const count = 9 + Math.floor(rand() * 6) // 9–14 memos
    for (let i = 0; i < count; i++) {
      const lines = []
      const n = 1 + Math.floor(rand() * 3)
      for (let k = 0; k < n; k++) {
        const p = products[Math.floor(rand() * products.length)]
        if (lines.some((l) => l.id === p.id)) continue
        const step = p.unit === 'kg' ? 0.5 : 1
        const qty = step * (1 + Math.floor(rand() * (p.unit === 'kg' ? 5 : 3)))
        lines.push({ id: p.id, qty, price: p.price, cost: p.cost })
      }
      const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() - back, 8 + Math.floor(rand() * 13), Math.floor(rand() * 60)).getTime()
      out.push({
        id: `past-${back}-${i}`,
        at,
        mode: rand() < 0.25 ? 'baki' : 'cash',
        items: lines,
        total: Math.round(lines.reduce((s, l) => s + l.price * l.qty, 0)),
        sample: true,
      })
    }
  }
  return out
}
