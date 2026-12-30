import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-alt)]/70 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center sm:px-10 lg:px-12">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {profile.name}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {profile.roleHeadline} · Built with React, Vite &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent-primary)]"
            >
              {s.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-[var(--accent-primary)]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
