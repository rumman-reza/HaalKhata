import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Users, UserPlus } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { SearchBar, Segmented } from '../components/ui'
import { NewCustomerSheet } from './CheckoutPage'

export const OVERDUE_DAYS = 30

export default function BakiPage() {
  const { t, name, num, digits, taka, customers, addCustomer, showToast } = useApp()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('amount')
  const [newOpen, setNewOpen] = useState(false)

  const withDue = customers.filter((c) => c.due > 0)
  const total = withDue.reduce((s, c) => s + c.due, 0)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return customers
      .filter((c) => !q || c.bn.includes(q) || c.en.toLowerCase().includes(q) || c.phone.includes(q))
      .sort((a, b) => (sort === 'amount' ? b.due - a.due : b.days - a.days))
  }, [customers, query, sort])

  return (
    <div className="pb-28">
      <div className="space-y-3 px-4 pt-4">
        <section className="flex items-center gap-4 rounded-3xl bg-sage p-5 text-white shadow-card">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-sage-dark">
            <Users size={32} />
          </span>
          <div>
            <p className="text-[15px] font-semibold opacity-90">{t('totalBaki')}</p>
            <p className="text-[34px] font-bold leading-none">{taka(total)}</p>
            <p className="mt-1 font-semibold">{t('customersCount', num(withDue.length))}</p>
          </div>
        </section>
        <SearchBar value={query} onChange={setQuery} placeholder={t('searchCustomer')} />
        <Segmented
          items={[
            { id: 'amount', label: t('sortAmount') },
            { id: 'old', label: t('sortOld') },
          ]}
          value={sort}
          onChange={setSort}
        />
      </div>

      <ul className="space-y-2 px-4 pt-3">
        {list.map((c) => {
          const overdue = c.due > 0 && c.days >= OVERDUE_DAYS
          return (
            <li key={c.id} className="card flex items-center gap-3 p-3">
              <Link to={`/baki/${c.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-bold ${
                    overdue ? 'bg-alert-light text-alert' : 'bg-sage-light text-ink'
                  }`}
                >
                  {name(c).charAt(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-[17px] font-bold ${overdue ? 'text-alert' : ''}`}>{name(c)}</span>
                  <span className="block text-[13px] text-ink-soft">{digits(c.phone)}</span>
                </span>
                <span className="text-right">
                  {c.due > 0 ? (
                    <>
                      <span className={`block text-lg font-bold ${overdue ? 'text-alert' : ''}`}>{taka(c.due)}</span>
                      <span className={`block text-[13px] ${overdue ? 'font-bold text-alert' : 'text-ink-soft'}`}>{t('daysCount', num(c.days))}</span>
                    </>
                  ) : (
                    <span className="rounded-full bg-ok-light px-2 py-0.5 text-sm font-bold text-ok">{t('noDue')}</span>
                  )}
                </span>
              </Link>
              <a
                href={`tel:${c.phone.replace(/-/g, '')}`}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${overdue ? 'bg-alert-light text-alert' : 'bg-sage-light text-ink'}`}
                aria-label={t('call')}
              >
                <Phone size={20} />
              </a>
            </li>
          )
        })}
      </ul>

      <div className="pointer-events-none fixed inset-x-0 bottom-[96px] z-20 mx-auto flex max-w-[430px] justify-end px-4">
        <button
          onClick={() => setNewOpen(true)}
          className="pointer-events-auto flex items-center gap-2 rounded-2xl bg-mustard px-5 py-4 text-lg font-bold shadow-xl"
        >
          <UserPlus size={22} /> {t('addCustomer').replace('+ ', '')}
        </button>
      </div>

      <NewCustomerSheet
        open={newOpen}
        onClose={() => setNewOpen(false)}
        onSave={(c) => {
          addCustomer(c)
          setNewOpen(false)
          showToast(t('customerAdded'))
        }}
      />
    </div>
  )
}
