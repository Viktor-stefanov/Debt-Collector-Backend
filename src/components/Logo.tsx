type LogoProps = {
  withWordmark?: boolean
  size?: 'sm' | 'lg'
  className?: string
}

const badgeSizes = {
  sm: 'h-8 w-8 text-sm',
  lg: 'h-12 w-12 text-lg',
}

const wordmarkSizes = {
  sm: 'text-display-xs',
  lg: 'text-display-sm',
}

export function Logo({ withWordmark = true, size = 'sm', className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span
        className={`flex items-center justify-center rounded-card bg-accent font-display font-bold text-accent-fg ${badgeSizes[size]}`}
      >
        CT
      </span>
      {withWordmark && (
        <span className={`font-display text-fg ${wordmarkSizes[size]}`}>Creditor Tracker</span>
      )}
    </div>
  )
}
