const highlights = [
  'Coordinate your teams',
  'Turn meetings into action',
  'Keep your community connected',
]

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="size-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M3 8.5l3.25 3.25L13 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className="size-4"
      aria-hidden="true"
    >
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
    </svg>
  )
}

/**
 * Two-column layout shared by the authentication screens:
 * a navy brand panel on the left (large screens only) and the
 * form card centred on the canvas on the right.
 */
export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-[420px] shrink-0 flex-col bg-navy px-12 py-16 text-white lg:flex">
        <p className="text-2xl font-semibold tracking-tight">meetup</p>

        <h2 className="mt-20 text-[28px] leading-tight font-semibold">
          One place.
          <br />
          Shared purpose.
        </h2>
        <p className="mt-6 max-w-[300px] text-sm text-white/80">
          Bring your people, plans and everyday work together.
        </p>

        <ul className="mt-8 flex flex-col gap-6 text-sm">
          {highlights.map((item) => (
            <li key={item} className="flex items-center gap-4">
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-10 text-xs text-white/80">
          Built for organizations. Designed for people.
        </p>
      </aside>

      <main className="flex flex-1 flex-col items-center px-4 py-12 sm:px-8 lg:py-24">
        <div className="w-full max-w-[480px]">
          {children}
          <p className="mt-6 flex items-center gap-2 text-xs text-muted">
            <LockIcon />
            Secure account access · Meetup
          </p>
        </div>
      </main>
    </div>
  )
}
