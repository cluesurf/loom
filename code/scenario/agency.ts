// A public agency handling a citizen complaint. The first scenario, and the one
// the kernel was shaped against.
//
// Nothing here scripts evasion. The world states who wants what, who contains
// whom, and which rules apply, and the behaviour is whatever the payoff ranking
// produces. If stalling appears it is because stalling scored highest, and if
// it does not appear that is a result too.
//
// The build is parameterised so an experiment can vary SIZE (the number of
// clerks, the depth of the chain) rather than reach for a different seed.

import { Agent, evenWeighting } from '@/code/agent/agent'
import { Id } from '@/code/tool/identity'
import { World, addAgent, addProblem, addTie, makeWorld, recomputeLevels } from '@/code/agent/world'
import { aggregateWorld } from '@/code/aggregate/aggregate'
import { issue } from '@/code/rule/constraint'
import { makeTie } from '@/code/tie/tie'

export type AgencyShape = {
  // clerks per unit, the branching factor. Raising this is how a run is scaled.
  clerks: number
  // how many containing levels sit above the clerks: unit, agency, government.
  depth: number
  // how heavily the body punishes exposure. The one dial an experiment sweeps.
  blame: number
  // does the parent require sign-off before anything is disclosed
  approval: boolean
}

export const DEFAULT_SHAPE: AgencyShape = {
  clerks: 3,
  depth: 2,
  blame: 0.5,
  approval: false,
}

export type AgencyWorld = {
  world: World
  rootId: Id
  citizenId: Id
  frontlineId: Id
  problemId: Id
}

// Drive profiles. These are the scenario, and they are the only place a number
// is chosen to represent a disposition.
const CLERK = {
  ...evenWeighting(0),
  solveProblem: 0.6,
  servePublic: 0.5,
  serveSelf: 0.7,
  serveParent: 0.5,
  serveMembers: 0.2,
  followRule: 0.8,
  keepTies: 0.6,
  tellTruth: 0.4,
  avoidRisk: 0.8,
}

const MANAGER = {
  ...evenWeighting(0),
  solveProblem: 0.4,
  servePublic: 0.3,
  serveSelf: 0.6,
  serveParent: 0.9,
  serveMembers: 0.6,
  followRule: 0.9,
  keepTies: 0.7,
  tellTruth: 0.3,
  avoidRisk: 0.9,
}

const CITIZEN = {
  ...evenWeighting(0),
  solveProblem: 1,
  servePublic: 0.8,
  serveSelf: 0.3,
  tellTruth: 0.9,
  avoidRisk: 0.1,
}

export function buildAgency(shape: AgencyShape = DEFAULT_SHAPE): AgencyWorld {
  const world = makeWorld()

  // The containing chain, from the top down, so parents exist before children.
  const levelNames = ['government', 'agency', 'unit'].slice(
    0,
    Math.max(1, shape.depth) + 1,
  )

  let parentId: Id | undefined

  const chain: Agent[] = []

  for (const name of levelNames) {
    const agent = addAgent({
      world,
      id: name,
      parentId,
      agent: {
        weighting: { ...MANAGER },
        procedure: 'routine',
        resolution: 'expand',
        condition: {
          cohesion: 0.6,
          strain: 0,
          candor: 0.4,
          blame: shape.blame,
          routine: 0.7,
        },
      },
    })

    chain.push(agent)
    parentId = agent.id
  }

  const frontline = chain[chain.length - 1]!

  // The clerks. Identical drives, so any spread in behaviour comes from their
  // position and their rules, never from a per-agent tweak.
  for (let index = 0; index < shape.clerks; index++) {
    addAgent({
      world,
      id: `clerk-${index}`,
      parentId: frontline.id,
      agent: {
        weighting: { ...CLERK },
        condition: {
          cohesion: 0.5,
          strain: 0,
          candor: 0.5,
          blame: shape.blame,
          routine: 0.6,
        },
      },
    })
  }

  const citizen = addAgent({
    world,
    id: 'citizen',
    agent: { weighting: { ...CITIZEN } },
  })

  recomputeLevels(world)

  // Ties. The citizen extends trust to every level of the chain, and the tie is
  // where that trust is spent or earned.
  for (const agent of [...chain, ...frontline.childIds.map(id => world.agents.get(id)!)]) {
    addTie({
      world,
      tie: makeTie({
        fromId: citizen.id,
        toId: agent.id,
        kinds: ['service'],
        trust: 0.6,
      }),
    })
  }

  const problem = addProblem({
    world,
    problem: {
      id: 'complaint',
      name: 'a process is failing the person in front of it',
      childIds: [],
      severity: 0.8,
      visibility: 0.3,
      solved: 0,
      ownerId: citizen.id,
    },
  })

  // The rulebook. Reporting means the clerks are watched, which raises the
  // exposure they perceive without forbidding anything.
  for (const child of frontline.childIds) {
    issue({
      rulebook: world.rulebook,
      agentId: child,
      constraint: {
        form: 'report',
        issuerId: frontline.id,
        recipientId: frontline.id,
      },
    })

    if (shape.approval) {
      issue({
        rulebook: world.rulebook,
        agentId: child,
        constraint: {
          form: 'approve',
          issuerId: frontline.id,
          move: 'admit',
          approverId: frontline.id,
        },
      })
    }
  }

  aggregateWorld(world)

  return {
    world,
    rootId: chain[0]!.id,
    citizenId: citizen.id,
    frontlineId: frontline.id,
    problemId: problem.id,
  }
}
