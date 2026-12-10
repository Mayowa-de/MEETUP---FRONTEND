import { useId } from 'react'

/**
 * White card used by every authentication screen:
 * brand, optional icon, eyebrow label, title, description, then content.
 */
export default function AuthCard({ eyebrow, title, description, icon, children }) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      // wrap-anywhere stops long unbroken text (e.g. long email addresses)
      // from pushing the card wider than small screens.
      className="rounded-lg border border-border bg-surface p-6 wrap-anywhere sm:p-8"
    >
      <p className="text-lg font-semibold text-primary">meetup</p>
      {icon && <div className="mt-6 text-text">{icon}</div>}
      {eyebrow && (
        <p className="mt-6 text-xs font-medium tracking-wide text-primary uppercase">
          {eyebrow}
        </p>
      )}
      <h1 id={titleId} className="mt-6 text-[28px] leading-tight font-semibold">
        {title}
      </h1>
      {description && <p className="mt-5 text-sm text-muted">{description}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}
