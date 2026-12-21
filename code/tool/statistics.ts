// Small numeric helpers shared across the library. Kept here so a measure and a
// policy never grow their own copy of a mean.

export function clamp(input: {
  value: number
  low?: number
  high?: number
}): number {
  const low = input.low ?? 0
  const high = input.high ?? 1

  return Math.max(low, Math.min(high, input.value))
}

export function mean(values: number[]): number {
  if (values.length === 0) {
    return 0
  }

  let total = 0

  for (const value of values) {
    total += value
  }

  return total / values.length
}

export function weightedMean(
  entries: { value: number; weight: number }[],
): number {
  let total = 0
  let weight = 0

  for (const entry of entries) {
    total += entry.value * entry.weight
    weight += entry.weight
  }

  return weight === 0 ? 0 : total / weight
}

export function variance(values: number[]): number {
  if (values.length === 0) {
    return 0
  }

  const centre = mean(values)

  return mean(values.map(value => (value - centre) ** 2))
}

// Mean absolute difference between two equal-length series. The basic distance
// used to score a surrogate against the trajectory it is standing in for.
export function meanAbsoluteDifference(input: {
  left: number[]
  right: number[]
}): number {
  const count = Math.min(input.left.length, input.right.length)

  if (count === 0) {
    return 0
  }

  let total = 0

  for (let index = 0; index < count; index++) {
    total += Math.abs(input.left[index]! - input.right[index]!)
  }

  return total / count
}
