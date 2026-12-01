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
