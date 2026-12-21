/**
 * Live Deterministic Demo: Why Paused-Exploration Commonwealth Does NOT Win Automatically —
 * Real-World Political & Evolutionary Selection Fitness vs. Conditional Long-Run Welfare.
 */

import {
  evaluateCompoundSelection,
  evaluateRealWorldSelectionLandscape,
  evaluateVetoAndJCurve,
} from '../code/base/adoption-blockers'

function padRight(text: string, width: number): string {
  return text.length >= width ? text.slice(0, width) : text + ' '.repeat(width - text.length)
}

function padLeft(value: number | string, width: number): string {
  const text = String(value)
  return text.length >= width ? text : ' '.repeat(width - text.length) + text
}

function main(): void {
  const landscape = evaluateRealWorldSelectionLandscape()

  console.log('=== LOOM THEORY: WHY PAUSED-EXPLORATION COMMONWEALTH GETS BLOCKED ===')
  console.log(
    'Parameter Disclosure: arithmetic=exact_integer | randomness=none | model_grade=L1_L2_selection_vs_welfare_rubric\n',
  )

  const header =
    padRight('Archetype (Ranked by Real-World Selection)', 47) +
    padLeft('Select', 8) +
    padLeft('Adopt', 7) +
    padLeft('Grow', 6) +
    padLeft('Simp', 6) +
    padLeft('Bord', 6) +
    padLeft('CondWelf', 10)
  console.log(header)
  console.log('-'.repeat(header.length))

  for (const row of landscape.bySelectionFitness) {
    console.log(
      padRight(row.title, 47) +
        padLeft(row.realWorldSelectionFitness, 8) +
        padLeft(row.adoptionEaseScore, 7) +
        padLeft(row.shortRunGrowthAndCapitalScore, 6) +
        padLeft(row.institutionalSimplicityScore, 6) +
        padLeft(row.unilateralBorderSurvivalScore, 6) +
        padLeft(row.conditionalLongRunWelfare, 10),
    )
  }

  const veto = evaluateVetoAndJCurve({
    label: 'harberger_and_escrow_reform_blocked',
    totalCitizenGain: 5000,
    eliteLoss: 1200,
    eliteOrganizingCost: 150,
    citizenCount: 1000,
    citizenMobilizationCost: 10,
    transitionCost: 400,
    longRunGain: 2400,
  })
  const compound = evaluateCompoundSelection({
    label: 'fast_racer_out_compounds_careful_pauser',
    pauseWelfare: 91,
    raceWelfare: 25,
    pausePrivateReturn: 5,
    racePrivateReturn: 14,
    pauseGrowthFactor: 2,
    raceGrowthFactor: 3,
    horizonRounds: 10,
  })
  console.log('\nFormal Blocker Witnesses:')
  console.log(
    `  - Olson Veto & J-Curve: sociallyBeneficial=${veto.sociallyBeneficial} | vetoBlocks=${veto.vetoBlocksReform} | withinTerm=${veto.withinTermNetReturn} vs fullHorizon=+${veto.fullHorizonNetReturn}`,
  )
  console.log(
    `  - Evolutionary Compounding (10 rounds): pausePower=${compound.pauseCompoundedPower} vs racePower=${compound.raceCompoundedPower} | capitalFlight=${compound.capitalFleesToRacer} | racerOutCompounds=${compound.racerOutCompoundsPauser}`,
  )
}

main()
