import { Link } from 'react-router-dom'
import { PhotoBackdrop } from '../shared/components/ui/PhotoBackdrop'

export function CtaBand() {
  return (
    <section className="relative isolate px-6 md:px-8 lg:px-11 py-16 lg:py-20 2xl:py-28 3xl:py-32">
      <PhotoBackdrop variant="bloom" flip />

      {/* row is reversed so the copy sits on the bloom's dark end while the gold pools in the empty half */}
      <div className="relative mx-auto flex w-full max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl flex-col gap-8 md:flex-row-reverse md:items-center md:justify-between">
        <div className="flex flex-col gap-2.5">
          {/* pinned to light values: the backdrop stays dark in both themes, so --fg would invert against it */}
          <p className="text-eyebrow uppercase text-ash-400">No card required</p>
          <h2 className="max-w-[20ch] font-display text-display-lg md:text-display-xl xl:text-display-2xl 2xl:text-display-3xl text-diamond">
            Know the number.
          </h2>
        </div>

        <div className="flex flex-col items-start gap-3.5">
          <p className="max-w-[44ch] text-body md:text-body-lg 2xl:text-body-xl text-ash-300">
            Set up your first client in under two minutes. Keep it free until you are tracking
            five.
          </p>
          <Link
            to="/sign-up"
            className="inline-flex h-12 w-full items-center justify-center rounded-card bg-accent px-7 text-button uppercase text-accent-fg transition-colors hover:bg-accent-hover md:w-auto outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Create free account
          </Link>
        </div>
      </div>
    </section>
  )
}
