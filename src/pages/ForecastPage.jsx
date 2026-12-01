import { useMemo, useState } from 'react'
import {
  Area, Bar, BarChart, Cell, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import { Sparkles, TrendingUp, PackageX, Target, Share2, CalendarHeart, Flame } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { dailySales, eidInDays, weekdaySales, productForecast, forecastAccuracy } from '../data/forecast'
import { Card, PageTitle, ProductIcon, SampleTag, Segmented } from '../components/ui'

// Colours shared by the charts (same as tailwind.config.js)
const C = { ink: '#4E4744', sage: '#ABAA7A', sageLight: '#D9D8BC', mustard: '#F0C46A', alert: '#D64545', ok: '#4E9A5E', warn: '#F08A24' }

export default function ForecastPage() {
  const { t, name, num, taka, qty, productById, orderExtras, showToast, lang } = useApp()
  const [period, setPeriod] = useState(7)

  const compact = (v) => (lang === 'bn' ? `${num(Math.round(v / 100) / 10)}হা` : `${Math.round(v / 100) / 10}k`)

  // ---- forecast numbers (all from sample data) ----
  const futureDays = dailySales.filter((d) => d.day > 0)
  // The chart always shows the next 14 days so the Eid rise is visible; the period changes the numbers below.
  const chartData = dailySales.filter((d) => d.day > -21)
  const nextSales = useMemo(() => {
    const days = futureDays.slice(0, Math.min(period, 14))
    const sum = days.reduce((s, d) => s + d.forecast, 0)
    return period > 14 ? (sum / days.length) * period : sum
  }, [period, futureDays])

  const rows = useMemo(
    () =>
      productForecast
        .map((f) => {
          const p = productById(f.id)
          if (!p) return null
          const demand = Math.round(f.demand7 * (period / 7))
          const buy = Math.max(0, Math.ceil(demand - p.stock))
          const cover = demand ? p.stock / demand : 9
          const level = buy === 0 ? 'ok' : cover < 0.35 ? 'low' : 'mid'
          return { p, f, demand, buy, level }
        })
        .filter(Boolean),
    [period, productById],
  )
  const toBuy = rows.filter((r) => r.buy > 0).sort((a, b) => a.p.stock / a.demand - b.p.stock / b.demand)
  const enough = rows.filter((r) => r.buy === 0 && r.p.stock <= r.demand * 2.5)
  const overstock = rows.filter((r) => r.buy === 0 && r.p.stock > r.demand * 2.5)
  const stuckValue = overstock.reduce((s, r) => s + (r.p.stock - r.demand) * r.p.price, 0)
  const estCost = toBuy.reduce((s, r) => s + r.buy * r.p.price * 0.88, 0)

  const busiest = weekdaySales.reduce((a, b) => (b.value > a.value ? b : a))
  const barData = rows
    .filter((r) => r.level !== 'ok' || r.p.id === 'lentil')
    .slice(0, 6)
    .map((r) => ({ label: name(r.p), demand: r.demand, stock: r.p.stock }))

  const share = async () => {
    const lines = [
      `${t('listHeader')} (${t('days', num(period))})`,
      ...toBuy.map((r) => `• ${name(r.p)} — ${qty(r.p, r.buy)}`),
      ...orderExtras.map((x) => `• ${name(x)} (${t('addedFromTrending')})`),
      `${t('estCost')}: ${taka(estCost)}`,
    ]
    const text = lines.join('\n')
    try {
      if (navigator.share) await navigator.share({ text })
      else {
        await navigator.clipboard.writeText(text)
        showToast(t('copied'))
      }
    } catch {
      showToast(t('copied'))
    }
  }

  return (
    <div className="pb-6">
      <PageTitle
        right={
          <span className="flex items-center gap-1 rounded-full border-2 border-warn px-2.5 py-0.5 text-sm font-bold text-warn">
            <Sparkles size={14} /> AI
          </span>
        }
      >
        {t('forecastTitle')}
      </PageTitle>

      <div className="space-y-4 px-4">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <Segmented
              items={[7, 15, 30].map((d) => ({ id: d, label: t('days', num(d)) }))}
              value={period}
              onChange={setPeriod}
            />
          </div>
          <SampleTag />
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-2">
          <Stat icon={TrendingUp} color="text-warn" bg="bg-warn-light" label={t('sellNext', num(period))} value={taka(nextSales)} />
          <Stat icon={PackageX} color="text-alert" bg="bg-alert-light" label={t('stuckOverstock')} value={taka(stuckValue)} />
          <Stat icon={Target} color="text-ok" bg="bg-ok-light" label={t('accuracy')} value={`${num(forecastAccuracy)}%`} />
        </div>

        {/* Past vs forecast */}
        <Card>
          <h3 className="text-lg font-bold">{t('salesPastFuture')}</h3>
          <div className="-ml-3 mt-2 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 18, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid stroke={C.sageLight} strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="day"
                  type="number"
                  domain={['dataMin', 'dataMax']}
                  ticks={[-20, -10, 0, 14]}
                  tickFormatter={(d) => (d === 0 ? t('today') : d < 0 ? t('daysAgo', num(-d)) : t('daysLater', num(d)))}
                  tick={{ fontSize: 11, fill: C.ink }}
                  tickLine={false}
                  axisLine={{ stroke: C.sageLight }}
                />
                <YAxis tickFormatter={compact} tick={{ fontSize: 11, fill: C.ink }} width={40} tickLine={false} axisLine={false} />
                <Tooltip
                  formatter={(v, k) => (Array.isArray(v) ? [`${taka(v[0])} – ${taka(v[1])}`, '±'] : [taka(v), k === 'actual' ? t('actualSales') : t('forecastLine')])}
                  labelFormatter={(d) => (d === 0 ? t('today') : d < 0 ? t('daysAgo', num(-d)) : t('daysLater', num(d)))}
                />
                <Area dataKey="band" stroke="none" fill={C.warn} fillOpacity={0.18} isAnimationActive={false} legendType="none" />
                <Line dataKey="actual" stroke={C.ink} strokeWidth={2.5} dot={false} isAnimationActive={false} />
                <Line dataKey="forecast" stroke={C.warn} strokeWidth={2.5} strokeDasharray="6 4" dot={false} isAnimationActive={false} />
                <ReferenceLine x={0} stroke={C.ink} strokeDasharray="2 3" label={{ value: t('today'), position: 'top', fontSize: 12, fill: C.ink }} />
                {eidInDays <= 14 && (
                  <ReferenceLine x={eidInDays} stroke={C.ok} strokeWidth={2} label={{ value: `🌙 ${t('eid')}`, position: 'top', fontSize: 12, fill: C.ok, fontWeight: 700 }} />
                )}
                <Legend
                  verticalAlign="bottom"
                  iconType="plainline"
                  formatter={(k) => <span className="text-xs text-ink">{k === 'actual' ? t('actualSales') : t('forecastLine')}</span>}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 flex items-center gap-2 rounded-xl bg-ok-light px-3 py-2 font-semibold text-ok">
            <CalendarHeart size={20} /> {t('eidNote')}
          </p>
        </Card>

        {/* Weekday */}
        <Card>
          <h3 className="text-lg font-bold">{t('busiestDay')}</h3>
          <div className="-ml-3 mt-2 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekdaySales} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                <XAxis dataKey={lang} tick={{ fontSize: 12, fill: C.ink }} tickLine={false} axisLine={false} />
                <YAxis tickFormatter={compact} tick={{ fontSize: 11, fill: C.ink }} width={40} tickLine={false} axisLine={false} />
                <Tooltip formatter={(v) => [taka(v), '']} cursor={{ fill: C.sageLight, opacity: 0.4 }} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                  {weekdaySales.map((d) => (
                    <Cell key={d.en} fill={d === busiest ? C.mustard : C.sage} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-1 font-semibold text-ink-soft">{t('busiestNote', lang === 'bn' ? busiest.fullBn : busiest.fullEn)}</p>
        </Card>

        {/* Demand vs stock */}
        <Card>
          <h3 className="text-lg font-bold">{t('demandVsStock')}</h3>
          <div className="mt-2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 12, bottom: 0, left: 0 }} barGap={2}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="label" width={92} tick={{ fontSize: 12, fill: C.ink }} tickLine={false} axisLine={false} />
                <Tooltip formatter={(v, k) => [num(v), k === 'demand' ? t('demandLabel', num(period)) : t('stockLabel')]} cursor={{ fill: C.sageLight, opacity: 0.4 }} />
                <Bar dataKey="demand" fill={C.warn} radius={[0, 6, 6, 0]} barSize={10} isAnimationActive={false} />
                <Bar dataKey="stock" fill={C.sage} radius={[0, 6, 6, 0]} barSize={10} isAnimationActive={false} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  formatter={(k) => <span className="text-xs text-ink">{k === 'demand' ? t('demandLabel', num(period)) : t('stockLabel')}</span>}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* What to buy */}
        <section>
          <h3 className="mb-2 text-xl font-bold">{t('whatToBuy')}</h3>
          <ul className="space-y-2">
            {[...toBuy, ...enough].map((r) => (
              <BuyRow key={r.p.id} r={r} />
            ))}
          </ul>
        </section>

        {orderExtras.length > 0 && (
          <Card className="!bg-warn-light">
            <h3 className="mb-2 flex items-center gap-2 font-bold text-warn">
              <Flame size={18} /> {t('addedFromTrending')}
            </h3>
            <ul className="space-y-1">
              {orderExtras.map((x) => (
                <li key={x.id} className="flex items-center gap-2 font-semibold">
                  <span className="text-2xl">{x.emoji}</span> {name(x)}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Overstock */}
        {overstock.length > 0 && (
          <Card className="border-2 border-alert/30 !bg-alert-light">
            <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-alert">
              <PackageX size={22} /> {t('overstockTitle')}
            </h3>
            <ul className="space-y-2">
              {overstock.map((r) => (
                <li key={r.p.id} className="flex items-center gap-3">
                  <ProductIcon product={r.p} size="sm" />
                  <div className="flex-1">
                    <p className="font-semibold">{name(r.p)}</p>
                    <p className="text-sm text-ink-soft">
                      {t('stock')}: {qty(r.p, r.p.stock)} · {t('demandShort')}: {qty(r.p, r.demand)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-lg font-bold text-alert">{t('stuck', taka(stuckValue))}</p>
          </Card>
        )}

        <div className="flex items-center justify-between rounded-2xl bg-cream-dark px-4 py-3">
          <span className="font-semibold">{t('estCost')}</span>
          <span className="text-2xl font-bold">{taka(estCost)}</span>
        </div>
        <button className="btn-primary" onClick={share}>
          <Share2 size={22} /> {t('shareList')}
        </button>
      </div>
    </div>
  )
}

function Stat({ icon: Icon, color, bg, label, value }) {
  return (
    <div className={`flex flex-col rounded-2xl p-3 ${bg}`}>
      <Icon size={20} className={color} />
      <span className="mt-1 min-h-[2.5em] text-[12px] font-semibold leading-tight text-ink">{label}</span>
      <span className={`text-lg font-bold leading-tight ${color}`}>{value}</span>
    </div>
  )
}

const dot = { low: 'bg-alert', mid: 'bg-warn', ok: 'bg-ok' }

function BuyRow({ r }) {
  const { t, name, qty, lang } = useApp()
  return (
    <li className="card flex items-center gap-3 p-3">
      <ProductIcon product={r.p} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 font-semibold">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot[r.level]}`} />
          <span className="truncate">{name(r.p)}</span>
        </p>
        <p className="text-[13px] text-ink-soft">
          {t('stock')}: <b className="text-ink">{qty(r.p, r.p.stock)}</b> · {t('demandShort')}: <b className="text-ink">{qty(r.p, r.demand)}</b>
        </p>
        <p className="text-[13px] font-semibold text-ink">{lang === 'bn' ? r.f.reasonBn : r.f.reasonEn}</p>
      </div>
      {r.buy > 0 ? (
        <span className={`shrink-0 rounded-xl px-3 py-2 text-center text-[15px] font-bold ${r.level === 'low' ? 'bg-alert text-white' : 'bg-mustard'}`}>
          {t('buy', qty(r.p, r.buy))}
        </span>
      ) : (
        <span className="shrink-0 rounded-xl bg-ok-light px-3 py-2 text-[13px] font-bold text-ok">{t('noNeed')}</span>
      )}
    </li>
  )
}
