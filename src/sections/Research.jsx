import { Award, BookOpen } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { certifications, publication, researchInterests } from '../data/research'

export function Research() {
  return (
    <section id="research" className="border-b border-[var(--border)] bg-[var(--bg-alt)]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <SectionHeading
          kicker="Publications &amp; Credentials"
          title="Research &amp; Certifications"
          subtitle="Peer-reviewed research, experimental ML focus areas, and verified technical training."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <article className="rounded-2xl border border-[var(--accent-border)] bg-[var(--surface)] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                <BookOpen className="h-3.5 w-3.5" />
                {publication.badge}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">{publication.domain}</span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
              “{publication.title}”
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {publication.description}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-4">
              {publication.meta.map((item) => (
                <div key={item.label}>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-[var(--text-primary)]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {researchInterests.map((item) => (
              <article
                key={item.title}
                className="flex-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  {item.scope}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="mb-5 flex items-center gap-2">
            <Award className="h-4 w-4 text-[var(--accent-primary)]" />
            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
              Technical Training &amp; Certifications
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-alt)] p-3.5"
              >
                <p className="text-xs font-semibold text-[var(--text-primary)]">{cert.title}</p>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                  {cert.issuer} · {cert.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
