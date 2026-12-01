import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Pencil, Plus } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { Chips, PageTitle, SearchBar, Sheet, StockBadge, ProductIcon } from '../components/ui'

export default function ProductsPage() {
  const { t, name, num, taka, unitName, products, categories, addCategory, showToast } = useApp()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [catOpen, setCatOpen] = useState(false)
  const [catName, setCatName] = useState('')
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
                  <button onClick={() => showToast(t('comingSoon'))} className="rounded-full p-2 text-ink-soft active:bg-cream" aria-label="Edit">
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
