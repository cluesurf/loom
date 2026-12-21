// The floor everything else stands on. A run must be a pure function of the
// world it started from, or no comparison between two runs means anything.
//
// This is deliberately a boring check, and it is graded L1 because it confirms
// a property of the harness rather than telling us anything about institutions.
// It earns its place by being the thing that would invalidate every other
// experiment if it failed.

import { experiment } from '@/test/scaffold/suite'
import { verdict } from '@/test/scaffold/verdict'
import { buildAgency } from '@/code/scenario/agency'
import { run, standardKernel } from '@/code/engine/tick'
import { trajectoryError } from '@/code/compress/tower'

export default experiment({
  id: 'foundations/determinism',
  code: 'E-FND-0001',
  title: 'the same world run twice produces the identical move trajectory',
  category: 'foundations',
  depth: 'L1',
  paper: false,
  run() {
    const steps = 40

    const first = buildAgency()
    const second = buildAgency()

    const left = run({
      world: first.world,
      kernel: standardKernel,
      agentId: 'clerk-0',
      problemId: first.problemId,
      steps,
    })

    const right = run({
      world: second.world,
      kernel: standardKernel,
      agentId: 'clerk-0',
      problemId: second.problemId,
      steps,
    })

    const error = trajectoryError({ left, right })

    return verdict({
      status: error === 0 ? 'pass' : 'fail',
      claim:
        'two independently built copies of the same world produce byte-identical move trajectories, so a run is a pure function of its starting state and any difference between two runs is caused by the thing that was varied',
      metrics: { trajectoryError: error, steps },
    })
  },
})
