// The conformance battery. Unit tests of the code/ primitives themselves, not
// claims about institutions, so they do not live in the experiment registry.
// They are the floor the experiments stand on: if aggregation or the rulebook
// is wrong, every result above is suspect.

import { makeRng } from '@/code/tool/rng'
import { clamp, mean, weightedMean } from '@/code/tool/statistics'
import { aggregateWorld, spreadOfDrives } from '@/code/aggregate/aggregate'
import { addAgent, makeWorld, recomputeLevels, solvedDepth, addProblem, copyWorld } from '@/code/agent/world'
import { evenWeighting } from '@/code/agent/agent'
import { issue, makeRulebook, permits, inclination } from '@/code/rule/constraint'
import { distributionError, moveDistribution, trajectoryError } from '@/code/compress/tower'
import { Move } from '@/code/move/move'

export type ConformanceResult = { passed: number; failed: number }

export function runConformance(): ConformanceResult {
  let passed = 0
  let failed = 0

  const check = (name: string, ok: boolean): void => {
    if (ok) {
      passed++
    } else {
      failed++
      console.log(`  conformance FAIL  ${name}`)
    }
  }

  // The generator is deterministic and reproducible from its seed alone.
  const first = makeRng({ seed: 7 })
  const second = makeRng({ seed: 7 })

  check(
    'rng is reproducible from its seed',
    first.next() === second.next() && first.next() === second.next(),
  )

  check('clamp holds its bounds', clamp({ value: 5 }) === 1 && clamp({ value: -5 }) === 0)
  check('mean of an empty list is zero', mean([]) === 0)
  check('mean is correct', mean([1, 2, 3]) === 2)
  check(
    'weighted mean respects weight',
    weightedMean([
      { value: 0, weight: 1 },
      { value: 10, weight: 3 },
    ]) === 7.5,
  )

  // Levels come from the parent chain, never from a hand-set number.
  const world = makeWorld()

  addAgent({ world, id: 'top' })
  addAgent({ world, id: 'middle', parentId: 'top' })
  addAgent({ world, id: 'leaf', parentId: 'middle' })
  recomputeLevels(world)

  check(
    'levels are derived from the parent chain',
    world.agents.get('top')!.level === 0 &&
      world.agents.get('middle')!.level === 1 &&
      world.agents.get('leaf')!.level === 2,
  )

  // Aggregation pools stocks and averages drives.
  world.agents.get('leaf')!.holding.money = 10
  world.agents.get('leaf')!.weighting = { ...evenWeighting(0.8) }
  aggregateWorld(world)

  check(
    'stocks pool upward through every level',
    world.agents.get('middle')!.holding.money === 10 &&
      world.agents.get('top')!.holding.money === 10,
  )

  check(
    'drives roll up from the only member',
    Math.abs(world.agents.get('top')!.weighting.solveProblem - 0.8) < 1e-9,
  )

  // Members that agree have no spread, members that disagree do.
  const agreeing = [
    { weighting: evenWeighting(0.5) },
    { weighting: evenWeighting(0.5) },
  ] as Parameters<typeof spreadOfDrives>[0]

  const differing = [
    { weighting: evenWeighting(0) },
    { weighting: evenWeighting(1) },
  ] as Parameters<typeof spreadOfDrives>[0]

  check('agreeing members have no spread', spreadOfDrives(agreeing) === 0)
  check('differing members have spread', spreadOfDrives(differing) > 0.5)

  // The rulebook forbids and inclines.
  const rulebook = makeRulebook()

  issue({
    rulebook,
    agentId: 'a',
    constraint: { form: 'forbid', issuerId: 'b', move: 'admit' },
  })
  issue({
    rulebook,
    agentId: 'a',
    constraint: { form: 'incline', issuerId: 'b', move: 'fix', amount: 0.3 },
  })

  check(
    'a forbid removes the move',
    !permits({ rulebook, agentId: 'a', move: 'admit' }),
  )
  check(
    'an unrelated move stays available',
    permits({ rulebook, agentId: 'a', move: 'fix' }),
  )
  check(
    'an incline tilts without removing',
    inclination({ rulebook, agentId: 'a', move: 'fix' }) === 0.3,
  )

  // A parent problem is the mean of its children, so closing one leaf does not
  // close the parent.
  const nested = makeWorld()

  addProblem({
    world: nested,
    problem: {
      id: 'root',
      name: 'root',
      childIds: [],
      severity: 1,
      visibility: 1,
      solved: 0,
      ownerId: 'x',
    },
  })
  addProblem({
    world: nested,
    problem: {
      id: 'a',
      name: 'a',
      parentId: 'root',
      childIds: [],
      severity: 1,
      visibility: 1,
      solved: 1,
      ownerId: 'x',
    },
  })
  addProblem({
    world: nested,
    problem: {
      id: 'b',
      name: 'b',
      parentId: 'root',
      childIds: [],
      severity: 1,
      visibility: 1,
      solved: 0,
      ownerId: 'x',
    },
  })

  check(
    'closing one leaf leaves the parent half open',
    solvedDepth({
      world: nested,
      problem: nested.problems.get('root')!,
    }) === 0.5,
  )

  // A copied world is independent of its source.
  const original = makeWorld()

  addAgent({ world: original, id: 'only' })

  const copy = copyWorld(original)

  copy.agents.get('only')!.holding.money = 99

  check(
    'a copied world does not alias the original',
    original.agents.get('only')!.holding.money === 0,
  )

  // Trajectory comparison.
  const move = (kind: Move['kind']): Move => ({
    kind,
    actorId: 'a',
    initiatorId: 'a',
    problemId: 'p',
    level: 0,
  })

  check(
    'identical trajectories have no error',
    trajectoryError({
      left: [move('fix'), move('fix')],
      right: [move('fix'), move('fix')],
    }) === 0,
  )

  check(
    'fully differing trajectories have error one',
    trajectoryError({
      left: [move('fix'), move('fix')],
      right: [move('stall'), move('stall')],
    }) === 1,
  )

  check(
    'the same mix in a different order has no distribution error',
    distributionError({
      left: moveDistribution([move('fix'), move('stall')]),
      right: moveDistribution([move('stall'), move('fix')]),
    }) === 0,
  )

  return { passed, failed }
}
