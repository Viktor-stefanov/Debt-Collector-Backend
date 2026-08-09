export type CreditorStatus = 'paid' | 'active' | 'scheduled' | 'pending' | 'overdue'

const STATUS_STYLES: Record<CreditorStatus, { label: string; dot: string; text: string; border: string }> = {
  paid: {
    label: 'Paid',
    dot: 'bg-mint-500',
    text: 'text-mint-500',
    border: 'border-mint-500',
  },
  active: {
    label: 'Active',
    dot: 'bg-gold-500',
    text: 'text-gold-500',
    border: 'border-gold-500',
  },
  scheduled: {
    label: 'Scheduled',
    dot: 'bg-gold-500',
    text: 'text-gold-500',
    border: 'border-gold-500',
  },
  pending: {
    label: 'Pending',
    dot: 'bg-ash-400',
    text: 'text-ash-400',
    border: 'border-ash-400',
  },
  overdue: {
    label: 'Overdue',
    dot: 'bg-ferrari-500',
    text: 'text-ferrari-500',
    border: 'border-ferrari-500',
  },
}

export function StatusBadge({ status }: { status: CreditorStatus }) {
  const { label, dot, text, border } = STATUS_STYLES[status]

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border bg-transparent px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${text} ${border}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
