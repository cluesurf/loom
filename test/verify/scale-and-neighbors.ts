/**
 * Verification Suite 6: Decentralized vs. Centralized Topologies, Exact Handshaking
 * Lemma Scale Wall (`N > D + 1`), Non-Clobbering Failure Reasons, Costly Border
 * Shields, and Multi-Society Ring Stability Controls.
 */

import assert from 'node:assert/strict'
import {
  COORDINATION_TOPOLOGIES,
  POPULATION_SCALES,
  evaluateNeighborInteraction,
  evaluateTopologyAtScale,
  integerLogCeil,
  simulateMultiSocietyBorderRing,
} from '@/code/base/scale-and-neighbors'

function run(): void {
  // 1. Exact Handshaking Lemma threshold (`N > D + 1`):
  //    At D = 150, N = 151 stays viable (`perPersonLoad = 150 <= 150`), while N = 152 FAILS!
  const directAssembly = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'direct-horizontal-assembly',
  )!
  const edgeOk = evaluateTopologyAtScale(directAssembly, 'Boundary Ok', 151, 150)
  const edgeFail = evaluateTopologyAtScale(directAssembly, 'Boundary Fail', 152, 150)
  const townCell = evaluateTopologyAtScale(directAssembly, 'Town / Commons', 500, 150)
  assert.equal(edgeOk.viableAtScale, true)
  assert.equal(edgeFail.viableAtScale, false)
  assert.ok(edgeFail.failureReasons.includes('flat_ties_exceed_human_attention_cap'))
  assert.equal(townCell.viableAtScale, false)

  // 2. Non-clobbering multiple failure reasons on Cryptographic Protocol Mesh at 50,000
  const cryptoMesh = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'cryptographic-protocol-escrow',
  )!
  const cryptoCity = evaluateTopologyAtScale(cryptoMesh, 'City / Metro', 50_000)
  assert.ok(
    cryptoCity.failureReasons.includes('no_physical_last_mile_enforcement_at_anonymous_scale'),
  )
  assert.ok(
    cryptoCity.failureReasons.includes('sybil_identity_vulnerability_beyond_face_to_face_scale'),
  )
  assert.ok(
    cryptoCity.failureReasons.includes('unbounded_wealth_or_stake_concentration_risk'),
  )

  // 3. OUT_OF_DOMAIN guards on `integerLogCeil` and `evaluateTopologyAtScale`
  assert.throws(() => integerLogCeil(0, 20), /OUT_OF_DOMAIN/)
  assert.throws(() => integerLogCeil(10, 1), /OUT_OF_DOMAIN/)
  assert.throws(() => evaluateTopologyAtScale(directAssembly, 'Bad', 1), /OUT_OF_DOMAIN/)

  // 4. Costly bounded border shield: over-shielding NEVER produces payoff > peacefulMapValue - cost!
  const unshielded = evaluateNeighborInteraction({
    label: 'unshielded_asymmetric_border',
    peacefulMapValue: 100,
    defensiveMobilizeValue: 70,
    neighborRaidGain: 35,
    crossBorderSpilloverDamage: 20,
    borderAdjustmentShield: 0,
    shieldCost: 0,
  })
  assert.equal(unshielded.pauseSurvivesBorderContact, false)
  assert.equal(unshielded.societyAPausePayoff, 45)
  assert.equal(unshielded.neighborRaidAdvantage, 35)

  const costlyShielded = evaluateNeighborInteraction({
    label: 'costly_reciprocal_border_shield',
    peacefulMapValue: 100,
    defensiveMobilizeValue: 70,
    neighborRaidGain: 35,
    crossBorderSpilloverDamage: 20,
    borderAdjustmentShield: 90, // over-shielding still caps residualDrain at 0!
    shieldCost: 12,
  })
  assert.equal(costlyShielded.residualDrain, 0)
  assert.equal(costlyShielded.societyAPausePayoff, 88) // 100 - 12, NOT > 100!
  assert.equal(costlyShielded.pauseSurvivesBorderContact, true)
  assert.equal(costlyShielded.mutualPauseStable, true)

  // Negative control: prohibitively expensive shield (`shieldCost = 35`) fails pause viability!
  const unaffordableShield = evaluateNeighborInteraction({
    label: 'unaffordable_shield_cost',
    peacefulMapValue: 100,
    defensiveMobilizeValue: 70,
    neighborRaidGain: 35,
    crossBorderSpilloverDamage: 20,
    borderAdjustmentShield: 55,
    shieldCost: 35,
  })
  assert.equal(unaffordableShield.societyAPausePayoff, 65)
  assert.equal(unaffordableShield.pauseSurvivesBorderContact, false)

  // 5. Multi-society 8-nation border ring: unshielded collapses (0/8), intermediate weak shield
  //    collapses (0/8), and affordable reciprocal treaty club stabilizes and expands (8/8)
  const ringUnshielded = simulateMultiSocietyBorderRing({
    regimeLabel: 'unshielded_ring',
    borderShieldPerTreatyMember: 0,
    shieldCostPerTreatyMember: 0,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  assert.equal(ringUnshielded.finalPausingCount, 0)

  const ringWeakClub = simulateMultiSocietyBorderRing({
    regimeLabel: 'weak_club_ring',
    borderShieldPerTreatyMember: 4,
    shieldCostPerTreatyMember: 4,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  assert.equal(ringWeakClub.finalPausingCount, 0)

  const ringTreatyClub = simulateMultiSocietyBorderRing({
    regimeLabel: 'reciprocal_treaty_club_ring',
    borderShieldPerTreatyMember: 15,
    shieldCostPerTreatyMember: 8,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  assert.equal(ringTreatyClub.finalPausingCount, 8)

  console.log(
    `PASS scale-and-neighbors | topologies=${COORDINATION_TOPOLOGIES.length} | scales=${POPULATION_SCALES.length} | boundary_151_152=PASS | unshielded=0/8 | weak=0/8 | treaty=8/8`,
  )
}

run()
