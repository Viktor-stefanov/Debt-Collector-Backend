import { Link } from 'react-router-dom'
import { PhotoBackdrop } from '../shared/components/ui/PhotoBackdrop'

export function Hero() {
  return (
    <section className="relative isolate px-6 md:px-8 lg:px-11 pt-12 pb-32 md:pt-14 md:pb-36 lg:pt-16 2xl:pt-24 2xl:pb-44 3xl:pt-28">
      <PhotoBackdrop variant="wipe" />

      <div className="relative mx-auto w-full max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl">
        {/* gap widens faster than the type: display line-heights below 1 let descenders spill past the line box */}
        {/* capped well short of the container so no line reaches the pale end of the wipe */}
        <div className="flex max-w-[44ch] flex-col items-start gap-4 text-left md:gap-5 lg:max-w-[52ch] xl:gap-6 2xl:gap-8 3xl:gap-10">
          {/* the backdrop stays dark in both themes, so this copy is pinned to light values rather than --fg/--line */}
          <span className="inline-flex items-center gap-2 rounded-full border border-diamond/25 px-3.5 py-2 text-eyebrow uppercase text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            For freelancers and small business owners
          </span>

          <h1 className="max-w-[16ch] font-display text-display-lg text-diamond md:text-display-xl lg:text-display-2xl xl:text-display-3xl 2xl:text-display-4xl 3xl:text-display-5xl">
            Owe like a <span className="text-accent">professional</span>.
          </h1>

          <p className="text-body text-ash-300 md:text-body-lg 2xl:text-body-xl">
            Every supplier, every schedule, every due date in one black-and-gold ledger. Client
            Tracker tells you what leaves your account next — before it does.
          </p>

          <div className="flex w-full flex-col items-start gap-2.5 sm:w-auto sm:flex-row">
            <Link
              to="/sign-up"
              className="inline-flex h-12 items-center rounded-card bg-accent px-7 text-button uppercase text-accent-fg transition-colors hover:bg-accent-hover w-full justify-center sm:w-auto outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Create free account
            </Link>
            {/* plain <a>: routing a same-page anchor would push a pointless history entry */}
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center rounded-card border border-diamond/30 px-7 text-button uppercase text-diamond transition-colors hover:border-accent hover:text-accent w-full justify-center sm:w-auto outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              See how it works
            </a>
          </div>

          <p className="text-caption text-ash-400">
            Free while you have fewer than five clients. No card.
          </p>
        </div>
      </div>
    </section>
  )
}
