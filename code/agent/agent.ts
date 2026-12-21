// The one node type. An agent is a holon: it acts as a whole from outside while
// containing agents inside. A person is the case with no children, a country is
// the case with many, and nothing else about the type changes. That identity
// between the whole and its parts is what lets the tower run from person to
// institution to government without new machinery at each rung.

import { Id } from '@/code/tool/identity'

// What an agent holds. Node stocks only. A stock that belongs to a PAIR of
// agents (trust, obligation) is a tie stock and lives on the tie, see
// code/tie/tie.
export type Stock =
  | 'money'
  | 'labor'
  | 'time'
  | 'attention'
  | 'authority'
  | 'standing'

export const STOCKS: Stock[] = [
  'money',
  'labor',
  'time',
  'attention',
  'authority',
  'standing',
]

export type Holding = Record<Stock, number>

export function emptyHolding(): Holding {
  return {
    money: 0,
    labor: 0,
    time: 0,
    attention: 0,
    authority: 0,
    standing: 0,
  }
}

// What an agent wants. These are the weights a payoff function reads, and they
// are the whole of an agent's motivation. Identity, profession, and mission all
// enter here rather than as separate machinery.
//
// `serveParent` and `serveMembers` are deliberately separate. A single
// "serve the institution" weight cannot represent a middle position, where
// protecting your members from the parent and protecting the parent from your
// members are the same person pulled two ways.
export type Drive =
  | 'solveProblem'
  | 'servePublic'
  | 'serveSelf'
  | 'serveParent'
  | 'serveMembers'
  | 'followRule'
  | 'keepTies'
  | 'tellTruth'
  | 'avoidRisk'

export const DRIVES: Drive[] = [
  'solveProblem',
  'servePublic',
  'serveSelf',
  'serveParent',
  'serveMembers',
  'followRule',
  'keepTies',
  'tellTruth',
  'avoidRisk',
]

export type Weighting = Record<Drive, number>

export function evenWeighting(value = 0): Weighting {
  return {
    solveProblem: value,
    servePublic: value,
    serveSelf: value,
    serveParent: value,
    serveMembers: value,
    followRule: value,
    keepTies: value,
    tellTruth: value,
    avoidRisk: value,
  }
}

// How much of a composite agent the engine actually simulates.
//
// `expand`    recurse into the children and let their moves compose upward.
//             Exact for this subtree, and costs the whole subtree.
// `surrogate` run the agent's own compressed policy and never touch the
//             children. Constant cost, and only legitimate if it reproduces
//             what expanding would have done.
//
// This switch is the point of the package. A tower is worth having when a
// surrogate at level N reproduces an expansion at level N to within a stated
// error, and the error is measured, never assumed. See code/compress.
export type Resolution = 'expand' | 'surrogate'

// How a composite turns its members into one apparent decision. A department
// has no single mind, so its agency has to be produced by something stated.
export type Procedure =
  | 'leader'
  | 'majority'
  | 'weighted'
  | 'routine'

export type Agent = {
  id: Id
  name: string
  // 0 for a person, higher for each containing level. Derived by the builder
  // from the parent chain, never set by hand.
  level: number

  // Primary containment. An agent has at most one parent.
  parentId?: Id
  childIds: Id[]
  // Cross-cutting memberships outside the primary hierarchy: a union, a
  // profession, a party. This is why containment is not a tree.
  memberIds: Id[]

  holding: Holding
  weighting: Weighting

  // Internal condition of a composite. For a leaf these stay at their defaults
  // and nothing reads them.
  condition: {
    cohesion: number
    strain: number
    candor: number
    blame: number
    routine: number
  }

  resolution: Resolution
  procedure: Procedure
  leaderId?: Id
  // Relative say of each child under the `weighted` procedure. A missing child
  // counts as 1.
  influence: Record<Id, number>
}

export function isLeaf(agent: Agent): boolean {
  return agent.childIds.length === 0
}

export function defaultCondition(): Agent['condition'] {
  return {
    cohesion: 0.5,
    strain: 0,
    candor: 0.5,
    blame: 0.5,
    routine: 0.5,
  }
}
