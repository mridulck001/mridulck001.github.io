import { Award, GraduationCap } from 'lucide-react'
import { motion } from 'motion/react'
import { SectionHeading } from '../components/SectionHeading'
import { educationList } from '../data/experience'

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border)] bg-[var(--bg-alt)]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <SectionHeading
          kicker="Academic Background"
          title="Education"
          subtitle="Undergraduate computer science degree and school board academic records."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {educationList.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {edu.level}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{edu.period}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                  {edu.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {edu.institution} · <span className="font-mono text-xs">{edu.board}</span>
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                  {edu.details}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                  <Award className="h-3.5 w-3.5" />
                  <span>{edu.score}</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">{edu.board}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
