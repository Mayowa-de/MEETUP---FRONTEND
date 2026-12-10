/** Form-level error message, announced to screen readers when it appears. */
export default function FormAlert({ children }) {
  if (!children) return null
  return (
    <p role="alert" className="rounded-md border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
      {children}
    </p>
  )
}
