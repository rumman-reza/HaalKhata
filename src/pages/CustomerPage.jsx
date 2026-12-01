import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Phone, MessageSquare, HandCoins, ShoppingBasket, Banknote } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { PageTitle, Sheet } from '../components/ui'
import { OVERDUE_DAYS } from './BakiPage'

export default function CustomerPage() {
  const { id } = useParams()
  const { t, name, num, digits, taka, customers, receivePayment, showToast } = useApp()
  const c = customers.find((x) => x.id === id)
  const [payOpen, setPayOpen] = useState(false)
  const [amount, setAmount] = useState('')

  if (!c) return <PageTitle back>—</PageTitle>
  const overdue = c.due > 0 && c.days >= OVERDUE_DAYS
  const phone = c.phone.replace(/-/g, '')
  const sms = `sms:${phone}?body=${encodeURIComponent(t('remindText', name(c), taka(c.due)))}`

  const pay = () => {
    const a = Math.min(Number(amount), c.due)
    if (!a) return
    receivePayment(c.id, a)
    showToast(t('paymentSaved', taka(a)))
    setAmount('')
    setPayOpen(false)
  }

  return (
    <div className="pb-6">
      <PageTitle back>{name(c)}</PageTitle>
      <div className="space-y-4 px-4">
        <section className={`rounded-3xl p-5 text-center ${overdue ? 'bg-alert-light' : 'bg-sage-light'}`}>
          <p className="font-semibold text-ink-soft">{t('due')}</p>
          <p className={`text-[44px] font-bold leading-tight ${overdue ? 'text-alert' : ''}`}>{taka(c.due)}</p>
          <p className={`font-semibold ${overdue ? 'text-alert' : 'text-ink-soft'}`}>{t('lastPaid', c.days === 0 ? 0 : num(c.days))}</p>
          <p className="mt-1 text-sm text-ink-soft">{digits(c.phone)}</p>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <a href={`tel:${phone}`} className="flex items-center justify-center gap-2 rounded-2xl bg-cream-light py-3.5 text-lg font-bold shadow-card">
            <Phone size={22} /> {t('call')}
          </a>
          <a href={sms} className="flex items-center justify-center gap-2 rounded-2xl bg-cream-light py-3.5 text-lg font-bold shadow-card">
            <MessageSquare size={22} /> {t('remind')}
          </a>
        </div>
        <button className="btn-primary" disabled={c.due === 0} onClick={() => setPayOpen(true)}>
          <HandCoins size={24} /> {t('gotPayment')}
        </button>

        <section>
          <h3 className="mb-2 text-lg font-bold">{t('history')}</h3>
          <ul className="card divide-y divide-sage-light/60">
            {[...c.history].reverse().map((h, i) => (
              <li key={i} className="flex items-center gap-3 p-3">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full ${h.type === 'pay' ? 'bg-ok-light text-ok' : 'bg-warn-light text-warn'}`}>
                  {h.type === 'pay' ? <Banknote size={20} /> : <ShoppingBasket size={20} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{h.type === 'pay' ? t('paid') : t('bought')}</span>
                  <span className="block truncate text-sm text-ink-soft">
                    {h.type === 'buy' ? `${name(h)} · ` : ''}
                    {h.days === 0 ? t('today') : t('daysAgo', num(h.days))}
                  </span>
                </span>
                <span className={`font-bold ${h.type === 'pay' ? 'text-ok' : ''}`}>
                  {h.type === 'pay' ? '−' : '+'}
                  {taka(h.amount)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Sheet open={payOpen} onClose={() => setPayOpen(false)} title={t('amountReceived')}>
        <input
          type="number"
          inputMode="numeric"
          autoFocus
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="input text-center !text-3xl font-bold"
          placeholder="৳"
        />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[100, 500].map((v) => (
            <button key={v} onClick={() => setAmount(String(v))} className="rounded-xl bg-cream py-3 font-bold">
              {taka(v)}
            </button>
          ))}
          <button onClick={() => setAmount(String(c.due))} className="rounded-xl bg-cream py-3 font-bold">
            {t('fullAmount')}
          </button>
        </div>
        <button className="btn-primary mt-4" disabled={!Number(amount)} onClick={pay}>
          {t('save')}
        </button>
      </Sheet>
    </div>
  )
}
