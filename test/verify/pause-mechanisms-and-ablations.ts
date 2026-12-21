/**
 * Verification Suite 4: Four-Pillar Pause-and-Steer Closure Theorem + All 7 Paired
 * Negative-Control Ablations (Survival Floor, Escrow Gate, Externality Closure,
 * Sunset Bound, Central Gatekeeper Capture, Oligarchic Wealth Capture, External Border).
 */

import assert from 'node:assert/strict'
import { runFourPillarAblationSuite } from '@/code/base/pause-mechanisms'

function run(): void {
  const reports = runFourPillarAblationSuite()
  assert.equal(reports.length, 8)

  const byLabel = new Map(reports.map((report) => [report.label, report]))

  // 1. Full four-pillar + anti-capture baseline MUST pass every internal invariant
  const full = byLabel.get('full_four_pillar_protocol')!
  assert.equal(full.passesAllInternalPillars, true)
  assert.equal(full.allPauseStrictEquilibrium, true)
  assert.equal(full.allPauseViableForAll, true)
  assert.equal(full.externalityInternallyClosed, true)
  assert.equal(full.sunsetBounded, true)
  assert.equal(full.substrateBreached, false)
  assert.equal(full.lockedIntoLocalBasin, false)
  assert.equal(full.captureAudit.captureResistant, true)
  assert.equal(full.hayekAudit.latencyBreached, false)
  assert.equal(full.externalBorderAudit.borderVulnerable, false)
  assert.equal(full.realOptionValuePreserved, 60)

  // 2. Ablation 1 (Drop Survival Floor): fails viability & equilibrium
  const noFloor = byLabel.get('ablation_drop_survival_floor')!
  assert.equal(noFloor.allPauseViableForAll, false)
  assert.equal(noFloor.allPauseStrictEquilibrium, false)
  assert.equal(noFloor.passesAllInternalPillars, false)

  // 3. Ablation 2 (Drop Escrow Gate): preemption defection destroys all-pause equilibrium
  const noEscrow = byLabel.get('ablation_drop_escrow_gate')!
  assert.equal(noEscrow.allPauseStrictEquilibrium, false)
  assert.equal(noEscrow.lockedIntoLocalBasin, true)
  assert.equal(noEscrow.passesAllInternalPillars, false)

  // 4. Ablation 3 (Drop Externality Closure): destructive hacking becomes privately profitable
  const noFee = byLabel.get('ablation_drop_externality_closure')!
  assert.equal(noFee.externalityInternallyClosed, false)
  assert.equal(noFee.passesAllInternalPillars, false)

  // 5. Ablation 4 (Drop Sunset Bound): exceeds sunset and breaches Hayek latency wall
  const noSunset = byLabel.get('ablation_drop_sunset_bound')!
  assert.equal(noSunset.sunsetBounded, false)
  assert.equal(noSunset.hayekAudit.latencyBreached, true)
  assert.ok(noSunset.hayekAudit.staleLagSteps >= 1)
  assert.equal(noSunset.passesAllInternalPillars, false)

  // 6. Ablation 5 (Concentrate Central Gatekeeper): direct authority bribery succeeds
  const centralBribe = byLabel.get('ablation_concentrate_central_gatekeeper')!
  assert.equal(centralBribe.captureAudit.authorityCaptured, true)
  assert.ok(centralBribe.captureAudit.authorityBribeNetProfit > 0)
  assert.equal(centralBribe.captureAudit.captureResistant, false)
  assert.equal(centralBribe.passesAllInternalPillars, false)

  // 7. Ablation 6 (Concentrate Private Wealth): oligarchic regulatory capture succeeds
  const wealthCapture = byLabel.get('ablation_concentrate_private_wealth')!
  assert.equal(wealthCapture.captureAudit.regulatorCaptured, true)
  assert.ok(wealthCapture.captureAudit.oligarchicCaptureMargin > 0)
  assert.equal(wealthCapture.captureAudit.captureResistant, false)
  assert.equal(wealthCapture.passesAllInternalPillars, false)

  // 8. Ablation 7 (Lower External Border Shield): open-border external preemption triggers
  const weakBorder = byLabel.get('ablation_weak_external_border_shield')!
  assert.equal(weakBorder.externalBorderAudit.borderVulnerable, true)
  assert.ok(weakBorder.externalBorderAudit.externalDefectionAdvantage > 0)

  console.log(
    `PASS pause-mechanisms-and-ablations | baseline=PASS | ablations_caught=7/7 | full_option_value=${full.realOptionValuePreserved}`,
  )
}

run()
