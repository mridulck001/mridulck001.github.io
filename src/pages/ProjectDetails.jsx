import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'

export function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Project Not Found
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          The requested project case study does not exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </main>
    )
  }

  const cs = project.caseStudy

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to All Projects</span>
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
          {project.domain}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-1 text-base text-[var(--text-secondary)]">{project.subtitle}</p>
        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
            >
              {t}
            </span>
          ))}
        </div>

        {project.links?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90 ${
                  link.primary
                    ? 'bg-[var(--accent-primary)] text-slate-950'
                    : 'border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
                }`}
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="mt-8 space-y-6">
        {cs ? (
          <>
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Problem Statement &amp; Goal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {cs.problem}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
                <strong>Goal:</strong> {cs.goal}
              </p>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Architecture &amp; Implementation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {cs.architecture}
              </p>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Evaluation &amp; Results
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {cs.evaluation}
              </p>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Limitations &amp; Scope Notes
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {cs.limitations}
              </p>
            </section>
          </>
        ) : (
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Technical Highlights
            </h2>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  )
}
