import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Banknote, CalendarSearch, TrendingUp } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { Card, PageTitle, SampleTag, Sheet } from '../components/ui'

// Local calendar day as YYYY-MM-DD (also the format of <input type="date">).
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const parseDay = (k) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(k ?? '')
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null
}

function Row({ label, value, bold, tone, hint, sign }) {
  const color = { ok: 'text-ok', warn: 'text-warn', alert: 'text-alert' }[tone] ?? ''
  return (
    <div className={`flex items-baseline justify-between gap-3 py-1.5 ${bold ? 'text-lg font-bold' : 'text-[16px]'} ${color}`}>
      <span>
        {sign && <span className="mr-1 text-ink-soft">{sign}</span>}
        {label}
        {hint && <span className="block text-xs font-normal text-ink-soft">{hint}</span>}
      </span>
      <span className="shrink-0 font-bold">{value}</span>
    </div>
  )
}

export default function TodayPage() {
  const { t, name, num, taka, qty, productById, sales, payments, shopTitle, locale } = useApp()
  const [params, setParams] = useSearchParams()
  const [pickerOpen, setPickerOpen] = useState(false)
  const todayKey = dayKey(new Date())
  const picked = parseDay(params.get('date'))
  const now = picked ?? new Date()
  const key = dayKey(now)
  const isToday = key === todayKey
  const [draft, setDraft] = useState(key)

  const d = useMemo(() => {
    const todays = sales.filter((s) => dayKey(new Date(s.at)) === key).sort((a, b) => a.at - b.at)
    const collected = payments.filter((p) => dayKey(new Date(p.at)) === key).reduce((s, p) => s + p.amount, 0)

    const byItem = {}
    let revenue = 0
    let cost = 0
    for (const sale of todays) {
      for (const l of sale.items) {
        const row = (byItem[l.id] ??= { id: l.id, qty: 0, amount: 0 })
        row.qty += l.qty
        row.amount += l.price * l.qty
        revenue += l.price * l.qty
        cost += l.cost * l.qty
      }
    }
    const items = Object.values(byItem).sort((a, b) => b.amount - a.amount)
    const cashSales = todays.filter((s) => s.mode === 'cash').reduce((s, x) => s + x.total, 0)
    const bakiGiven = todays.filter((s) => s.mode === 'baki').reduce((s, x) => s + x.total, 0)
    // Round once here so the shown numbers always add up (sales − cost = profit).
    revenue = Math.round(revenue)
    cost = Math.round(cost)
    const profit = revenue - cost
    return {
      todays,
      items,
      revenue,
      cost,
      profit,
      margin: revenue ? (profit / revenue) * 100 : 0,
      cashSales,
      bakiGiven,
      collected,
      cashInHand: cashSales + collected,
      avg: todays.length ? revenue / todays.length : 0,
      top: items[0],
      hasSample: todays.some((s) => s.sample),
    }
  }, [sales, payments, key])

  const firstDay = useMemo(() => (sales.length ? dayKey(new Date(Math.min(...sales.map((x) => x.at)))) : todayKey), [sales, todayKey])
  const showDay = (k) => {
    if (!k) return
    setParams(k === todayKey ? {} : { date: k })
    setPickerOpen(false)
  }

  const longDate = now.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const time = (ms) => new Date(ms).toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' })

  return (
    <div className="pb-28">
      <PageTitle
        back
        right={
          <button
            onClick={() => {
              setDraft(key)
              setPickerOpen(true)
            }}
            className="flex items-center gap-1.5 rounded-full border-2 border-sage px-3 py-1.5 text-[15px] font-bold active:bg-cream-dark"
          >
            <CalendarSearch size={18} /> {t('pastSummary')}
          </button>
        }
      >
        {isToday ? t('todayTitle') : t('pastDayTitle')}
      </PageTitle>
      <div className="space-y-4 px-4">
        <div className="-mt-1 flex items-center justify-between gap-2">
          <p className="text-[15px] font-semibold text-ink-soft">{longDate}</p>
          {d.hasSample && <SampleTag />}
        </div>

        {d.todays.length === 0 ? (
          <Card className="py-10 text-center">
            <p className="text-lg font-bold text-ink-soft">{isToday ? t('noSalesToday') : t('noDataDay')}</p>
            {!isToday && key < firstDay && (
              <p className="mt-1 text-sm text-ink-soft">{t('noDataHint', parseDay(firstDay).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }))}</p>
            )}
          </Card>
        ) : (
          <>
            {/* headline numbers */}
            <section className="rounded-2xl bg-sage p-4 text-white shadow-card">
              <p className="text-[15px] font-semibold opacity-90">{t('totalSales')}</p>
              <p className="text-[44px] font-bold leading-tight">{taka(d.revenue)}</p>
              <p className="text-[15px] font-semibold opacity-90">{t('salesCount')}: {num(d.todays.length)}</p>
            </section>

            <div className="grid grid-cols-2 gap-3">
              <section className="rounded-2xl bg-ok-light p-3.5">
                <p className="flex items-center gap-1.5 text-[15px] font-semibold text-ok">
                  <TrendingUp size={20} /> {t('profit')}
                </p>
                <p className="mt-1 text-[28px] font-bold leading-tight text-ok">{taka(d.profit)}</p>
                <p className="text-sm font-semibold text-ok">{num(Math.round(d.margin * 10) / 10)}%</p>
              </section>
              <section className="rounded-2xl bg-mustard-light p-3.5">
                <p className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
                  <Banknote size={20} /> {t('cashInHand')}
                </p>
                <p className="mt-1 text-[28px] font-bold leading-tight">{taka(d.cashInHand)}</p>
                <p className="text-xs font-semibold text-ink-soft">{t('cashInHandHint')}</p>
              </section>
            </div>

            {/* memo-style list of everything sold today */}
            <section>
              <h3 className="mb-2 text-lg font-bold text-sage-dark">{isToday ? t('soldItemsTitle') : t('soldItemsTitleDay')}</h3>
              <div className="rounded-2xl border-2 border-dashed border-sage bg-cream-light p-4 text-[15px]">
                <p className="text-center text-lg font-bold">{shopTitle}</p>
                <p className="mb-3 text-center text-sm text-ink-soft">{now.toLocaleDateString('en-GB')}</p>
                {d.items.map((i) => {
                  const p = productById(i.id)
                  return (
                    <div key={i.id} className="flex justify-between gap-2 py-0.5">
                      <span>
                        {name(p)} × {qty(p, Math.round(i.qty * 100) / 100)}
                      </span>
                      <span>{taka(i.amount)}</span>
                    </div>
                  )
                })}
                <div className="mt-2 flex justify-between border-t border-sage pt-2 text-lg font-bold">
                  <span>{t('total')}</span>
                  <span>{taka(d.revenue)}</span>
                </div>
              </div>
            </section>

            {/* each memo of the day */}
            <section>
              <h3 className="mb-2 text-lg font-bold text-sage-dark">
                {isToday ? t('salesListTitle') : t('salesListTitleDay')} <span className="text-sm font-semibold text-ink-soft">({num(d.todays.length)})</span>
              </h3>
              <ul className="card divide-y divide-sage-light/60">
                {[...d.todays].reverse().map((s) => (
                  <li key={s.id} className="flex items-center gap-3 p-3">
                    <span className="w-[72px] shrink-0 text-sm font-semibold text-ink-soft">{time(s.at)}</span>
                    <span className="min-w-0 flex-1 truncate text-[15px]">{s.items.map((l) => name(productById(l.id))).join(', ')}</span>
                    <span className="text-right">
                      <span className="block font-bold">{taka(s.total)}</span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${s.mode === 'cash' ? 'bg-ok-light text-ok' : 'bg-warn-light text-warn'}`}>
                        {s.mode === 'cash' ? t('cash') : t('baki')}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* calculations */}
            <Card>
              <h3 className="mb-1 text-lg font-bold">{t('calcTitle')}</h3>
              <Row label={t('totalSales')} value={taka(d.revenue)} />
              <Row label={t('costOfGoods')} value={taka(d.cost)} sign="−" />
              <div className="my-1 border-t border-sage-light" />
              <Row label={t('profit')} value={taka(d.profit)} bold tone="ok" sign="=" />
              <Row label={t('profitMargin')} value={`${num(Math.round(d.margin * 10) / 10)}%`} />
              <p className="text-xs text-ink-soft">{t('profitNote')}</p>

              <div className="my-3 border-t border-dashed border-sage" />
              <Row label={t('cashSales')} value={taka(d.cashSales)} />
              <Row label={t('bakiGiven')} value={taka(d.bakiGiven)} tone="warn" />
              {d.collected > 0 && <Row label={t('bakiCollected')} value={taka(d.collected)} />}
              <Row label={t('cashInHand')} value={taka(d.cashInHand)} bold hint={t('cashInHandHint')} />

              <div className="my-3 border-t border-dashed border-sage" />
              <Row label={t('salesCount')} value={num(d.todays.length)} />
              <Row label={t('avgSale')} value={taka(d.avg)} />
              {d.top && <Row label={t('topItem')} value={name(productById(d.top.id))} />}
            </Card>
          </>
        )}
      </div>

      <Sheet open={pickerOpen} onClose={() => setPickerOpen(false)} title={t('pickDate')}>
        <input type="date" className="input" value={draft} max={todayKey} onChange={(e) => setDraft(e.target.value)} />
        <button
          className="mt-3 w-full rounded-2xl border-2 border-sage py-3 text-lg font-bold active:bg-cream-dark"
          onClick={() => showDay(dayKey(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 1)))}
        >
          {t('yesterday')}
        </button>
        <button className="btn-primary mt-3" disabled={!draft} onClick={() => showDay(draft)}>
          {t('showSummary')}
        </button>
      </Sheet>
    </div>
  )
}
