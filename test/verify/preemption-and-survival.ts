/**
 * Verification Suite 2: Preemption Dilemma, Survival-Coupling Debt Ratchet,
 * Unpriced Externality Drift, and Dual-Method Analytical-vs-Dynamic Cross-Check.
 */

import assert from 'node:assert/strict'
import {
  analyzeWeedsEquilibriumClosedForm,
  computeScaledExternalityNet,
  computeWeedsFocalPayoff,
  simulateWeedsWorld,
  type WeedsWorldParameters,
} from '@/code/base/weeds-game'

function buildUnthrottledCapitalismWorld(): WeedsWorldParameters {
  return {
    agentCount: 6,
    firstMoverPrize: 140,
    coordinatedMapValue: 100,
    racePayoff: 60,
    displacedPausePayoff: 20,
    initialBuffers: [15, 20, 30, 45, 70, 110],
    fixedCostPerRound: 15,
    deliberationRounds: 3,
    subsistenceFloorTotal: 0,
    escrowBond: 0,
    privateHackGain: 30,
    externalityDamagePerHack: 42,
    pigouvianFee: 0,
    initialSubstrateStock: 240,
    minimumViableStock: 100,
    localBasinValue: 70,
    globalOptimumValue: 150,
    surveyCost: 20,
    switchingCost: 110,
    simulationRounds: 6,
  }
}

function run(): void {
  const unthrottled = buildUnthrottledCapitalismWorld()

  // 1. Preemption dilemma: Hack strictly dominates Pause for every rival count
  for (let otherHackers = 0; otherHackers < unthrottled.agentCount; otherHackers += 1) {
    const hackPayoff = computeWeedsFocalPayoff(unthrottled, 'hack', otherHackers)
    const pausePayoff = computeWeedsFocalPayoff(unthrottled, 'pause', otherHackers)
    assert.ok(hackPayoff > pausePayoff, `Expected hack > pause at otherHackers=${otherHackers}`)
  }

  // Yet all-Pause strictly Pareto-dominates all-Hack
  const allPause = computeWeedsFocalPayoff(unthrottled, 'pause', 0)
  const allHack = computeWeedsFocalPayoff(unthrottled, 'hack', unthrottled.agentCount - 1)
  assert.ok(allPause > allHack)

  // 2. Dual-method cross-check: closed-form classifier vs dynamic best-response simulator
  const closedForm = analyzeWeedsEquilibriumClosedForm(unthrottled)
  const dynamic = simulateWeedsWorld(unthrottled)

  assert.equal(closedForm.hackStrictlyDominatesPause, true)
  assert.equal(closedForm.allPauseStrictEquilibrium, false)
  assert.equal(closedForm.allHackStrictEquilibrium, true)
  assert.equal(dynamic.allPauseEquilibrium, closedForm.allPauseStrictEquilibrium)
  assert.equal(dynamic.allHackEquilibrium, closedForm.allHackStrictEquilibrium)
  assert.equal(dynamic.hackStrictlyDominates, closedForm.hackStrictlyDominatesPause)

  // Dynamic simulator confirms 100% of agents hack, substrate breaches floor, local lock-in occurs
  assert.equal(dynamic.rounds[0]!.hackerCount, unthrottled.agentCount)
  assert.equal(dynamic.substrateBreached, true)
  assert.equal(dynamic.lockedIntoLocalBasin, true)
  assert.equal(dynamic.realOptionValuePreserved, 0)

  // 3. Survival-coupling ratchet test: even WITH strong escrow bond, cash-constrained agents MUST hack when floor = 0
  const escrowOnlyNoFloor: WeedsWorldParameters = {
    ...unthrottled,
    escrowBond: 60,
    subsistenceFloorTotal: 0,
  }
  const escrowOnlyAnalysis = analyzeWeedsEquilibriumClosedForm(escrowOnlyNoFloor)
  const escrowOnlySim = simulateWeedsWorld(escrowOnlyNoFloor)
  assert.equal(escrowOnlyAnalysis.allPauseViableForAll, false)
  assert.equal(escrowOnlyAnalysis.allPauseStrictEquilibrium, false)
  assert.ok(
    escrowOnlySim.rounds[0]!.hackerCount >= 3,
    'Cash-constrained agents (< 45 buffer) must be forced to hack without survival floor',
  )

  // 4. Unpriced externality drift vs Pigouvian closure
  const unpricedScaledNet = computeScaledExternalityNet(unthrottled)
  assert.ok(unpricedScaledNet > 0, 'Unpriced hacking appears privately profitable (6*30 - 42 = 138 > 0)')
  assert.ok(unthrottled.privateHackGain < unthrottled.externalityDamagePerHack, 'Yet socially destructive (30 < 42)')

  const pricedScaledNet = computeScaledExternalityNet({
    ...unthrottled,
    pigouvianFee: 36,
  })
  assert.ok(pricedScaledNet < 0, 'Pigouvian fee >= 35 flips private externality net negative')

  // 5. Out-of-domain negative control: rejects invalid agentCount or float values
  assert.throws(
    () => simulateWeedsWorld({ ...unthrottled, agentCount: 1, initialBuffers: [10] }),
    /OUT_OF_DOMAIN/,
  )
  assert.throws(
    () => simulateWeedsWorld({ ...unthrottled, firstMoverPrize: 140.5 }),
    /OUT_OF_DOMAIN/,
  )

  // 6. Bit-identical determinism check across repeated invocations
  const dynamicRepeat = simulateWeedsWorld(unthrottled)
  assert.deepEqual(dynamicRepeat, dynamic)

  console.log(
    `PASS preemption-and-survival | all_hack_round0=${dynamic.rounds[0]!.hackerCount}/${unthrottled.agentCount} | unpriced_scaled_net=${unpricedScaledNet} | priced_scaled_net=${pricedScaledNet} | substrate_breached=${dynamic.substrateBreached}`,
  )
}

run()
