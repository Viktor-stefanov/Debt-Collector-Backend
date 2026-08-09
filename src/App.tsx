import { Routes, Route, Outlet } from 'react-router-dom'
import { LoginPage } from './auth/LoginPage'
import { ProtectedRoute } from './auth/ProtectedRoute'
import { NavBar } from './components/NavBar'
import { Footer } from './components/Footer'
import { ComingSoonPage } from './components/ComingSoonPage'
import { CreditorsPage } from './pages/CreditorsPage'
import { DebtDetailPage } from './pages/DebtDetailPage'

function Placeholder({ label }: { label: string }) {
  return (
    <p className="text-2xl font-black tracking-tight text-fg">
      {label} <span className="text-accent">·</span>
    </p>
  )
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex flex-1 items-center justify-center">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ComingSoonPage title="Forgot password" />} />
      <Route path="/request-access" element={<ComingSoonPage title="Request access" />} />
      <Route path="/privacy" element={<ComingSoonPage title="Privacy" />} />
      <Route path="/terms" element={<ComingSoonPage title="Terms" />} />
      <Route path="/security" element={<ComingSoonPage title="Security" />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<Placeholder label="Dashboard" />} />
        <Route path="creditors" element={<CreditorsPage />} />
        <Route path="debts/:creditorId" element={<DebtDetailPage />} />
        <Route path="payments" element={<Placeholder label="Payments" />} />
        <Route path="analytics" element={<Placeholder label="Analytics" />} />
      </Route>
    </Routes>
  )
}

export default App
