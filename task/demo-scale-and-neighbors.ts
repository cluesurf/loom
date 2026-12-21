/**
 * Live Deterministic Demo: Full Scale Ranking (`2` to `1,000,000,000,000` / 1 Trillion),
 * Isolated Hunter-Gatherer Bands vs. Neighbor Contact, 10 Topologies, 18 Archetypes,
 * and Multi-Society Costly Border Dynamics.
 */

import {
  COORDINATION_TOPOLOGIES,
  POPULATION_SCALES,
  evaluateNeighborInteraction,
  evaluateTopologyAtScale,
  rankArchetypesAcrossAllScales,
  rankTopologiesAtScale,
  simulateMultiSocietyBorderRing,
} from '../code/base/scale-and-neighbors'

function padRight(text: string, width: number): string {
  return text.length >= width ? text.slice(0, width) : text + ' '.repeat(width - text.length)
}

function padLeft(value: number | string, width: number): string {
  const text = String(value)
  return text.length >= width ? text : ' '.repeat(width - text.length) + text
}

function main(): void {
  console.log('=== LOOM THEORY: 10 TOPOLOGIES ACROSS 10 SCALES (2 TO 1,000,000,000,000) ===')
  console.log(
    'Parameter Disclosure: arithmetic=exact_integer | randomness=none | attention_cap=150 (exact Handshaking bound N > D + 1 = 151) | local_branching=20 | lightcone_wall=100B_and_1T | L1/L2 comparative rubric\n',
  )

  const header =
    padRight('Topology', 39) +
    POPULATION_SCALES.map((scale) => padLeft(scale.shortLabel, 7)).join('')
  console.log(header)
  console.log('-'.repeat(header.length))

  for (const topology of COORDINATION_TOPOLOGIES) {
    const scaleCells = POPULATION_SCALES.map((scale) => {
      const cell = evaluateTopologyAtScale(topology, scale.label, scale.population, 150, {
        borderMode: scale.defaultBorderMode,
        signalRoundTripLatencySteps: scale.signalRoundTripLatencySteps,
        localShiftIntervalSteps: scale.localShiftIntervalSteps,
      })
      return padLeft(cell.viableAtScale ? `${cell.coordinationScore}` : 'FAIL', 7)
    }).join('')
    console.log(padRight(topology.title, 39) + scaleCells)
  }

  console.log('\n=== GEOGRAPHIC ISOLATION VS. DENSE NEIGHBOR CONTACT AT BAND SCALE (N = 30) ===')
  const bandScale = POPULATION_SCALES[1]!
  const isoBand = rankTopologiesAtScale(bandScale, 'isolated')
  const denseBand = rankTopologiesAtScale(bandScale, 'neighbor_contact')
  console.log(
    `Isolated (natural distance shield): #1 ${isoBand.ranked[0]!.topologyTitle} (${isoBand.ranked[0]!.coordinationScore}) | #2 ${isoBand.ranked[1]!.topologyTitle} (${isoBand.ranked[1]!.coordinationScore})`,
  )
  console.log(
    `Dense Neighbor Contact (shield = 0): #1 ${denseBand.ranked[0]!.topologyTitle} (${denseBand.ranked[0]!.coordinationScore}) | Foraging Band drops to ${denseBand.ranked.find((e) => e.topologyIdentifier === 'egalitarian-foraging-band')!.coordinationScore}`,
  )

  console.log('\n=== FULL SOCIETAL ARCHETYPE RANKING FROM 2 PEOPLE TO 1 TRILLION (TOP 3 PER SCALE) ===')
  const archetypeRankings = rankArchetypesAcrossAllScales()
  for (const item of archetypeRankings) {
    const topLine = item.topThree
      .map((entry, idx) => `#${idx + 1} ${entry.title} (${entry.scaleConditionedScore})`)
      .join(' | ')
    console.log(
      `${padLeft(item.scale.shortLabel, 5)} (${padRight(item.scale.label, 26)}) [${padRight(item.borderMode, 16)}] viable=${padLeft(item.viableCount, 2)}/18 -> ${topLine}`,
    )
  }

  console.log('\n=== INTERACTING NEIGHBORING SOCIETIES: COSTLY BORDER SHIELDS & 8-SOCIETY RING ===')
  const borderCases = [
    evaluateNeighborInteraction({
      label: 'isolated_band_natural_distance_shield_zero_cost',
      peacefulMapValue: 100,
      defensiveMobilizeValue: 70,
      neighborRaidGain: 35,
      crossBorderSpilloverDamage: 20,
      borderAdjustmentShield: 60,
      shieldCost: 0,
    }),
    evaluateNeighborInteraction({
      label: 'unshielded_pausing_society_vs_racing_neighbor',
      peacefulMapValue: 100,
      defensiveMobilizeValue: 70,
      neighborRaidGain: 35,
      crossBorderSpilloverDamage: 20,
      borderAdjustmentShield: 0,
      shieldCost: 0,
    }),
    evaluateNeighborInteraction({
      label: 'affordable_reciprocal_border_shield',
      peacefulMapValue: 100,
      defensiveMobilizeValue: 70,
      neighborRaidGain: 35,
      crossBorderSpilloverDamage: 20,
      borderAdjustmentShield: 55,
      shieldCost: 10,
    }),
    evaluateNeighborInteraction({
      label: 'prohibitively_costly_border_shield',
      peacefulMapValue: 100,
      defensiveMobilizeValue: 70,
      neighborRaidGain: 35,
      crossBorderSpilloverDamage: 20,
      borderAdjustmentShield: 55,
      shieldCost: 35,
    }),
  ]

  for (const item of borderCases) {
    console.log(
      `${padRight(item.label, 48)} | A_pause=${padLeft(item.societyAPausePayoff, 3)} vs A_defend=${item.societyADefensivePayoff} | B_raid_adv=${padLeft(item.neighborRaidAdvantage, 3)} | survives=${item.pauseSurvivesBorderContact} | mutual_pause=${item.mutualPauseStable}`,
    )
  }

  const unshieldedRing = simulateMultiSocietyBorderRing({
    regimeLabel: 'unshielded_8_society_ring',
    borderShieldPerTreatyMember: 0,
    shieldCostPerTreatyMember: 0,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  const weakClubRing = simulateMultiSocietyBorderRing({
    regimeLabel: 'weak_club_8_society_ring',
    borderShieldPerTreatyMember: 4,
    shieldCostPerTreatyMember: 4,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  const treatyClubRing = simulateMultiSocietyBorderRing({
    regimeLabel: 'reciprocal_treaty_club_8_society_ring',
    borderShieldPerTreatyMember: 15,
    shieldCostPerTreatyMember: 8,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  console.log(
    `\nRing Dynamics (6 rounds, start 4 pausing / 4 racing):` +
      `\n  - ${unshieldedRing.regimeLabel}: final_pausing=${unshieldedRing.finalPausingCount}/8 | final_racing=${unshieldedRing.finalRacingCount}/8` +
      `\n  - ${weakClubRing.regimeLabel}: final_pausing=${weakClubRing.finalPausingCount}/8 | final_racing=${weakClubRing.finalRacingCount}/8` +
      `\n  - ${treatyClubRing.regimeLabel}: final_pausing=${treatyClubRing.finalPausingCount}/8 | final_racing=${treatyClubRing.finalRacingCount}/8`,
  )
}

main()
