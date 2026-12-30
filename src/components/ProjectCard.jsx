import { ArrowRight, ExternalLink } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export function ProjectCard({ project }) {
  const [imgError, setImgError] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8
    setTilt({ x, y })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        rotateX: tilt.y,
        rotateY: tilt.x,
      }}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md transition-colors duration-300 hover:border-[var(--accent-border)] hover:shadow-2xl"
    >
      <div>
        {/* Domain Preview Image */}
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-alt)]">
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              draggable={false}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--accent-soft)] via-[var(--bg-alt)] to-indigo-500/10">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                {project.domain}
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-transparent opacity-80" />

          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
            <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-base)]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)] backdrop-blur-md">
              {project.domain}
            </span>
            {project.featured && (
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-primary)] backdrop-blur-md">
                Featured
              </span>
            )}
          </div>
        </div>

        <div className="p-5 pb-0">
          <h3 className="font-display text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
            {project.title}
          </h3>
          <p className="text-xs font-medium text-[var(--text-muted)]">{project.subtitle}</p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <ul className="mt-4 space-y-1.5">
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-alt)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="m-5 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
        <div className="flex flex-wrap items-center gap-3">
          {project.links?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors ${
                link.primary
                  ? 'text-[var(--accent-primary)] hover:underline'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>{link.label}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ))}
          {!project.links?.length && project.statusNote && (
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {project.statusNote}
            </span>
          )}
        </div>

        {project.caseStudy && (
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)]"
          >
            <span>Case Study</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        )}
      </div>
    </motion.article>
  )
}
