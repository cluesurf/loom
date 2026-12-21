// Mechanism design, the only question in this area with a practical answer
// attached. Rules are data in this kernel, so "what rule change improves the
// outcome" is a run rather than an argument.
//
// Two instruments are compared against the same world. An `incline` tilts the
// ranking toward fixing without removing anything. An `approve` gate makes
// admitting need a signature from above. Both are one line of rulebook, neither
// changes what anyone wants.
//
// The control is the same world with the rulebook stripped. If an instrument
// does not move the outcome off that baseline, it did nothing and saying so is
// the result.

import { experiment } from '@/test/scaffold/suite'
import { verdict } from '@/test/scaffold/verdict'
import { buildAgency } from '@/code/scenario/agency'
import { run, standardKernel } from '@/code/engine/tick'
import { measureOutcome } from '@/code/measure/outcome'
import { issue } from '@/code/rule/constraint'
import { stripRules } from '@/code/control/null'

const STEPS = 80

export default experiment({
  id: 'design/a-rule-change-moves-the-outcome',
  code: 'E-DSG-0001',
  title:
    'inclining the ranking toward repair raises mission without anyone preferring differently',
  category: 'design',
  depth: 'L2',
  paper: true,
  run() {
    // Baseline, the scenario as built.
    const base = buildAgency()
    const baseMoves = run({
      world: base.world,
      kernel: standardKernel,
      agentId: 'clerk-0',
      problemId: base.problemId,
      steps: STEPS,
    })
    const baseOutcome = measureOutcome({
      world: base.world,
      moves: baseMoves,
      rootId: base.rootId,
    })

    // Instrument one: tilt toward fixing.
    const inclined = buildAgency()

    for (const id of [...inclined.world.agents.keys()]) {
      issue({
        rulebook: inclined.world.rulebook,
        agentId: id,
        constraint: {
          form: 'incline',
          issuerId: inclined.rootId,
          move: 'fix',
          amount: 0.6,
        },
      })
    }

    const inclinedMoves = run({
      world: inclined.world,
      kernel: standardKernel,
      agentId: 'clerk-0',
      problemId: inclined.problemId,
      steps: STEPS,
    })
    const inclinedOutcome = measureOutcome({
      world: inclined.world,
      moves: inclinedMoves,
      rootId: inclined.rootId,
    })

    // Instrument two: require a signature before admitting.
    const gated = buildAgency({
      clerks: 3,
      depth: 2,
      blame: 0.5,
      approval: true,
    })
    const gatedMoves = run({
      world: gated.world,
      kernel: standardKernel,
      agentId: 'clerk-0',
      problemId: gated.problemId,
      steps: STEPS,
    })
    const gatedOutcome = measureOutcome({
      world: gated.world,
      moves: gatedMoves,
      rootId: gated.rootId,
    })

    // Control: no rules at all.
    const bare = buildAgency()
    const bareWorld = stripRules(bare.world)
    const bareMoves = run({
      world: bareWorld,
      kernel: standardKernel,
      agentId: 'clerk-0',
      problemId: bare.problemId,
      steps: STEPS,
    })
    const bareOutcome = measureOutcome({
      world: bareWorld,
      moves: bareMoves,
      rootId: bare.rootId,
    })

    const helps = inclinedOutcome.mission > baseOutcome.mission
    const rulesMatter = baseOutcome.mission !== bareOutcome.mission

    const ok = helps && rulesMatter

    return verdict({
      status: ok ? 'pass' : 'fail',
      claim: ok
        ? 'a single standing inclination toward repair raises how far the problem moves, with no change to any agent preference, and the same world with its rulebook removed behaves differently again, so the rules are doing measurable work and can be designed'
        : 'the rule change did not raise mission, or the rulebook made no difference against the stripped-rules control, so no design claim is supported here',
      metrics: {
        baseMission: baseOutcome.mission,
        inclinedMission: inclinedOutcome.mission,
        gatedMission: gatedOutcome.mission,
        baseCandor: baseOutcome.candor,
        gatedCandor: gatedOutcome.candor,
        basePromiseGap: baseOutcome.promiseGap,
        inclinedPromiseGap: inclinedOutcome.promiseGap,
        steps: STEPS,
      },
      control: {
        bareMission: bareOutcome.mission,
        ruleEffect: baseOutcome.mission - bareOutcome.mission,
      },
      notes:
        'the approval gate is reported but not asserted on. Whether it helps or hurts is the interesting open question and it is left as a measurement rather than a pass criterion',
    })
  },
})
