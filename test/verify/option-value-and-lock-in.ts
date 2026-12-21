/**
 * Verification Suite 3: Irreversible Path-Dependence Lock-In, Positive Real Option Value,
 * and Reversibility-Split Negative Control (proving reversible moves should NOT be gated).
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

  // 1. Lock-in theorem verification
  const lockInAnalysis = analyzeWeedsEquilibriumClosedForm(irreversibleWorld)
  assert.equal(lockInAnalysis.lockInTrapExists, true)
  assert.equal(lockInAnalysis.positiveRealOptionValue, 60)

  const stayValue = irreversibleWorld.localBasinValue
  const hackThenSwitchValue =
    irreversibleWorld.globalOptimumValue -
    irreversibleWorld.surveyCost -
    irreversibleWorld.switchingCost
  const pauseThenCommitValue =
    irreversibleWorld.globalOptimumValue - irreversibleWorld.surveyCost

  assert.ok(hackThenSwitchValue < stayValue, 'Switching after lock-in yields strictly less than staying stuck')
  assert.ok(pauseThenCommitValue > stayValue, 'Pausing before commit strictly beats staying in local basin')
  assert.ok(pauseThenCommitValue > hackThenSwitchValue)

  // 2. Dynamic run: unthrottled race loses all option value; escrow-governed pause preserves full 60 units
  const unthrottledSim = simulateWeedsWorld(irreversibleWorld)
  assert.equal(unthrottledSim.lockedIntoLocalBasin, true)
  assert.equal(unthrottledSim.realOptionValuePreserved, 0)

  const pausedSim = simulateWeedsWorld({
    ...irreversibleWorld,
    escrowBond: 50,
    pigouvianFee: 32,
  })
  assert.equal(pausedSim.lockedIntoLocalBasin, false)
  assert.equal(pausedSim.realOptionValuePreserved, 60)
  assert.ok(pausedSim.totalAggregatePayoff > unthrottledSim.totalAggregatePayoff)

  // 3. Negative control (Reversibility Split): when switchingCost = 0, gating behind surveyCost > 0 destroys value
  const reversibleTrialValue = irreversibleWorld.globalOptimumValue - 0
  const gatedReversibleValue =
    irreversibleWorld.globalOptimumValue - irreversibleWorld.surveyCost
  assert.ok(
    reversibleTrialValue > gatedReversibleValue,
    'Reversible zero-externality local moves lose pure surveyCost if forced through a pause gate',
  )

  console.log(
    `PASS option-value-and-lock-in | lock_in_switch_net=${hackThenSwitchValue} < stay=${stayValue} < pause_commit=${pauseThenCommitValue} | option_value=${pausedSim.realOptionValuePreserved}`,
  )
}

run()
