import { MotionConfig } from 'motion/react'
import { useState } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { Background3D } from './components/Background3D'
import { Footer } from './components/Footer'
import { IntroSplash } from './components/IntroSplash'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { ProjectDetails } from './pages/ProjectDetails'

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        {!introDone && <IntroSplash onComplete={() => setIntroDone(true)} />}

        <div className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
          <Background3D />

          <div className="relative z-10">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-slate-950"
            >
              Skip to main content
            </a>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home introDone={introDone} />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="*" element={<Home introDone={introDone} />} />
            </Routes>
            <Footer />
          </div>
        </div>
      </HashRouter>
    </MotionConfig>
  )
}
