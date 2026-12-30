export function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      {kicker && (
        <span className="mb-2 inline-block font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
          {kicker}
        </span>
      )}
      <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}
