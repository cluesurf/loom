// What a move is worth to the agent considering it. This is the plug point that
// makes a scenario a scenario: the kernel never knows why anyone does anything,
// it only asks a payoff function to score the options.
//
// A payoff is the game-theoretic layer, and it is the ONLY place preferences
// turn into behaviour. Game theory lives exactly here and nowhere else in the
// package. It takes the state as given and returns a ranking. It has nothing to
// say about how the state got that way, which is why the rest of the kernel
// exists around it.

import { Agent } from '@/code/agent/agent'
import { Id } from '@/code/tool/identity'
import { MoveKind, effectOf } from '@/code/move/move'
import { Problem, World, findTie, requireAgent } from '@/code/agent/world'
import {
  inclination,
  isWatched,
  permits,
} from '@/code/rule/constraint'

export type Scoring = {
  move: MoveKind
  // Contribution of each drive, before weighting. Kept so an experiment can
  // report WHY a move won and not only that it won.
  parts: Record<string, number>
  utility: number
}

export type PayoffFunction = (input: {
  world: World
  agent: Agent
  problem: Problem
  move: MoveKind
}) => Scoring

// The default payoff. Every term is derived from the move's catalog effect, the
// agent's drive weights, and the constraints on the agent. No constant here is
// specific to a scenario: a scenario differs by its weights and its rulebook,
// not by editing this function.
export const standardPayoff: PayoffFunction = input => {
  const { world, agent, problem, move } = input
  const effect = effectOf(move)
  const weighting = agent.weighting

  // Exposure from ACTING. Scaled by how bad the thing being handled is, by
  // whether the agent is watched, and by how much the body punishes people who
  // surface things.
  //
  // Deliberately NOT scaled by visibility. Visibility drives the cost of
  // inaction below, and if it drove both, the two would rise together and the
  // ranking could never flip, which makes the world static no matter what else
  // is true. How many people are watching a problem is a reason to deal with
  // it, not a reason to fear dealing with it.
  const watched = isWatched({
    rulebook: world.rulebook,
    agentId: agent.id,
  })
  const exposure =
    effect.exposure *
    (0.5 + 0.5 * problem.severity) *
    (watched ? 1.25 : 1) *
    (0.5 + agent.condition.blame)

  // Exposure from INACTION. A visible problem left unsolved is its own kind of
  // trouble, and without this term doing nothing is costless and therefore
  // always optimal, which makes the whole model static.
  //
  // The threshold is the progress at which a move counts as dealing with the
  // matter. Below it the agent carries the standing embarrassment of the
  // problem, scaled by how visible it is and how far from solved.
  const DEALT_WITH = 0.3
  const neglect =
    problem.visibility *
    (1 - problem.solved) *
    Math.max(0, DEALT_WITH - effect.progress)

  // Serving the parent and serving the members pull apart. A move that raises
  // an issue upward serves the public and the members and costs the parent,
  // which is exactly the bind a middle position is in.
  const parentCost = effect.disclosure * problem.severity - neglect
  const memberGain = effect.progress + effect.disclosure * 0.3

  const parts: Record<string, number> = {
    solveProblem: weighting.solveProblem * effect.progress * problem.severity,
    servePublic: weighting.servePublic * (effect.progress - neglect),
    serveSelf: weighting.serveSelf * (effect.promise * 0.2 - exposure - neglect),
    serveParent: weighting.serveParent * -parentCost,
    serveMembers: weighting.serveMembers * memberGain,
    // Following the rule means not exceeding your authority, which is
    // measured as not promising more than you can deliver. It is deliberately
    // NOT a blanket reward for low exposure, because that would make every
    // quiet move win by construction and put the answer in by hand.
    followRule:
      weighting.followRule *
      agent.condition.routine *
      (1 - Math.max(0, effect.promise - effect.progress)),
    keepTies: weighting.keepTies * (effect.promise - effect.disclosure * 0.5),
    tellTruth: weighting.tellTruth * effect.disclosure,
    avoidRisk: weighting.avoidRisk * -(exposure + neglect),
  }

  let utility = 0

  for (const value of Object.values(parts)) {
    utility += value
  }

  // Rules tilt the ranking without removing the option.
  const tilt = inclination({
    rulebook: world.rulebook,
    agentId: agent.id,
    move,
  })

  utility += tilt
  parts.rule = tilt

  return { move, parts, utility }
}

// The moves an agent may actually consider, after the rulebook removes the
// forbidden ones. Sorted, so the option order never depends on iteration order.
export function availableMoves(input: {
  world: World
  agentId: Id
  moves: MoveKind[]
}): MoveKind[] {
  return input.moves
    .filter(move =>
      permits({
        rulebook: input.world.rulebook,
        agentId: input.agentId,
        move,
      }),
    )
    .slice()
    .sort()
}

// How much the agent believes the target of a move will act on it. Reads the
// tie, so the same move to a trusted and a distrusted counterpart is worth
// different amounts. Unused by standardPayoff, supplied for scenarios that want
// relational stakes in the ranking.
export function relianceOn(input: {
  world: World
  fromId: Id
  toId: Id
}): number {
  const tie = findTie(input)

  if (!tie) {
    return 0
  }

  // A tie only carries weight if the holder is actually depending on it.
  return tie.trust * tie.reliance
}

// The parent's stake in a member's move, read through the containment chain
// rather than assumed. Supplied for scenarios where a member weighs the cost to
// whoever is above them.
export function parentOf(input: {
  world: World
  agent: Agent
}): Agent | undefined {
  return input.agent.parentId
    ? requireAgent({ world: input.world, id: input.agent.parentId })
    : undefined
}
