// Upward aggregation. A composite's apparent state is DERIVED from its members,
// and this is the function that derives it.
//
// This is what makes "an institution is not a separate thing" a claim with
// teeth rather than a slogan. The composite is stored as an agent for the same
// reason a cache is stored, it needs identity across steps, and a cache that
// cannot be recomputed is just an assertion. Running this is what keeps the
// materialisation honest.

import { Agent, DRIVES, STOCKS, Weighting } from '@/code/agent/agent'
import { World, childrenOf } from '@/code/agent/world'
import { mean, variance, weightedMean } from '@/code/tool/statistics'

// Roll one composite up from its immediate children. Depth-first, so a whole
// tower settles in one call on the root.
export function aggregate(input: {
  world: World
  agent: Agent
}): void {
  const children = childrenOf(input)

  if (children.length === 0) {
    return
  }

  for (const child of children) {
    aggregate({ world: input.world, agent: child })
  }

  const { agent } = input
  const sayOf = (child: Agent): number => agent.influence[child.id] ?? 1

  // Stocks pool. A department's money is its members' money.
  for (const stock of STOCKS) {
    let total = 0

    for (const child of children) {
      total += child.holding[stock]
    }

    agent.holding[stock] = total
  }

  // Drives are a weighted mean under the leader or the influence map. A
  // leader-run body takes its leader's preferences almost entirely, a
  // routine-run body takes the average, which is why the same members produce
  // different institutions under different procedures.
  const weighting = {} as Weighting

  for (const drive of DRIVES) {
    if (agent.procedure === 'leader' && agent.leaderId) {
      const leader = children.find(child => child.id === agent.leaderId)

      weighting[drive] = leader
        ? leader.weighting[drive]
        : mean(children.map(child => child.weighting[drive]))

      continue
    }

    weighting[drive] = weightedMean(
      children.map(child => ({
        value: child.weighting[drive],
        weight: sayOf(child),
      })),
    )
  }

  agent.weighting = weighting

  // Cohesion is how much the members agree. Strain is how far apart their
  // drives are pulled, which is the quantity a middle position feels.
  agent.condition.cohesion = 1 - spreadOfDrives(children)
  agent.condition.strain = spreadOfDrives(children)
  agent.condition.candor = mean(
    children.map(child => child.condition.candor),
  )
  agent.condition.blame = mean(
    children.map(child => child.condition.blame),
  )
  agent.condition.routine = mean(
    children.map(child => child.condition.routine),
  )
}

// Mean variance across the drive vector, normalised into [0, 1]. Zero when
// every member wants the same thing.
export function spreadOfDrives(children: Agent[]): number {
  if (children.length < 2) {
    return 0
  }

  const spreads = DRIVES.map(drive =>
    variance(children.map(child => child.weighting[drive])),
  )

  // Drive weights live in [0, 1], so the variance of a set of them is at most
  // 0.25, and dividing by that puts the spread on the same scale.
  return Math.min(1, mean(spreads) / 0.25)
}

// Aggregate the whole world, roots downward. Call after building or after any
// change to a leaf, so composites never read a stale rollup.
export function aggregateWorld(world: World): void {
  for (const agent of world.agents.values()) {
    if (!agent.parentId) {
      aggregate({ world, agent })
    }
  }
}
