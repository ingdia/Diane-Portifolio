import { Link } from 'react-router-dom'
import logo from '../assets/logo-mark.png'
import Navbar from './Navbar'
import ThemeSwitcher from './ThemeSwic'

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-ink">
      <div className="wrap flex h-16 items-center gap-2 sm:gap-4">
        <Link to="/" className="mr-auto shrink-0">
          <img src={logo} alt="Diane Ingabire, home" width={134} height={72} className="h-8 w-auto sm:h-10 dark:invert" />
        </Link>
        <Navbar />
        <ThemeSwitcher />
      </div>
    </header>
  )
}

export default Header
