import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ApiError, apiFetch } from '../shared/api/http'
import { clientsQueryKey } from '../shared/hooks/useClients'
import { TextField } from '../shared/components/ui/TextField'

type ClientCreateInput = {
  name: string
  reference: string
  original_principal: string
  interest_rate: string
  term_months: number
}

// The endpoint returns the full client record, but this page only routes to the new id.
type CreatedClient = { id: string }

function useCreateClient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ClientCreateInput) =>
      apiFetch<CreatedClient>('/clients', { method: 'POST', body: JSON.stringify(input) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: clientsQueryKey }),
  })
}

// Money and rate stay strings end-to-end so decimal precision survives the round trip to the API.
const decimal = (min: number, error: string) =>
  z
    .string()
    .min(1, { error: 'Required.' })
    .refine((value) => Number(value) >= min, { error })

const newClientSchema = z.object({
  name: z.string().trim().min(1, { error: 'Required.' }),
  reference: z.string().trim().min(1, { error: 'Required.' }),
  original_principal: decimal(0.01, 'Principal must be greater than 0.'),
  interest_rate: decimal(0, 'Rate cannot be negative.'),
  term_months: z
    .number({ error: 'Required.' })
    .int({ error: 'Term must be a whole number of months.' })
    .min(1, { error: 'Term must be at least 1 month.' }),
})

type NewClientValues = z.infer<typeof newClientSchema>

export function NewClientPage() {
  const navigate = useNavigate()
  const createClient = useCreateClient()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<NewClientValues>({
    resolver: zodResolver(newClientSchema),
    defaultValues: { name: '', reference: '', original_principal: '', interest_rate: '' },
  })

  async function onSubmit(values: NewClientValues) {
    try {
      const created = await createClient.mutateAsync(values)
      navigate(`/dashboard/clients/${created.id}`)
    } catch (err) {
      setError('root', {
        message: err instanceof ApiError ? err.message : 'Unable to create the client',
      })
    }
  }

  return (
    <div className="w-full max-w-xl px-6 py-10">
      <p className="text-eyebrow uppercase text-accent">CT Client Tracker · New Client</p>
      <h1 className="font-display text-display-lg text-fg">Add client</h1>
      <p className="mt-1 text-body-sm text-muted">
        The record starts with no payments — the schedule is added separately.
      </p>

      {errors.root && (
        <p
          role="alert"
          className="mt-6 rounded-card border border-danger bg-danger/10 px-3.5 py-2.5 text-body-sm text-danger"
        >
          {errors.root.message}
        </p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 flex flex-col gap-5">
        <TextField
          label="Name"
          placeholder="Marisa Van Der Berg"
          error={errors.name?.message}
          {...register('name')}
        />

        <TextField
          label="Reference"
          placeholder="C-1041"
          error={errors.reference?.message}
          {...register('reference')}
        />

        <div className="grid grid-cols-3 gap-4">
          <TextField
            label="Principal"
            hint="EUR"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="24000.00"
            error={errors.original_principal?.message}
            {...register('original_principal')}
          />

          <TextField
            label="Rate"
            hint="% annual"
            type="number"
            min="0"
            step="0.01"
            placeholder="4.20"
            error={errors.interest_rate?.message}
            {...register('interest_rate')}
          />

          <TextField
            label="Term"
            hint="months"
            type="number"
            min="1"
            step="1"
            placeholder="30"
            error={errors.term_months?.message}
            {...register('term_months', { valueAsNumber: true })}
          />
        </div>

        <div className="mt-2 flex items-center gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 items-center justify-center rounded-card bg-accent px-7 text-button uppercase text-accent-fg outline-none transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Adding…' : 'Add client'}
          </button>
          <Link
            to="/dashboard/clients"
            className="rounded-card text-caption text-muted outline-none transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
