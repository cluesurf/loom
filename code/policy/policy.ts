// How an agent turns a situation into one move.
//
// A LEAF chooses by ranking its options with the payoff function. A COMPOSITE
// has no single mind, so its choice is produced by a stated procedure over its
// members. The two cases share one signature, which is what lets the engine
// walk a tower without knowing which rung it is on.

import { Agent, Procedure, isLeaf } from '@/code/agent/agent'
import { MoveKind, MOVES } from '@/code/move/move'
import { Problem, World, childrenOf } from '@/code/agent/world'
import {
  PayoffFunction,
  Scoring,
  availableMoves,
} from '@/code/incentive/payoff'

export type Choice = {
  move: MoveKind
  utility: number
  // Which agent's preference actually produced this move. For a leaf it is the
  // agent itself, for a composite it is whichever member carried the procedure.
  initiatorId: string
}

// Rank every permitted move for one agent. Deterministic: ties break on the
// move name, never on iteration order or a random draw.
export function rankMoves(input: {
  world: World
  agent: Agent
  problem: Problem
  payoff: PayoffFunction
  moves?: MoveKind[]
}): Scoring[] {
  const moves = availableMoves({
    world: input.world,
    agentId: input.agent.id,
    moves: input.moves ?? MOVES,
  })

  const scored = moves.map(move =>
    input.payoff({
      world: input.world,
      agent: input.agent,
      problem: input.problem,
      move,
    }),
  )

  return scored.sort((left, right) => {
    const byUtility = right.utility - left.utility

    if (byUtility !== 0) {
      return byUtility
    }

    return left.move < right.move ? -1 : left.move > right.move ? 1 : 0
  })
}

export function chooseLeaf(input: {
  world: World
  agent: Agent
  problem: Problem
  payoff: PayoffFunction
}): Choice {
  const ranked = rankMoves(input)
  const best = ranked[0]

  if (!best) {
    throw new Error(`no move available to ${input.agent.id}`)
  }

  return {
    move: best.move,
    utility: best.utility,
    initiatorId: input.agent.id,
  }
}

// Fold the members' choices into the composite's one choice, by the stated
// procedure. Nothing here invents a preference the members do not have: a
// composite's apparent agency is entirely a function of its parts and its
// procedure, which is the claim the whole package rests on.
export function foldChoices(input: {
  agent: Agent
  choices: Choice[]
  procedure: Procedure
}): Choice {
  const { agent, choices } = input

  if (choices.length === 0) {
    throw new Error(`composite ${agent.id} has no member choices`)
  }

  if (input.procedure === 'leader') {
    const leader = choices.find(
      choice => choice.initiatorId === agent.leaderId,
    )

    return leader ?? choices[0]!
  }

  if (input.procedure === 'routine') {
    // A bureaucratic body follows its standing habit rather than any member's
    // preference. It takes the move its members most often propose, which
    // reproduces the past rather than responding to the present.
    return mostCommon(choices)
  }

  if (input.procedure === 'majority') {
    return mostCommon(choices)
  }

  // Weighted: each member's say is its influence, defaulting to one.
  const total = new Map<MoveKind, number>()

  for (const choice of choices) {
    const say = agent.influence[choice.initiatorId] ?? 1

    total.set(choice.move, (total.get(choice.move) ?? 0) + say)
  }

  const winner = pickTop(total)
  const carrier =
    choices.find(choice => choice.move === winner) ?? choices[0]!

  return { ...carrier, move: winner }
}

function mostCommon(choices: Choice[]): Choice {
  const tally = new Map<MoveKind, number>()

  for (const choice of choices) {
    tally.set(choice.move, (tally.get(choice.move) ?? 0) + 1)
  }

  const winner = pickTop(tally)
  const carrier =
    choices.find(choice => choice.move === winner) ?? choices[0]!

  return { ...carrier, move: winner }
}

// Highest count, ties broken by move name so the result never depends on
// insertion order.
function pickTop(tally: Map<MoveKind, number>): MoveKind {
  let best: MoveKind | undefined
  let bestCount = -Infinity

  for (const move of [...tally.keys()].sort()) {
    const count = tally.get(move) ?? 0

    if (count > bestCount) {
      best = move
      bestCount = count
    }
  }

  if (!best) {
    throw new Error('empty tally')
  }

  return best
}

// The recursive chooser. This is where the resolution switch is read.
//
// `expand`    ask the children and fold their answers. Exact, costs the subtree.
// `surrogate` rank the composite's own options with the payoff function, using
//             its aggregated state, and never touch the children. Constant cost.
//
// Both return the same shape, so a caller cannot tell which happened. Whether
// they AGREE is an empirical question, and answering it is the point of
// code/compress.
export function chooseMove(input: {
  world: World
  agent: Agent
  problem: Problem
  payoff: PayoffFunction
}): Choice {
  const { world, agent } = input

  if (isLeaf(agent) || agent.resolution === 'surrogate') {
    return chooseLeaf(input)
  }

  const children = childrenOf({ world, agent })

  if (children.length === 0) {
    return chooseLeaf(input)
  }

  const choices = children.map(child =>
    chooseMove({ ...input, agent: child }),
  )

  return foldChoices({
    agent,
    choices,
    procedure: agent.procedure,
  })
}
