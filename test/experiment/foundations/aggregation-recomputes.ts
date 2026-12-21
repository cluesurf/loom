// An institution is stored as an agent, which is a cache. A cache that cannot
// be recomputed from its source is not a derived thing, it is an assertion
// wearing a derived thing's name.
//
// So the claim under test is narrow and structural: a composite's state is
// fully determined by its members, and perturbing a member changes the
// composite. If either half failed, the ontology would be wrong, composites
// would be carrying state nothing below them accounts for.
//
// L1. This confirms that the implementation matches its own definition. It says
// nothing about whether real institutions work this way.

import { experiment } from '@/test/scaffold/suite'
import { verdict } from '@/test/scaffold/verdict'
import { buildAgency } from '@/code/scenario/agency'
import { aggregateWorld } from '@/code/aggregate/aggregate'
import { requireAgent } from '@/code/agent/world'

export default experiment({
  id: 'foundations/aggregation-recomputes',
  code: 'E-FND-0002',
  title:
    'a composite is fully determined by its members, and re-deriving it is idempotent',
  category: 'foundations',
  depth: 'L1',
  paper: false,
  run() {
    const built = buildAgency({
      clerks: 4,
      depth: 2,
      blame: 0.5,
      approval: false,
    })
    const { world } = built

    const unit = requireAgent({ world, id: built.frontlineId })

    // Re-deriving a settled world changes nothing.
    const before = { ...unit.weighting }

    aggregateWorld(world)
    aggregateWorld(world)

    const after = { ...unit.weighting }

    const idempotent = Object.keys(before).every(
      key =>
        Math.abs(
          before[key as keyof typeof before] -
            after[key as keyof typeof after],
        ) < 1e-12,
    )

    // Money pools all the way to the root, so the top holds what the bottom has.
    const clerk = requireAgent({ world, id: 'clerk-0' })

    clerk.holding.money = 25
    aggregateWorld(world)

    const root = requireAgent({ world, id: built.rootId })
    const pooled = root.holding.money === 25

    // Perturbing one member moves the composite. If it did not, the composite
    // would be carrying state its members do not account for.
    const priorTruth = unit.weighting.tellTruth

    clerk.weighting.tellTruth = 1
    aggregateWorld(world)

    const responded = unit.weighting.tellTruth !== priorTruth

    const ok = idempotent && pooled && responded

    return verdict({
      status: ok ? 'pass' : 'fail',
      claim:
        'a composite holds nothing its members do not account for, re-deriving a settled world is a no-op, stocks pool to the root, and changing one member moves the body above it',
      metrics: {
        idempotent: idempotent ? 1 : 0,
        pooled: pooled ? 1 : 0,
        responded: responded ? 1 : 0,
        rootMoney: root.holding.money,
      },
    })
  },
})
