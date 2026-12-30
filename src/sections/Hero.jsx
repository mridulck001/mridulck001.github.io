import { Download, Rocket } from 'lucide-react'
import { motion } from 'motion/react'
import { profile } from '../data/profile'

const easeCurve = [0.22, 1, 0.36, 1]

const lineItem = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: easeCurve },
  }),
}

export function Hero({ introDone }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const animateState = introDone ? 'visible' : 'hidden'

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center sm:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <motion.h1
          custom={0.12}
          initial="hidden"
          animate={animateState}
          variants={lineItem}
          className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.85rem]"
        >
          Engineering intelligent AI &amp; Python systems.
        </motion.h1>

        <motion.p
          custom={0.32}
          initial="hidden"
          animate={animateState}
          variants={lineItem}
          className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-lg"
        >
          Building applied machine learning pipelines, computer vision tools, Python backends, and embedded AIoT systems.
        </motion.p>

        <motion.div
          custom={0.52}
          initial="hidden"
          animate={animateState}
          variants={lineItem}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-200 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg transition-all hover:bg-white active:scale-[0.98]"
          >
            <Rocket className="h-4 w-4" />
            <span>Explore My Work</span>
          </button>

          <a
            href={profile.resumeUrl}
            download="Mridul_Kumar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-colors hover:border-[var(--accent-border)]"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
