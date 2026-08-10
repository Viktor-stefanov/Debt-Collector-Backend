import { forwardRef, type InputHTMLAttributes } from 'react'

type CheckboxFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
}

export const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(
  function CheckboxField({ label, className, ...input }, ref) {
    return (
      <label className={`flex items-center gap-2.5 text-caption text-muted ${className ?? ''}`}>
        <input
          type="checkbox"
          ref={ref}
          className="h-4 w-4 accent-accent outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          {...input}
        />
        {label}
      </label>
    )
  },
)
