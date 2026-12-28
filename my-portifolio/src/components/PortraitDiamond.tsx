import portrait from '../assets/diane.webp'
import { EARTH, INK, WHITE } from './patterns'

const WIDTH = 740
const HEIGHT = 616
const PHOTO = 272
const BAND = 16

/** From the photo outwards. */
const bands = [WHITE, INK, WHITE, EARTH, WHITE, INK]

const diamond = (r: number) => {
  const [x, y] = [WIDTH / 2, HEIGHT / 2]
  return `${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`
}

/** The portrait as the centre of an imigongo diamond. The bands run off the top and bottom. */
function PortraitDiamond({ className = '' }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Diane Ingabire, wearing blue, in front of a wooden wall"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
    >
      <clipPath id="portrait-diamond">
        <polygon points={diamond(PHOTO)} />
      </clipPath>
      {bands
        .map((fill, i) => (
          <polygon key={i} points={diamond(PHOTO + (i + 1) * BAND)} fill={fill} className="band" style={{ animationDelay: `${i * 70}ms` }} />
        ))
        .reverse()}
      <image href={portrait} x={WIDTH / 2 - 312} y={HEIGHT / 2 - 280} width={624} height={624} clipPath="url(#portrait-diamond)" />
    </svg>
  )
}

export default PortraitDiamond
