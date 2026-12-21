/**
 * Live Deterministic Demo: Decentralized vs. Centralized Topologies across
 * Five Population Scales (50 to 500,000,000) and Interacting Neighboring Societies.
 */

import {
  COORDINATION_TOPOLOGIES,
  POPULATION_SCALES,
  evaluateNeighborInteraction,
  evaluateTopologyAtScale,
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
  console.log('=== LOOM THEORY: DECENTRALIZED VS. CENTRALIZED TOPOLOGIES BY SCALE ===')
  console.log(
    'Parameter Disclosure: arithmetic=exact_integer | randomness=none | attention_cap=150 | local_branching=20\n',
  )

  const header =
    padRight('Topology', 38) +
    padLeft('Class', 14) +
    padLeft('Crisis', 7) +
    padLeft('Blast%', 7) +
    POPULATION_SCALES.map((scale) => padLeft(scale.population.toLocaleString('en-US'), 12)).join('')
  console.log(header)
  console.log('-'.repeat(header.length))

  for (const topology of COORDINATION_TOPOLOGIES) {
    const scaleCells = POPULATION_SCALES.map((scale) => {
      const cell = evaluateTopologyAtScale(topology, scale.label, scale.population)
      return padLeft(cell.viableAtScale ? `${cell.coordinationScore}` : 'FAIL', 12)
    }).join('')
    console.log(
      padRight(topology.title, 38) +
        padLeft(topology.architectureClass, 14) +
        padLeft(`${topology.crisisActivationSteps}st`, 7) +
        padLeft(`${topology.singlePointBlastRadiusFractionPercent}%`, 7) +
        scaleCells,
    )
  }

  console.log('\n=== INTERACTING NEIGHBORING SOCIETIES: BORDER CONTACT & 8-SOCIETY RING ===')
  const borderCases = [
    evaluateNeighborInteraction({
      label: 'unshielded_pausing_society_vs_racing_neighbor',
      peacefulMapValue: 100,
      defensiveMobilizeValue: 70,
      neighborRaidGain: 35,
      crossBorderSpilloverDamage: 20,
      borderAdjustmentShield: 0,
    }),
    evaluateNeighborInteraction({
      label: 'partial_shield_still_leaks_spillover',
      peacefulMapValue: 100,
      defensiveMobilizeValue: 70,
      neighborRaidGain: 35,
      crossBorderSpilloverDamage: 20,
      borderAdjustmentShield: 35,
    }),
    evaluateNeighborInteraction({
      label: 'reciprocal_border_adjustment_and_treaty_shield',
      peacefulMapValue: 100,
      defensiveMobilizeValue: 70,
      neighborRaidGain: 35,
      crossBorderSpilloverDamage: 20,
      borderAdjustmentShield: 55,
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
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  const treatyClubRing = simulateMultiSocietyBorderRing({
    regimeLabel: 'reciprocal_treaty_club_8_society_ring',
    borderShieldPerTreatyMember: 15,
    raidGain: 35,
    spilloverDamage: 20,
    peacefulMapValue: 100,
    racingPayoff: 65,
    rounds: 6,
  })
  console.log(
    `\nRing Dynamics (6 rounds, start 4 pausing / 4 racing):` +
      `\n  - ${unshieldedRing.regimeLabel}: final_pausing=${unshieldedRing.finalPausingCount}/8 | final_racing=${unshieldedRing.finalRacingCount}/8` +
      `\n  - ${treatyClubRing.regimeLabel}: final_pausing=${treatyClubRing.finalPausingCount}/8 | final_racing=${treatyClubRing.finalRacingCount}/8`,
  )
}

main()
