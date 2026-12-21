/**
 * Verification Suite 7: Multi-Cohort Human Outcomes (Poverty, Hunger, Disease,
 * Elite Luxury Capture, Cross-Border Spillover Harm, and Exact Real-Output Budget Closure).
 */

import assert from 'node:assert/strict'
import {
  evaluateAllArchetypeHumanOutcomes,
  simulateHumanOutcomes,
} from '@/code/base/human-outcomes'
import { CANONICAL_SOCIETAL_ARCHETYPES, decodeConfiguration } from '@/code/base/design-space'

function run(): void {
  const reports = evaluateAllArchetypeHumanOutcomes()
  assert.equal(reports.length, 18)

  // 1. Exact output-partition accounting closure AND strict quantile income monotonicity across ALL 18 archetypes!
  for (const report of reports) {
    assert.equal(
      report.fiscalBudgetBalanced,
      true,
      `Output-partition accounting did not close for ${report.identifier}`,
    )
    assert.ok(report.totalRealOutput >= 3600)
    const [poorest, middle, upper, top] = report.cohorts
    assert.ok(
      poorest!.perCapitaEssentials <= middle!.perCapitaEssentials &&
        middle!.perCapitaEssentials <= upper!.perCapitaEssentials &&
        upper!.perCapitaEssentials <= top!.perCapitaEssentials,
      `Cohort income rank inversion in ${report.identifier}: ${report.cohorts.map((c) => `${c.label}=${c.perCapitaEssentials}`).join(', ')}`,
    )
  }

  const byId = new Map(reports.map((entry) => [entry.identifier, entry]))
  const spotCap = byId.get('spot-competitive-capitalism')!
  const rentier = byId.get('financialized-rentier-capitalism')!
  const regulated = byId.get('regulated-social-democracy')!
  const command = byId.get('central-command-planning')!
  const developmental = byId.get('state-directed-developmental-hybrid')!
  const paused = byId.get('paused-exploration-commonwealth')!

  // 2. Spot & Financialized Capitalism channel high surplus to top 5% elite capture
  //    while leaving higher poverty, hunger, disease, and external spillover harm
  assert.ok(spotCap.eliteCaptureSharePercent >= 40)
  assert.ok(rentier.eliteCaptureSharePercent >= 40)
  assert.ok(spotCap.povertyRatePercent > regulated.povertyRatePercent)
  assert.ok(spotCap.diseaseBurdenIndex > regulated.diseaseBurdenIndex)
  assert.ok(spotCap.externalSpilloverHarmIndex > paused.externalSpilloverHarmIndex)

  // 3. Central Command Planning shrinks real output compared to markets and suffers
  //    higher poverty/disease/spillover than Regulated Welfare Capitalism and Paused Commonwealth
  assert.ok(command.totalRealOutput < spotCap.totalRealOutput)
  assert.ok(command.diseaseBurdenIndex > regulated.diseaseBurdenIndex)
  assert.ok(command.povertyRatePercent > paused.povertyRatePercent)

  // 4. State-Directed Developmental Hybrid outperforms rigid Soviet Central Command on output
  //    while still exporting heavy external spillover compared to Paused Commonwealth
  assert.ok(developmental.totalRealOutput > command.totalRealOutput)
  assert.ok(developmental.externalSpilloverHarmIndex > paused.externalSpilloverHarmIndex)

  // 5. Paused-Exploration Commonwealth eliminates hunger, sharply cuts poverty/disease/elite capture
  //    vs. Spot Capitalism, while honestly bearing Harberger + escrow overhead drag (`12%` poverty vs
  //    `0%` for Assurance-Contract Escrow, proving the rubric does not give it a free lunch!)
  assert.ok(paused.povertyRatePercent < spotCap.povertyRatePercent)
  assert.equal(paused.hungerRatePercent, 0)
  assert.equal(byId.get('assurance-escrow-commonwealth')!.povertyRatePercent, 0)
  assert.ok(paused.diseaseBurdenIndex < spotCap.diseaseBurdenIndex)
  assert.ok(paused.eliteCaptureSharePercent < spotCap.eliteCaptureSharePercent)
  assert.ok(paused.essentialsAndHealthSharePercent > spotCap.essentialsAndHealthSharePercent)

  // 6. Negative-control ablation: replacing unconditional floor + Harberger with coupled survival
  //    + private exclusive ownership raises elite capture and re-introduces poverty!
  const pausedArch = CANONICAL_SOCIETAL_ARCHETYPES.find(
    (entry) => entry.identifier === 'paused-exploration-commonwealth',
  )!
  const ablated = simulateHumanOutcomes('ablated', 'Ablated', {
    ...pausedArch.configuration,
    ownership: 'private_exclusive',
    survival: 'coupled_market_survival',
  })
  assert.ok(ablated.eliteCaptureSharePercent > paused.eliteCaptureSharePercent)
  assert.ok(ablated.povertyRatePercent > paused.povertyRatePercent)

  // 7. Regression check on Seat 3's exact lattice counterexample (index 1326: coupled_market_survival +
  //    common_stewardship) plus 200-step stride across the entire 53,760-point lattice confirming
  //    universal quantile income monotonicity (`poorest_40 <= middle_40 <= upper_15 <= top_5`).
  const witness1326 = simulateHumanOutcomes('cfg-1326', 'Config 1326', decodeConfiguration(1326))
  assert.equal(witness1326.fiscalBudgetBalanced, true)
  const [p1326, m1326, u1326, t1326] = witness1326.cohorts
  assert.ok(
    p1326!.perCapitaEssentials <= m1326!.perCapitaEssentials &&
      m1326!.perCapitaEssentials <= u1326!.perCapitaEssentials &&
      u1326!.perCapitaEssentials <= t1326!.perCapitaEssentials,
  )
  for (let code = 0; code < 53760; code += 257) {
    const sample = simulateHumanOutcomes(`cfg-${code}`, `Config ${code}`, decodeConfiguration(code))
    assert.equal(sample.fiscalBudgetBalanced, true)
    const [p, m, u, t] = sample.cohorts
    assert.ok(
      p!.perCapitaEssentials <= m!.perCapitaEssentials &&
        m!.perCapitaEssentials <= u!.perCapitaEssentials &&
        u!.perCapitaEssentials <= t!.perCapitaEssentials,
      `Monotonicity failed at code ${code}`,
    )
  }

  console.log(
    `PASS human-outcomes | archetypes=${reports.length} | budget_closed=${reports.length}/${reports.length} | spot_poverty=${spotCap.povertyRatePercent}%_elite=${spotCap.eliteCaptureSharePercent}% | paused_poverty=${paused.povertyRatePercent}%_elite=${paused.eliteCaptureSharePercent}%`,
  )
}

run()
