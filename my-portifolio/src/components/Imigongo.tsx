import { useId } from 'react'

/**
 * Patterns after imigongo, the Rwandan art of raised geometric lines
 * in black, white and earth red. Blue is added to match the portrait.
 */

const INK = '#17100e'
const WHITE = '#fffaf7'
const EARTH = '#a63a1c'
const BLUE = '#0b4fc4'

const diamond = (cx: number, cy: number, r: number) => `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`

// Nested diamonds. The ones on the corners fill the gaps between the centred ones.
const centre = [INK, WHITE, EARTH, WHITE, INK]
const corner = [EARTH, WHITE, INK, WHITE, BLUE]
const corners = [
  [0, 0],
  [120, 0],
  [0, 120],
  [120, 120],
]

// Rows of stacked chevrons.
const stripes = [INK, EARTH, INK, BLUE]

interface ImigongoProps {
  pattern: 'diamonds' | 'zigzag'
  /** Width of one repeat, in pixels. */
  size?: number
  className?: string
}

function Imigongo({ pattern, size = 120, className = '' }: ImigongoProps) {
  const id = useId()

  return (
    <svg aria-hidden className={`block ${className}`} width="100%" height="100%">
      <defs>
        {pattern === 'diamonds' ? (
          <pattern id={id} width="120" height="120" patternUnits="userSpaceOnUse" patternTransform={`scale(${size / 120})`}>
            {corners.flatMap(([x, y]) =>
              corner.map((fill, i) => <polygon key={`${x}-${y}-${i}`} points={diamond(x, y, 60 - i * 12)} fill={fill} />),
            )}
            {centre.map((fill, i) => (
              <polygon key={i} points={diamond(60, 60, 60 - i * 12)} fill={fill} />
            ))}
          </pattern>
        ) : (
          <pattern id={id} width="80" height="80" patternUnits="userSpaceOnUse" patternTransform={`scale(${size / 80})`}>
            <rect width="80" height="80" fill={WHITE} />
            {[-1, 0, 1, 2, 3, 4, 5, 6].map((row) => {
              const y = row * 20
              return (
                <polygon
                  key={row}
                  points={`0,${y} 40,${y - 40} 80,${y} 80,${y + 13} 40,${y - 27} 0,${y + 13}`}
                  fill={stripes[(row + 4) % 4]}
                />
              )
            })}
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

export default Imigongo
