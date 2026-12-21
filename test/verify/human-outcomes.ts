/**
 * Verification Suite 7: Multi-Cohort Human Outcomes (Poverty, Hunger, Disease,
 * Elite Luxury Capture, Cross-Border Spillover Harm, and Exact Real-Output Budget Closure).
 */

import assert from 'node:assert/strict'
import {
  evaluateAllArchetypeHumanOutcomes,
  simulateHumanOutcomes,
} from '@/code/base/human-outcomes'
import { CANONICAL_SOCIETAL_ARCHETYPES } from '@/code/base/design-space'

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

  // 5. Paused-Exploration Commonwealth solves poverty/hunger/disease with low elite capture
  //    and low cross-border spillover while strictly balancing its real-output budget
  assert.equal(paused.povertyRatePercent, 0)
  assert.equal(paused.hungerRatePercent, 0)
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

  console.log(
    `PASS human-outcomes | archetypes=${reports.length} | budget_closed=${reports.length}/${reports.length} | spot_poverty=${spotCap.povertyRatePercent}%_elite=${spotCap.eliteCaptureSharePercent}% | paused_poverty=${paused.povertyRatePercent}%_elite=${paused.eliteCaptureSharePercent}%`,
  )
}

run()
