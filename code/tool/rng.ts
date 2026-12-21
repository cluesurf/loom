// Seeded deterministic pseudo-random number generator. Reproducibility is a hard
// requirement: a whole run is a pure function of (seed, parameters). Nothing in
// this package ever calls Math.random. Robustness comes from varying the SIZE of
// a world, not from averaging over seeds.

export type Rng = {
  // float in [0, 1)
  next(): number
  // integer in [0, max)
  nextInt(input: { max: number }): number
}

// mulberry32: small, fast, and adequate for tie-breaking and sampling.
export function makeRng(input: { seed: number }): Rng {
  let a = input.seed >>> 0

  const next = (): number => {
    a = (a + 0x6d2b79f5) | 0

    let t = Math.imul(a ^ (a >>> 15), 1 | a)

    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  return {
    next,
    nextInt: ({ max }) => Math.floor(next() * max),
  }
}

// Derive a child seed deterministically, so a scan reconstructs from one number.
export function deriveSeed(input: {
  base: number
  index: number
}): number {
  let h = (input.base ^ (input.index * 0x9e3779b9)) >>> 0

  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0

  return (h ^ (h >>> 16)) >>> 0
}
