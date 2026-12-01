import { useState } from 'react'
import { Flame, Store, TrendingUp, Plus, Check } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { trending } from '../data/trending'
import { PageTitle, SampleTag, Segmented } from '../components/ui'

export default function TrendingPage() {
  const { t, name, num, taka, orderExtras, toggleOrderExtra } = useApp()
  const [when, setWhen] = useState('week')
  const [where, setWhere] = useState('nearby')
  const list = trending[where][when]

  return (
    <div className="pb-6">
      <PageTitle right={<SampleTag />}>
        <span className="flex items-center gap-2">
          <Flame className="text-warn" size={26} /> {t('trendingTitle')}
        </span>
      </PageTitle>

      <div className="grid grid-cols-2 gap-2 px-4">
        <Segmented items={[{ id: 'today', label: t('todayChip') }, { id: 'week', label: t('weekChip') }]} value={when} onChange={setWhen} />
        <Segmented items={[{ id: 'nearby', label: t('nearby') }, { id: 'all', label: t('allAreas') }]} value={where} onChange={setWhere} />
      </div>

      <ol className="space-y-3 px-4 pt-4">
        {list.map((item, i) => {
          const added = orderExtras.some((x) => x.id === item.id)
          return (
            <li key={item.id} className={`card relative flex gap-3 p-3 ${i === 0 ? 'ring-2 ring-warn' : ''}`}>
              <span className={`w-9 shrink-0 pt-1 text-center text-2xl font-bold ${i < 3 ? 'text-warn' : 'text-ink-soft'}`}>#{num(i + 1)}</span>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cream text-4xl">{item.emoji}</span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[17px] font-bold leading-tight">
                  {item.hot && <Flame size={18} className="shrink-0 fill-warn text-warn" />}
                  <span className="truncate">{name(item)}</span>
                </p>
                <p className="flex items-center gap-1 text-[15px] font-bold text-ok">
                  <TrendingUp size={16} /> {when === 'week' ? t('growthWeek', num(item.growth)) : t('growthToday', num(item.growth))}
                </p>
                <p className="flex items-center gap-1 text-[13px] text-ink-soft">
                  <Store size={14} /> {t('soldInShops', num(item.shops))} · {taka(item.price)}
                  {item.perKg ? t('perKg') : ''}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[12px] font-bold ${
                      item.inShop ? 'border-ok bg-ok-light text-ok' : 'border-alert bg-alert-light text-alert'
                    }`}
                  >
                    {item.inShop ? t('inYourShop') : t('notInYourShop')}
                  </span>
                  <button
                    onClick={() => toggleOrderExtra(item)}
                    className={`flex items-center gap-1 rounded-xl px-3 py-1.5 text-[14px] font-bold ${added ? 'bg-ok text-white' : 'bg-mustard'}`}
                  >
                    {added ? <Check size={16} /> : <Plus size={16} />}
                    {added ? t('added') : t('addToList')}
                  </button>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      <p className="px-6 pt-4 text-center text-sm text-ink-soft">{t('trendingNote')}</p>
    </div>
  )
}
