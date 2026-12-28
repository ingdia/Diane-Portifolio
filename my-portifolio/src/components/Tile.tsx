import { signature, type Palette } from './patterns'

export const TILE = 60

/** The stripes of the tile, corner to corner. Goes in the <defs> of each drawing. */
export function TileStripes({ id, palette = signature }: { id: string; palette?: Palette }) {
  const bands = [...palette.near].reverse().concat(palette.far)
  const width = 1 / bands.length
  const soften = 0.004

  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={TILE} y2={TILE}>
      {bands.flatMap((color, i) => [
        <stop key={`${i}-start`} offset={i === 0 ? 0 : i * width + soften} stopColor={color} />,
        <stop key={`${i}-end`} offset={(i + 1) * width - soften} stopColor={color} />,
      ])}
    </linearGradient>
  )
}

/**
 * The one drawing behind every pattern on the site, after imigongo, the
 * Rwandan art of raised geometric lines. A little larger than its cell, so
 * no seam shows between tiles.
 */
function Tile({ stripes }: { stripes: string }) {
  return <rect x={-0.5} y={-0.5} width={TILE + 1} height={TILE + 1} fill={`url(#${stripes})`} />
}

export default Tile
