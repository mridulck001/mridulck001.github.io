import { motion } from 'motion/react'
import { useState } from 'react'
import { ArchitecturePanel } from '../components/ArchitecturePanel'
import { SectionHeading } from '../components/SectionHeading'
import { profile } from '../data/profile'

export function About() {
  const [paused, setPaused] = useState(false)

  return (
    <section
      id="about"
      className="border-b border-[var(--border)] bg-[var(--bg-alt)]/55 py-16 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12"
      >
        <SectionHeading
          kicker="About Me"
          title="Engineering at the Intersection of AI &amp; Systems"
          subtitle="Turning machine learning models, computer vision pipelines, and embedded hardware into reliable real-world software."
        />

        <div className="mb-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-md lg:col-span-7 sm:p-8">
            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              <p>{profile.about.summary}</p>
              <p>{profile.about.details}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Focus
                </span>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  AI/ML &amp; Vision
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Stack
                </span>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Python, Flask, React
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Hardware
                </span>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Jetson, ESP32, Arduino
                </p>
              </div>
            </div>
          </div>

          {/* Static-Position 3D Revolving Double-Sided Portrait Card */}
          <div
            className="flex justify-center lg:col-span-5"
            style={{ perspective: '1200px' }}
          >
            <motion.div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              animate={paused ? undefined : { rotateY: [0, 360] }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-[380px] w-full max-w-sm rounded-3xl shadow-2xl"
            >
              {/* Front Face */}
              <div
                style={{ backfaceVisibility: 'hidden' }}
                className="absolute inset-0 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)]"
              >
                <img
                  src={profile.portraitUrl}
                  alt="Mridul Kumar portrait"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-4 left-5 right-5">
                  <p className="font-display text-base font-bold text-white">{profile.name}</p>
                  <p className="font-mono text-[11px] text-cyan-300">
                    AI/ML &amp; Python Developer
                  </p>
                </div>
              </div>

              {/* Back Face */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 overflow-hidden rounded-3xl border border-[var(--accent-border)] bg-[var(--surface)]"
              >
                <img
                  src={profile.workspaceUrl}
                  alt="Mridul Kumar working at lab"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-4 left-5 right-5">
                  <p className="font-display text-base font-bold text-white">Engineering Lab</p>
                  <p className="font-mono text-[11px] text-cyan-300">
                    Applied AI · Computer Vision · AIoT
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <ArchitecturePanel />
      </motion.div>
    </section>
  )
}
