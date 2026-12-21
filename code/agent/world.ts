// The world is a flat store plus indexes. Deliberately NOT a tree of nested
// objects: an agent belongs to one parent and any number of cross-cutting
// groups, and nested objects would force a person in both an agency and a union
// to exist twice and drift apart. One copy in a map, and the tree is a view.

import { Agent, defaultCondition, emptyHolding } from '@/code/agent/agent'
import { Id, byId } from '@/code/tool/identity'
import { Rulebook, makeRulebook } from '@/code/rule/constraint'
import { Tie, tieId } from '@/code/tie/tie'
import { Move } from '@/code/move/move'

// A problem is a region of the world some agent evaluates badly. It is derived
// in principle and materialised here, because it needs identity across steps so
// responsibility can be attributed to it. Problems nest: closing a leaf does not
// close its parent, which is the formal version of a ticket being marked handled
// while the situation is unchanged.
export type Problem = {
  id: Id
  name: string
  parentId?: Id
  childIds: Id[]
  severity: number
  visibility: number
  // in [0, 1]
  solved: number
  ownerId: Id
}

export type World = {
  step: number
  agents: Map<Id, Agent>
  ties: Map<Id, Tie>
  problems: Map<Id, Problem>
  rulebook: Rulebook
  log: Move[]
}

export function makeWorld(): World {
  return {
    step: 0,
    agents: new Map(),
    ties: new Map(),
    problems: new Map(),
    rulebook: makeRulebook(),
    log: [],
  }
}

export function addAgent(input: {
  world: World
  id: Id
  name?: string
  parentId?: Id
  agent?: Partial<Agent>
}): Agent {
  const parent = input.parentId
    ? input.world.agents.get(input.parentId)
    : undefined

  const agent: Agent = {
    id: input.id,
    name: input.name ?? input.id,
    level: parent ? parent.level + 1 : 0,
    parentId: input.parentId,
    childIds: [],
    memberIds: [],
    holding: emptyHolding(),
    weighting: {
      solveProblem: 0,
      servePublic: 0,
      serveSelf: 0,
      serveParent: 0,
      serveMembers: 0,
      followRule: 0,
      keepTies: 0,
      tellTruth: 0,
      avoidRisk: 0,
    },
    condition: defaultCondition(),
    resolution: 'expand',
    procedure: 'leader',
    influence: {},
    ...input.agent,
  }

  input.world.agents.set(agent.id, agent)

  if (parent) {
    parent.childIds.push(agent.id)
  }

  return agent
}

// A level is assigned from the parent chain, so adding a parent after a child
// needs a pass to fix the depths. Called by the builders.
export function recomputeLevels(world: World): void {
  const depthOf = (agent: Agent): number => {
    let depth = 0
    let current = agent

    while (current.parentId) {
      const parent = world.agents.get(current.parentId)

      if (!parent) {
        break
      }

      depth++
      current = parent
    }

    return depth
  }

  for (const agent of world.agents.values()) {
    agent.level = depthOf(agent)
  }
}

export function requireAgent(input: { world: World; id: Id }): Agent {
  const agent = input.world.agents.get(input.id)

  if (!agent) {
    throw new Error(`no agent ${input.id}`)
  }

  return agent
}

export function requireProblem(input: {
  world: World
  id: Id
}): Problem {
  const problem = input.world.problems.get(input.id)

  if (!problem) {
    throw new Error(`no problem ${input.id}`)
  }

  return problem
}

export function childrenOf(input: {
  world: World
  agent: Agent
}): Agent[] {
  return input.agent.childIds
    .map(id => input.world.agents.get(id))
    .filter((agent): agent is Agent => agent !== undefined)
    .sort(byId)
}

// The chain from an agent up to its root, the agent itself first. This is the
// set of levels that may respond to one event.
export function chainUpward(input: {
  world: World
  agent: Agent
}): Agent[] {
  const chain: Agent[] = []

  let current: Agent | undefined = input.agent

  while (current) {
    chain.push(current)
    current = current.parentId
      ? input.world.agents.get(current.parentId)
      : undefined
  }

  return chain
}

export function findTie(input: {
  world: World
  fromId: Id
  toId: Id
}): Tie | undefined {
  return input.world.ties.get(tieId(input))
}

export function addTie(input: { world: World; tie: Tie }): void {
  input.world.ties.set(input.tie.id, input.tie)
}

export function addProblem(input: {
  world: World
  problem: Problem
}): Problem {
  input.world.problems.set(input.problem.id, input.problem)

  if (input.problem.parentId) {
    const parent = input.world.problems.get(input.problem.parentId)

    parent?.childIds.push(input.problem.id)
  }

  return input.problem
}

// How solved a problem is, counting its children. A parent with children is the
// mean of them, so fixing one leaf moves the parent only a little. A parent with
// no children is its own value.
export function solvedDepth(input: {
  world: World
  problem: Problem
}): number {
  if (input.problem.childIds.length === 0) {
    return input.problem.solved
  }

  const children = input.problem.childIds
    .map(id => input.world.problems.get(id))
    .filter((problem): problem is Problem => problem !== undefined)

  if (children.length === 0) {
    return input.problem.solved
  }

  let total = 0

  for (const child of children) {
    total += solvedDepth({ world: input.world, problem: child })
  }

  return total / children.length
}

// A deep copy, so an experiment can run the same world two ways and compare.
// Structured cloning would drop the Maps' identity, so this is explicit.
export function copyWorld(world: World): World {
  const copy = makeWorld()

  copy.step = world.step

  for (const [id, agent] of world.agents) {
    copy.agents.set(id, {
      ...agent,
      childIds: [...agent.childIds],
      memberIds: [...agent.memberIds],
      holding: { ...agent.holding },
      weighting: { ...agent.weighting },
      condition: { ...agent.condition },
      influence: { ...agent.influence },
    })
  }

  for (const [id, tie] of world.ties) {
    copy.ties.set(id, { ...tie, kinds: [...tie.kinds] })
  }

  for (const [id, problem] of world.problems) {
    copy.problems.set(id, { ...problem, childIds: [...problem.childIds] })
  }

  for (const [id, constraints] of world.rulebook.byAgent) {
    copy.rulebook.byAgent.set(id, [...constraints])
  }

  copy.log = [...world.log]

  return copy
}
