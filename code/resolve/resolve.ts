// When one event reaches an agent, every level above it may also respond, and
// their preferred moves can contradict each other. An employee wants to fix, a
// department wants to stall, a regulator wants disclosure. What the system
// actually does is the resolution of those, not the choice of any one agent.
//
// This is the function that decides it, and it is where authority becomes real.
// Everything else in the kernel describes who wants what. This says who wins.

import { Agent } from '@/code/agent/agent'
import { Choice } from '@/code/policy/policy'
import { MoveKind, effectOf } from '@/code/move/move'
import { Id } from '@/code/tool/identity'
import { World } from '@/code/agent/world'
import { approverFor } from '@/code/rule/constraint'

export type Bid = {
  agent: Agent
  choice: Choice
}

export type Settlement = {
  move: MoveKind
  actorId: Id
  initiatorId: Id
  approverId?: Id
  // How many levels wanted something else. A high value means the outcome does
  // not represent most of the chain, which is the shape of a decision nobody
  // owns.
  dissent: number
  // The level whose preference actually carried.
  decidedAtLevel: number
}

export type ResolveFunction = (input: {
  world: World
  bids: Bid[]
}) => Settlement

// The default: authority ordering with a veto. The highest level that has an
// opinion sets the move, EXCEPT that a level can only block, never invent. So a
// department can stop an employee from disclosing, but a department wanting a
// fix does not make the fix happen if nobody below is willing to do it.
//
// That asymmetry is deliberate and it is the main modelling claim of this file.
// Hierarchies are much better at preventing action than at causing it, and a
// resolver that let the top simply impose its preference would make the whole
// tower behave like one agent, which is exactly what real ones do not do.
export const authorityResolve: ResolveFunction = input => {
  // `level` counts depth from the root, so the GROUND is the deepest agent and
  // the levels ABOVE it have smaller numbers. Getting this backwards makes the
  // top decide everything, which is exactly what the asymmetry below denies.
  const ground = input.bids.reduce((best, bid) =>
    bid.agent.level > best.agent.level ? bid : best,
  )

  const root = input.bids.reduce((best, bid) =>
    bid.agent.level < best.agent.level ? bid : best,
  )

  // Start from what the ground is willing to do.
  let move = ground.choice.move
  let decidedAtLevel = ground.agent.level
  let initiatorId = ground.choice.initiatorId

  // Walk the levels above the ground, nearest first. One that prefers a LESS
  // exposing move blocks the current one and substitutes its own, because
  // blocking is within its power. One preferring a MORE exposing move cannot
  // force it, because it is not the one who has to act.
  const above = input.bids
    .filter(bid => bid.agent.level < ground.agent.level)
    .sort((left, right) => right.agent.level - left.agent.level)

  for (const bid of above) {
    const wants = effectOf(bid.choice.move)
    const current = effectOf(move)

    if (wants.disclosure < current.disclosure) {
      move = bid.choice.move
      decidedAtLevel = bid.agent.level
      initiatorId = bid.choice.initiatorId
    }
  }

  const dissent = input.bids.filter(bid => bid.choice.move !== move).length

  const approverId = approverFor({
    rulebook: input.world.rulebook,
    agentId: ground.agent.id,
    move,
  })

  return {
    move,
    // The publicly responsible agent is the top of the chain, which is how an
    // outcome is reported even when a person on the ground chose it.
    actorId: root.agent.id,
    initiatorId,
    approverId,
    dissent,
    decidedAtLevel,
  }
}

// A control resolver: the ground level always gets what it wants, no level
// above can block. Used as the null baseline for any claim that hierarchy
// changed the outcome. If a result looks the same under this, the hierarchy did
// nothing and the claim is about the payoff weights alone.
export const groundResolve: ResolveFunction = input => {
  const ground = input.bids.reduce((best, bid) =>
    bid.agent.level > best.agent.level ? bid : best,
  )

  return {
    move: ground.choice.move,
    actorId: ground.agent.id,
    initiatorId: ground.choice.initiatorId,
    dissent: input.bids.filter(
      bid => bid.choice.move !== ground.choice.move,
    ).length,
    decidedAtLevel: ground.agent.level,
  }
}
