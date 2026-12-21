// Constraints are the rules, and they are DATA. That is the whole reason this
// module exists. A payoff table with numbers baked into a switch statement can
// show a pathology but cannot test a fix. With rules as data you can vary them
// between runs and ask which rule change improves the outcome, which is the
// only question in this area with a practical answer attached.
//
// Constraints flow downward. A parent issues them onto its children, and that
// is the only channel by which containment does any work. An agent that
// contains others and constrains nothing is a label, not an institution.

import { Id } from '@/code/tool/identity'
import { MoveKind } from '@/code/move/move'
import { Stock } from '@/code/agent/agent'

export type Constraint =
  // A hard ceiling on a stock the child may spend in one step.
  | { form: 'budget'; issuerId: Id; stock: Stock; ceiling: number }
  // The move is not available at all.
  | { form: 'forbid'; issuerId: Id; move: MoveKind }
  // The move is available but the named agent must permit it, so it costs a
  // step and can be blocked from above.
  | { form: 'approve'; issuerId: Id; move: MoveKind; approverId: Id }
  // Acting is recorded and visible to the named agent, which changes the risk
  // an agent perceives without forbidding anything.
  | { form: 'report'; issuerId: Id; recipientId: Id }
  // A standing bias toward or against a move, the softest instrument.
  | { form: 'incline'; issuerId: Id; move: MoveKind; amount: number }

export type Rulebook = {
  // Constraints that apply to an agent, by agent id.
  byAgent: Map<Id, Constraint[]>
}

export function makeRulebook(): Rulebook {
  return { byAgent: new Map() }
}

export function issue(input: {
  rulebook: Rulebook
  agentId: Id
  constraint: Constraint
}): void {
  const existing = input.rulebook.byAgent.get(input.agentId) ?? []

  existing.push(input.constraint)
  input.rulebook.byAgent.set(input.agentId, existing)
}

export function constraintsOn(input: {
  rulebook: Rulebook
  agentId: Id
}): Constraint[] {
  return input.rulebook.byAgent.get(input.agentId) ?? []
}

// Is the move available to this agent at all.
export function permits(input: {
  rulebook: Rulebook
  agentId: Id
  move: MoveKind
}): boolean {
  for (const constraint of constraintsOn(input)) {
    if (constraint.form === 'forbid' && constraint.move === input.move) {
      return false
    }
  }

  return true
}

// The standing bias on a move, summed over every `incline` that applies. Added
// to the utility of the move, so a rule can tilt a choice without removing it.
export function inclination(input: {
  rulebook: Rulebook
  agentId: Id
  move: MoveKind
}): number {
  let total = 0

  for (const constraint of constraintsOn(input)) {
    if (constraint.form === 'incline' && constraint.move === input.move) {
      total += constraint.amount
    }
  }

  return total
}

// Does the move need a signature, and from whom.
export function approverFor(input: {
  rulebook: Rulebook
  agentId: Id
  move: MoveKind
}): Id | undefined {
  for (const constraint of constraintsOn(input)) {
    if (constraint.form === 'approve' && constraint.move === input.move) {
      return constraint.approverId
    }
  }

  return undefined
}

// Is this agent's behaviour reported upward. An agent that is watched perceives
// more risk in a visible move, which is a real effect and not a metaphor: it
// changes which move maximises utility.
export function isWatched(input: {
  rulebook: Rulebook
  agentId: Id
}): boolean {
  return constraintsOn(input).some(
    constraint => constraint.form === 'report',
  )
}
