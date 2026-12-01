import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { bn, en } from '../i18n/strings'
import { products as seedProducts, categories as seedCategories, units } from '../data/products'
import { customers as seedCustomers } from '../data/customers'
import { makePastSales, makeTodaySales } from '../data/sales'

// In-memory app state for the static mockup.
// Nothing is saved: refreshing the page resets everything to the sample data.

const AppContext = createContext(null)
const dict = { bn, en }

export function AppProvider({ children }) {
  const [lang, setLang] = useState('bn')
  // Static mockup: "logged in" is just a flag kept for this browser tab. No real account exists.
  const [shop, setShop] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('haalkhata-shop'))
    } catch {
      return null
    }
  })
  const login = (info) => {
    setShop(info)
    try {
      sessionStorage.setItem('haalkhata-shop', JSON.stringify(info))
    } catch {
      /* storage may be unavailable; the flag still works in memory */
    }
  }
  const logout = () => {
    setShop(null)
    try {
      sessionStorage.removeItem('haalkhata-shop')
    } catch {
      /* ignore */
    }
  }
  const [products, setProducts] = useState(seedProducts)
  const [sales, setSales] = useState(() => [...makePastSales(), ...makeTodaySales()])
  const [payments, setPayments] = useState([])
  const [categories, setCategories] = useState(seedCategories)
  const [customers, setCustomers] = useState(seedCustomers)
  const [cart, setCart] = useState({}) // { productId: qty }
  const [orderExtras, setOrderExtras] = useState([]) // trending items added to the order list
  // Edits the shopkeeper made to the suggested order list: { productId: qty } (0 = removed).
  const [orderEdits, setOrderEdits] = useState({})
  const setOrderQty = (id, q) => setOrderEdits((e) => ({ ...e, [id]: Math.max(0, q) }))
  const resetOrder = () => setOrderEdits({})
  const [toast, setToast] = useState(null)

  const t = useCallback(
    (key, ...args) => {
      const v = dict[lang][key] ?? key
      return typeof v === 'function' ? v(...args) : v
    },
    [lang],
  )

  const locale = lang === 'bn' ? 'bn-BD' : 'en-IN'
  const num = useCallback((n) => Number(n).toLocaleString(locale, { maximumFractionDigits: 2 }), [locale])
  const digits = useCallback((str) => (lang === 'bn' ? String(str).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : String(str)), [lang])
  const taka = useCallback((n) => `৳${num(Math.round(n))}`, [num])
  const name = useCallback((obj) => obj?.[lang] ?? obj?.bn ?? '', [lang])
  const unitName = useCallback((u) => units[u]?.[lang] ?? u, [lang])
  const qty = useCallback(
    (p, q) => {
      const u = units[p.unit]?.[lang] ?? ''
      if (lang === 'bn' && p.unit === 'pc') return `${num(q)}টি`
      return `${num(q)} ${u}`
    },
    [lang, num],
  )

  const toastTimer = useRef(null)
  const showToast = useCallback((msg) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  const productById = useCallback((id) => products.find((p) => p.id === id), [products])

  const addToCart = (id, q = 1) =>
    setCart((c) => ({ ...c, [id]: Math.round(((c[id] ?? 0) + q) * 1000) / 1000 }))
  const setCartQty = (id, q) =>
    setCart((c) => {
      const next = { ...c }
      if (q <= 0) delete next[id]
      else next[id] = Math.round(q * 1000) / 1000
      return next
    })
  const clearCart = () => setCart({})

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, q]) => {
          const p = products.find((x) => x.id === id)
          return p ? { product: p, qty: q, total: p.price * q } : null
        })
        .filter(Boolean),
    [cart, products],
  )
  const cartTotal = cartItems.reduce((s, i) => s + i.total, 0)

  const completeSale = ({ mode, customerId }) => {
    const total = Math.round(cartTotal)
    const summary = cartItems.map((i) => i.product)
    // Keep price and cost as they were at the moment of sale (a missing cost counts as 85% of price).
    setSales((ss) => [
      ...ss,
      {
        id: `s-${Date.now()}`,
        at: Date.now(),
        mode,
        customerId,
        total,
        items: cartItems.map((i) => ({ id: i.product.id, qty: i.qty, price: i.product.price, cost: i.product.cost ?? Math.round(i.product.price * 0.85) })),
      },
    ])
    setProducts((ps) =>
      ps.map((p) => (cart[p.id] ? { ...p, stock: Math.max(0, Math.round((p.stock - cart[p.id]) * 1000) / 1000) } : p)),
    )
    if (mode === 'baki' && customerId) {
      setCustomers((cs) =>
        cs.map((c) =>
          c.id === customerId
            ? {
                ...c,
                due: c.due + total,
                history: [
                  ...c.history,
                  {
                    type: 'buy',
                    days: 0,
                    amount: total,
                    bn: summary.map((p) => p.bn).join(', '),
                    en: summary.map((p) => p.en).join(', '),
                  },
                ],
              }
            : c,
        ),
      )
    }
    clearCart()
    return total
  }

  const addProduct = (p) => setProducts((ps) => [...ps, p])
  const updateProduct = (id, patch) => setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  const addCategory = (c) => setCategories((cs) => [...cs, c])
  const addCustomer = (c) => setCustomers((cs) => [...cs, c])
  const receivePayment = (customerId, amount) => {
    setPayments((ps) => [...ps, { id: `pay-${Date.now()}`, at: Date.now(), customerId, amount }])
    setCustomers((cs) =>
      cs.map((c) =>
        c.id === customerId
          ? {
              ...c,
              due: Math.max(0, c.due - amount),
              days: 0,
              history: [...c.history, { type: 'pay', days: 0, amount }],
            }
          : c,
      ),
    )
  }
  const toggleOrderExtra = (item) =>
    setOrderExtras((xs) => (xs.some((x) => x.id === item.id) ? xs.filter((x) => x.id !== item.id) : [...xs, item]))

  const lowStock = useMemo(() => products.filter((p) => p.stock <= p.lowAt * 0.6 || p.stock === 0).sort((a, b) => a.stock / a.lowAt - b.stock / b.lowAt), [products])

  const value = {
    shop, shopTitle: shop?.shopName || t('memoShop'), login, logout,
    sales, payments, locale,
    lang, setLang, t, num, digits, taka, name, unitName, qty,
    products, productById, categories, customers,
    cart, cartItems, cartTotal, addToCart, setCartQty, clearCart, completeSale,
    addProduct, updateProduct, addCategory, addCustomer, receivePayment,
    orderExtras, toggleOrderExtra, orderEdits, setOrderQty, resetOrder,
    lowStock, toast, showToast,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)

// Stock colour: red when out / very low, orange when getting low, green otherwise.
export function stockLevel(p) {
  if (p.stock <= 0 || p.stock <= p.lowAt * 0.6) return 'low'
  if (p.stock <= p.lowAt) return 'mid'
  return 'ok'
}
