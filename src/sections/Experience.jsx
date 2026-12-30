import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { SectionHeading } from '../components/SectionHeading'
import { experiences } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" className="border-b border-[var(--border)] bg-transparent py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <SectionHeading
          kicker="Professional Journey"
          title="Experience"
          subtitle="Engineering internships, institutional AIoT initiatives, and campus developer leadership."
        />

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:hidden before:w-px before:bg-[var(--border-strong)] md:before:block">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative md:pl-12"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute left-[11px] top-7 hidden h-3 w-3 rounded-full border-2 md:block ${
                  exp.current
                    ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald)] shadow-[0_0_12px_var(--accent-emerald)]'
                    : 'border-[var(--accent-primary)] bg-[var(--bg-base)]'
                }`}
              />

              <div
                className={`group rounded-2xl border p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] ${
                  exp.current
                    ? 'border-[var(--accent-border)] bg-[var(--surface)] shadow-lg'
                    : 'border-[var(--border)] bg-[var(--surface)]'
                }`}
              >
                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[11px] font-medium ${
                          exp.current
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                            : 'border border-[var(--border)] bg-[var(--bg-alt)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {exp.current && (
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-emerald)]" />
                        )}
                        {exp.type}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.organization}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] sm:flex-col sm:items-end sm:gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] px-2.5 py-1 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 grid gap-2.5 sm:grid-cols-1">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
