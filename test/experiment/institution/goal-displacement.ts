// Goal displacement: a body can hold together while the job goes undone, and
// the two are different functions of the same state.
//
// The measurement is the gap between persistence and mission. What makes it
// non-trivial is the sweep. Blame is the one dial varied, and it is a property
// of the institution rather than of anyone's preferences. If raising blame
// widens the gap while nobody's drives change, the displacement is produced by
// the institutional condition and not by anyone wanting it.
//
// The control is the flattened-drives world, where every agent wants everything
// equally. Displacement that survives there was never about incentives.
//
// L2, not L3. The direction of the effect follows from the payoff function
// having an exposure term that blame multiplies, so it is closer to a
// mechanism working as specified than to a discovery. Labelled accordingly.

import { experiment } from '@/test/scaffold/suite'
import { verdict } from '@/test/scaffold/verdict'
import { buildAgency } from '@/code/scenario/agency'
import { run, standardKernel } from '@/code/engine/tick'
import { measureOutcome } from '@/code/measure/outcome'
import { flattenDrives } from '@/code/control/null'

const BLAMES = [0.1, 0.5, 0.9]

export default experiment({
  id: 'institution/goal-displacement',
  code: 'E-INS-0001',
  title:
    'raising blame delays resolution, with nobody preference changing',
  category: 'institution',
  depth: 'L2',
  paper: true,
  run() {
    const steps = 80

    const gaps = BLAMES.map(blame => {
      const built = buildAgency({
        clerks: 3,
        depth: 2,
        blame,
        approval: false,
      })

      const moves = run({
        world: built.world,
        kernel: standardKernel,
        agentId: 'clerk-0',
        problemId: built.problemId,
        steps,
      })

      const outcome = measureOutcome({
        world: built.world,
        moves,
        rootId: built.rootId,
      })

      return { blame, ...outcome }
    })

    const low = gaps[0]!
    const high = gaps[gaps.length - 1]!

    // Monotone in blame, checked across the whole sweep rather than at the ends
    // only, so a non-monotone curve that happens to end higher does not pass.
    let monotone = true

    for (let index = 1; index < gaps.length; index++) {
      if (gaps[index]!.latency < gaps[index - 1]!.latency) {
        monotone = false
      }
    }

    const widens = high.latency > low.latency

    // The control. Same sweep, but every agent wants everything equally.
    const flat = BLAMES.map(blame => {
      const built = buildAgency({
        clerks: 3,
        depth: 2,
        blame,
        approval: false,
      })
      const world = flattenDrives({ world: built.world })

      const moves = run({
        world,
        kernel: standardKernel,
        agentId: 'clerk-0',
        problemId: built.problemId,
        steps,
      })

      return measureOutcome({ world, moves, rootId: built.rootId })
    })

    const controlSpread = Math.abs(
      flat[flat.length - 1]!.latency - flat[0]!.latency,
    )
    const measuredSpread = high.latency - low.latency

    const ok = widens && monotone && measuredSpread > controlSpread

    return verdict({
      status: ok ? 'pass' : 'fail',
      claim: ok
        ? 'time to resolution rises monotonically with blame while no agent preference changes, and the same sweep over indifferent agents moves less, so the delay is produced by the institutional condition rather than by what anyone wants'
        : 'resolution time did not rise monotonically with blame or did not exceed the indifferent-agent control, so the delay is not attributable to the institutional condition here',
      metrics: {
        lowBlameLatency: low.latency,
        highBlameLatency: high.latency,
        lowBlameDisplacement: low.displacement,
        highBlameDisplacement: high.displacement,
        lowBlameMission: low.mission,
        highBlameMission: high.mission,
        lowBlamePersistence: low.persistence,
        highBlamePersistence: high.persistence,
        measuredSpread,
        monotone: monotone ? 1 : 0,
        steps,
      },
      control: {
        controlSpread,
        separation: measuredSpread - controlSpread,
      },
    })
  },
})
