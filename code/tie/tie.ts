// Ties are the edges. Directional, and there are many parallel ties between any
// two agents, because authority, funding, and trust are different graphs over
// the same nodes.
//
// A tie carries the RELATIONAL stocks. Money sits on an agent, so it appears in
// a budget. Trust sits on a pair, is directional, and does not. That is why two
// organisations with matching budgets behave differently, and why the
// difference is invisible to any node-level accounting.

import { Id } from '@/code/tool/identity'

export type TieKind =
  | 'authority'
  | 'employment'
  | 'funding'
  | 'oversight'
  | 'membership'
  | 'service'
  | 'information'

export type Tie = {
  id: Id
  fromId: Id
  toId: Id
  kinds: TieKind[]

  // Directional relational stocks. `trust` is what the holder extends to the
  // target, so a pair usually has two ties with two different values.
  trust: number
  power: number
  reliance: number
  strain: number
  clarity: number
}

export function makeTie(input: {
  fromId: Id
  toId: Id
  kinds: TieKind[]
  trust?: number
  power?: number
  reliance?: number
  strain?: number
  clarity?: number
}): Tie {
  return {
    id: `${input.fromId}->${input.toId}`,
    fromId: input.fromId,
    toId: input.toId,
    kinds: input.kinds,
    trust: input.trust ?? 0.5,
    power: input.power ?? 0.5,
    reliance: input.reliance ?? 0.5,
    strain: input.strain ?? 0,
    clarity: input.clarity ?? 0.5,
  }
}

export function tieId(input: { fromId: Id; toId: Id }): Id {
  return `${input.fromId}->${input.toId}`
}

// The asymmetry of a pair: how differently the two directions see each other.
// An agency that trusts itself while the public does not is not a paradox, it
// is two numbers, and collapsing them to one loses the state that matters.
export function trustAsymmetry(input: {
  forward?: Tie
  backward?: Tie
}): number {
  const forward = input.forward?.trust ?? 0
  const backward = input.backward?.trust ?? 0

  return Math.abs(forward - backward)
}
