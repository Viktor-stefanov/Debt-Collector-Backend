import { Routes, Route, Outlet, Navigate } from 'react-router-dom'
import { useAuth } from './domains/shared/store/AuthContext'
import { ProtectedRoute } from './domains/auth/ProtectedRoute'
import { NavBar } from './domains/shared/components/layout/NavBar'
import { Footer } from './domains/shared/components/layout/Footer'
import { ComingSoonPage } from './domains/shared/pages/ComingSoonPage'
import { NotFoundPage } from './domains/shared/pages/NotFoundPage'
import { LoginPage } from './domains/auth/LoginPage'
import { RegisterPage } from './domains/auth/RegisterPage'
import { DashboardPage } from './domains/dashboard/DashboardPage'
import { ClientsPage } from './domains/clients/ClientsPage'
import { ClientDetailPage } from './domains/clients/ClientDetailPage'
import { NewClientPage } from './domains/clients/NewClientPage'
import { UsersPage } from './domains/users/UsersPage'
import { LandingPage } from './domains/landing/LandingPage'

function Placeholder({ label }: { label: string }) {
  return (
    <p className="font-display text-display-lg text-fg">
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

function LandingRoute() {
  const { user, loading } = useAuth()
  // Render nothing while resolving, so a signed-in user never sees marketing copy flash before the redirect.
  if (loading) return null
  return user ? <Navigate to="/dashboard" replace /> : <LandingPage />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingRoute />} />
      <Route path="/sign-in" element={<LoginPage />} />
      <Route path="/sign-up" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ComingSoonPage title="Forgot password" />} />
      <Route path="/request-access" element={<ComingSoonPage title="Request access" />} />
      <Route path="/privacy" element={<ComingSoonPage title="Privacy" />} />
      <Route path="/terms" element={<ComingSoonPage title="Terms" />} />
      <Route path="/security" element={<ComingSoonPage title="Security" />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="clients/new" element={<NewClientPage />} />
        <Route path="clients/:clientId" element={<ClientDetailPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="payments" element={<Placeholder label="Payments" />} />
        <Route path="analytics" element={<Placeholder label="Analytics" />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
