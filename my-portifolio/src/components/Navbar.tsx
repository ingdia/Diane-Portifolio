import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  const { pathname } = useLocation()
  const [section, setSection] = useState('')
  const [open, setOpen] = useState(false)
  const active = pathname === '/' ? section : pathname.startsWith('/work/') ? 'projects' : ''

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

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="main-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
        className="order-last grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-mist md:hidden dark:hover:bg-soot"
      >
        {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
      </button>
      <nav
        id="main-menu"
        aria-label="Main"
        className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-ink/15 bg-white px-5 pb-4 sm:px-8 md:static md:flex md:flex-row md:border-0 md:p-0 dark:border-white/20 dark:bg-ink`}
      >
        {links.map(({ id, label }) => (
          <Link
            key={id}
            to={`/#${id}`}
            onClick={() => setOpen(false)}
            aria-current={active === id ? 'true' : undefined}
            className={`py-2.5 font-medium underline-offset-8 hover:underline md:px-3.5 ${
              active === id ? 'text-blue underline decoration-2 dark:text-sky' : ''
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </>
  )
}

export default Navbar
