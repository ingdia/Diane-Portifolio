import type { Tone } from '../data/projects'

/**
 * How the four tiles of a pattern are turned, in quarter turns:
 * top left, top right, bottom left, bottom right.
 */
export type Turns = [number, number, number, number]

export interface Palette {
  /** Bands around one corner of the tile, outside to inside. */
  near: string[]
  /** Bands around the opposite corner. */
  far: string[]
}

export const INK = '#17100e'
export const WHITE = '#fffaf7'
export const EARTH = '#a63a1c'
const BLUE = '#0b4fc4'

/** The imigongo colours, with the blue of the portrait. */
export const signature: Palette = {
  near: [INK, WHITE, EARTH, WHITE, INK],
  far: [EARTH, WHITE, INK, WHITE, BLUE],
}

const duo = (base: string, line: string): Palette => ({
  near: [base, line, base, line, base],
  far: [line, base, line, base, line],
})

/** Two close shades, calm enough to sit behind a screenshot. */
export const toned: Record<Tone, Palette> = {
  blue: duo('#0b4fc4', '#083c98'),
  earth: duo('#a63a1c', '#7f2912'),
  ink: duo('#17100e', '#3b2a24'),
  clay: duo('#f3d9cd', '#e3b39d'),
}

/** The turn of the tile at a column and row, when four tiles repeat. */
export const turnAt = (turns: Turns, column: number, row: number) => turns[(row % 2) * 2 + (column % 2)]
