// The experiment the package exists for.
//
// The point of a tower is to avoid simulating from the ground up. You want to
// run a government without running every clerk. That is only legitimate if
// collapsing a level REPRODUCES what expanding it would have done, and the only
// honest way to know is to run both and compare.
//
// So: take one world, run it twice over the same steps, changing nothing except
// whether one subtree is expanded or collapsed to its surrogate. Compare the
// move trajectories. Low error means the square commutes and the abstraction is
// earned. High error means the surrogate is a different model with the same
// name, and anything stacked on it inherits the divergence.
//
// The control is what makes this a claim rather than a hope. A surrogate built
// from a body whose members AGREE should track, because there is little
// information in the spread to lose. A surrogate built from a body whose
// members DISAGREE should track worse, because collapsing it throws away the
// disagreement that was deciding the outcome. If both track equally well the
// measure is not sensitive to anything and the result is empty.
//
// Depth: this is the one place in the package where the answer is not up to
// whoever chose the weights. Whether compression preserves a trajectory is a
// property of the kernel, and it can come out either way.

import { experiment } from '@/test/scaffold/suite'
import { verdict } from '@/test/scaffold/verdict'
import { buildAgency } from '@/code/scenario/agency'
import { standardKernel } from '@/code/engine/tick'
import { commutingSquare, isCleanRung, reach } from '@/code/compress/tower'
import { requireAgent } from '@/code/agent/world'
import { DRIVES } from '@/code/agent/agent'
import { aggregateWorld } from '@/code/aggregate/aggregate'

export default experiment({
  id: 'compression/surrogate-commuting-square',
  code: 'E-CMP-0001',
  title:
    'collapsing a level to its surrogate tracks the expanded run when its members agree, and drifts when they do not',
  category: 'compression',
  depth: 'L3',
  paper: true,
  run() {
    const steps = 60
    const clerks = 4

    // Case one: a body whose members are identical. Collapsing it should lose
    // almost nothing, because there is no spread to lose.
    const agreeing = buildAgency({
      clerks,
      depth: 2,
      blame: 0.5,
      approval: false,
    })

    const agreeingSquare = commutingSquare({
      world: agreeing.world,
      kernel: standardKernel,
      subtreeId: agreeing.frontlineId,
      agentId: 'clerk-0',
      problemId: agreeing.problemId,
      steps,
    })

    // Case two: the same shape, but the members are pulled apart. One clerk
    // cares only about the problem, another only about itself. The composite's
    // average is the same kind of object, but it no longer stands for anyone.
    const divided = buildAgency({
      clerks,
      depth: 2,
      blame: 0.5,
      approval: false,
    })

    for (let index = 0; index < clerks; index++) {
      const clerk = requireAgent({
        world: divided.world,
        id: `clerk-${index}`,
      })
      const pull = index % 2 === 0 ? 1 : 0

      for (const drive of DRIVES) {
        clerk.weighting[drive] = pull
      }
    }

    aggregateWorld(divided.world)

    const dividedSquare = commutingSquare({
      world: divided.world,
      kernel: standardKernel,
      subtreeId: divided.frontlineId,
      agentId: 'clerk-0',
      problemId: divided.problemId,
      steps,
    })

    const rung = {
      level: 2,
      unitCount: 1,
      compression: agreeingSquare.compression,
      commutingError: agreeingSquare.commutingError,
    }

    const clean = isCleanRung({ rung })

    // What a tower of rungs like this would stand for.
    const stood = reach({ topUnits: 1, rungs: [rung, rung, rung] })

    // The claim: the agreeing body compresses cleanly, and the divided one is
    // measurably worse. Both halves have to hold. A pass on the first alone
    // would only show the measure can return zero.
    const tracks = agreeingSquare.commutingError <= 0.25
    const sensitive =
      dividedSquare.commutingError > agreeingSquare.commutingError

    const ok = tracks && sensitive

    return verdict({
      status: ok ? 'pass' : 'fail',
      claim: ok
        ? 'a level whose members agree can be replaced by its surrogate without changing the trajectory, and the same collapse on a divided body drifts further, so compression is legitimate exactly when the spread it discards was not deciding the outcome'
        : 'the commuting square did not separate an agreeing body from a divided one, so surrogate fidelity here is not tracking member spread and no compression claim is supported',
      metrics: {
        agreeingError: agreeingSquare.commutingError,
        dividedError: dividedSquare.commutingError,
        agreeingDistributionError: agreeingSquare.distributionError,
        dividedDistributionError: dividedSquare.distributionError,
        compression: agreeingSquare.compression,
        cleanRung: clean ? 1 : 0,
        reachOfThreeRungs: stood,
        steps,
      },
      // The divided body is the negative control. If collapsing it tracked just
      // as well, the measure would be blind and the positive result empty.
      control: {
        dividedError: dividedSquare.commutingError,
        separation:
          dividedSquare.commutingError - agreeingSquare.commutingError,
      },
      notes:
        'the compression factor here is the branching factor of one unit, so the reach figure is what a tower of identical rungs would stand for and not something this run measured. Only the two-rung comparison is measured',
    })
  },
})
