import { useId } from 'react'

/**
 * Labelled text input with optional hint and error message.
 * The hint and error are linked to the input with aria-describedby
 * so screen readers announce them.
 */
export default function TextField({ label, hint, error, id, ...inputProps }) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = hint ? `${inputId}-hint` : undefined
  const errorId = error ? `${inputId}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-text">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`h-10 w-full rounded-md border bg-surface px-3 text-sm text-text placeholder:text-muted focus:outline-2 focus:outline-offset-0 focus:outline-primary ${
          error ? 'border-danger' : 'border-border'
        }`}
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
