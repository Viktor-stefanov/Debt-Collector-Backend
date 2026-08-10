import { Navigate, Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '../shared/store/AuthContext'
import { Logo } from '../shared/components/ui/Logo'
import { TextField } from '../shared/components/ui/TextField'
import { CheckboxField } from '../shared/components/ui/CheckboxField'

const loginSchema = z.object({
  email: z.email({ error: 'Enter a valid email address.' }),
  password: z.string().min(8, { error: 'Password must be at least 8 characters.' }),
  remember: z.boolean(),
})

type LoginValues = z.infer<typeof loginSchema>

export function LoginPage() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: false },
  })

  if (user) return <Navigate to="/dashboard" replace />

  async function onSubmit(values: LoginValues) {
    const { error } = await signIn(values.email, values.password, values.remember)
    if (error) {
      setError('root', { message: error })
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4 py-12">
      <div className="w-full max-w-sm rounded-b-card border border-t-2 border-line border-t-accent bg-surface px-6 pb-7 pt-6 shadow-lacquer">
        <div className="flex flex-col items-center gap-3">
          <Logo withWordmark={false} size="lg" />
          <p className="text-eyebrow uppercase text-accent">Members</p>
          <h1 className="font-display text-display-md text-fg">Sign in</h1>
          <p className="text-center text-body-sm text-muted">
            Your clients, schedules, and analytics — all in one ledger.
          </p>
        </div>

        {errors.root && (
          <p
            role="alert"
            className="mt-6 rounded-card border border-danger bg-danger/10 px-3.5 py-2.5 text-body-sm text-danger"
          >
            {errors.root.message}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            labelAction={
              <Link
                to="/forgot-password"
                className="rounded-card text-caption text-accent outline-none transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Forgot?
              </Link>
            }
            {...register('password')}
          />

          <CheckboxField label="Keep me signed in for 30 days" {...register('remember')} />

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 w-full items-center justify-center rounded-card bg-accent px-7 text-button uppercase text-accent-fg outline-none transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="mt-7 border-t border-line pt-5 text-center text-caption text-muted/70">
          No account?{' '}
          <Link
            to="/request-access"
            className="rounded-card text-accent outline-none transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Request access
          </Link>
        </p>
      </div>
    </div>
  )
}
