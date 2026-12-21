// One step of the world, and the loop over steps.
//
// The step is deterministic. Agents are visited in id order, every tie-break is
// by name, and no part of it draws a random number. A run is a pure function of
// the world it started from.

import { Agent } from '@/code/agent/agent'
import { Move } from '@/code/move/move'
import { PayoffFunction, standardPayoff } from '@/code/incentive/payoff'
import { Bid, ResolveFunction, authorityResolve } from '@/code/resolve/resolve'
import { chooseMove } from '@/code/policy/policy'
import { clamp } from '@/code/tool/statistics'
import {
  Problem,
  World,
  chainUpward,
  findTie,
  requireAgent,
} from '@/code/agent/world'
import { effectOf } from '@/code/move/move'
import { aggregateWorld } from '@/code/aggregate/aggregate'
import { byId } from '@/code/tool/identity'

export type Kernel = {
  payoff: PayoffFunction
  resolve: ResolveFunction
  // Whether composites re-derive their state from members before each step.
  // Off means the tower runs on whatever the surrogates hold, which is the
  // cheap path and the one whose fidelity has to be earned.
  reaggregate: boolean
}

export const standardKernel: Kernel = {
  payoff: standardPayoff,
  resolve: authorityResolve,
  reaggregate: true,
}

// One agent meets one problem. Every level above the agent also forms a
// preference, and the resolver settles them.
export function step(input: {
  world: World
  kernel: Kernel
  agentId: string
  problemId: string
}): Move {
  const { world, kernel } = input
  const agent = requireAgent({ world, id: input.agentId })
  const problem = world.problems.get(input.problemId)

  if (!problem) {
    throw new Error(`no problem ${input.problemId}`)
  }

  const chain = chainUpward({ world, agent })

  const bids: Bid[] = chain.map(level => ({
    agent: level,
    choice: chooseMove({
      world,
      agent: level,
      problem,
      payoff: kernel.payoff,
    }),
  }))

  const settlement = kernel.resolve({ world, bids })

  const move: Move = {
    kind: settlement.move,
    actorId: settlement.actorId,
    initiatorId: settlement.initiatorId,
    approverId: settlement.approverId,
    problemId: problem.id,
    level: settlement.decidedAtLevel,
  }

  applyMove({ world, move, problem, chain })
  world.log.push(move)
  world.step++

  if (kernel.reaggregate) {
    aggregateWorld(world)
  }

  return move
}

// What a move does to the world. Kept separate from choosing it, so a scenario
// can score a counterfactual without committing it.
export function applyMove(input: {
  world: World
  move: Move
  problem: Problem
  chain: Agent[]
}): void {
  const { world, move, problem, chain } = input
  const effect = effectOf(move.kind)

  problem.solved = clamp({ value: problem.solved + effect.progress })

  // A problem that is not being dealt with gets noticed. The person keeps
  // coming back, it reaches more ears, and the standing cost of leaving it
  // grows. This is the only source of pressure in the world, and without it
  // the cheapest move stays optimal forever and nothing evolves.
  if (effect.progress < 0.05) {
    problem.visibility = clamp({
      value: problem.visibility + 0.02 * (1 - problem.solved),
    })
  } else {
    problem.visibility = clamp({ value: problem.visibility - 0.01 })
  }

  // Trust moves on the gap between what was promised and what happened, not on
  // what was said. A warm message that commits to nothing and delivers nothing
  // costs trust exactly as much as a cold one.
  const gap = Math.max(0, effect.promise - effect.progress)

  for (const level of chain) {
    const tie = findTie({
      world,
      fromId: problem.ownerId,
      toId: level.id,
    })

    if (!tie) {
      continue
    }

    tie.trust = clamp({
      value:
        tie.trust + effect.disclosure * 0.04 + effect.progress * 0.1 - gap * 0.2,
    })
    tie.strain = clamp({ value: tie.strain + gap * 0.15 })
    tie.clarity = clamp({
      value: tie.clarity + (effect.disclosure - 0.5) * 0.06 - gap * 0.1,
    })
  }

  // The body that acted learns from what acting cost it. Exposure without
  // progress raises blame, which raises the perceived risk of the next
  // exposing move. That is the loop by which a culture teaches itself caution
  // with nobody deciding to.
  const actor = world.agents.get(move.actorId)

  if (actor) {
    const punished = effect.exposure - effect.progress

    actor.condition.blame = clamp({
      value: actor.condition.blame + punished * 0.03,
    })
    actor.condition.candor = clamp({
      value: actor.condition.candor + (effect.disclosure - 0.5) * 0.02,
    })
    actor.condition.routine = clamp({
      value: actor.condition.routine + (effect.progress < 0 ? 0.01 : -0.005),
    })
  }
}

// Run the same agent against the same problem for a number of steps, returning
// the move log. The trajectory, not the endpoint, is what a surrogate has to
// reproduce.
export function run(input: {
  world: World
  kernel: Kernel
  agentId: string
  problemId: string
  steps: number
}): Move[] {
  const moves: Move[] = []

  for (let index = 0; index < input.steps; index++) {
    moves.push(step(input))
  }

  return moves
}

// Every agent that can act, in a stable order.
export function actingAgents(world: World): Agent[] {
  return [...world.agents.values()].sort(byId)
}
