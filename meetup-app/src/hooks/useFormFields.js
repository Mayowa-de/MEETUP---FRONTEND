import { useState } from 'react'

/**
 * Small form helper: tracks values and field errors, clears a field's
 * error as the user edits it, and focuses the first invalid field.
 */
export default function useFormFields(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current))
  }

  /** Shows field errors (e.g. from the server) and focuses the first one. */
  function showErrors(nextErrors) {
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) document.getElementsByName(firstInvalid)[0]?.focus()
    return !firstInvalid
  }

  /** Runs validation; returns true when the form is valid. */
  function check() {
    return showErrors(validate(values))
  }

  return { values, errors, showErrors, handleChange, check }
}
