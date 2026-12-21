/**
 * Verification Suite 4: Four-Pillar Pause-and-Steer Closure Theorem + All 7 Isolated
 * Paired Negative-Control Ablations (including strictly isolated Pillar 4 sunset/latency
 * ablation and safe-integer bit-width domain bounds).
 */

import assert from 'node:assert/strict'
import { evaluateHayekLatency, runFourPillarAblationSuite } from '@/code/base/pause-mechanisms'

function run(): void {
  const reports = runFourPillarAblationSuite()
  assert.equal(reports.length, 8)

  const byLabel = new Map(reports.map((report) => [report.label, report]))

  // 1. Full four-pillar + anti-capture baseline MUST pass every internal invariant
  const full = byLabel.get('full_four_pillar_protocol')!
  assert.equal(full.passesAllInternalPillars, true)
  assert.equal(full.allPauseStrictEquilibrium, true)
  assert.equal(full.pauseStrictlyDominates, true)
  assert.equal(full.stagHuntCoexistence, false)
  assert.equal(full.allPauseViableForAll, true)
  assert.equal(full.externalityInternallyClosed, true)
  assert.equal(full.sunsetBounded, true)
  assert.equal(full.substrateBreached, false)
  assert.equal(full.lockedIntoLocalBasin, false)
  assert.equal(full.captureAudit.captureResistant, true)
  assert.equal(full.hayekAudit.latencyBreached, false)
  assert.equal(full.externalBorderAudit.borderVulnerable, false)
  assert.equal(full.deterministicSurveyGainPreserved, 60)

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

  // 5. Ablation 4 (Breach Sunset / Latency Bound): strictly isolated from Pillar 1 solvency!
  const badSunset = byLabel.get('ablation_breach_sunset_latency')!
  assert.equal(badSunset.allPauseViableForAll, true, 'Pillar 4 ablation must keep solvency intact')
  assert.equal(badSunset.allPauseStrictEquilibrium, true)
  assert.equal(badSunset.sunsetBounded, false)
  assert.equal(badSunset.hayekAudit.latencyBreached, true)
  assert.equal(badSunset.hayekAudit.staleLagSteps, 1)
  assert.equal(badSunset.passesAllInternalPillars, false)

  // 6. Ablation 5 (Concentrate Central Gatekeeper): direct authority bribery succeeds
  const centralBribe = byLabel.get('ablation_concentrate_central_gatekeeper')!
  assert.equal(centralBribe.captureAudit.authorityCaptured, true)
  assert.ok(centralBribe.captureAudit.authorityBribeNetProfit > 0)
  assert.equal(centralBribe.passesAllInternalPillars, false)

  // 7. Ablation 6 (Concentrate Private Wealth): oligarchic regulatory capture budget succeeds
  const wealthCapture = byLabel.get('ablation_concentrate_private_wealth')!
  assert.equal(wealthCapture.captureAudit.regulatorCaptured, true)
  assert.ok(wealthCapture.captureAudit.oligarchicCaptureMargin > 0)
  assert.equal(wealthCapture.passesAllInternalPillars, false)

  // 8. Ablation 7 (Lower External Border Shield): open-border external preemption triggers
  const weakBorder = byLabel.get('ablation_weak_external_border_shield')!
  assert.equal(weakBorder.externalBorderAudit.borderVulnerable, true)
  assert.ok(weakBorder.externalBorderAudit.externalDefectionAdvantage > 0)

  // 9. Safe-integer bit-width domain guard (no silent 32-bit shift overflow!)
  const largeValid = evaluateHayekLatency({
    localShiftInterval: 3,
    deliberationRounds: 3,
    localStateBits: 32,
    reportChannelBits: 31,
  })
  assert.equal(largeValid.localStatesCount, 4294967296)
  assert.equal(largeValid.reportSymbolsCount, 2147483648)
  assert.throws(
    () =>
      evaluateHayekLatency({
        localShiftInterval: 3,
        deliberationRounds: 3,
        localStateBits: 53,
        reportChannelBits: 6,
      }),
    /OUT_OF_DOMAIN/,
  )

  console.log(
    `PASS pause-mechanisms-and-ablations | baseline=PASS | isolated_ablations_caught=7/7 | survey_gain=${full.deterministicSurveyGainPreserved}`,
  )
}

run()
