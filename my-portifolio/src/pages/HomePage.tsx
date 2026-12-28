import { useEffect } from 'react'
import Hero from '../sections/Hero'
import Projects from '../sections/Projects'
import Contributions from '../sections/Contributions'
import About from '../sections/About'

function HomePage() {
  useEffect(() => {
    document.title = 'Diane Ingabire, software engineer'
  }, [])

  return (
    <main>
      <Hero />
      <Projects />
      <Contributions />
      <About />
    </main>
  )
}

export default HomePage
