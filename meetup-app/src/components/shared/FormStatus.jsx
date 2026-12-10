/** Polite status message (e.g. "Email sent"), announced to screen readers. */
export default function FormStatus({ children }) {
  return (
    <p role="status" className="text-sm text-success empty:hidden">
      {children}
    </p>
  )
}
