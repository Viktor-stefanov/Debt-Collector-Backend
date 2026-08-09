import { Link } from 'react-router-dom'
import { useCreditors, type CreditorListItem } from '../lib/creditors'
import { formatCurrency, formatDate, formatRate, initials } from '../lib/format'
import { StatusBadge } from '../components/StatusBadge'

function CreditorRow({ creditor }: { creditor: CreditorListItem }) {
  const isOverdue = creditor.status === 'overdue'

  return (
    <tr>
      <td className="border-b border-line px-4 py-4">
        <Link to={`/debts/${creditor.id}`} className="flex items-center gap-3 group">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-xs font-semibold text-fg">
            {initials(creditor.name)}
          </span>
          <span>
            <span className="block font-semibold text-fg group-hover:text-accent">{creditor.name}</span>
            <span className="block text-xs text-muted">
              {creditor.payments_left} of {creditor.payments_total} payments left
            </span>
          </span>
        </Link>
      </td>
      <td className="border-b border-line px-4 py-4">
        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent" style={{ width: `${creditor.repaid_percentage}%` }} />
        </div>
        <span className="mt-1 block text-xs text-muted">{creditor.repaid_percentage}% repaid</span>
      </td>
      <td className="border-b border-line px-4 py-4">
        <span className="block font-display text-lg font-bold text-fg">
          {formatCurrency(creditor.outstanding_amount)}
        </span>
        <span className="block text-xs text-muted">of {formatCurrency(creditor.original_principal)}</span>
      </td>
      <td className="border-b border-line px-4 py-4">
        {creditor.next_payment_date ? (
          <>
            <span className={`block text-sm font-semibold ${isOverdue ? 'text-danger' : 'text-fg'}`}>
              {formatDate(creditor.next_payment_date)}
            </span>
            <span className="block text-xs text-muted">{formatCurrency(creditor.next_payment_amount!)}</span>
          </>
        ) : (
          <span className="text-sm text-muted">No payment due</span>
        )}
      </td>
      <td className="border-b border-line px-4 py-4 text-sm text-fg">{formatRate(creditor.interest_rate)}</td>
      <td className="border-b border-line px-4 py-4">
        <StatusBadge status={creditor.status} />
      </td>
    </tr>
  )
}

export function CreditorsPage() {
  const { data, isPending, error } = useCreditors()

  if (isPending) return <p className="text-muted">Loading creditors…</p>
  if (error) return <p className="text-danger">Failed to load creditors: {error.message}</p>

  const today = formatDate(new Date().toISOString().slice(0, 10))

  return (
    <div className="w-full max-w-6xl px-6 py-10">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            CT Creditor Tracker · My Creditors
          </p>
          <h1 className="font-display text-4xl font-black text-fg">Creditors</h1>
          <p className="mt-1 text-sm text-muted">
            {data.count} creditors · statement generated {today}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Total outstanding</p>
          <p className="font-display text-3xl font-black text-fg">{formatCurrency(data.total_outstanding)}</p>
        </div>
      </div>

      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-line text-xs font-semibold uppercase tracking-wide text-muted">
            <th className="px-4 pb-3">Creditor</th>
            <th className="px-4 pb-3">Repaid</th>
            <th className="px-4 pb-3">Outstanding</th>
            <th className="px-4 pb-3">Next payment</th>
            <th className="px-4 pb-3">Rate</th>
            <th className="px-4 pb-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.creditors.map((creditor) => (
            <CreditorRow key={creditor.id} creditor={creditor} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
