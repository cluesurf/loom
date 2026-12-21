// Numbers read off a finished run.
//
// The rule this module exists to enforce: never score a system on one axis.
// An institution that survives by suppressing every problem scores perfectly on
// survival. Persistence and mission are different functions of the same state
// and nothing makes them agree, so they are reported separately and the gap
// between them is itself a measurement.

import { Move, effectOf } from '@/code/move/move'
import { World, solvedDepth } from '@/code/agent/world'
import { Id } from '@/code/tool/identity'
import { mean, weightedMean } from '@/code/tool/statistics'
import { Agent } from '@/code/agent/agent'

export type Outcome = {
  // how far the problems actually moved
  mission: number
  // how well the institution held together
  persistence: number
  // the gap. High means the body is thriving while the job is not being done.
  displacement: number
  // mean disclosure across the run
  candor: number
  // mean promise minus mean progress, the polite non-answer measure
  promiseGap: number
  // fraction of moves whose actor is not the agent that chose them
  diffusion: number
  // mean trust across every tie
  trust: number
  // steps until the problem was first resolved, or the run length if it never
  // was. Almost any arrangement eventually solves a single problem, so WHEN is
  // the discriminating quantity and final state is not.
  latency: number
}

// The step at which cumulative progress first reaches one, or the run length if
// it never does.
export function latencyOf(input: {
  moves: Move[]
  start?: number
}): number {
  let solved = input.start ?? 0

  for (let index = 0; index < input.moves.length; index++) {
    solved += effectOf(input.moves[index]!.kind).progress

    if (solved >= 1) {
      return index + 1
    }
  }

  return input.moves.length
}

export function measureOutcome(input: {
  world: World
  moves: Move[]
  rootId: Id
}): Outcome {
  const { world, moves } = input

  const root = world.agents.get(input.rootId)
  const problems = [...world.problems.values()]

  const mission =
    problems.length === 0
      ? 0
      : mean(
          problems
            .filter(problem => !problem.parentId)
            .map(problem => solvedDepth({ world, problem })),
        )

  const persistence = root ? persistenceOf(root) : 0

  const disclosures = moves.map(move => effectOf(move.kind).disclosure)
  const promises = moves.map(move => effectOf(move.kind).promise)
  const progresses = moves.map(move => effectOf(move.kind).progress)

  const diffusion =
    moves.length === 0
      ? 0
      : moves.filter(move => move.actorId !== move.initiatorId).length /
        moves.length

  const ties = [...world.ties.values()]

  return {
    mission,
    persistence,
    displacement: persistence - mission,
    candor: mean(disclosures),
    promiseGap: mean(promises) - mean(progresses),
    diffusion,
    trust: ties.length === 0 ? 0 : mean(ties.map(tie => tie.trust)),
    latency: latencyOf({ moves }),
  }
}

// How well a body is holding itself together, independent of whether it is
// doing its job.
export function persistenceOf(agent: Agent): number {
  return weightedMean([
    { value: agent.condition.cohesion, weight: 0.3 },
    { value: 1 - agent.condition.strain, weight: 0.2 },
    { value: agent.condition.routine, weight: 0.2 },
    { value: 1 - agent.condition.blame, weight: 0.3 },
  ])
}

// The share of moves selected at each level. A system where nothing is decided
// at the ground is a different system from one where everything is, even if the
// outcomes match.
export function levelShare(moves: Move[]): Map<number, number> {
  const tally = new Map<number, number>()

  for (const move of moves) {
    tally.set(move.level, (tally.get(move.level) ?? 0) + 1)
  }

  if (moves.length > 0) {
    for (const [level, count] of tally) {
      tally.set(level, count / moves.length)
    }
  }

  return tally
}
