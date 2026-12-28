import { useId } from 'react'
import { usePattern } from '../context/PatternContext'
import { turnAt, type Palette, type Turns } from './patterns'
import Tile, { TILE, TileStripes } from './Tile'

interface ImigongoProps {
  /** Leave out to follow the pattern the visitor makes. */
  turns?: Turns
  palette?: Palette
  /** Width of one repeat (two tiles), in pixels. */
  size?: number
  className?: string
}

/** Fills its box with a repeating pattern. */
function Imigongo({ turns, palette, size = 120, className = '' }: ImigongoProps) {
  const id = useId()
  const shared = usePattern()
  const shown = turns ?? shared.turns

  return (
    <svg aria-hidden className={`block ${className}`} width="100%" height="100%">
      <defs>
        <TileStripes id={`${id}-stripes`} palette={palette} />
        <pattern id={id} width={TILE * 2} height={TILE * 2} patternUnits="userSpaceOnUse" patternTransform={`scale(${size / (TILE * 2)})`}>
          {[0, 1, 2, 3].map((i) => {
            const column = i % 2
            const row = Math.floor(i / 2)
            return (
              <g key={i} transform={`translate(${column * TILE} ${row * TILE}) rotate(${turnAt(shown, column, row) * 90} ${TILE / 2} ${TILE / 2})`}>
                <Tile stripes={`${id}-stripes`} />
              </g>
            )
          })}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

export default Imigongo
