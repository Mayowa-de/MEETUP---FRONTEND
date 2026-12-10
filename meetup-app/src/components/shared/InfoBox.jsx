/** Light-blue note box used on auth screens (e.g. invitations, reset links). */
export default function InfoBox({ title, children }) {
  return (
    <div className="rounded-md bg-primary/5 p-4 text-sm">
      <p className="font-medium text-text">{title}</p>
      <p className="mt-2 text-xs text-muted">{children}</p>
    </div>
  )
}
