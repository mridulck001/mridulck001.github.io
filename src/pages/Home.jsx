import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Education } from '../sections/Education'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Research } from '../sections/Research'
import { Skills } from '../sections/Skills'

export function Home({ introDone }) {
  return (
    <main id="main-content">
      <Hero introDone={introDone} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Research />
      <Contact />
    </main>
  )
}
