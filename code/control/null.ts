// Null baselines. Every positive claim needs a case where the answer should be
// no, and these are the cases. A result that survives none of them is a
// property of the harness rather than of the model.

import { World, copyWorld } from '@/code/agent/world'
import { DRIVES } from '@/code/agent/agent'
import { PayoffFunction, Scoring } from '@/code/incentive/payoff'
import { MOVES } from '@/code/move/move'
import { Rng } from '@/code/tool/rng'
import { aggregateWorld } from '@/code/aggregate/aggregate'

// Flatten every agent's drives to the same value. Incentives no longer
// distinguish anyone, so any behaviour that persists here was not caused by the
// incentives, and any claim about incentives must show a difference against it.
export function flattenDrives(input: {
  world: World
  value?: number
}): World {
  const copy = copyWorld(input.world)
  const value = input.value ?? 0.5

  for (const agent of copy.agents.values()) {
    for (const drive of DRIVES) {
      agent.weighting[drive] = value
    }
  }

  aggregateWorld(copy)

  return copy
}

// Remove every constraint. If an outcome is unchanged, the rulebook did nothing
// and no claim about rules is supportable from that run.
export function stripRules(world: World): World {
  const copy = copyWorld(world)

  copy.rulebook.byAgent.clear()

  return copy
}

// Flatten the hierarchy: every agent becomes a root with no members. If a
// result holds here too, it was never about structure.
export function flattenHierarchy(world: World): World {
  const copy = copyWorld(world)

  for (const agent of copy.agents.values()) {
    agent.parentId = undefined
    agent.childIds = []
    agent.level = 0
  }

  return copy
}

// A payoff that ignores everything and ranks moves by name. The floor: any
// measured structure in a run against this is an artefact of the engine, not of
// anyone's preferences.
export const indifferentPayoff: PayoffFunction = input => {
  const parts: Record<string, number> = {}
  const index = MOVES.indexOf(input.move)

  return { move: input.move, parts, utility: -index }
}

// A payoff that ranks moves by a seeded draw, so the comparison is against
// noise rather than against nothing. The draw is seeded and the same move in
// the same step always scores the same, so the run stays reproducible.
export function scrambledPayoff(input: { rng: Rng }): PayoffFunction {
  const cache = new Map<string, number>()

  return ({ agent, move, problem }): Scoring => {
    const key = `${agent.id}|${move}|${problem.id}`

    let score = cache.get(key)

    if (score === undefined) {
      score = input.rng.next()
      cache.set(key, score)
    }

    return { move, parts: {}, utility: score }
  }
}
