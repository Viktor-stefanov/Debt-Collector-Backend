import { cn } from '@/domains/shared/utils/cn'

const PHOTO_SRC = '/hero.jpg'

// Warm-graded: desaturate the photo, then push it toward gold so it agrees with --accent
// instead of sitting cool against it. The ash/diamond greys are blue-leaning, so an
// ungraded photo reads as a separate palette from the brand.
const PHOTO_GRADE = 'grayscale(0.78) sepia(0.24) brightness(0.6) contrast(1.06)'

// Noir is hardcoded rather than tokenised: the anchors stay dark in light mode, so they
// must not follow --bg.
const NOIR = '10, 9, 8'

const GRADIENTS = {
  // Near-solid noir across the copy side, opening to the photo on the far side.
  wipe: (deg: number) =>
    `linear-gradient(${deg}deg,` +
    ` rgba(${NOIR}, 0.98) 0%,` +
    ` rgba(${NOIR}, 0.96) 36%,` +
    ` rgba(${NOIR}, 0.72) 58%,` +
    ` rgba(${NOIR}, 0.34) 78%,` +
    ` rgba(${NOIR}, 0.12) 100%)`,
  // Gold pools in the leading corner and decays into noir behind the copy.
  bloom: (deg: number) =>
    `linear-gradient(${deg}deg,` +
    ` rgba(201, 162, 39, 0.34) 0%,` +
    ` rgba(201, 162, 39, 0.12) 22%,` +
    ` rgba(${NOIR}, 0.68) 52%,` +
    ` rgba(${NOIR}, 0.94) 100%)`,
}

type PhotoBackdropProps = {
  variant: 'wipe' | 'bloom'
  /** Mirrors the diagonal, so two anchors on one page can close the axis rather than repeat it. */
  flip?: boolean
  className?: string
}

export function PhotoBackdrop({ variant, flip = false, className }: PhotoBackdropProps) {
  const angle = variant === 'wipe' ? 115 : 135
  const deg = flip ? 180 - angle : angle

  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      // Solid noir underneath, so a missing/slow photo degrades to the current flat look.
      style={{ backgroundColor: `rgb(${NOIR})` }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${PHOTO_SRC})`, filter: PHOTO_GRADE }}
      />
      <div className="absolute inset-0" style={{ backgroundImage: GRADIENTS[variant](deg) }} />
    </div>
  )
}
