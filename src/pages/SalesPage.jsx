import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, ShoppingCart, ArrowRight } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { Chips, SearchBar, Sheet, StockBadge } from '../components/ui'

// Loose items (rice, lentils…) open a quick amount picker instead of adding 1.
const looseSteps = [0.25, 0.5, 1, 2, 5]

export default function SalesPage() {
  const { t, name, num, taka, products, categories, cart, cartItems, cartTotal, addToCart, showToast } = useApp()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [loose, setLoose] = useState(null)
  const navigate = useNavigate()

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) => (cat === 'all' || p.cat === cat) && (!q || p.bn.includes(q) || p.en.toLowerCase().includes(q)),
    )
  }, [products, cat, query])

  const tap = (p) => {
    if (p.loose) return setLoose(p)
    if ((cart[p.id] ?? 0) + 1 > p.stock) return showToast(t('notEnoughStock'))
    addToCart(p.id, 1)
  }

  return (
    <div className="pb-28">
      <div className="space-y-3 px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <SearchBar value={query} onChange={setQuery} placeholder={t('searchProducts')} />
          </div>
          <button
            onClick={() => showToast(t('comingSoon'))}
            className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-sage text-white"
            aria-label="Voice search"
          >
            <Mic size={24} />
          </button>
        </div>
        <Chips items={categories.map((c) => ({ id: c.id, label: name(c) }))} value={cat} onChange={setCat} />
      </div>

      <div className="grid grid-cols-3 gap-2.5 px-4 pt-4">
        {visible.map((p) => {
          const inCart = cart[p.id]
          return (
            <button
              key={p.id}
              onClick={() => tap(p)}
              disabled={p.stock === 0}
              className={`relative flex flex-col items-center rounded-2xl border-2 bg-cream-light px-1.5 pb-2 pt-3 text-center shadow-card transition active:scale-95 ${
                inCart ? 'border-mustard' : 'border-transparent'
              } ${p.stock === 0 ? 'opacity-50' : ''}`}
            >
              {inCart && (
                <span className="absolute right-1.5 top-1.5 flex h-7 min-w-7 items-center justify-center rounded-full bg-mustard px-1.5 text-sm font-bold">
                  {num(inCart)}
                </span>
              )}
              <span className="text-[44px] leading-none">{p.emoji}</span>
              <span className="mt-2 line-clamp-2 min-h-[2.6em] text-[15px] font-semibold leading-tight">{name(p)}</span>
              <span className="text-base font-bold">{taka(p.price)}</span>
              <StockBadge product={p} className="mt-1 !px-1.5 !text-[11.5px]" />
            </button>
          )
        })}
        {visible.length === 0 && <p className="col-span-3 py-10 text-center text-ink-soft">{t('noProducts')}</p>}
      </div>

      {cartItems.length > 0 && (
        <div className="fixed inset-x-0 bottom-[84px] z-20 mx-auto max-w-[430px] px-4">
          <button
            onClick={() => navigate('/checkout')}
            className="flex w-full items-center gap-3 rounded-2xl bg-mustard px-4 py-3.5 text-lg font-bold shadow-xl active:bg-mustard-dark"
          >
            <ShoppingCart size={24} />
            <span className="flex-1 text-left">{t('cartBar', num(cartItems.length), taka(cartTotal))}</span>
            <span className="flex items-center gap-1">
              {t('checkout')} <ArrowRight size={20} />
            </span>
          </button>
        </div>
      )}

      <LooseSheet product={loose} onClose={() => setLoose(null)} steps={looseSteps} />
    </div>
  )
}

function LooseSheet({ product, onClose, steps }) {
  const { t, name, num, taka, qty, unitName, addToCart, cart, showToast } = useApp()
  const [takaAmt, setTakaAmt] = useState('')
  if (!product) return null

  const add = (q) => {
    if ((cart[product.id] ?? 0) + q > product.stock) {
      showToast(t('notEnoughStock'))
      return
    }
    addToCart(product.id, q)
    setTakaAmt('')
    onClose()
  }

  const byTaka = Number(takaAmt) > 0 ? Math.round((Number(takaAmt) / product.price) * 1000) / 1000 : 0

  return (
    <Sheet open onClose={onClose} title={`${product.emoji} ${name(product)} · ${taka(product.price)}/${unitName(product.unit)}`}>
      <p className="mb-3 text-center text-ink-soft">{t('howMuch')}</p>
      <div className="grid grid-cols-5 gap-2">
        {steps.map((s) => (
          <button key={s} onClick={() => add(s)} className="rounded-2xl bg-cream py-3 text-center active:bg-mustard">
            <span className="block text-lg font-bold">{num(s)}</span>
            <span className="text-xs text-ink-soft">{taka(s * product.price)}</span>
          </button>
        ))}
      </div>
      <p className="mb-2 mt-5 font-semibold">{t('byTaka')}</p>
      <div className="flex gap-2">
        <input
          type="number"
          inputMode="numeric"
          value={takaAmt}
          onChange={(e) => setTakaAmt(e.target.value)}
          placeholder={t('takaAmount')}
          className="input flex-1"
        />
        <button disabled={!byTaka} onClick={() => add(byTaka)} className="rounded-xl bg-mustard px-5 font-bold disabled:opacity-40">
          {t('add')}
        </button>
      </div>
      {byTaka > 0 && <p className="mt-2 text-center text-ink-soft">= {qty(product, byTaka)}</p>}
    </Sheet>
  )
}
