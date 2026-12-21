/**
 * Verification Suite 6: Decentralized vs. Centralized Topologies, Exact Handshaking
 * Lemma Scale Wall (`N > D + 1`), Isolated Hunter-Gatherer Bands vs. Neighbor Contact,
 * Full Scale Ranking (`2` -> `1,000,000,000,000` / 1 Trillion), Light-Cone Latency Wall,
 * Costly Border Shields, and Multi-Society Ring Stability Controls.
 */

import assert from 'node:assert/strict'
import {
  COORDINATION_TOPOLOGIES,
  ONE_TRILLION,
  POPULATION_SCALES,
  evaluateNeighborInteraction,
  evaluateTopologyAtScale,
  integerLogCeil,
  rankArchetypesAcrossAllScales,
  rankTopologiesAcrossAllScales,
  rankTopologiesAtScale,
  simulateMultiSocietyBorderRing,
} from '@/code/base/scale-and-neighbors'

function run(): void {
  assert.equal(COORDINATION_TOPOLOGIES.length, 10)
  assert.equal(POPULATION_SCALES.length, 10)
  assert.equal(POPULATION_SCALES[0]!.population, 2)
  assert.equal(POPULATION_SCALES[POPULATION_SCALES.length - 1]!.population, ONE_TRILLION)

  // 1. Exact Handshaking Lemma threshold (`N > D + 1`):
  //    At D = 150, N = 151 stays viable (`perPersonLoad = 150 <= 150`), while N = 152 FAILS!
  const directAssembly = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'direct-horizontal-assembly',
  )!
  const edgeOk = evaluateTopologyAtScale(directAssembly, 'Boundary Ok', 151, 150)
  const edgeFail = evaluateTopologyAtScale(directAssembly, 'Boundary Fail', 152, 150)
  assert.equal(edgeOk.viableAtScale, true)
  assert.equal(edgeFail.viableAtScale, false)
  assert.ok(edgeFail.failureReasons.includes('flat_ties_exceed_human_attention_cap'))

  // 2. Dyad (`N = 2`, man and woman) & Isolated Hunter-Gatherer Band (`N = 30`):
  //    At N = 2, Dyadic Pair Covenant leads; at N = 30 isolated, Isolated Hunter-Gatherer Band leads;
  //    losing geographic isolation (`neighbor_contact`) sharply penalizes isolated foraging bands!
  const dyadScale = POPULATION_SCALES[0]!
  const bandScale = POPULATION_SCALES[1]!
  const dyadRank = rankTopologiesAtScale(dyadScale, 'isolated')
  assert.equal(dyadRank.ranked[0]!.topologyIdentifier, 'dyadic-pair-covenant')
  assert.equal(dyadRank.viableCount, 2) // Dyadic Pair + Direct Horizontal Assembly

  const bandIsolated = rankTopologiesAtScale(bandScale, 'isolated')
  const bandDense = rankTopologiesAtScale(bandScale, 'neighbor_contact')
  assert.equal(bandIsolated.ranked[0]!.topologyIdentifier, 'egalitarian-foraging-band')
  const foragingIso = bandIsolated.ranked.find(
    (entry) => entry.topologyIdentifier === 'egalitarian-foraging-band',
  )!
  const foragingDense = bandDense.ranked.find(
    (entry) => entry.topologyIdentifier === 'egalitarian-foraging-band',
  )!
  assert.ok(foragingIso.coordinationScore > foragingDense.coordinationScore)
  assert.ok(
    foragingDense.failureReasons.includes(
      'loss_of_geographic_isolation_exposes_band_to_raiding',
    ),
  )

  // 3. Macro-Scale Light-Cone Latency Wall (`100B` and `1T`):
  //    Centralized Sovereign Nation-State and synchronous Cryptographic Protocol Mesh FAIL at 100B and 1T,
  //    while asynchronous federated architectures (Two-Speed Federated Commonwealth, Ostrom) stay VIABLE!
  const oneTrillionScale = POPULATION_SCALES[POPULATION_SCALES.length - 1]!
  const trillionRank = rankTopologiesAtScale(oneTrillionScale, 'isolated')
  assert.equal(trillionRank.ranked[0]!.topologyIdentifier, 'two-speed-federated-commonwealth')
  assert.equal(trillionRank.ranked[0]!.viableAtScale, true)
  const centralAtTrillion = trillionRank.ranked.find(
    (entry) => entry.topologyIdentifier === 'centralized-sovereign-state',
  )!
  const cryptoAtTrillion = trillionRank.ranked.find(
    (entry) => entry.topologyIdentifier === 'cryptographic-protocol-escrow',
  )!
  assert.equal(centralAtTrillion.viableAtScale, false)
  assert.ok(
    centralAtTrillion.failureReasons.includes(
      'lightcone_latency_breaks_synchronous_global_control',
    ),
  )
  assert.equal(cryptoAtTrillion.viableAtScale, false)
  assert.ok(
    cryptoAtTrillion.failureReasons.includes(
      'lightcone_latency_breaks_synchronous_global_control',
    ),
  )

  // 4. Non-clobbering multiple failure reasons on Cryptographic Protocol Mesh at 50,000
  const cryptoMesh = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'cryptographic-protocol-escrow',
  )!
  const cryptoCity = evaluateTopologyAtScale(cryptoMesh, 'City-State / Basin', 50_000)
  assert.ok(
    cryptoCity.failureReasons.includes('no_physical_last_mile_enforcement_at_anonymous_scale'),
  )
  assert.ok(
    cryptoCity.failureReasons.includes('sybil_identity_vulnerability_beyond_face_to_face_scale'),
  )
  assert.ok(
    cryptoCity.failureReasons.includes('unbounded_wealth_or_stake_concentration_risk'),
  )

  // 5. Full rankings across all 10 scales (`2` -> `1T`) for both 10 topologies and 18 archetypes
  const allTopologyRankings = rankTopologiesAcrossAllScales()
  const allArchetypeRankings = rankArchetypesAcrossAllScales()
  assert.equal(allTopologyRankings.length, 10)
  assert.equal(allArchetypeRankings.length, 10)
  // At N = 2 and N = 30 (isolated), Isolated Hunter-Gatherer Band tops the 18-archetype ranking
  assert.equal(allArchetypeRankings[0]!.topThree[0]!.identifier, 'isolated-hunter-gatherer-band')
  assert.equal(allArchetypeRankings[1]!.topThree[0]!.identifier, 'isolated-hunter-gatherer-band')
  // At 100B and 1T, asynchronous federated/constitutional pause systems (`georgist-harberger-market`
  // and `paused-exploration-commonwealth`) occupy the top 2 spots while synchronous states/ledgers fail!
  const top100B = allArchetypeRankings[8]!.topThree.slice(0, 2).map((e) => e.identifier)
  const top1T = allArchetypeRankings[9]!.topThree.slice(0, 2).map((e) => e.identifier)
  assert.ok(top100B.includes('georgist-harberger-market') && top100B.includes('paused-exploration-commonwealth'))
  assert.ok(top1T.includes('georgist-harberger-market') && top1T.includes('paused-exploration-commonwealth'))

  // 6. OUT_OF_DOMAIN guards, exact boundary regressions (`N = 13` dyad, `N = 50B` state/crypto,
  //    `integerLogCeil(1) === 0`, `N = 151` isolated band, `10B > 100B > 1T` monotone light-cone drop)
  assert.throws(() => integerLogCeil(0, 20), /OUT_OF_DOMAIN/)
  assert.throws(() => integerLogCeil(10, 1), /OUT_OF_DOMAIN/)
  assert.equal(integerLogCeil(1, 20), 0)
  assert.throws(() => evaluateTopologyAtScale(directAssembly, 'Bad', 1), /OUT_OF_DOMAIN/)
  assert.equal(integerLogCeil(ONE_TRILLION, 20), 10)

  const dyadTopology = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'dyadic-pair-covenant',
  )!
  const dyad13 = evaluateTopologyAtScale(dyadTopology, 'Over Dyad', 13)
  assert.equal(dyad13.viableAtScale, false)
  assert.equal(dyad13.coordinationScore, 0)

  const centralState = COORDINATION_TOPOLOGIES.find(
    (entry) => entry.identifier === 'centralized-sovereign-state',
  )!
  const state50B = evaluateTopologyAtScale(centralState, 'Over State Envelope', 50_000_000_000)
  assert.equal(state50B.viableAtScale, false)
  assert.equal(state50B.coordinationScore, 0)

  // Monotone light-cone degradation (`10B > 100B > 1T`) and band (`N = 30`) > fragile dyad (`N = 2`)
  assert.ok(
    allArchetypeRankings[1]!.topThree[0]!.scaleConditionedScore >
      allArchetypeRankings[0]!.topThree[0]!.scaleConditionedScore,
  )
  assert.ok(
    allArchetypeRankings[7]!.topThree[0]!.scaleConditionedScore >
      allArchetypeRankings[8]!.topThree[0]!.scaleConditionedScore &&
      allArchetypeRankings[8]!.topThree[0]!.scaleConditionedScore >
        allArchetypeRankings[9]!.topThree[0]!.scaleConditionedScore,
  )

  // 7. Costly bounded border shield: over-shielding NEVER produces payoff > peacefulMapValue - cost!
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

  const naturalDistanceBand = evaluateNeighborInteraction({
    label: 'isolated_band_natural_distance_shield',
    peacefulMapValue: 100,
    defensiveMobilizeValue: 70,
    neighborRaidGain: 35,
    crossBorderSpilloverDamage: 20,
    borderAdjustmentShield: 60,
    shieldCost: 0,
  })
  assert.equal(naturalDistanceBand.residualDrain, 0)
  assert.equal(naturalDistanceBand.societyAPausePayoff, 100)
  assert.equal(naturalDistanceBand.mutualPauseStable, true)

  const costlyShielded = evaluateNeighborInteraction({
    label: 'costly_reciprocal_border_shield',
    peacefulMapValue: 100,
    defensiveMobilizeValue: 70,
    neighborRaidGain: 35,
    crossBorderSpilloverDamage: 20,
    borderAdjustmentShield: 90,
    shieldCost: 12,
  })
  assert.equal(costlyShielded.residualDrain, 0)
  assert.equal(costlyShielded.societyAPausePayoff, 88)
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

  // 8. Multi-society 8-nation border ring controls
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
    `PASS scale-and-neighbors | topologies=${COORDINATION_TOPOLOGIES.length} | scales=${POPULATION_SCALES.length} (2..1T) | boundary_151_152=PASS | band_iso_vs_dense=PASS | lightcone_1T=PASS | ring=0/0/8`,
  )
}

run()
