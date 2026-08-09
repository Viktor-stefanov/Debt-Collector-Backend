import { Link } from 'react-router-dom'

export function CtaBand() {
  return (
    <section className="bg-accent px-6 md:px-8 lg:px-11 py-12 lg:py-14 2xl:py-20 3xl:py-24">
      <div className="mx-auto flex w-full max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2.5">
          <p className="text-eyebrow uppercase text-accent-fg/65">No card required</p>
          <h2 className="max-w-[20ch] font-display text-display-lg md:text-display-xl xl:text-display-2xl 2xl:text-display-3xl text-accent-fg">
            Know the number.
          </h2>
        </div>

        <div className="flex flex-col items-start gap-3.5">
          <p className="max-w-[44ch] text-body md:text-body-lg 2xl:text-body-xl text-accent-fg/80">
            Set up your first creditor in under two minutes. Keep it free until you are tracking
            five.
          </p>
          {/* Focus ring uses the dark token, not the usual accent one — this button sits on gold. */}
          <Link
            to="/signup"
            className="inline-flex h-12 w-full items-center justify-center rounded-card bg-accent-fg px-7 text-button uppercase text-accent transition-opacity hover:opacity-90 md:w-auto outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-fg"
          >
            Create free account
          </Link>
        </div>
      </div>
    </section>
  )
}
