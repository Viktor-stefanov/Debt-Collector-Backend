import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { apiFetch, ApiError } from '../lib/api'

type User = {
  id: string
  email: string
  is_admin: boolean
}

type AuthContextValue = {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string, remember: boolean) => Promise<{ error: string | null }>
  signUp: (
    email: string,
    password: string,
    remember: boolean,
  ) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const skipAuth = import.meta.env.VITE_SKIP_AUTH === 'true'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(
    skipAuth ? { id: 'dev-admin', email: 'admin@dev.local', is_admin: true } : null,
  )
  const [loading, setLoading] = useState(!skipAuth)

  useEffect(() => {
    if (skipAuth) return
    apiFetch<User>('/auth/me')
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  async function signIn(email: string, password: string, remember: boolean) {
    try {
      const loggedInUser = await apiFetch<User>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password, remember }),
      })
      setUser(loggedInUser)
      return { error: null }
    } catch (err) {
      return { error: err instanceof ApiError ? err.message : 'Unable to sign in' }
    }
  }

  async function signUp(email: string, password: string, remember: boolean) {
    try {
      const newUser = await apiFetch<User>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, remember }),
      })
      setUser(newUser)
      return { error: null }
    } catch (err) {
      return { error: err instanceof ApiError ? err.message : 'Unable to create the account' }
    }
  }

  async function signOut() {
    await apiFetch('/auth/logout', { method: 'POST' })
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
