// Compression: when may a level be replaced by a stand-in.
//
// The whole reason to build a tower is to avoid simulating from the ground up.
// You want to run a country without running three hundred million people. That
// is only legitimate if the compressed level REPRODUCES what expanding would
// have done, and the honest way to know is to measure it rather than assume it.
//
// The test is a commuting square. Take a world, run it two ways over the same
// steps, once with a subtree expanded and once with that subtree collapsed to a
// surrogate, and compare the move trajectories. If the two paths agree the
// square commutes and the abstraction is earned. If they diverge the surrogate
// is a different model wearing the same name, and stacking on top of it
// compounds the error.
//
// A level that does not compress, or whose surrogate does not track, is
// reported as an honest negative rather than stacked.

import { Agent } from '@/code/agent/agent'
import { Id } from '@/code/tool/identity'
import { Kernel, run } from '@/code/engine/tick'
import { Move, MOVES, MoveKind } from '@/code/move/move'
import { World, childrenOf, copyWorld, requireAgent } from '@/code/agent/world'
import { aggregateWorld } from '@/code/aggregate/aggregate'

export type Rung = {
  level: number
  // agents standing at this level
  unitCount: number
  // mean members per unit, the compression factor at this rung
  compression: number
  // trajectory disagreement between expanding and collapsing this rung, in
  // [0, 1]. Zero is a perfectly commuting square.
  commutingError: number
}

// A rung is clean only if it actually compresses (more than one member per
// unit) and its surrogate tracks the expansion. Both halves matter. A rung that
// compresses by a factor of one has bought nothing, and a rung that compresses
// hugely while diverging has bought a wrong answer cheaply.
export function isCleanRung(input: {
  rung: Rung
  errorBound?: number
}): boolean {
  const bound = input.errorBound ?? 0.25

  return (
    input.rung.compression > 1 && input.rung.commutingError <= bound
  )
}

// What a tower of clean rungs reaches. A top simulation of N units over L rungs
// each compressing by C stands in for N * C^L ground agents. This is the scale
// accounting that says whether the approach is worth anything.
export function reach(input: {
  topUnits: number
  rungs: Rung[]
}): number {
  let count = input.topUnits

  for (const rung of input.rungs) {
    count *= rung.compression
  }

  return count
}

// Set an agent and everything under it to one resolution.
export function setResolution(input: {
  world: World
  agentId: Id
  resolution: Agent['resolution']
  deep?: boolean
}): void {
  const agent = requireAgent({ world: input.world, id: input.agentId })

  agent.resolution = input.resolution

  if (input.deep === false) {
    return
  }

  for (const child of childrenOf({ world: input.world, agent })) {
    setResolution({ ...input, agentId: child.id })
  }
}

// The disagreement between two move trajectories, as the fraction of steps
// where the two runs chose differently. A plain, hard-to-game measure: it does
// not average away a divergence and it cannot be improved by a loose tolerance.
export function trajectoryError(input: {
  left: Move[]
  right: Move[]
}): number {
  const count = Math.min(input.left.length, input.right.length)

  if (count === 0) {
    return 0
  }

  let differing = 0

  for (let index = 0; index < count; index++) {
    if (input.left[index]!.kind !== input.right[index]!.kind) {
      differing++
    }
  }

  return differing / count
}

// The distribution over moves a run produced. Used for the softer comparison,
// two runs can differ step by step while producing the same mix, and that is a
// weaker but still useful kind of agreement worth reporting separately.
export function moveDistribution(moves: Move[]): Record<MoveKind, number> {
  const tally = {} as Record<MoveKind, number>

  for (const move of MOVES) {
    tally[move] = 0
  }

  for (const move of moves) {
    tally[move.kind]++
  }

  if (moves.length > 0) {
    for (const move of MOVES) {
      tally[move] /= moves.length
    }
  }

  return tally
}

export function distributionError(input: {
  left: Record<MoveKind, number>
  right: Record<MoveKind, number>
}): number {
  let total = 0

  for (const move of MOVES) {
    total += Math.abs(input.left[move] - input.right[move])
  }

  // Total variation distance, half the L1 gap between two distributions.
  return total / 2
}

export type SquareResult = {
  expanded: Move[]
  collapsed: Move[]
  commutingError: number
  distributionError: number
  compression: number
}

// The commuting square itself. Runs the SAME starting world twice, changing
// only whether the named subtree is expanded or collapsed, and reports how far
// the two paths drifted.
//
// This is the measurement the package exists to make. Everything else is
// scaffolding around it.
export function commutingSquare(input: {
  world: World
  kernel: Kernel
  subtreeId: Id
  agentId: Id
  problemId: Id
  steps: number
}): SquareResult {
  const expandedWorld = copyWorld(input.world)

  setResolution({
    world: expandedWorld,
    agentId: input.subtreeId,
    resolution: 'expand',
  })
  aggregateWorld(expandedWorld)

  const collapsedWorld = copyWorld(input.world)

  // Collapse the subtree root only. Its members still exist and still feed the
  // rollup, they simply stop being consulted when it chooses.
  setResolution({
    world: collapsedWorld,
    agentId: input.subtreeId,
    resolution: 'surrogate',
    deep: false,
  })
  aggregateWorld(collapsedWorld)

  const expanded = run({
    world: expandedWorld,
    kernel: input.kernel,
    agentId: input.agentId,
    problemId: input.problemId,
    steps: input.steps,
  })

  const collapsed = run({
    world: collapsedWorld,
    kernel: input.kernel,
    agentId: input.agentId,
    problemId: input.problemId,
    steps: input.steps,
  })

  const subtree = requireAgent({
    world: input.world,
    id: input.subtreeId,
  })

  return {
    expanded,
    collapsed,
    commutingError: trajectoryError({ left: expanded, right: collapsed }),
    distributionError: distributionError({
      left: moveDistribution(expanded),
      right: moveDistribution(collapsed),
    }),
    compression: Math.max(1, subtree.childIds.length),
  }
}

// Count the agents at each level, so a rung can report what it stands for.
export function unitsByLevel(world: World): Map<number, number> {
  const tally = new Map<number, number>()

  for (const agent of world.agents.values()) {
    tally.set(agent.level, (tally.get(agent.level) ?? 0) + 1)
  }

  return tally
}
