import { useState } from 'react'
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AlertTriangle, ChevronDown, ChevronRight, ShoppingBag, Package, TrendingUp, Flame, UserRound, BarChart3, LogOut, Store, CalendarDays } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { LangToggle } from './ui'

export default function Layout() {
  const { t, shop } = useApp()
  const { pathname } = useLocation()
  // Full-screen sub pages hide the bottom bar so their main button has room.
  const hideNav = pathname === '/checkout' || pathname === '/products/new'

  // Not logged in yet: send to the login screen first.
  if (!shop) return <Navigate to="/login" replace />

  return (
    <div className="mx-auto flex h-full max-w-[430px] flex-col bg-cream shadow-2xl">
      <Header />
      <ShopBar />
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
  const { logout, t } = useApp()
  return (
    <header className="flex items-center justify-between bg-sage px-4 py-3">
      <h1 className="text-[26px] font-bold leading-none text-white">{t('appName')}</h1>
      <div className="flex items-center gap-2">
        <LangToggle />
        <button onClick={logout} className="rounded-full bg-cream p-2 text-ink active:bg-cream-dark" aria-label={t('logout')}>
          <LogOut size={20} />
        </button>
      </div>
    </header>
  )
}

// Shop name on the left, today's date on the right, and a button to open today's summary.
function ShopBar() {
  const { shopTitle, locale, t } = useApp()
  const navigate = useNavigate()
  const date = new Date().toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })
  return (
    <div className="border-b border-sage-light bg-cream-light px-4 pb-2.5 pt-2.5">
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2 text-[17px] font-bold">
          <Store size={20} className="shrink-0 text-sage-dark" />
          <span className="truncate">{shopTitle}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-ink-soft">
          <CalendarDays size={18} />
          {date}
        </span>
      </div>
      <button
        onClick={() => navigate('/today')}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-mustard py-2 text-[16px] font-bold active:bg-mustard-dark"
      >
        <BarChart3 size={19} /> {t('todayTitle')}
        <ChevronRight size={18} />
      </button>
    </div>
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

export function Toast() {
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
