/**
 * Verification Suite 6: Decentralized vs. Centralized Topologies, Population Scale
 * Phase Transitions (50 -> 500,000,000), Sybil/Plutocracy Capture Walls, and
 * Multi-Society Neighbor Border Interaction Dynamics.
 */

import assert from 'node:assert/strict'
import {
  COORDINATION_TOPOLOGIES,
  POPULATION_SCALES,
  evaluateNeighborInteraction,
  evaluateTopologyAtScale,
  simulateMultiSocietyBorderRing,
} from '@/code/base/scale-and-neighbors'

function run(): void {
  // 1. Scale communication wall: Direct Horizontal Assembly works at village scale (50)
  //    and collapses past Dunbar attention capacity (500+)
  const directAssembly = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'direct-horizontal-assembly',
  )!
  const villageCell = evaluateTopologyAtScale(directAssembly, 'Band / Village', 50)
  const townCell = evaluateTopologyAtScale(directAssembly, 'Town / Commons', 500)
  assert.equal(villageCell.viableAtScale, true)
  assert.equal(townCell.viableAtScale, false)
  assert.equal(townCell.failureReason, 'quadratic_communication_exceeds_attention_cap')

  // 2. Cryptographic protocol mesh hits Sybil + physical enforcement gaps at scale
  const cryptoMesh = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'cryptographic-protocol-escrow',
  )!
  const cryptoCity = evaluateTopologyAtScale(cryptoMesh, 'City / Metro', 50_000)
  assert.equal(cryptoCity.failureReason, 'sybil_identity_vulnerability_beyond_face_to_face_scale')

  // 3. Centralized sovereign state beats polycentric federation on crisis activation speed,
  //    while polycentric federation has strictly smaller single-point blast radius
  const sovereign = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'centralized-sovereign-state',
  )!
  const ostrom = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'polycentric-ostrom-federation',
  )!
  assert.ok(sovereign.crisisActivationSteps < ostrom.crisisActivationSteps)
  assert.ok(
    ostrom.singlePointBlastRadiusFractionPercent <
      sovereign.singlePointBlastRadiusFractionPercent,
  )

  // 4. Interacting neighboring societies: unshielded pausing society loses to racing neighbor,
  //    while reciprocal border shield closes neighbor raid profit and stabilizes mutual pause
  const unshielded = evaluateNeighborInteraction({
    label: 'unshielded_asymmetric_border',
    peacefulMapValue: 100,
    defensiveMobilizeValue: 70,
    neighborRaidGain: 35,
    crossBorderSpilloverDamage: 20,
    borderAdjustmentShield: 0,
  })
  assert.equal(unshielded.pauseSurvivesBorderContact, false)
  assert.ok(unshielded.neighborRaidAdvantage > 0)

  const shielded = evaluateNeighborInteraction({
    label: 'reciprocal_border_treaty_shield',
    peacefulMapValue: 100,
    defensiveMobilizeValue: 70,
    neighborRaidGain: 35,
    crossBorderSpilloverDamage: 20,
    borderAdjustmentShield: 55,
  })
  assert.equal(shielded.pauseSurvivesBorderContact, true)
  assert.equal(shielded.mutualPauseStable, true)
  assert.ok(shielded.neighborRaidAdvantage <= 0)

  // 5. Multi-society 8-nation border ring: unshielded pausing societies get wiped out by
  //    racing neighbors; treaty-club border adjustment preserves pausing societies and expands peace
  const ringUnshielded = simulateMultiSocietyBorderRing({
    regimeLabel: 'unshielded_ring',
    borderShieldPerTreatyMember: 0,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  assert.equal(ringUnshielded.finalPausingCount, 0)
  assert.equal(ringUnshielded.pausingSocietiesSurvived, false)

  const ringTreatyClub = simulateMultiSocietyBorderRing({
    regimeLabel: 'reciprocal_treaty_club_ring',
    borderShieldPerTreatyMember: 15,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  assert.equal(ringTreatyClub.finalPausingCount, 8)
  assert.equal(ringTreatyClub.pausingSocietiesSurvived, true)

  console.log(
    `PASS scale-and-neighbors | topologies=${COORDINATION_TOPOLOGIES.length} | scales=${POPULATION_SCALES.length} | unshielded_ring_pausers=${ringUnshielded.finalPausingCount}/8 | treaty_club_pausers=${ringTreatyClub.finalPausingCount}/8`,
  )
}

run()
