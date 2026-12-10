import { useId } from 'react'

/** Labelled <select> styled to match TextField. */
export default function SelectField({ label, error, options, id, ...selectProps }) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const errorId = error ? `${selectId}-error` : undefined

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={selectId} className="text-sm font-medium text-text">
        {label}
      </label>
      <select
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={`h-10 w-full rounded-md border bg-surface px-3 text-sm text-text focus:outline-2 focus:outline-primary ${
          error ? 'border-danger' : 'border-border'
        }`}
        {...selectProps}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
