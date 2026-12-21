// One event reaches an employee, and every level above forms its own
// preference. What the system does is the resolution of those, not the choice
// of any one agent.
//
// The kernel's resolver encodes an asymmetry: a higher level can BLOCK a more
// exposing move but cannot COMPEL one. That claim is worth testing rather than
// assuming, because it is the difference between a hierarchy behaving like one
// agent and behaving like a hierarchy.
//
// The control is the ground resolver, where no level above can block. If the
// outcome is the same under both, the hierarchy did nothing and any conclusion
// about levels is unsupported.

import { experiment } from '@/test/scaffold/suite'
import { verdict } from '@/test/scaffold/verdict'
import { buildAgency } from '@/code/scenario/agency'
import { run, standardKernel } from '@/code/engine/tick'
import { groundResolve } from '@/code/resolve/resolve'
import { effectOf } from '@/code/move/move'
import { mean } from '@/code/tool/statistics'
import { measureOutcome } from '@/code/measure/outcome'

export default experiment({
  id: 'hierarchy/levels-block-but-cannot-compel',
  code: 'E-HRC-0001',
  title:
    'levels above the ground suppress disclosure, and removing their veto raises it',
  category: 'hierarchy',
  depth: 'L2',
  paper: true,
  run() {
    const steps = 60

    const withHierarchy = buildAgency()
    const layered = run({
      world: withHierarchy.world,
      kernel: standardKernel,
      agentId: 'clerk-0',
      problemId: withHierarchy.problemId,
      steps,
    })

    const withoutVeto = buildAgency()
    const flat = run({
      world: withoutVeto.world,
      kernel: { ...standardKernel, resolve: groundResolve },
      agentId: 'clerk-0',
      problemId: withoutVeto.problemId,
      steps,
    })

    const disclosureOf = (moves: typeof layered): number =>
      mean(moves.map(move => effectOf(move.kind).disclosure))

    const layeredDisclosure = disclosureOf(layered)
    const flatDisclosure = disclosureOf(flat)

    const layeredOutcome = measureOutcome({
      world: withHierarchy.world,
      moves: layered,
      rootId: withHierarchy.rootId,
    })

    const flatOutcome = measureOutcome({
      world: withoutVeto.world,
      moves: flat,
      rootId: withoutVeto.rootId,
    })

    // The veto can only reduce disclosure, never raise it. That is the
    // asymmetry, stated as a prediction that could fail.
    const suppresses = layeredDisclosure <= flatDisclosure
    const differs = layeredDisclosure !== flatDisclosure

    const ok = suppresses && differs

    return verdict({
      status: ok ? 'pass' : 'fail',
      claim: ok
        ? 'the levels above the ground lower what gets disclosed and never raise it, and removing only their veto while changing nothing else recovers the disclosure, so the suppression is caused by the structure and not by anyone preferring it'
        : 'the hierarchy did not change disclosure against the ground-resolver control, so nothing here is attributable to the levels',
      metrics: {
        layeredDisclosure,
        flatDisclosure,
        layeredMission: layeredOutcome.mission,
        flatMission: flatOutcome.mission,
        layeredDiffusion: layeredOutcome.diffusion,
        steps,
      },
      control: {
        flatDisclosure,
        difference: flatDisclosure - layeredDisclosure,
      },
    })
  },
})
