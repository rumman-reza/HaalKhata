import { ArrowLeft, Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp, stockLevel } from '../store/AppContext'

export function PageTitle({ children, back, right }) {
  const navigate = useNavigate()
  return (
    <div className="flex items-center gap-2 px-4 pb-2 pt-4">
      {back && (
        <button onClick={() => navigate(-1)} className="-ml-1 rounded-full p-1.5 active:bg-cream-dark" aria-label="Back">
          <ArrowLeft size={26} />
        </button>
      )}
      <h2 className="flex-1 text-[24px] font-bold leading-tight">{children}</h2>
      {right}
    </div>
  )
}

export function SearchBar({ value, onChange, placeholder }) {
  return (
    <label className="flex items-center gap-2 rounded-2xl border-2 border-sage-light bg-cream-light px-4 py-2.5">
      <Search size={22} className="text-ink-soft" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-lg outline-none placeholder:text-ink-soft/70"
      />
      {value && (
        <button onClick={() => onChange('')} aria-label="Clear">
          <X size={20} className="text-ink-soft" />
        </button>
      )}
    </label>
  )
}

export function Chips({ items, value, onChange }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
      {items.map((it) => (
        <button key={it.id} onClick={() => onChange(it.id)} className={`chip ${value === it.id ? 'chip-on' : 'chip-off'}`}>
          {it.label}
        </button>
      ))}
    </div>
  )
}

export function Segmented({ items, value, onChange }) {
  return (
    <div className="flex rounded-full border-2 border-sage-light bg-cream-light p-1">
      {items.map((it) => (
        <button
          key={it.id}
          onClick={() => onChange(it.id)}
          className={`flex-1 rounded-full px-3 py-1.5 text-[15px] font-semibold ${value === it.id ? 'bg-mustard text-ink' : 'text-ink-soft'}`}
        >
          {it.label}
        </button>
      ))}
    </div>
  )
}

const levelClass = {
  low: 'bg-alert-light text-alert',
  mid: 'bg-warn-light text-warn',
  ok: 'bg-ok-light text-ok',
}

export function StockBadge({ product, className = '' }) {
  const { t, qty } = useApp()
  const level = stockLevel(product)
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[13px] font-bold ${levelClass[level]} ${className}`}>
      {product.stock === 0 ? t('outOfStock') : `${t('stock')}: ${qty(product, product.stock)}`}
    </span>
  )
}

export function ProductIcon({ product, size = 'md' }) {
  const box = { sm: 'h-12 w-12 text-2xl', md: 'h-14 w-14 text-3xl', lg: 'h-20 w-20 text-5xl' }[size]
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-2xl bg-cream ${box}`}>
      {product.emoji ?? '📦'}
    </span>
  )
}

export function Sheet({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
      <div className="animate-slide-up relative w-full max-w-[430px] rounded-t-3xl bg-cream-light p-5 pb-8 shadow-2xl">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-sage-light" />
        {title && <h3 className="mb-4 text-center text-xl font-bold">{title}</h3>}
        {children}
      </div>
    </div>
  )
}

export function SampleTag() {
  const { t } = useApp()
  return (
    <span className="rounded-full border border-ink-soft/40 px-2 py-0.5 text-xs font-semibold text-ink-soft">{t('sampleData')}</span>
  )
}

export function Card({ className = '', children }) {
  return <section className={`card p-4 ${className}`}>{children}</section>
}

export function LangToggle() {
  const { lang, setLang } = useApp()
  return (
    <button
      onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
      className="flex items-center rounded-full bg-cream p-1 text-sm font-bold"
      aria-label="Switch language"
    >
      <span className={`rounded-full px-3 py-1 ${lang === 'bn' ? 'bg-sage text-white' : 'text-ink'}`}>বাং</span>
      <span className={`rounded-full px-3 py-1 ${lang === 'en' ? 'bg-sage text-white' : 'text-ink'}`}>EN</span>
    </button>
  )
}
