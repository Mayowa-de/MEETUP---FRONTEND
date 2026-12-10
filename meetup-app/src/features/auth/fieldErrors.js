/**
 * Turns the API's `errors: [{ field, message }]` into `{ formField: message }`.
 * `fieldMap` renames API fields to form field names, e.g. { name: 'fullName' }.
 */
export function toFieldErrors(apiErrors = [], fieldMap = {}) {
  return Object.fromEntries(
    apiErrors.map(({ field, message }) => [fieldMap[field] ?? field, message]),
  )
}
