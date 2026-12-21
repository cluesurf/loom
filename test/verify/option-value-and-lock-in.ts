/**
 * Verification Suite 3: Irreversible Path-Dependence Lock-In, Deterministic
 * Pre-Commitment Survey Gain, and Simulator-Verified Reversibility-Split Control.
 */

import assert from 'node:assert/strict'
import {
  analyzeWeedsEquilibriumClosedForm,
  simulateWeedsWorld,
  type WeedsWorldParameters,
} from '@/code/base/weeds-game'

function run(): void {
  const irreversibleWorld: WeedsWorldParameters = {
    agentCount: 4,
    firstMoverPrize: 140,
    coordinatedMapValue: 100,
    racePayoff: 60,
    displacedPausePayoff: 20,
    initialBuffers: [50, 50, 50, 50],
    fixedCostPerRound: 10,
    deliberationRounds: 3,
    subsistenceFloorTotal: 0,
    escrowBond: 0,
    privateHackGain: 25,
    externalityDamagePerHack: 40,
    pigouvianFee: 0,
    initialSubstrateStock: 200,
    minimumViableStock: 80,
    localBasinValue: 70,
    globalOptimumValue: 150,
    surveyCost: 20,
    switchingCost: 110,
    simulationRounds: 4,
  }

  // 1. Lock-in analysis verification
  const lockInAnalysis = analyzeWeedsEquilibriumClosedForm(irreversibleWorld)
  assert.equal(lockInAnalysis.lockInTrapExists, true)
  assert.equal(lockInAnalysis.deterministicSurveyGain, 60)

  const stayValue = irreversibleWorld.localBasinValue
  const hackThenSwitchValue =
    irreversibleWorld.globalOptimumValue -
    irreversibleWorld.surveyCost -
    irreversibleWorld.switchingCost
  const pauseThenCommitValue =
    irreversibleWorld.globalOptimumValue - irreversibleWorld.surveyCost

  assert.ok(hackThenSwitchValue < stayValue)
  assert.ok(pauseThenCommitValue > stayValue)
  assert.ok(pauseThenCommitValue > hackThenSwitchValue)

  // 2. Dynamic run: unthrottled race locks in and preserves 0; escrow-governed pause preserves 60
  const unthrottledSim = simulateWeedsWorld(irreversibleWorld)
  assert.equal(unthrottledSim.lockedIntoLocalBasin, true)
  assert.equal(unthrottledSim.deterministicSurveyGainPreserved, 0)

  const pausedSim = simulateWeedsWorld({
    ...irreversibleWorld,
    escrowBond: 50,
    pigouvianFee: 32,
  })
  assert.equal(pausedSim.lockedIntoLocalBasin, false)
  assert.equal(pausedSim.deterministicSurveyGainPreserved, 60)
  assert.ok(pausedSim.totalAggregatePayoff > unthrottledSim.totalAggregatePayoff)

  // 3. Simulator-verified Reversibility-Split negative control: when switchingCost = 0,
  //    hacking does NOT trigger lock-in and avoids paying mandatory surveyCost = 20
  const reversibleWorld: WeedsWorldParameters = {
    ...irreversibleWorld,
    switchingCost: 0,
    externalityDamagePerHack: 0,
  }
  const reversibleAnalysis = analyzeWeedsEquilibriumClosedForm(reversibleWorld)
  const reversibleUnthrottled = simulateWeedsWorld(reversibleWorld)
  const reversibleGated = simulateWeedsWorld({ ...reversibleWorld, escrowBond: 50 })
  assert.equal(reversibleAnalysis.lockInTrapExists, false)
  assert.equal(reversibleUnthrottled.lockedIntoLocalBasin, false)
  assert.ok(
    reversibleUnthrottled.deterministicSurveyGainPreserved >
      reversibleGated.deterministicSurveyGainPreserved,
    'Reversible zero-switching moves retain strictly more value when not forced through costly pre-action survey',
  )

  console.log(
    `PASS option-value-and-lock-in | lock_in_switch=${hackThenSwitchValue} < stay=${stayValue} < pause=${pauseThenCommitValue} | reversible_gain=${reversibleUnthrottled.deterministicSurveyGainPreserved} > gated=${reversibleGated.deterministicSurveyGainPreserved}`,
  )
}

run()
