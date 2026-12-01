import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AlertTriangle, ChevronDown, ChevronRight, ShoppingBag, Package, TrendingUp, Flame, UserRound, BarChart3 } from 'lucide-react'
import { useApp } from '../store/AppContext'

export default function Layout() {
  const { t } = useApp()
  const { pathname } = useLocation()
  // Full-screen sub pages hide the bottom bar so their main button has room.
  const hideNav = pathname === '/checkout' || pathname === '/products/new'

  return (
    <div className="mx-auto flex h-full max-w-[430px] flex-col bg-cream shadow-2xl">
      <Header />
      <LowStockStrip />
      <main className="no-scrollbar relative flex-1 overflow-y-auto">
        <Outlet />
      </main>
      {!hideNav && <BottomNav />}
      <Toast />
      <span className="sr-only">{t('sampleData')}</span>
    </div>
  )
}

function Header() {
  const { lang, setLang, t } = useApp()
  return (
    <header className="flex items-center justify-between bg-sage px-4 py-3">
      <h1 className="text-[26px] font-bold leading-none text-white">{t('appName')}</h1>
      <button
        onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
        className="flex items-center rounded-full bg-cream p-1 text-sm font-bold"
        aria-label="Switch language"
      >
        <span className={`rounded-full px-3 py-1 ${lang === 'bn' ? 'bg-sage text-white' : 'text-ink'}`}>বাং</span>
        <span className={`rounded-full px-3 py-1 ${lang === 'en' ? 'bg-sage text-white' : 'text-ink'}`}>EN</span>
      </button>
    </header>
  )
}

function LowStockStrip() {
  const { lowStock, t, name, qty, num } = useApp()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  if (lowStock.length === 0) return null

  const names = lowStock.slice(0, 2).map(name).join(', ') + (lowStock.length > 2 ? '…' : '')

  return (
    <div className="relative z-30">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 bg-alert-light px-4 py-2.5 text-left text-[15px] font-semibold text-alert"
      >
        <AlertTriangle size={20} className="shrink-0" />
        <span className="flex-1 truncate">{t('lowStockStrip', num(lowStock.length), names)}</span>
        {open ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30 bg-ink/40" onClick={() => setOpen(false)} />
          <div className="animate-fade-in absolute left-3 right-3 top-full z-40 mt-2 rounded-3xl bg-cream-light p-4 shadow-2xl">
            <h2 className="mb-3 text-center text-xl font-bold">{t('lowStockTitle')}</h2>
            <ul className="space-y-2">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center gap-3 rounded-2xl bg-cream px-3 py-2.5">
                  <span className="text-3xl">{p.emoji}</span>
                  <span className="flex-1 text-lg font-semibold">{name(p)}</span>
                  <span className={`flex items-center gap-1.5 font-bold ${p.stock === 0 ? 'text-alert' : p.stock / p.lowAt < 0.4 ? 'text-alert' : 'text-warn'}`}>
                    <span className="h-2.5 w-2.5 rounded-full bg-current" />
                    {p.stock === 0 ? t('outOfStock') : t('left', qty(p, p.stock))}
                  </span>
                </li>
              ))}
            </ul>
            <button
              className="btn-primary mt-4"
              onClick={() => {
                setOpen(false)
                navigate('/restock')
              }}
            >
              <BarChart3 size={22} /> {t('seeForecast')}
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function BottomNav() {
  const { t, cartItems } = useApp()
  const tabs = [
    { to: '/', icon: ShoppingBag, label: t('navSales'), end: true, badge: cartItems.length },
    { to: '/products', icon: Package, label: t('navProducts') },
    { to: '/restock', icon: TrendingUp, label: t('navRestock') },
    { to: '/trending', icon: Flame, label: t('navTrending') },
    { to: '/baki', icon: UserRound, label: t('navBaki') },
  ]
  return (
    <nav className="grid grid-cols-5 gap-1 border-t border-sage-light bg-cream-light px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
      {tabs.map(({ to, icon: Icon, label, end, badge }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `relative flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[13px] font-semibold leading-tight ${
              isActive ? 'bg-sage text-white' : 'text-ink'
            }`
          }
        >
          <Icon size={24} strokeWidth={2} />
          <span className="whitespace-nowrap">{label}</span>
          {badge > 0 && (
            <span className="absolute right-2 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-alert px-1 text-[11px] font-bold text-white">
              {badge}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-28 z-50 flex justify-center px-6">
      <div className="animate-fade-in max-w-[380px] rounded-2xl bg-ink px-5 py-3 text-center text-base font-semibold text-cream shadow-2xl">
        {toast}
      </div>
    </div>
  )
}
