import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, ScanBarcode, Minus, Plus, Save, CalendarDays } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { units } from '../data/products'
import { PageTitle } from '../components/ui'

const emojiChoices = ['📦', '🍚', '🫘', '🛢️', '🧂', '🍪', '🍜', '🍵', '🥛', '🧼', '🧴', '🥚', '🌶️', '🧅']

export default function AddProductPage() {
  const { t, name, num, categories, addProduct, showToast, lang } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    cat: categories[1]?.id ?? 'grain',
    price: '',
    cost: '',
    unit: 'kg',
    stock: 0,
    lowAt: 5,
    expiry: '',
    emoji: '📦',
  })
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const save = () => {
    if (!form.name.trim() || !Number(form.price)) return showToast(t('nameRequired'))
    addProduct({
      id: `p-${Date.now()}`,
      cat: form.cat,
      bn: form.name.trim(),
      en: form.name.trim(),
      price: Number(form.price),
      cost: Number(form.cost) || undefined,
      unit: form.unit,
      stock: Number(form.stock),
      lowAt: Number(form.lowAt),
      emoji: form.emoji,
      loose: form.unit === 'kg' || form.unit === 'ltr',
      expiry: form.expiry || undefined,
    })
    showToast(t('saved'))
    navigate('/products')
  }

  return (
    <div className="pb-8">
      <PageTitle back>{t('addProductTitle')}</PageTitle>
      <div className="space-y-4 px-4">
        <div className="flex gap-3">
          <button
            onClick={() => showToast(t('comingSoon'))}
            className="flex h-32 w-32 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-sage bg-cream-light text-sage-dark"
          >
            <span className="text-5xl">{form.emoji}</span>
            <span className="flex items-center gap-1 text-sm font-semibold">
              <Camera size={16} /> {t('takePhoto')}
            </span>
          </button>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <button
              onClick={() => showToast(t('comingSoon'))}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-sage px-2 text-[17px] font-bold text-white"
            >
              <ScanBarcode size={24} /> {t('scanBarcode')}
            </button>
            <div className="no-scrollbar flex gap-1 overflow-x-auto">
              {emojiChoices.map((e) => (
                <button
                  key={e}
                  onClick={() => set('emoji', e)}
                  className={`shrink-0 rounded-lg p-1 text-2xl ${form.emoji === e ? 'bg-mustard' : 'bg-cream-light'}`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Field label={t('productName')}>
          <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder={t('productNamePh')} />
        </Field>

        <Field label={t('category')}>
          <select className="input" value={form.cat} onChange={(e) => set('cat', e.target.value)}>
            {categories
              .filter((c) => c.id !== 'all')
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {name(c)}
                </option>
              ))}
          </select>
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label={t('sellPrice')}>
            <input className="input" type="number" inputMode="numeric" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="১২০" />
          </Field>
          <Field label={t('buyPrice')}>
            <input className="input" type="number" inputMode="numeric" value={form.cost} onChange={(e) => set('cost', e.target.value)} placeholder="১০৫" />
          </Field>
        </div>

        <Field label={t('unit')}>
          <div className="grid grid-cols-4 gap-2">
            {Object.entries(units).map(([id, u]) => (
              <button
                key={id}
                onClick={() => set('unit', id)}
                className={`rounded-xl border-2 py-2.5 text-[16px] font-semibold ${form.unit === id ? 'border-sage bg-sage text-white' : 'border-sage-light bg-cream-light'}`}
              >
                {u[lang]}
              </button>
            ))}
          </div>
        </Field>

        <Field label={t('currentStock')}>
          <Stepper value={form.stock} onChange={(v) => set('stock', v)} num={num} />
        </Field>

        <Field label={t('lowAlert')} hint={t('lowAlertHint')}>
          <Stepper value={form.lowAt} onChange={(v) => set('lowAt', v)} num={num} />
        </Field>

        <Field label={t('expiry')}>
          <label className="input flex items-center gap-2">
            <CalendarDays size={22} className="text-ink-soft" />
            <input type="date" className="flex-1 bg-transparent outline-none" value={form.expiry} onChange={(e) => set('expiry', e.target.value)} />
          </label>
        </Field>

        <button className="btn-primary !py-5 !text-xl" onClick={save}>
          <Save size={24} /> {t('saveProduct')}
        </button>
      </div>
    </div>
  )
}

function Field({ label, hint, children }) {
  return (
    <div>
      <p className="mb-1.5 text-[16px] font-bold">
        {label} {hint && <span className="text-sm font-normal text-ink-soft">· {hint}</span>}
      </p>
      {children}
    </div>
  )
}

function Stepper({ value, onChange, num }) {
  return (
    <div className="flex items-center gap-3">
      <button onClick={() => onChange(Math.max(0, value - 1))} className="rounded-xl border-2 border-sage-light bg-cream-light p-3" aria-label="Less">
        <Minus size={22} />
      </button>
      <span className="min-w-16 text-center text-2xl font-bold">{num(value)}</span>
      <button onClick={() => onChange(value + 1)} className="rounded-xl bg-mustard p-3" aria-label="More">
        <Plus size={22} />
      </button>
    </div>
  )
}
