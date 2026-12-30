import { ExternalLink, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <section id="contact" className="bg-transparent py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-7 backdrop-blur-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                Get In Touch
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Open to AI/ML, Python &amp; Embedded Engineering Roles
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Available for applied AI/ML engineering roles, Python backend builds, computer vision projects, and research collaborations.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)]/80 px-5 py-4 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)]"
                >
                  <span className="font-display text-base">{s.label}</span>
                  <ExternalLink className="h-4 w-4 text-[var(--text-secondary)]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
