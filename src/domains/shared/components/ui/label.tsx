import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import { Label as LabelPrimitive } from 'radix-ui'
import { cn } from '@/domains/shared/utils/cn'

export const Label = forwardRef<
  ElementRef<typeof LabelPrimitive.Root>,
  ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(function Label({ className, ...props }, ref) {
  return (
    <LabelPrimitive.Root
      ref={ref}
      data-slot="label"
      className={cn(
        'text-body-sm font-semibold text-fg select-none',
        'peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
        className,
      )}
      {...props}
    />
  )
})
