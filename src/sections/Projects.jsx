import { useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../data/projects'

const filterTabs = [
  { id: 'all', label: 'All Archive' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'cv', label: 'Computer Vision' },
  { id: 'iot-edge', label: 'IoT & Edge' },
  { id: 'backend', label: 'Backend & Web' },
]

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const featuredProjects = projects.filter((p) => p.featured)
  const archiveProjects = projects.filter((p) => {
    if (activeFilter === 'all') return !p.featured
    return !p.featured && p.categories.includes(activeFilter)
  })

  return (
    <section id="projects" className="border-b border-[var(--border)] bg-[var(--bg-alt)]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <SectionHeading
          kicker="Selected Work"
          title="Featured Projects &amp; Case Studies"
          subtitle="Core engineering projects with documented architectures, evaluation metrics, and explicit limitations."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-16 border-t border-[var(--border)] pt-12">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Projects Archive
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Additional applied ML, AIoT, computer vision, and analytics builds ({archiveProjects.length} shown)
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter archive projects">
              {filterTabs.map((tab) => {
                const isActive = tab.id === activeFilter
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {archiveProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
