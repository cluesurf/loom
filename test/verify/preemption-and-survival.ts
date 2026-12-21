/**
 * Verification Suite 2: Preemption Dilemma, Survival-Coupling Debt Ratchet,
 * Unpriced Externality Drift, Stag-Hunt Multiple Equilibria, and True Independent
 * Dual-Method Analytical-vs-Dynamic Cross-Check.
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

  // 2. True independent dual-method cross-check across THREE distinct regimes:
  //    (a) Unthrottled preemption (all-hack unique dominant equilibrium)
  const closedUnthrottled = analyzeWeedsEquilibriumClosedForm(unthrottled)
  const dynamicUnthrottled = simulateWeedsWorld(unthrottled)
  assert.equal(closedUnthrottled.hackStrictlyDominatesPause, true)
  assert.equal(dynamicUnthrottled.hackStrictlyDominates, true)
  assert.equal(dynamicUnthrottled.allPauseEquilibrium, false)
  assert.equal(dynamicUnthrottled.allHackEquilibrium, true)
  assert.equal(dynamicUnthrottled.rounds[0]!.hackerCount, unthrottled.agentCount)
  assert.equal(dynamicUnthrottled.substrateBreached, true)
  assert.equal(dynamicUnthrottled.lockedIntoLocalBasin, true)
  assert.equal(dynamicUnthrottled.deterministicSurveyGainPreserved, 0)

  //    (b) Intermediate Stag-Hunt regime (`first - map = 40 < escrow = 45 < race - displaced = 50`):
  //        BOTH `all-pause` AND `all-hack` are strict Nash equilibria!
  const stagHuntWorld: WeedsWorldParameters = {
    ...unthrottled,
    displacedPausePayoff: 10,
    subsistenceFloorTotal: 35,
    escrowBond: 45,
  }
  const closedStag = analyzeWeedsEquilibriumClosedForm(stagHuntWorld)
  const dynamicStag = simulateWeedsWorld(stagHuntWorld)
  assert.equal(closedStag.stagHuntCoexistence, true)
  assert.equal(dynamicStag.stagHuntCoexistence, true)
  assert.equal(dynamicStag.allPauseEquilibrium, true)
  assert.equal(dynamicStag.allHackEquilibrium, true)
  assert.equal(dynamicStag.pauseStrictlyDominates, false)

  //    (c) Strong escrow regime (`escrow = 55 > max(40, 50)`): `pause` strictly dominates `hack`!
  const strongEscrowWorld: WeedsWorldParameters = {
    ...stagHuntWorld,
    escrowBond: 55,
    pigouvianFee: 36,
  }
  const closedStrong = analyzeWeedsEquilibriumClosedForm(strongEscrowWorld)
  const dynamicStrong = simulateWeedsWorld(strongEscrowWorld)
  assert.equal(closedStrong.pauseStrictlyDominatesHack, true)
  assert.equal(dynamicStrong.pauseStrictlyDominates, true)
  assert.equal(dynamicStrong.stagHuntCoexistence, false)
  assert.equal(dynamicStrong.rounds[0]!.hackerCount, 0)
  assert.equal(dynamicStrong.substrateBreached, false)

  //    (d) Exact tie-boundary (`escrowBond = 40`: `140 - 40 === 100`, `60 - 40 === 20`):
  //        BOTH Method 1 and Method 2 agree strictly (`false / false / false`)!
  const tieBoundaryWorld: WeedsWorldParameters = {
    ...unthrottled,
    subsistenceFloorTotal: 35,
    escrowBond: 40,
  }
  const closedTie = analyzeWeedsEquilibriumClosedForm(tieBoundaryWorld)
  const dynamicTie = simulateWeedsWorld(tieBoundaryWorld)
  assert.equal(closedTie.allPauseStrictEquilibrium, false)
  assert.equal(dynamicTie.allPauseEquilibrium, false)
  assert.equal(closedTie.allHackStrictEquilibrium, false)
  assert.equal(dynamicTie.allHackEquilibrium, false)
  assert.equal(closedTie.stagHuntCoexistence, false)
  assert.equal(dynamicTie.stagHuntCoexistence, false)

  // 3. Survival-coupling ratchet: even WITH strong escrow bond, cash-constrained agents MUST hack when floor = 0
  const escrowOnlyNoFloor: WeedsWorldParameters = {
    ...unthrottled,
    escrowBond: 60,
    subsistenceFloorTotal: 0,
  }
  const escrowOnlyAnalysis = analyzeWeedsEquilibriumClosedForm(escrowOnlyNoFloor)
  const escrowOnlySim = simulateWeedsWorld(escrowOnlyNoFloor)
  assert.equal(escrowOnlyAnalysis.allPauseViableForAll, false)
  assert.equal(escrowOnlySim.allPauseEquilibrium, false)
  assert.equal(escrowOnlyAnalysis.allHackStrictEquilibrium, false)
  assert.equal(escrowOnlySim.allHackEquilibrium, false)
  assert.ok(escrowOnlySim.rounds[0]!.hackerCount >= 3)

  // 4. Unpriced externality drift vs Pigouvian closure (decoupled from escrow payoff!)
  const unpricedScaledNet = computeScaledExternalityNet(unthrottled)
  assert.ok(unpricedScaledNet > 0)
  const pricedOnlyWorld: WeedsWorldParameters = { ...unthrottled, pigouvianFee: 42, escrowBond: 0 }
  assert.ok(computeScaledExternalityNet(pricedOnlyWorld) < 0)
  // Crucially: zero escrow STILL breaks preemption even when pigouvianFee = 42!
  assert.equal(simulateWeedsWorld(pricedOnlyWorld).allPauseEquilibrium, false)

  // 5. Out-of-domain negative controls: rejects invalid agentCount, float values, negative costs
  assert.throws(
    () => simulateWeedsWorld({ ...unthrottled, agentCount: 1, initialBuffers: [10] }),
    /OUT_OF_DOMAIN/,
  )
  assert.throws(
    () => simulateWeedsWorld({ ...unthrottled, firstMoverPrize: 140.5 }),
    /OUT_OF_DOMAIN/,
  )
  assert.throws(
    () => simulateWeedsWorld({ ...unthrottled, escrowBond: -5 }),
    /OUT_OF_DOMAIN/,
  )

  // 6. Bit-identical determinism check across repeated invocations
  assert.deepEqual(simulateWeedsWorld(unthrottled), dynamicUnthrottled)

  console.log(
    `PASS preemption-and-survival | unthrottled_hack=6/6 | stag_hunt_detected=true | strong_escrow_pause=6/6 | unpriced_net=${unpricedScaledNet}`,
  )
}

run()
