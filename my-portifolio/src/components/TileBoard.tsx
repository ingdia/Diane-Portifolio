import { useId } from 'react'
import { usePattern } from '../context/PatternContext'
import { turnAt, type Turns } from './patterns'
import Tile, { TILE, TileStripes } from './Tile'

interface TileBoardProps {
  columns: number
  rows: number
  /** Leave out to follow, and let the visitor change, the shared pattern. */
  turns?: Turns
  className?: string
  /** Classes for each tile, for example a turn on hover. */
  tileClass?: string
  /** True for the tiles that something else covers. */
  covered?: (column: number, row: number) => boolean
}

/** Separate tiles that turn smoothly. Decorative, so it is hidden from screen readers. */
function TileBoard({ columns, rows, turns, className = '', tileClass = '', covered }: TileBoardProps) {
  const id = useId()
  const shared = usePattern()
  const cells = Array.from({ length: columns * rows }, (_, i) => ({ column: i % columns, row: Math.floor(i / columns) }))

  return (
    <svg aria-hidden viewBox={`0 0 ${columns * TILE} ${rows * TILE}`} className={`block ${className}`}>
      <defs>
        <TileStripes id={id} />
      </defs>
      {cells
        .filter(({ column, row }) => !covered?.(column, row))
        .map(({ column, row }) => (
          <g
            key={`${column}-${row}`}
            transform={`translate(${column * TILE} ${row * TILE})`}
            onClick={turns ? undefined : () => shared.turn((row % 2) * 2 + (column % 2))}
            className={turns ? undefined : 'cursor-pointer'}
          >
            <g className={`tile ${tileClass}`} style={{ transform: `rotate(${turnAt(turns ?? shared.turns, column, row) * 90}deg)` }}>
              <Tile stripes={id} />
            </g>
          </g>
        ))}
    </svg>
  )
}

export default TileBoard
