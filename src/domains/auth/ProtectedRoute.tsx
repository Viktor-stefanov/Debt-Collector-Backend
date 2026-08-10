import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../shared/store/AuthContext'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted">
        Loading…
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/sign-up" replace />
  }

  return <>{children}</>
}
