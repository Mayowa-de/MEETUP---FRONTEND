const variants = {
  primary:
    'bg-primary text-white hover:bg-primary-hover disabled:bg-primary/60',
  secondary:
    'border border-border bg-surface text-text hover:bg-canvas disabled:text-muted',
}

/**
 * Shared button. Renders a <button> by default, or any element/component
 * passed as `as` (e.g. a router Link) so links can share button styling.
 */
export default function Button({
  as: Component = 'button',
  variant = 'primary',
  className = '',
  ...props
}) {
  return (
    <Component
      className={`inline-flex h-10 w-full items-center justify-center rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
