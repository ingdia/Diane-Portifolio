import type { Tone } from '../data/projects'

export const INK = '#17100e'
export const WHITE = '#fffaf7'
export const EARTH = '#a63a1c'
export const BLUE = '#0b4fc4'

export interface Palette {
  /** Rings of the centred diamonds, outside to inside. */
  centre: string[]
  /** Rings of the diamonds between them. */
  corner: string[]
  /** Ground and stripes of the zigzag. */
  ground: string
  stripes: string[]
}

/** The full imigongo colours, for the hero, the footer and the bars. */
export const signature: Palette = {
  centre: [INK, WHITE, EARTH, WHITE, INK],
  corner: [EARTH, WHITE, INK, WHITE, BLUE],
  ground: WHITE,
  stripes: [INK, EARTH, INK, BLUE],
}

const duo = (base: string, line: string, spark: string): Palette => ({
  centre: [base, line, base, line, spark],
  corner: [line, base, line, base, line],
  ground: base,
  stripes: [line, line, line, spark],
})

/** Two close shades and one spark, calm enough to sit behind a screenshot. */
export const toned: Record<Tone, Palette> = {
  blue: duo('#0b4fc4', '#083c98', '#9cc4ff'),
  earth: duo('#a63a1c', '#7f2912', '#ffab8f'),
  ink: duo('#17100e', '#3b2a24', '#c4502d'),
  clay: duo('#f3d9cd', '#e3b39d', '#a63a1c'),
}
