import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  const { pathname } = useLocation()
  const [section, setSection] = useState('')
  const active = pathname === '/' ? section : pathname.startsWith('/work/') ? 'work' : ''

  useEffect(() => {
    const update = () => {
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      const passed = links.filter(({ id }) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= window.innerHeight / 2
      })
      setSection(atBottom ? 'contact' : (passed.at(-1)?.id ?? ''))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return (
    <nav aria-label="Main" className="flex">
      {links.map(({ id, label }) => (
        <Link
          key={id}
          to={`/#${id}`}
          aria-current={active === id ? 'true' : undefined}
          className={`px-2.5 py-2.5 font-semibold underline-offset-8 hover:underline sm:px-4 ${
            active === id ? 'text-blue underline decoration-2 dark:text-sky' : ''
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}

export default Navbar
