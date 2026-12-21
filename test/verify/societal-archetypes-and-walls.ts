/**
 * Verification Suite 5: Full 17-Archetype Parameterized Scenario Evaluation,
 * Single-Axis Perturbation Negative Controls, Empirical Consistency Checks,
 * and 6-Primitive-Axis Multi-Objective Pareto Frontier Verification.
 */

import assert from 'node:assert/strict'
import {
  evaluateAllCanonicalArchetypes,
  evaluateConfiguration,
} from '@/code/base/societal-evaluator'

function run(): void {
  const firstRun = evaluateAllCanonicalArchetypes()
  const secondRun = evaluateAllCanonicalArchetypes()

  // 1. Strict bit-identical determinism
  assert.deepEqual(secondRun, firstRun)
  assert.equal(firstRun.length, 18)

  const byId = new Map(firstRun.map((record) => [record.identifier, record]))

  // 2. Spot Competitive Capitalism: fast local speed, no central boss (`authorityCaptured=false`),
  //    yet fails pause stability, commons, survival buffer, and oligarchic regulatory capture
  const spotCap = byId.get('spot-competitive-capitalism')!
  assert.equal(spotCap.stress.preemptionPauseHeld, false)
  assert.equal(spotCap.stress.commonsSubstrateViable, false)
  assert.equal(spotCap.stress.authorityCaptured, false)
  assert.equal(spotCap.stress.regulatorCaptured, true)
  assert.ok(spotCap.outcomes.localAdaptability >= 90)
  assert.ok(spotCap.outcomes.pauseStability <= 20)

  // 3. Regulated Welfare Capitalism beats Spot Capitalism on survival, ecology, and autonomy
  const regulated = byId.get('regulated-social-democracy')!
  assert.ok(regulated.outcomes.survivalSecurity > spotCap.outcomes.survivalSecurity)
  assert.ok(regulated.outcomes.ecologicalViability > spotCap.outcomes.ecologicalViability)
  assert.equal(regulated.stress.regulatorCaptured, true)

  // 4. Financialized Rentier Capitalism stays distinct from autocratic single-party states on autonomy
  const rentier = byId.get('financialized-rentier-capitalism')!
  const developmental = byId.get('state-directed-developmental-hybrid')!
  assert.ok(rentier.outcomes.individualAutonomy > developmental.outcomes.individualAutonomy)
  assert.equal(rentier.stress.regulatorCaptured, true)

  // 5. Central Command Planning with censored hierarchical reporting suffers ecological leakage
  //    (no longer magically beats Regulated Welfare Capitalism on ecology!)
  const command = byId.get('central-command-planning')!
  assert.equal(command.stress.authorityCaptured, true)
  assert.equal(command.stress.commonsSubstrateViable, false)
  assert.ok(regulated.outcomes.ecologicalViability > command.outcomes.ecologicalViability)
  assert.ok(spotCap.outcomes.localAdaptability > command.outcomes.localAdaptability)

  // 6. State-Directed Developmental Hybrid: strong macro pause & border shield at steep autonomy/capture cost
  assert.equal(developmental.stress.authorityCaptured, true)
  assert.equal(developmental.stress.openBorderVulnerable, false)
  assert.ok(developmental.outcomes.pauseStability > spotCap.outcomes.pauseStability)
  assert.ok(spotCap.outcomes.individualAutonomy > developmental.outcomes.individualAutonomy)

  // 7. Paused-Exploration Deliberative Commonwealth: passes internal pillars while showing real trade-offs
  const paused = byId.get('paused-exploration-commonwealth')!
  const sortition = byId.get('sortition-deliberative-federation')!
  const steadyState = byId.get('steady-state-ecological-stewardship')!
  assert.equal(paused.stress.preemptionPauseHeld, true)
  assert.equal(paused.stress.commonsSubstrateViable, true)
  assert.equal(paused.stress.authorityCaptured, false)
  assert.equal(paused.stress.regulatorCaptured, false)
  assert.equal(paused.stress.deterministicSurveyGainPreserved, 60)
  assert.equal(paused.stress.openBorderVulnerable, true)
  assert.ok(sortition.outcomes.antiCaptureResilience > paused.outcomes.antiCaptureResilience)
  assert.ok(steadyState.outcomes.ecologicalViability > paused.outcomes.ecologicalViability)
  assert.ok(regulated.outcomes.localAdaptability > paused.outcomes.localAdaptability)

  // 8. Single-axis perturbation negative controls: stripping escrow or survival floor from
  //    Paused-Exploration Commonwealth breaks pause stability or survival security immediately
  const strippedEscrow = evaluateConfiguration({
    ...paused.configuration,
    tempo: 'unilateral_delay_only',
  })
  assert.equal(strippedEscrow.stress.preemptionPauseHeld, false)
  assert.ok(strippedEscrow.outcomes.pauseStability < paused.outcomes.pauseStability)

  const strippedFloor = evaluateConfiguration({
    ...paused.configuration,
    survival: 'coupled_market_survival',
  })
  assert.ok(strippedFloor.outcomes.survivalSecurity < paused.outcomes.survivalSecurity)

  // 9. Multi-objective Pareto frontier across 6 primitive domestic axes
  const paretoFrontier = firstRun.filter((record) => record.paretoUndominated)
  assert.ok(paretoFrontier.length >= 4)

  console.log(
    `PASS societal-archetypes-and-walls | evaluated=${firstRun.length} | pareto_frontier=${paretoFrontier.map((r) => r.identifier).join(', ')}`,
  )
}

run()
