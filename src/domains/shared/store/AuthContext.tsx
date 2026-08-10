import { createContext, useContext, type ReactNode } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
// Aliased: the context exposes its own signIn/signUp wrappers under those names.
import { fetchMe, logout, signIn as signInRequest, signUp as signUpRequest } from '../api/auth'
import { ApiError } from '../api/http'
import type { User } from '../types/user'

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
const devUser: User = { id: 'dev-admin', email: 'admin@dev.local', is_admin: true }

const authQueryKey = ['auth', 'me']

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()

  const { data: user = null, isPending } = useQuery({
    queryKey: authQueryKey,
    queryFn: fetchMe,
    // Paired: the query is only disabled when initialData already supplies a user, because a
    // disabled query stays `pending` forever and `loading` would never resolve to false.
    enabled: !skipAuth,
    initialData: skipAuth ? devUser : undefined,
    staleTime: Infinity,
    retry: false,
  })

  const signInMutation = useMutation({
    mutationFn: signInRequest,
    onSuccess: (signedInUser) => queryClient.setQueryData(authQueryKey, signedInUser),
  })

  const signUpMutation = useMutation({
    mutationFn: signUpRequest,
    onSuccess: (newUser) => queryClient.setQueryData(authQueryKey, newUser),
  })

  const signOutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      // Drop every cached response, not just the session: clients and users are per-account data.
      queryClient.clear()
      queryClient.setQueryData(authQueryKey, null)
    },
  })

  async function signIn(email: string, password: string, remember: boolean) {
    try {
      await signInMutation.mutateAsync({ email, password, remember })
      return { error: null }
    } catch (err) {
      return { error: err instanceof ApiError ? err.message : 'Unable to sign in' }
    }
  }

  async function signUp(email: string, password: string, remember: boolean) {
    try {
      await signUpMutation.mutateAsync({ email, password, remember })
      return { error: null }
    } catch (err) {
      return { error: err instanceof ApiError ? err.message : 'Unable to create the account' }
    }
  }

  async function signOut() {
    await signOutMutation.mutateAsync()
  }

  return (
    <AuthContext.Provider value={{ user, loading: isPending, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
