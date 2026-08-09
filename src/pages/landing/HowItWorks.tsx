type Step = {
  numeral: string
  title: string
  body: string
}

const STEPS: Step[] = [
  {
    numeral: '01',
    title: 'Add the creditor',
    body: 'Name, amount, and who they are. A supplier, a landlord, the friend who floated you a van deposit — one entry each, thirty seconds a piece.',
  },
  {
    numeral: '02',
    title: 'Set the terms',
    body: 'Instalments, interest, first due date. Creditor Tracker builds the full schedule and does the arithmetic you have been doing in a notes app.',
  },
  {
    numeral: '03',
    title: 'Get told first',
    body: 'Balances update as you record payments. Overdue turns red before anyone else notices, and the next number out is always on the first screen.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-16 px-6 md:px-8 lg:px-11 py-14 lg:py-16 2xl:py-20 3xl:py-24">
      <div className="mx-auto w-full max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl">
        <div className="flex flex-col gap-3">
          <p className="text-eyebrow uppercase text-accent">How it works</p>
          {/* measure lives on the heading itself: a ch cap on the wrapper would resolve against its 16px font, not the heading's */}
          <h2 className="max-w-[18ch] font-display text-display-lg md:text-display-xl xl:text-display-2xl 2xl:text-display-3xl text-fg">
            Three steps. Then it runs itself.
          </h2>
        </div>

        <div className="mt-8 grid gap-3.5 lg:grid-cols-3 2xl:mt-10 2xl:gap-5 3xl:gap-6">
          {STEPS.map((step) => (
            <div
              key={step.numeral}
              className="flex flex-col gap-3 rounded-b-card border border-t-2 border-line border-t-accent bg-surface px-5 pb-6 pt-5"
            >
              <p className="font-display text-display-lg text-accent xl:text-display-xl 2xl:text-display-2xl">
                {step.numeral}
              </p>
              <h3 className="font-display text-display-sm text-fg xl:text-display-md">{step.title}</h3>
              <p className="text-body-sm text-muted md:text-body xl:text-body-lg">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
