import { useEffect } from 'react'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Services from '../sections/Services'

function HomePage() {
  useEffect(() => {
    document.title = 'Diane Ingabire, software engineer'
  }, [])

  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Services />
    </main>
  )
}

export default HomePage
