import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { Sun, Moon } from 'lucide-react'

export default function ThemeSwitcher() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('ThemeSwitcher must be used inside ThemeProvider')

  const { theme, toggleTheme } = context
  const Icon = theme === 'light' ? Moon : Sun

  return (
    <button
      type="button"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg hover:bg-mist dark:hover:bg-soot"
      onClick={toggleTheme}
    >
      <Icon size={20} aria-hidden />
    </button>
  )
}
