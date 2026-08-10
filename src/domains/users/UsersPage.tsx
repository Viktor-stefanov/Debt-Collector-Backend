import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '../shared/store/AuthContext'
import { useClients } from '../shared/hooks/useClients'
import {
  useCreateUser,
  useDeleteUser,
  useGrantClient,
  useRevokeClient,
  useUsers,
  type AdminUser,
} from './hooks/users'
import { ApiError } from '../shared/api/http'
import { TextField } from '../shared/components/ui/TextField'
import { CheckboxField } from '../shared/components/ui/CheckboxField'

function message(err: unknown, fallback: string) {
  return err instanceof ApiError ? err.message : fallback
}

const createUserSchema = z.object({
  email: z.email({ error: 'Enter a valid email address.' }),
  password: z.string().min(8, { error: 'Password must be at least 8 characters.' }),
  is_admin: z.boolean(),
})

type CreateUserValues = z.infer<typeof createUserSchema>

function CreateUserForm({ onError }: { onError: (message: string | null) => void }) {
  const createUser = useCreateUser()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { email: '', password: '', is_admin: false },
  })

  async function onSubmit(values: CreateUserValues) {
    onError(null)
    try {
      await createUser.mutateAsync(values)
      reset()
    } catch (err) {
      onError(message(err, 'Unable to create the user'))
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mb-8 flex flex-wrap items-end gap-4 rounded-card border border-line bg-surface p-4 shadow-lacquer"
    >
      <TextField
        label="Email"
        type="email"
        autoComplete="off"
        placeholder="staff@company.com"
        className="min-w-56 flex-1"
        error={errors.email?.message}
        {...register('email')}
      />

      <TextField
        label="Password"
        type="password"
        autoComplete="new-password"
        className="min-w-48 flex-1"
        error={errors.password?.message}
        {...register('password')}
      />

      <CheckboxField label="Admin" className="h-12" {...register('is_admin')} />

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-12 items-center justify-center rounded-card bg-accent px-7 text-button uppercase text-accent-fg outline-none transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? 'Adding…' : 'Add user'}
      </button>
    </form>
  )
}

const grantSchema = z.object({
  clientId: z.string().min(1, { error: 'Pick a client to grant.' }),
})

type GrantValues = z.infer<typeof grantSchema>

function UserCard({
  user,
  isSelf,
  allClients,
  onError,
}: {
  user: AdminUser
  isSelf: boolean
  allClients: { id: string; name: string }[]
  onError: (message: string | null) => void
}) {
  const deleteUser = useDeleteUser()
  const grantClient = useGrantClient()
  const revokeClient = useRevokeClient()
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<GrantValues>({
    resolver: zodResolver(grantSchema),
    defaultValues: { clientId: '' },
  })
  const selected = useWatch({ control, name: 'clientId' })

  const grantedIds = new Set(user.clients.map((c) => c.id))
  const grantable = allClients.filter((c) => !grantedIds.has(c.id))

  async function run(action: () => Promise<unknown>, fallback: string) {
    onError(null)
    try {
      await action()
    } catch (err) {
      onError(message(err, fallback))
    }
  }

  async function onGrant(values: GrantValues) {
    await run(
      () => grantClient.mutateAsync({ userId: user.id, clientId: values.clientId }),
      'Unable to grant access',
    )
    reset()
  }

  return (
    <div className="rounded-card border border-line bg-surface p-4 shadow-lacquer">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-body font-semibold text-fg">{user.email}</p>
          <p className="text-nano uppercase text-muted">
            {user.is_admin ? 'Admin · sees every client' : 'Staff'}
            {isSelf && ' · you'}
          </p>
        </div>
        {!isSelf && (
          <button
            type="button"
            disabled={deleteUser.isPending}
            onClick={() => run(() => deleteUser.mutateAsync(user.id), 'Unable to delete the user')}
            className="rounded-card border border-line px-3 py-2 text-eyebrow-sm uppercase text-muted outline-none transition-colors hover:border-danger hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            Delete
          </button>
        )}
      </div>

      {user.is_admin ? (
        <p className="mt-4 border-t border-line pt-4 text-caption text-muted">
          Admins have access to every client, so there is nothing to grant.
        </p>
      ) : (
        <div className="mt-4 border-t border-line pt-4">
          <p className="text-eyebrow-sm uppercase text-muted">Client access</p>
          {user.clients.length === 0 ? (
            <p className="mt-2 text-caption text-muted">No clients granted yet.</p>
          ) : (
            <ul className="mt-2 flex flex-wrap gap-2">
              {user.clients.map((client) => (
                <li
                  key={client.id}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-caption text-fg"
                >
                  {client.name}
                  <button
                    type="button"
                    aria-label={`Revoke ${client.name}`}
                    disabled={revokeClient.isPending}
                    onClick={() =>
                      run(
                        () => revokeClient.mutateAsync({ userId: user.id, clientId: client.id }),
                        'Unable to revoke access',
                      )
                    }
                    className="rounded-full text-muted outline-none transition-colors hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}

          <form
            onSubmit={handleSubmit(onGrant)}
            noValidate
            className="mt-3 flex items-center gap-3"
          >
            <select
              aria-label={`Grant a client to ${user.email}`}
              disabled={grantable.length === 0}
              {...register('clientId')}
              className="h-10 rounded-card border border-line bg-bg px-3 text-caption text-fg outline-none focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
            >
              <option value="">
                {grantable.length === 0 ? 'Nothing left to grant' : 'Grant access to…'}
              </option>
              {grantable.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={!selected || isSubmitting}
              className="inline-flex h-10 items-center justify-center rounded-card border border-accent px-4 text-eyebrow-sm uppercase text-accent outline-none transition-colors hover:bg-accent hover:text-accent-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              Grant
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export function UsersPage() {
  const { user } = useAuth()
  const users = useUsers()
  const clients = useClients()
  const [error, setError] = useState<string | null>(null)

  if (!user?.is_admin) return <Navigate to="/dashboard" replace />

  if (users.isPending) return <p className="text-muted">Loading users…</p>
  if (users.error) return <p className="text-danger">Failed to load users: {users.error.message}</p>

  return (
    <div className="w-full max-w-4xl px-6 py-10">
      <p className="text-eyebrow uppercase text-accent">CT Client Tracker · Administration</p>
      <h1 className="font-display text-display-lg text-fg">Users</h1>
      <p className="mb-8 mt-1 text-body-sm text-muted">
        {users.data.length} users · grant staff access to the clients they should see
      </p>

      {error && (
        <p
          role="alert"
          className="mb-6 rounded-card border border-danger bg-danger/10 px-3.5 py-2.5 text-body-sm text-danger"
        >
          {error}
        </p>
      )}

      <CreateUserForm onError={setError} />

      <div className="flex flex-col gap-4">
        {users.data.map((entry) => (
          <UserCard
            key={entry.id}
            user={entry}
            isSelf={entry.id === user.id}
            allClients={clients.data?.clients ?? []}
            onError={setError}
          />
        ))}
      </div>
    </div>
  )
}
