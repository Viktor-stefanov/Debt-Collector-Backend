import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/domains/shared/utils/cn'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, type, ...props }, ref) {
    return (
      <input
        ref={ref}
        type={type}
        data-slot="input"
        className={cn(
          'h-12 w-full rounded-card border border-line bg-bg px-4 text-body text-fg outline-none transition-colors',
          'placeholder:text-muted/60 hover:border-line/80',
          'focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          'aria-invalid:border-danger aria-invalid:focus-visible:outline-danger',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    )
  },
)
