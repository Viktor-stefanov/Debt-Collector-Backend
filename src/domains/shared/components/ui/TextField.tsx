import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'

const INPUT_CLASS =
  'h-12 w-full rounded-card border border-line bg-bg px-3.5 text-body-sm text-fg outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
  hint?: string
  labelAction?: ReactNode
}

// Forwards the ref because react-hook-form binds the input through it — spreading
// register() onto a component that drops the ref leaves the field unregistered.
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, hint, labelAction, className, id, name, ...input },
  ref,
) {
  const fieldId = id ?? name
  const errorId = `${fieldId}-error`

  return (
    <div className={`flex flex-col gap-2 ${className ?? ''}`}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={fieldId} className="text-eyebrow uppercase text-muted">
          {label}
        </label>
        {labelAction}
      </div>
      <input
        id={fieldId}
        name={name}
        ref={ref}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={INPUT_CLASS}
        {...input}
      />
      {error ? (
        <p id={errorId} className="text-caption text-danger">
          {error}
        </p>
      ) : (
        hint && <p className="text-nano text-muted">{hint}</p>
      )}
    </div>
  )
})
