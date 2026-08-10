type PreviewStatus = 'active' | 'overdue' | 'paid'

type PreviewRow = {
  initials: string
  name: string
  sub: string
  pct: number
  pctLabel: string
  amount: string
  due: string
  dueAmount: string
  status: PreviewStatus
}

const STATUS: Record<
  PreviewStatus,
  { label: string; text: string; border: string; dot: string; bar: string; due: string }
> = {
  active: {
    label: 'Active',
    text: 'text-accent',
    border: 'border-line',
    dot: 'bg-accent',
    bar: 'bg-accent',
    due: 'text-fg',
  },
  overdue: {
    label: 'Overdue',
    text: 'text-danger',
    border: 'border-danger',
    dot: 'bg-danger',
    bar: 'bg-danger',
    due: 'text-danger',
  },
  paid: {
    label: 'Paid',
    text: 'text-mint-500',
    border: 'border-mint-500',
    dot: 'bg-mint-500',
    bar: 'bg-mint-500',
    due: 'text-muted/70',
  },
}

const ROWS: PreviewRow[] = [
  {
    initials: 'MV',
    name: 'Marisa Van Der Berg',
    sub: '19 of 30 payments left',
    pct: 35,
    pctLabel: '35% repaid',
    amount: '€15.600,00',
    due: '15.08.2026',
    dueAmount: '€800,00',
    status: 'active',
  },
  {
    initials: 'YA',
    name: 'Yusuf Al-Rashid',
    sub: '20 of 24 payments left',
    pct: 17,
    pctLabel: '17% repaid',
    amount: '€27.500,00',
    due: '25.07.2026',
    dueAmount: '€1.375,00',
    status: 'overdue',
  },
  {
    initials: 'AB',
    name: 'Aisha Bello',
    sub: '7 of 24 payments left',
    pct: 71,
    pctLabel: '71% repaid',
    amount: '€12.250,00',
    due: '28.08.2026',
    dueAmount: '€1.750,00',
    status: 'active',
  },
  {
    initials: 'HL',
    name: 'Henrik Lund',
    sub: 'Settled in full',
    pct: 100,
    pctLabel: '100% repaid',
    amount: '€0,00',
    due: '—',
    dueAmount: 'No payment due',
    status: 'paid',
  },
]

export function AppPreview() {
  return (
    {/* lifted over the hero's lower scrim so the two read as one composition, not two stacked bands */}
    <section className="relative z-10 -mt-24 px-6 md:-mt-28 md:px-8 lg:px-11 pb-12 2xl:-mt-32 2xl:pb-20 3xl:pb-24">
      <div className="mx-auto w-full max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl overflow-hidden rounded-card border border-line bg-bg shadow-lacquer">
        <div className="flex items-center gap-3 border-b border-line px-3.5 py-2.5">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-line" />
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-line" />
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-line" />
          <span className="mx-auto max-w-[280px] flex-1 rounded-card border border-line bg-surface px-3 py-1.5 text-center text-micro text-muted/70">
            app.clienttracker.eu/clients
          </span>
        </div>

        <div className="px-5 pt-5 pb-6">
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-eyebrow uppercase text-accent">My clients</p>
              <p className="mt-2 font-display text-display-md text-fg xl:text-display-lg">Clients</p>
            </div>
            <div className="sm:text-right">
              <p className="text-eyebrow uppercase text-muted">Total outstanding</p>
              <p className="mt-2 font-display text-figure-lg text-fg md:text-figure-xl">€126.350,00</p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            {ROWS.map((row) => {
              const tone = STATUS[row.status]

              return (
                <div
                  key={row.name}
                  className="grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-3 rounded-card border border-line bg-surface px-3.5 py-3 lg:grid-cols-[32px_minmax(0,1.4fr)_0.8fr_0.9fr_0.9fr_auto]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg text-micro font-bold text-accent">
                    {row.initials}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-body-sm font-semibold text-fg">{row.name}</p>
                    <p className="truncate text-micro text-muted/70">{row.sub}</p>
                  </div>

                  <div className="hidden lg:flex lg:flex-col lg:gap-1.5">
                    <div className="h-1 overflow-hidden rounded-full bg-line">
                      <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${row.pct}%` }} />
                    </div>
                    <span className="text-micro text-muted">{row.pctLabel}</span>
                  </div>

                  <p className="text-right font-display text-figure-md text-fg">{row.amount}</p>

                  <div className="hidden lg:flex lg:flex-col lg:gap-1">
                    <span className={`text-caption font-semibold ${tone.due}`}>{row.due}</span>
                    <span className="text-micro text-muted/70">{row.dueAmount}</span>
                  </div>

                  {/* wraps under the name column on phones, where the grid is only three wide */}
                  <span
                    className={`col-start-2 inline-flex items-center gap-1.5 justify-self-start rounded-card border px-2.5 py-1.5 text-eyebrow uppercase lg:col-start-auto lg:justify-self-end ${tone.text} ${tone.border}`}
                  >
                    <span className={`h-1 w-1 rounded-full ${tone.dot}`} />
                    {tone.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
