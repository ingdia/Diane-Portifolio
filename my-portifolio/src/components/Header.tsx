import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo-mark.png'
import { profile } from '../data/profile'
import Imigongo from './Imigongo'
import MobileMenu from './MobileMenu'
import Navbar from './Navbar'
import { sections } from './sections'
import ThemeSwitcher from './ThemeSwic'

/** Matches Tailwind's `md`, where the links replace the menu button. */
const DESKTOP = 768
/** The band and the bar together, `h-3` and `h-17`. */
const HEIGHT = 80

function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const [section, setSection] = useState('')
  const [atTop, setAtTop] = useState(true)
  const [onHero, setOnHero] = useState(true)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('hero')
      setAtTop(window.scrollY < 8)
      setOnHero(!!hero && hero.getBoundingClientRect().bottom > HEIGHT)

      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      const passed = sections.filter(({ id }) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= window.innerHeight / 2
      })
      setSection(atBottom ? 'contact' : (passed.at(-1)?.id ?? ''))
    }
    const resize = () => {
      if (window.innerWidth >= DESKTOP) setOpen(false)
      update()
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', resize)
    }
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', close)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', close)
    }
  }, [open])

  const active = home ? section : pathname.startsWith('/work/') ? 'projects' : ''
  const dark = open || (home && onHero)
  const surface = dark
    ? `text-white ${atTop && !open ? 'bg-transparent' : 'bg-ink'}`
    : `bg-white dark:bg-ink ${atTop ? '' : 'shadow-[0_1px_0_rgb(23_16_14/0.12)] dark:shadow-[0_1px_0_rgb(255_255_255/0.18)]'}`

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${surface}`}>
      <Imigongo size={24} className="h-3!" />
      <div className="wrap flex h-17 items-center gap-1">
        <Link to="/" onClick={() => setOpen(false)} className="mr-auto flex shrink-0 items-center gap-3 sm:gap-4">
          <img src={logo} alt="Home" width={134} height={72} className={`h-9 w-auto sm:h-10 ${dark ? 'invert' : 'dark:invert'}`} />
          <span className="border-l border-current/35 pl-3 leading-tight sm:pl-4 md:hidden lg:block">
            <span className="block font-semibold">{profile.name}</span>
            <span className="block text-sm">Software engineer</span>
          </span>
        </Link>
        <Navbar active={active} />
        <ThemeSwitcher />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="-mr-2.5 grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-current/10 md:hidden"
        >
          {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
        </button>
      </div>
      {open && <MobileMenu active={active} onClose={() => setOpen(false)} />}
    </header>
  )
}

export default Header
