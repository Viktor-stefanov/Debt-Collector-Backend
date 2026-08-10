import { Link } from 'react-router-dom'
import { useClients } from '../shared/hooks/useClients'
import type { ClientListItem } from '../shared/types/client'
import { formatCurrency, formatDate, formatRate, initials } from '../shared/utils/format'
import { StatusBadge } from '../shared/components/ui/StatusBadge'

function ClientRow({ client }: { client: ClientListItem }) {
  const isOverdue = client.status === 'overdue'

  return (
    <tr>
      <td className="border-b border-line px-4 py-4">
        <Link to={`/dashboard/clients/${client.id}`} className="flex items-center gap-3 group">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-caption font-semibold text-fg">
            {initials(client.name)}
          </span>
          <span>
            <span className="block text-body font-semibold text-fg group-hover:text-accent">
              {client.name}
            </span>
            <span className="block text-nano text-muted">
              {client.payments_left} of {client.payments_total} payments left
            </span>
          </span>
        </Link>
      </td>
      <td className="border-b border-line px-4 py-4">
        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent" style={{ width: `${client.repaid_percentage}%` }} />
        </div>
        <span className="mt-1 block text-nano text-muted">{client.repaid_percentage}% repaid</span>
      </td>
      <td className="border-b border-line px-4 py-4">
        <span className="block font-display text-figure-md text-fg">
          {formatCurrency(client.outstanding_amount)}
        </span>
        <span className="block text-nano text-muted">of {formatCurrency(client.original_principal)}</span>
      </td>
      <td className="border-b border-line px-4 py-4">
        {client.next_payment_date ? (
          <>
            <span className={`block text-body-sm font-semibold ${isOverdue ? 'text-danger' : 'text-fg'}`}>
              {formatDate(client.next_payment_date)}
            </span>
            <span className="block text-nano text-muted">{formatCurrency(client.next_payment_amount!)}</span>
          </>
        ) : (
          <span className="text-body-sm text-muted">No payment due</span>
        )}
      </td>
      <td className="border-b border-line px-4 py-4 text-caption text-fg">{formatRate(client.interest_rate)}</td>
      <td className="border-b border-line px-4 py-4">
        <StatusBadge status={client.status} />
      </td>
    </tr>
  )
}

export function ClientsPage() {
  const { data, isPending, error } = useClients()

  if (isPending) return <p className="text-muted">Loading clients…</p>
  if (error) return <p className="text-danger">Failed to load clients: {error.message}</p>

  const today = formatDate(new Date().toISOString().slice(0, 10))

  return (
    <div className="w-full max-w-6xl px-6 py-10">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-eyebrow uppercase text-accent">CT Client Tracker · My Clients</p>
          <h1 className="font-display text-display-lg text-fg">Clients</h1>
          <p className="mt-1 text-body-sm text-muted">
            {data.count} clients · statement generated {today}
          </p>
        </div>
        <div className="flex items-end gap-6">
          <div className="text-right">
            <p className="text-eyebrow-sm uppercase text-muted">Total outstanding</p>
            <p className="font-display text-figure-xl text-fg">{formatCurrency(data.total_outstanding)}</p>
          </div>
          <Link
            to="new"
            className="inline-flex h-12 items-center justify-center rounded-card bg-accent px-7 text-button uppercase text-accent-fg outline-none transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Add client
          </Link>
        </div>
      </div>

      {data.count === 0 ? (
        <p className="rounded-card border border-line bg-surface px-4 py-10 text-center text-body-sm text-muted">
          No clients yet. Add your first one to start tracking a schedule.
        </p>
      ) : (
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line text-eyebrow-sm uppercase text-muted">
              <th className="px-4 pb-3">Client</th>
              <th className="px-4 pb-3">Repaid</th>
              <th className="px-4 pb-3">Outstanding</th>
              <th className="px-4 pb-3">Next payment</th>
              <th className="px-4 pb-3">Rate</th>
              <th className="px-4 pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.clients.map((client) => (
              <ClientRow key={client.id} client={client} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
