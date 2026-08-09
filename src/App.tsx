import { Routes, Route } from 'react-router-dom'
import { LoginPage } from './auth/LoginPage'
import { ProtectedRoute } from './auth/ProtectedRoute'

function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <p className="text-2xl font-black tracking-tight">
        {label} <span className="text-gold">·</span>
      </p>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Placeholder label="Dashboard" />
          </ProtectedRoute>
        }
      />
      <Route
        path="/creditors"
        element={
          <ProtectedRoute>
            <Placeholder label="Creditors" />
          </ProtectedRoute>
        }
      />
      <Route
        path="/payments"
        element={
          <ProtectedRoute>
            <Placeholder label="Payments" />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
