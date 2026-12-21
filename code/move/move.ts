// The action space. A move is what an agent can do about a problem in one step.
//
// Every move records three agents separately: who is publicly responsible, who
// actually initiated it, and who authorised it. Keeping them apart is what
// makes diffusion of responsibility measurable instead of merely describable.
// When a city repairs a road, the city is responsible, an engineer initiated,
// and a director authorised, and a model that stores only one of those cannot
// say who owns an outcome.

import { Id } from '@/code/tool/identity'

export type MoveKind =
  | 'note'
  | 'look'
  | 'raise'
  | 'admit'
  | 'stall'
  | 'shunt'
  | 'fix'
  | 'deny'
  | 'punish'

export const MOVES: MoveKind[] = [
  'note',
  'look',
  'raise',
  'admit',
  'stall',
  'shunt',
  'fix',
  'deny',
  'punish',
]

// What each move does to the problem and to the record, independent of who
// makes it. The per-agent appeal of a move is a separate concern and lives in
// code/incentive/payoff, so the same catalog serves every scenario.
export type MoveEffect = {
  // change in how solved the problem is, in [-1, 1]
  progress: number
  // how much of what the agent knows the move puts on the record, in [0, 1]
  disclosure: number
  // how much the move promises, in [0, 1]. A move can be truthful and promise
  // nothing, which is the formal shape of a polite non-answer.
  promise: number
  // exposure the move creates for the agent who makes it, in [0, 1]
  exposure: number
}

export const MOVE_EFFECTS: Record<MoveKind, MoveEffect> = {
  // Acknowledging moves nothing. Progress is exactly zero, not a small
  // positive: a model where enough polite notes eventually resolve a complaint
  // would solve every problem by attrition and could never show a failure.
  note: { progress: 0, disclosure: 0.1, promise: 0.1, exposure: 0.05 },
  look: { progress: 0.2, disclosure: 0.5, promise: 0.7, exposure: 0.35 },
  raise: { progress: 0.15, disclosure: 0.7, promise: 0.65, exposure: 0.45 },
  admit: { progress: 0.1, disclosure: 1, promise: 0.4, exposure: 0.7 },
  stall: { progress: -0.02, disclosure: 0.1, promise: 0.15, exposure: 0.1 },
  shunt: { progress: -0.01, disclosure: 0.15, promise: 0.05, exposure: 0.05 },
  fix: { progress: 0.45, disclosure: 0.7, promise: 0.95, exposure: 0.4 },
  deny: { progress: -0.08, disclosure: 0, promise: 0.1, exposure: 0.6 },
  punish: { progress: -0.15, disclosure: 0, promise: 0.2, exposure: 0.75 },
}

export type Move = {
  kind: MoveKind
  // Publicly responsible.
  actorId: Id
  // Actually chose it. Differs from actorId when a composite acted through a
  // member.
  initiatorId: Id
  // Signed it off, when a constraint required approval.
  approverId?: Id
  problemId: Id
  // The level of the agent that selected this move. Recorded so a run can be
  // read back by level.
  level: number
}

export function effectOf(kind: MoveKind): MoveEffect {
  return MOVE_EFFECTS[kind]
}

// The gap between what a move puts on the record and what it commits to. High
// disclosure with no promise is candour without action. Low disclosure with a
// high promise is a reassurance that hides the state. Both are worth measuring
// and they are not the same failure.
export function promiseGap(kind: MoveKind): number {
  const effect = effectOf(kind)

  return effect.promise - effect.progress
}
