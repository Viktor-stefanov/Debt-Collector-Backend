import { Link } from 'react-router-dom'
import { useClients } from '../shared/hooks/useClients'
import type { ClientListItem, ClientStatus } from '../shared/types/client'
import { formatCurrency, formatDate, formatRate } from '../shared/utils/format'
import { Button } from '../shared/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../shared/components/ui/card'
import { Progress } from '../shared/components/ui/progress'
import { StatusBadge } from '../shared/components/ui/StatusBadge'

const STATUS_ORDER: ClientStatus[] = ['paid', 'active', 'scheduled', 'pending', 'overdue']

function TrendPlaceholder() {
  return (
    <div className="mt-4 flex items-center gap-2 border-t border-dashed border-line pt-3">
      <span className="h-1.5 flex-1 rounded-full border border-dashed border-line" />
      <span className="text-nano text-muted">Trend unavailable</span>
    </div>
  )
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="px-6 py-6">
        <p className="text-eyebrow-sm uppercase text-muted">{label}</p>
        <p className="mt-3 font-display text-figure-lg text-fg">{value}</p>
        <TrendPlaceholder />
      </CardContent>
    </Card>
  )
}

function UpcomingRow({ client }: { client: ClientListItem }) {
  return (
    <Link
      to={`/dashboard/clients/${client.id}`}
      className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-b-0 group"
    >
      <span className="text-body-sm font-semibold text-fg group-hover:text-accent">{client.name}</span>
      <span className="flex items-baseline gap-4">
        <span className="font-display text-figure-sm text-fg">
          {formatCurrency(client.next_payment_amount!)}
        </span>
        <span className="w-20 text-right text-nano text-muted">
          {formatDate(client.next_payment_date!)}
        </span>
      </span>
    </Link>
  )
}

export function DashboardPage() {
  const { data, isPending, error } = useClients()

  if (isPending) return <p className="text-muted">Loading dashboard…</p>
  if (error) return <p className="text-danger">Failed to load dashboard: {error.message}</p>

  const activeCount = data.clients.filter((c) => c.status === 'active').length
  const overdueCount = data.clients.filter((c) => c.status === 'overdue').length

  const principalSum = data.clients.reduce((sum, c) => sum + Number(c.original_principal), 0)
  const repaidSum = data.clients.reduce((sum, c) => sum + Number(c.repaid_amount), 0)
  const repaidShare = principalSum === 0 ? 0 : (repaidSum / principalSum) * 100

  const upcoming = data.clients
    .filter((c) => c.next_payment_date !== null)
    .sort((a, b) => a.next_payment_date!.localeCompare(b.next_payment_date!))
    .slice(0, 5)

  const statusCounts = STATUS_ORDER.map((status) => ({
    status,
    count: data.clients.filter((c) => c.status === status).length,
  }))

  return (
    <div className="w-full max-w-6xl px-6 py-10">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-eyebrow uppercase text-accent">CT Client Tracker · Overview</p>
          <h1 className="font-display text-display-lg text-fg">Dashboard</h1>
        </div>
        <Button asChild>
          <Link to="/dashboard/clients/new">New client</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Total outstanding" value={formatCurrency(data.total_outstanding)} />
        <KpiCard label="Active clients" value={String(activeCount)} />
        <KpiCard label="Overdue clients" value={String(overdueCount)} />
        <KpiCard label="Repaid this period" value={formatRate(String(repaidShare))} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="px-6 pt-6">
            <CardTitle className="text-display-xs">Upcoming payments</CardTitle>
          </CardHeader>
          <CardContent className="px-6 py-4">
            {upcoming.length === 0 ? (
              <p className="py-6 text-center text-body-sm text-muted">No scheduled payments.</p>
            ) : (
              upcoming.map((client) => <UpcomingRow key={client.id} client={client} />)
            )}
          </CardContent>
          <div className="flex justify-end px-6 pb-6">
            <Button asChild variant="link" size="sm" className="px-0">
              <Link to="/dashboard/clients">View all →</Link>
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader className="px-6 pt-6">
            <CardTitle className="text-display-xs">By status</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 px-6 py-6">
            {statusCounts.map(({ status, count }) => (
              <div key={status} className="flex items-center gap-4">
                <span className="w-24 shrink-0">
                  <StatusBadge status={status} />
                </span>
                <Progress value={data.count === 0 ? 0 : (count / data.count) * 100} className="flex-1" />
                <span className="w-8 text-right font-display text-figure-sm text-fg">{count}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
