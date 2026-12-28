import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Turns } from '../components/patterns'

const DIAMONDS: Turns = [2, 3, 1, 0]

interface PatternContextType {
  turns: Turns
  /** Turns one of the four tiles by a quarter. */
  turn: (index: number) => void
  mix: () => void
  reset: () => void
}

const PatternContext = createContext<PatternContextType | undefined>(undefined)

/** Holds the pattern the visitor makes, which the borders of the whole site follow. */
export function PatternProvider({ children }: { children: ReactNode }) {
  const [turns, setTurns] = useState<Turns>(DIAMONDS)

  const turn = (index: number) => setTurns((now) => now.map((value, i) => (i === index ? value + 1 : value)) as Turns)

  // One tile always turns, so the button never seems to do nothing.
  const mix = () =>
    setTurns((now) => {
      const sure = Math.floor(Math.random() * 4)
      return now.map((value, i) => value + (i === sure ? 1 + Math.floor(Math.random() * 3) : Math.floor(Math.random() * 4))) as Turns
    })

  return <PatternContext.Provider value={{ turns, turn, mix, reset: () => setTurns(DIAMONDS) }}>{children}</PatternContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePattern() {
  const context = useContext(PatternContext)
  if (!context) throw new Error('usePattern must be used inside PatternProvider')
  return context
}
