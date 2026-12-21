/**
 * Verification Suite 5: Full 16-Archetype Mechanistic Evaluation, Dual-Capture Symmetry,
 * Pareto Trade-Off Frontier, and Determinism Verification.
 */

import assert from 'node:assert/strict'
import { evaluateAllCanonicalArchetypes } from '@/code/base/societal-evaluator'

function run(): void {
  const firstRun = evaluateAllCanonicalArchetypes()
  const secondRun = evaluateAllCanonicalArchetypes()

  // 1. Strict bit-identical determinism
  assert.deepEqual(secondRun, firstRun)
  assert.equal(firstRun.length, 17)

  const byId = new Map(firstRun.map((record) => [record.identifier, record]))

  // 2. Spot Competitive Capitalism: fast local adaptability & moderate-high autonomy, fails pause stability, commons, survival, and oligarchic capture
  const spotCap = byId.get('spot-competitive-capitalism')!
  assert.equal(spotCap.stress.preemptionPauseHeld, false)
  assert.equal(spotCap.stress.commonsSubstrateViable, false)
  assert.equal(spotCap.stress.regulatorCaptured, true)
  assert.ok(spotCap.outcomes.localAdaptability >= 80, 'Spot market must score high on local adaptability')
  assert.ok(spotCap.outcomes.pauseStability <= 20, 'Spot market must score low on pause stability')

  // 3. State-Directed Developmental Hybrid: strong top-down macro pause/cap capacity at explicit cost of low autonomy & authority capture
  const developmental = byId.get('state-directed-developmental-hybrid')!
  assert.equal(developmental.stress.authorityCaptured, true)
  assert.ok(
    developmental.outcomes.pauseStability > spotCap.outcomes.pauseStability,
    'Developmental hybrid must outperform spot capitalism on coordinated macro pause capacity',
  )
  assert.ok(
    spotCap.outcomes.individualAutonomy > developmental.outcomes.individualAutonomy,
    'Spot market must outperform coercive developmental state on individual autonomy',
  )

  // 3. Central Command Planning: can freeze via decree, fails Hayek latency wall and central authority capture
  const command = byId.get('central-command-planning')!
  assert.equal(command.stress.authorityCaptured, true)
  assert.ok(command.stress.localShockStaleLag >= 2, 'Central command must hit Hayek latency wall')
  assert.ok(
    spotCap.outcomes.localAdaptability > command.outcomes.localAdaptability,
    'Spot market must beat central command on fast local adaptability',
  )

  // 4. Financialized Rentier Capitalism: fails BOTH preemption AND dual capture
  const rentier = byId.get('financialized-rentier-capitalism')!
  assert.equal(rentier.stress.preemptionPauseHeld, false)
  assert.equal(rentier.stress.authorityCaptured, true)
  assert.equal(rentier.stress.regulatorCaptured, true)

  // 6. Paused-Exploration Deliberative Commonwealth: passes pause, commons, survival, and dual anti-capture,
  //    while candidly recording real trade-offs against other frontier systems and open-border exposure
  const paused = byId.get('paused-exploration-commonwealth')!
  const sortition = byId.get('sortition-deliberative-federation')!
  const steadyState = byId.get('steady-state-ecological-stewardship')!
  const regulated = byId.get('regulated-social-democracy')!

  assert.equal(paused.stress.preemptionPauseHeld, true)
  assert.equal(paused.stress.commonsSubstrateViable, true)
  assert.equal(paused.stress.authorityCaptured, false)
  assert.equal(paused.stress.regulatorCaptured, false)
  assert.equal(paused.stress.optionValuePreserved, 60)
  assert.equal(paused.stress.openBorderVulnerable, true, 'Honest boundary: standard domestic shield still faces external rival gap')
  assert.equal(developmental.stress.openBorderVulnerable, false, 'Coercive sovereign developmental state maintains stronger unilateral border shield')
  assert.equal(regulated.stress.regulatorCaptured, true, 'Regulated welfare capitalism retains chronic oligarchic lobbying capture risk')
  assert.ok(paused.outcomes.pauseStability >= 90)
  assert.ok(paused.outcomes.antiCaptureResilience >= 90)
  assert.ok(paused.outcomes.survivalSecurity === 100)

  // Honest trade-off assertions: no single archetype dominates every axis
  assert.ok(sortition.outcomes.antiCaptureResilience > paused.outcomes.antiCaptureResilience)
  assert.ok(steadyState.outcomes.ecologicalViability > paused.outcomes.ecologicalViability)
  assert.ok(regulated.outcomes.localAdaptability > paused.outcomes.localAdaptability)

  // 7. Genuine multi-objective Pareto trade-off frontier (multiple undominated archetypes!)
  const paretoFrontier = firstRun.filter((record) => record.paretoUndominated)
  assert.ok(
    paretoFrontier.length >= 4,
    `Expected multi-model Pareto frontier (>=4 undominated archetypes), got ${paretoFrontier.length}`,
  )

  console.log(
    `PASS societal-archetypes-and-walls | evaluated=${firstRun.length} | pareto_frontier=${paretoFrontier.map((r) => r.identifier).join(', ')}`,
  )
}

run()
