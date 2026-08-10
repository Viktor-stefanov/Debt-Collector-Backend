import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { apiFetch } from '../shared/api/http'
import { clientsQueryKey } from '../shared/hooks/useClients'
import type { ClientStatus } from '../shared/types/client'
import { formatCurrency, formatDate, formatRate, initials } from '../shared/utils/format'
import { StatusBadge } from '../shared/components/ui/StatusBadge'

type PaymentScheduleEntry = {
  due_date: string
  amount: string
  status: 'due_next' | 'scheduled'
}

type PaymentHistoryEntry = {
  paid_date: string
  method: string | null
  amount: string
}

type ClientDetail = {
  id: string
  name: string
  reference: string
  status: ClientStatus
  term_months: number
  interest_rate: string
  outstanding_amount: string
  original_principal: string
  next_payment_date: string | null
  next_payment_amount: string | null
  repaid_amount: string
  repaid_percentage: number
  payment_schedule: PaymentScheduleEntry[]
  payment_history: PaymentHistoryEntry[]
}

function useClientDetail(clientId: string) {
  return useQuery({
    queryKey: [...clientsQueryKey, clientId],
    queryFn: () => apiFetch<ClientDetail>(`/clients/${clientId}`),
  })
}

function StatCard({ label, value, sublabel }: { label: string; value: string; sublabel: string }) {
  return (
    <div className="rounded-card border border-line bg-surface p-4 shadow-lacquer">
      <p className="text-eyebrow-sm uppercase text-muted">{label}</p>
      <p className="mt-1 font-display text-figure-lg text-fg">{value}</p>
      <p className="mt-1 text-micro text-ash-500">{sublabel}</p>
    </div>
  )
}

export function ClientDetailPage() {
  const { clientId } = useParams<{ clientId: string }>()
  const { data, isPending, error } = useClientDetail(clientId!)

  if (isPending) return <p className="text-muted">Loading client detail…</p>
  if (error) return <p className="text-danger">Failed to load client: {error.message}</p>

  return (
    <div className="w-full max-w-5xl px-6 py-10">
      <div className="mb-8 flex items-center gap-4 border-b border-line pb-6">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line text-body font-semibold text-fg">
          {initials(data.name)}
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-display-sm text-fg">{data.name}</h1>
            <StatusBadge status={data.status} />
          </div>
          <p className="mt-1 text-body-sm text-muted">
            Reference {data.reference} · {data.term_months}-month term · {formatRate(data.interest_rate)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Outstanding" value={formatCurrency(data.outstanding_amount)} sublabel="Remaining balance" />
        <StatCard
          label="Original principal"
          value={formatCurrency(data.original_principal)}
          sublabel={`Borrowed over ${data.term_months} months`}
        />
        <StatCard
          label="Next payment"
          value={data.next_payment_amount ? formatCurrency(data.next_payment_amount) : '—'}
          sublabel={data.next_payment_date ? `Due ${formatDate(data.next_payment_date)}` : 'No payment due'}
        />
        <StatCard label="Interest rate" value={formatRate(data.interest_rate)} sublabel="Annual, fixed" />
      </div>

      <div className="mt-6 rounded-card border border-line bg-surface p-4 shadow-lacquer">
        <div className="mb-2 flex items-center justify-between text-eyebrow-sm uppercase text-muted">
          <span>Repayment progress</span>
          <span>
            {formatCurrency(data.repaid_amount)} of {formatCurrency(data.original_principal)} repaid ·{' '}
            {data.repaid_percentage}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent" style={{ width: `${data.repaid_percentage}%` }} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-display-xs text-fg">Payment schedule</h2>
            <span className="text-micro text-muted">Next {data.payment_schedule.length}</span>
          </div>
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-eyebrow-sm uppercase text-muted">
                <th className="px-2 pb-2">Due</th>
                <th className="px-2 pb-2">Amount</th>
                <th className="px-2 pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.payment_schedule.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-2 py-6 text-caption text-muted">
                    No payments scheduled yet.
                  </td>
                </tr>
              )}
              {data.payment_schedule.map((entry) => (
                <tr key={entry.due_date}>
                  <td className="border-b border-line px-2 py-3 text-caption text-fg">{formatDate(entry.due_date)}</td>
                  <td className="border-b border-line px-2 py-3 text-caption font-semibold text-fg">
                    {formatCurrency(entry.amount)}
                  </td>
                  <td className="border-b border-line px-2 py-3">
                    <span
                      className={`text-eyebrow-sm uppercase ${
                        entry.status === 'due_next' ? 'text-accent' : 'text-muted'
                      }`}
                    >
                      {entry.status === 'due_next' ? 'Due next' : 'Scheduled'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-display-xs text-fg">Payment history</h2>
            <span className="text-micro text-muted">{data.payment_history.length} payments recorded</span>
          </div>
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-eyebrow-sm uppercase text-muted">
                <th className="px-2 pb-2">Paid</th>
                <th className="px-2 pb-2">Method</th>
                <th className="px-2 pb-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {data.payment_history.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-2 py-6 text-caption text-muted">
                    Nothing paid yet.
                  </td>
                </tr>
              )}
              {data.payment_history.map((entry) => (
                <tr key={`${entry.paid_date}-${entry.method}`}>
                  <td className="border-b border-line px-2 py-3 text-caption text-fg">{formatDate(entry.paid_date)}</td>
                  <td className="border-b border-line px-2 py-3 text-caption text-muted">{entry.method ?? '—'}</td>
                  <td className="border-b border-line px-2 py-3 text-caption font-semibold text-mint-500">
                    {formatCurrency(entry.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
