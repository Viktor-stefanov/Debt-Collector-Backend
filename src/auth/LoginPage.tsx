import { useState, type FormEvent } from 'react'
import { Navigate, Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { Logo } from '../components/Logo'

export function LoginPage() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to="/dashboard" replace />

  const passwordTooShort = password.length > 0 && password.length < 8

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const { error } = await signIn(email, password, remember)
    setSubmitting(false)
    if (error) {
      setError(error)
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-sm rounded-card border border-line bg-surface p-8 shadow-lacquer">
        <Logo withWordmark={false} size="lg" className="mb-6 justify-center" />

        <h1 className="mb-1 text-center font-display text-display-md text-fg">Sign in</h1>
        <p className="mb-6 text-center text-body-sm text-muted">
          Access your creditors, schedules, and analytics.
        </p>

        {error && (
          <p className="mb-4 rounded-card border border-danger bg-danger/10 px-3 py-2 text-body-sm text-danger">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-eyebrow uppercase text-muted">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-card border border-line bg-bg px-3 py-2 text-fg outline-none focus:border-accent"
            />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label htmlFor="password" className="block text-eyebrow uppercase text-muted">
                Password
              </label>
              <Link to="/forgot-password" className="text-caption text-accent hover:underline">
                Forgot?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-card border border-line bg-bg px-3 py-2 text-fg outline-none focus:border-accent"
            />
            {passwordTooShort && (
              <p className="mt-1 text-caption text-danger">Password must be at least 8 characters.</p>
            )}
          </div>

          <label className="flex items-center gap-2 text-body-sm text-muted">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="accent-accent"
            />
            Keep me signed in for 30 days
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-card bg-accent px-4 py-2 text-button uppercase text-accent-fg outline-none transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>

          <p className="text-center text-body-sm text-muted">
            No account?{' '}
            <Link to="/request-access" className="text-accent hover:underline">
              Request access
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
