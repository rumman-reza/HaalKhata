import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Banknote, Wallet, Minus, Plus, Check, Printer, UserRound, UserPlus, CheckCircle2 } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { PageTitle, SearchBar, Sheet, ProductIcon } from '../components/ui'

export default function CheckoutPage() {
  const app = useApp()
  const { t, name, num, taka, qty, cartItems, cartTotal, setCartQty, customers, completeSale, showToast, addCustomer } = app
  const navigate = useNavigate()
  const [mode, setMode] = useState('cash')
  const [customerId, setCustomerId] = useState(null)
  const [query, setQuery] = useState('')
  const [newOpen, setNewOpen] = useState(false)
  const [done, setDone] = useState(null) // { total, mode, customer, items }
  const [memoOpen, setMemoOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return customers.filter((c) => !q || c.bn.includes(q) || c.en.toLowerCase().includes(q) || c.phone.includes(q))
  }, [customers, query])

  if (done) return <SaleDone done={done} onMemo={() => setMemoOpen(true)} memoOpen={memoOpen} closeMemo={() => setMemoOpen(false)} />

  if (cartItems.length === 0)
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-20 text-center">
        <p className="text-xl font-semibold">{t('cartEmpty')}</p>
        <button className="btn-primary" onClick={() => navigate('/')}>
          {t('backToSales')}
        </button>
      </div>
    )

  const confirm = () => {
    if (mode === 'baki' && !customerId) return showToast(t('pickCustomer'))
    const items = cartItems.map((i) => ({ ...i }))
    const customer = customers.find((c) => c.id === customerId)
    const total = completeSale({ mode, customerId })
    setDone({ total, mode, customer, items })
  }

  const step = (item, dir) => {
    const inc = item.product.loose ? 0.5 : 1
    const next = item.qty + dir * inc
    if (next > item.product.stock) return showToast(t('notEnoughStock'))
    setCartQty(item.product.id, next)
  }

  return (
    <div className="pb-6">
      <PageTitle back>{t('checkout')}</PageTitle>

      <div className="space-y-3 px-4">
        <section className="card divide-y divide-sage-light/60">
          {cartItems.map((item) => (
            <div key={item.product.id} className="flex items-center gap-3 p-3">
              <ProductIcon product={item.product} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-semibold">{name(item.product)}</p>
                <p className="text-sm text-ink-soft">
                  {qty(item.product, item.qty)} × {taka(item.product.price)}
                </p>
              </div>
              <div className="flex items-center rounded-xl border-2 border-sage-light">
                <button onClick={() => step(item, -1)} className="p-2" aria-label="Less">
                  <Minus size={18} />
                </button>
                <span className="min-w-8 text-center text-lg font-bold">{num(item.qty)}</span>
                <button onClick={() => step(item, 1)} className="rounded-r-lg bg-mustard p-2" aria-label="More">
                  <Plus size={18} />
                </button>
              </div>
              <span className="w-16 text-right font-bold">{taka(item.total)}</span>
            </div>
          ))}
          <div className="flex items-baseline justify-between px-4 py-4">
            <span className="text-2xl font-bold">{t('total')}</span>
            <span className="text-[40px] font-bold leading-none">{taka(cartTotal)}</span>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setMode('cash')}
            className={`flex items-center justify-center gap-2 rounded-2xl border-2 py-4 text-xl font-bold ${
              mode === 'cash' ? 'border-ok bg-ok text-white' : 'border-ok bg-cream-light text-ok'
            }`}
          >
            <Banknote size={26} /> {t('cash')}
          </button>
          <button
            onClick={() => setMode('baki')}
            className={`flex items-center justify-center gap-2 rounded-2xl border-2 py-4 text-xl font-bold ${
              mode === 'baki' ? 'border-mustard bg-mustard text-ink' : 'border-mustard bg-cream-light text-ink'
            }`}
          >
            <Wallet size={26} /> {t('baki')}
          </button>
        </div>

        {mode === 'baki' && (
          <section className="card animate-fade-in space-y-3 p-4">
            <h3 className="text-lg font-bold">{t('whoseBaki')}</h3>
            <SearchBar value={query} onChange={setQuery} placeholder={t('searchCustomer')} />
            <ul className="max-h-64 space-y-1.5 overflow-y-auto">
              {filtered.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => setCustomerId(c.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left ${
                      customerId === c.id ? 'border-mustard bg-mustard-light' : 'border-transparent bg-cream'
                    }`}
                  >
                    <UserRound size={22} className="text-sage-dark" />
                    <span className="flex-1">
                      <span className="block font-semibold">{name(c)}</span>
                      <span className="text-sm text-ink-soft">{t('prevDue', taka(c.due))}</span>
                    </span>
                    {customerId === c.id && <Check size={22} className="text-ok" />}
                  </button>
                </li>
              ))}
            </ul>
            <button onClick={() => setNewOpen(true)} className="flex items-center gap-2 font-bold text-ok">
              <UserPlus size={20} /> {t('newCustomer')}
            </button>
          </section>
        )}

        <button className="btn-primary !py-5 !text-xl" onClick={confirm}>
          <CheckCircle2 size={24} /> {t('confirm')}
        </button>
      </div>

      <NewCustomerSheet
        open={newOpen}
        onClose={() => setNewOpen(false)}
        onSave={(c) => {
          addCustomer(c)
          setCustomerId(c.id)
          setNewOpen(false)
          showToast(t('customerAdded'))
        }}
      />
    </div>
  )
}

export function NewCustomerSheet({ open, onClose, onSave }) {
  const { t } = useApp()
  const [n, setN] = useState('')
  const [phone, setPhone] = useState('')
  return (
    <Sheet open={open} onClose={onClose} title={t('newCustomer').replace('+ ', '')}>
      <div className="space-y-3">
        <input className="input" value={n} onChange={(e) => setN(e.target.value)} placeholder={t('customerName')} />
        <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t('phone')} inputMode="tel" />
        <button
          className="btn-primary"
          disabled={!n.trim()}
          onClick={() => {
            onSave({ id: `c-${Date.now()}`, bn: n.trim(), en: n.trim(), phone, due: 0, days: 0, history: [] })
            setN('')
            setPhone('')
          }}
        >
          {t('save')}
        </button>
      </div>
    </Sheet>
  )
}

function SaleDone({ done, onMemo, memoOpen, closeMemo }) {
  const { t, name, taka, qty, shop } = useApp()
  const navigate = useNavigate()
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <span className="flex h-24 w-24 items-center justify-center rounded-full bg-ok-light">
        <CheckCircle2 size={60} className="text-ok" />
      </span>
      <h2 className="mt-4 text-3xl font-bold">{t('saleDone')}</h2>
      <p className="mt-2 text-lg text-ink-soft">
        {done.mode === 'cash' ? t('saleDoneCash', taka(done.total)) : t('saleDoneBaki', taka(done.total), name(done.customer))}
      </p>
      <div className="mt-8 w-full space-y-3">
        <button className="btn-primary" onClick={() => navigate('/')}>
          {t('newSale')}
        </button>
        <button onClick={onMemo} className="flex w-full items-center justify-center gap-2 py-3 text-lg font-semibold text-sage-dark">
          <Printer size={22} /> {t('printMemo')}
        </button>
      </div>

      <Sheet open={memoOpen} onClose={closeMemo} title={t('memo')}>
        <div className="rounded-2xl border-2 border-dashed border-sage p-4 text-left font-mono text-[15px]">
          <p className="text-center font-sans text-lg font-bold">{shop?.shopName || t('memoShop')}</p>
          <p className="mb-3 text-center font-sans text-sm text-ink-soft">{new Date().toLocaleDateString('en-GB')}</p>
          {done.items.map((i) => (
            <div key={i.product.id} className="flex justify-between gap-2 font-sans">
              <span>
                {name(i.product)} × {qty(i.product, i.qty)}
              </span>
              <span>{taka(i.total)}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t border-sage pt-2 font-sans text-lg font-bold">
            <span>{t('total')}</span>
            <span>{taka(done.total)}</span>
          </div>
          <p className="mt-3 text-center font-sans text-sm text-ink-soft">{t('thanks')}</p>
        </div>
        <button className="btn-primary mt-4" onClick={() => window.print()}>
          <Printer size={22} /> {t('printMemo')}
        </button>
      </Sheet>
    </div>
  )
}
