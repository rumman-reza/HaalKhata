import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { BookOpenText, Eye, EyeOff, Lock, Smartphone, Store, UserRound } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { LangToggle, Segmented } from '../components/ui'
import { Toast } from '../components/Layout'

// Bangla digits typed on a Bangla keyboard are turned into normal digits.
const toLatin = (s) => s.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d))
const onlyDigits = (s, max) => toLatin(s).replace(/\D/g, '').slice(0, max)

function Field({ label, icon: Icon, error, children, right }) {
  return (
    <div>
      <label className="mb-1.5 block text-[15px] font-semibold">{label}</label>
      <div className="relative">
        <Icon size={22} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
        {children}
        {right}
      </div>
      {error && <p className="mt-1.5 text-sm font-semibold text-alert">{error}</p>}
    </div>
  )
}

export default function AuthPage() {
  const { t, shop, login, showToast } = useApp()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [phone, setPhone] = useState('')
  const [pin, setPin] = useState('')
  const [showPin, setShowPin] = useState(false)
  const [shopName, setShopName] = useState('')
  const [owner, setOwner] = useState('')
  const [type, setType] = useState('grocery')
  const [demoShop, setDemoShop] = useState('')
  const [errors, setErrors] = useState({})

  if (shop) return <Navigate to="/" replace />

  const isSignup = mode === 'signup'
  const types = [
    { id: 'grocery', label: t('typeGrocery') },
    { id: 'tea', label: t('typeTea') },
    { id: 'dept', label: t('typeDept') },
    { id: 'other', label: t('typeOther') },
  ]

  const switchMode = (m) => {
    setMode(m)
    setErrors({})
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (isSignup && !shopName.trim()) errs.shop = t('errShop')
    if (isSignup && !owner.trim()) errs.owner = t('errOwner')
    if (!/^01\d{9}$/.test(phone)) errs.phone = t('errPhone')
    if (pin.length !== 4) errs.pin = t('errPin')
    setErrors(errs)
    if (Object.keys(errs).length) return
    login({ phone, shopName: shopName.trim(), owner: owner.trim(), type })
    showToast(isSignup ? t('accountCreated') : t('welcomeToast'))
    navigate('/', { replace: true })
  }

  const enterDemo = () => {
    login({ phone: '', shopName: demoShop.trim(), owner: '', type: 'grocery' })
    navigate('/', { replace: true })
  }

  const inputCls = (err) => `input pl-12 ${err ? '!border-alert' : ''}`

  return (
    <div className="no-scrollbar mx-auto flex h-full max-w-[430px] flex-col overflow-y-auto bg-cream shadow-2xl">
      {/* hero (compact, so the demo box below stays on screen) */}
      <div className="relative shrink-0 rounded-b-[32px] bg-sage px-5 pb-14 pt-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mustard text-ink shadow-card">
              <BookOpenText size={30} strokeWidth={2.2} />
            </span>
            <div>
              <h1 className="text-[30px] font-bold leading-none text-white">{t('appName')}</h1>
              <p className="mt-1 text-[15px] font-semibold text-cream">{t('authTagline')}</p>
            </div>
          </div>
          <LangToggle />
        </div>
      </div>

      {/* form card */}
      <form onSubmit={submit} noValidate className="card relative -mt-9 mx-4 space-y-3.5 p-5">
        <Segmented
          items={[
            { id: 'login', label: t('tabLogin') },
            { id: 'signup', label: t('tabSignup') },
          ]}
          value={mode}
          onChange={switchMode}
        />

        <div>
          <h2 className="text-[22px] font-bold leading-tight">{isSignup ? t('signupTitle') : t('loginTitle')}</h2>
          <p className="text-[15px] text-ink-soft">{isSignup ? t('signupSub') : t('loginSub')}</p>
        </div>

        {isSignup && (
          <>
            <Field label={t('shopName')} icon={Store} error={errors.shop}>
              <input
                className={inputCls(errors.shop)}
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder={t('shopNamePh')}
                autoComplete="organization"
              />
            </Field>
            <Field label={t('ownerName')} icon={UserRound} error={errors.owner}>
              <input
                className={inputCls(errors.owner)}
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                placeholder={t('ownerNamePh')}
                autoComplete="name"
              />
            </Field>
          </>
        )}

        <Field label={t('mobileNumber')} icon={Smartphone} error={errors.phone}>
          <input
            className={inputCls(errors.phone)}
            value={phone}
            onChange={(e) => setPhone(onlyDigits(e.target.value, 11))}
            placeholder={t('phonePh')}
            inputMode="numeric"
            autoComplete="tel"
          />
        </Field>

        <Field
          label={t('pin')}
          icon={Lock}
          error={errors.pin}
          right={
            <button
              type="button"
              onClick={() => setShowPin((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-soft active:bg-cream-dark"
              aria-label={showPin ? t('hidePin') : t('showPin')}
            >
              {showPin ? <EyeOff size={22} /> : <Eye size={22} />}
            </button>
          }
        >
          <input
            className={`${inputCls(errors.pin)} pr-12 tracking-[0.4em]`}
            type={showPin ? 'text' : 'password'}
            value={pin}
            onChange={(e) => setPin(onlyDigits(e.target.value, 4))}
            placeholder={t('pinPh')}
            inputMode="numeric"
            autoComplete={isSignup ? 'new-password' : 'current-password'}
          />
        </Field>

        {isSignup && (
          <div>
            <p className="mb-1.5 text-[15px] font-semibold">{t('shopType')}</p>
            <div className="flex flex-wrap gap-2">
              {types.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => setType(it.id)}
                  className={`chip ${type === it.id ? 'chip-on' : 'chip-off'}`}
                >
                  {it.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {!isSignup && (
          <button type="button" onClick={() => showToast(t('forgotPinToast'))} className="text-[15px] font-bold text-sage-dark underline">
            {t('forgotPin')}
          </button>
        )}

        <button type="submit" className="btn-primary">
          {isSignup ? t('signupBtn') : t('loginBtn')}
        </button>

        {isSignup && <p className="text-center text-sm text-ink-soft">{t('signupTerms')}</p>}
      </form>

      {/* demo entry */}
      <div className="mx-4 mb-6 mt-4 shrink-0 rounded-2xl border-2 border-dashed border-sage bg-cream-light p-4">
        <Field label={t('demoShopName')} icon={Store}>
          <input
            className="input pl-12"
            value={demoShop}
            onChange={(e) => setDemoShop(e.target.value)}
            placeholder={t('demoShopPh')}
            maxLength={30}
          />
        </Field>
        <button onClick={enterDemo} className="mt-3 w-full rounded-2xl border-2 border-sage bg-sage py-3 text-lg font-bold text-white active:bg-sage-dark">
          {t('demoBtn')}
        </button>
        <p className="mt-2 text-center text-sm text-ink-soft">{t('demoNote')}</p>
      </div>
      <Toast />
    </div>
  )
}
