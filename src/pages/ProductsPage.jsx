import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Minus, Pencil, Plus } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { Chips, PageTitle, SearchBar, Sheet, StockBadge, ProductIcon } from '../components/ui'

export default function ProductsPage() {
  const { t, name, num, taka, unitName, products, categories, addCategory, updateProduct, showToast } = useApp()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [catOpen, setCatOpen] = useState(false)
  const [catName, setCatName] = useState('')
  const [editing, setEditing] = useState(null)
  const navigate = useNavigate()

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return categories
      .filter((c) => c.id !== 'all' && (cat === 'all' || c.id === cat))
      .map((c) => ({
        cat: c,
        items: products.filter((p) => p.cat === c.id && (!q || p.bn.includes(q) || p.en.toLowerCase().includes(q))),
      }))
      .filter((g) => g.items.length > 0 || (cat === g.cat.id && !q))
  }, [categories, products, cat, query])

  const chipItems = [
    ...categories.map((c) => ({ id: c.id, label: name(c) })),
    { id: '__new', label: t('newCategory') },
  ]

  return (
    <div className="pb-28">
      <PageTitle right={<span className="text-base font-semibold text-ink-soft">{t('productCount', num(products.length))}</span>}>
        {t('myProducts')}
      </PageTitle>
      <div className="space-y-3 px-4">
        <SearchBar value={query} onChange={setQuery} placeholder={t('searchProducts')} />
        <Chips items={chipItems} value={cat} onChange={(id) => (id === '__new' ? setCatOpen(true) : setCat(id))} />
      </div>

      <div className="space-y-5 px-4 pt-4">
        {groups.map(({ cat: c, items }) => (
          <section key={c.id}>
            <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-sage-dark">
              {name(c)} <span className="text-sm font-semibold text-ink-soft">({num(items.length)})</span>
            </h3>
            <ul className="card divide-y divide-sage-light/60">
              {items.map((p) => (
                <li key={p.id} className="flex items-center gap-3 p-3">
                  <ProductIcon product={p} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[16px] font-semibold">{name(p)}</p>
                    <p className="text-sm text-ink-soft">
                      {taka(p.price)} / {unitName(p.unit)}
                    </p>
                  </div>
                  <StockBadge product={p} />
                  <button onClick={() => setEditing(p)} className="rounded-full p-2 text-ink-soft active:bg-cream" aria-label="Edit">
                    <Pencil size={18} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {groups.length === 0 && <p className="py-10 text-center text-ink-soft">{t('noProducts')}</p>}
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-[96px] z-20 mx-auto flex max-w-[430px] justify-end px-4">
        <button
          onClick={() => navigate('/products/new')}
          className="pointer-events-auto flex items-center gap-2 rounded-2xl bg-mustard px-5 py-4 text-lg font-bold shadow-xl active:bg-mustard-dark"
        >
          <Plus size={24} /> {t('newProduct').replace('+ ', '')}
        </button>
      </div>

      <EditProductSheet
        key={editing?.id ?? 'none'}
        product={editing}
        onClose={() => setEditing(null)}
        onSave={(id, patch) => {
          updateProduct(id, patch)
          setEditing(null)
          showToast(t('productUpdated'))
        }}
      />

      <Sheet open={catOpen} onClose={() => setCatOpen(false)} title={t('newCategory').replace('+ ', '')}>
        <input className="input" value={catName} onChange={(e) => setCatName(e.target.value)} placeholder={t('catName')} />
        <button
          className="btn-primary mt-3"
          disabled={!catName.trim()}
          onClick={() => {
            const id = `cat-${Date.now()}`
            addCategory({ id, bn: catName.trim(), en: catName.trim() })
            setCat(id)
            setCatName('')
            setCatOpen(false)
            showToast(t('catSaved'))
          }}
        >
          {t('save')}
        </button>
      </Sheet>
    </div>
  )
}

// Bangla digits typed on a Bangla keyboard become normal digits; one decimal point allowed.
const clean = (v) => {
  const latin = v.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d))
  const [a, ...rest] = latin.replace(/[^\d.]/g, '').split('.')
  return rest.length ? `${a}.${rest.join('').slice(0, 2)}` : a
}

function EditProductSheet({ product, onClose, onSave }) {
  const { t, name, unitName } = useApp()
  const [price, setPrice] = useState(String(product?.price ?? ''))
  const [stock, setStock] = useState(String(product?.stock ?? ''))
  const [error, setError] = useState('')
  if (!product) return null

  const bump = (d) => setStock(String(Math.max(0, (parseFloat(stock) || 0) + d)))
  const save = () => {
    const p = parseFloat(price)
    if (!(p > 0)) return setError(t('errPrice'))
    onSave(product.id, { price: p, stock: parseFloat(stock) || 0 })
  }

  return (
    <Sheet open onClose={onClose} title={t('editProduct')}>
      <div className="mb-4 flex items-center gap-3 rounded-2xl bg-cream p-3">
        <ProductIcon product={product} size="sm" />
        <p className="text-lg font-bold">{name(product)}</p>
      </div>

      <label className="mb-1.5 block text-[15px] font-semibold">
        {t('sellPrice')} / {unitName(product.unit)}
      </label>
      <input
        className={`input ${error ? '!border-alert' : ''}`}
        value={price}
        onChange={(e) => {
          setPrice(clean(e.target.value))
          setError('')
        }}
        inputMode="decimal"
      />
      {error && <p className="mt-1.5 text-sm font-semibold text-alert">{error}</p>}

      <label className="mb-1.5 mt-4 block text-[15px] font-semibold">{t('stockNow', unitName(product.unit))}</label>
      <div className="flex items-center gap-3">
        <button onClick={() => bump(-1)} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cream-dark active:bg-sage-light" aria-label="−">
          <Minus size={26} />
        </button>
        <input
          className="input text-center text-2xl font-bold"
          value={stock}
          onChange={(e) => setStock(clean(e.target.value))}
          inputMode="decimal"
        />
        <button onClick={() => bump(1)} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mustard active:bg-mustard-dark" aria-label="+">
          <Plus size={26} />
        </button>
      </div>

      <button className="btn-primary mt-6" onClick={save}>
        {t('save')}
      </button>
    </Sheet>
  )
}
