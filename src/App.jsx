import { HashRouter, Route, Routes } from 'react-router-dom'
import { AppProvider } from './store/AppContext'
import Layout from './components/Layout'
import SalesPage from './pages/SalesPage'
import CheckoutPage from './pages/CheckoutPage'
import ProductsPage from './pages/ProductsPage'
import AddProductPage from './pages/AddProductPage'
import ForecastPage from './pages/ForecastPage'
import TrendingPage from './pages/TrendingPage'
import BakiPage from './pages/BakiPage'
import CustomerPage from './pages/CustomerPage'
import AuthPage from './pages/AuthPage'
import TodayPage from './pages/TodayPage'

// HashRouter keeps routing working on any static host (GitHub Pages, Netlify, Vercel).
export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route element={<Layout />}>
            <Route path="/" element={<SalesPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/today" element={<TodayPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/new" element={<AddProductPage />} />
            <Route path="/restock" element={<ForecastPage />} />
            <Route path="/trending" element={<TrendingPage />} />
            <Route path="/baki" element={<BakiPage />} />
            <Route path="/baki/:id" element={<CustomerPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  )
}
