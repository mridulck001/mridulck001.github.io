import { motion } from 'motion/react'
import { SectionHeading } from '../components/SectionHeading'
import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="border-b border-[var(--border)] bg-transparent py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <SectionHeading
          kicker="Capabilities"
          title="Technical Skills"
          subtitle="Grouped by engineering domain, distinguishing hands-on practical experience from working knowledge."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 backdrop-blur-md transition-colors hover:border-[var(--accent-border)]"
            >
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {group.title}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{group.subtitle}</p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-alt)]/80 px-3.5 py-2 transition-colors hover:border-[var(--accent-border)]"
                  >
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {skill.name}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                        skill.level === 'Practical'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          : 'bg-[var(--surface)] text-[var(--text-muted)]'
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
