/**
 * Multi-Cohort Human-Outcomes and Problem-Selection Simulator.
 *
 * Models whether each societal system actually solves concrete human problems
 * (poverty, hunger, preventable disease, and external spillover harm onto
 * neighboring societies) vs. funneling productive capacity into elite luxury
 * extraction and zero-sum status races.
 *
 * Strictly discrete exact-integer arithmetic, zero Math.random(), and an
 * explicit REAL-OUTPUT FISCAL BUDGET CONSTRAINT: every essential transfer,
 * public-health program, and luxury allocation MUST sum exactly to realized
 * real output (zero "manna from heaven" transfers).
 *
 * Epistemic scope: Parameterized L1/L2 comparative scenario simulator derived
 * deterministically from the 7-axis institutional coordinates in `design-space.ts`.
 */

import {
  CANONICAL_SOCIETAL_ARCHETYPES,
  encodeConfiguration,
  type SocietalConfiguration,
} from './design-space'
import { evaluateConfiguration } from './societal-evaluator'

export interface CohortSnapshot {
  readonly label: 'poorest_40' | 'middle_40' | 'upper_15' | 'top_5'
  readonly populationCount: number
  readonly perCapitaEssentials: number
  readonly belowPovertyLine: boolean
  readonly belowHungerLine: boolean
}

export interface HumanOutcomesReport {
  readonly identifier: string
  readonly title: string
  readonly configurationCode: number
  /** Realized total real output produced per round across 100 citizens (exact integer). */
  readonly totalRealOutput: number
  /** Exact accounting check: sum of all allocations equals `totalRealOutput`. */
  readonly fiscalBudgetBalanced: boolean
  /** Fraction of 100 citizens below basic shelter/subsistence line (`0..100`%). */
  readonly povertyRatePercent: number
  /** Fraction of 100 citizens below nutrition/food threshold (`0..100`%). */
  readonly hungerRatePercent: number
  /** Remaining preventable disease burden (`0..100`, lower is better). */
  readonly diseaseBurdenIndex: number
  /** Share of total real output captured by top 5% elite luxury/rent sink (`0..100`%). */
  readonly eliteCaptureSharePercent: number
  /** Share of total real output directed to basic essentials + public health (`0..100`%). */
  readonly essentialsAndHealthSharePercent: number
  /** Unpriced ecological and economic spillover harm exported onto neighboring societies (`0..100`, lower is better). */
  readonly externalSpilloverHarmIndex: number
  readonly cohorts: readonly CohortSnapshot[]
}

const POVERTY_THRESHOLD_PER_CAPITA = 55
const HUNGER_THRESHOLD_PER_CAPITA = 38

/**
 * Simulates a 100-citizen society partitioned into 4 cohorts (40, 40, 15, 5)
 * under an exact real-output budget constraint derived strictly from the
 * 7-axis institutional coordinates and stress simulation.
 */
export function simulateHumanOutcomes(
  identifier: string,
  title: string,
  configuration: SocietalConfiguration,
): HumanOutcomesReport {
  const evaluation = evaluateConfiguration(configuration)
  const { mechanics, outcomes, stress } = evaluation

  // 1. Realized real output for 100 citizens (depends on local adaptability,
  //    whether society avoided irreversible local lock-in, ecological viability,
  //    AND honest institutional friction: Harberger continuous forced-buyout rules
  //    introduce asset-tenure / specific-investment drag, and multi-committee
  //    escrow/deliberation overhead adds coordination drag).
  const baseProduction = 5200
  const adaptabilityOutput = outcomes.localAdaptability * 28
  const surveyProductivityBonus = stress.deterministicSurveyGainPreserved > 0 ? 1400 : 0
  const ecologicalDrag = stress.commonsSubstrateViable ? 0 : 900
  const harbergerInvestmentDrag = configuration.ownership === 'harberger_partial' ? 500 : 0
  const governanceOverheadDrag =
    configuration.tempo === 'option_value_escrow' ||
    configuration.allocation === 'protocol_escrow' ||
    configuration.allocation === 'quadratic_deliberative'
      ? 350
      : 0
  const totalRealOutput = Math.max(
    3600,
    baseProduction +
      adaptabilityOutput +
      surveyProductivityBonus -
      ecologicalDrag -
      harbergerInvestmentDrag -
      governanceOverheadDrag,
  )

  // 2. Public-health & preventive-disease allocation share (basis points out of 10,000)
  //    Pure spot markets under-invest in low-margin preventive health & neglected diseases
  //    because preventive care is a classic non-excludable public good.
  let publicHealthShareBps = 600
  if (configuration.allocation === 'decentralized_market') {
    publicHealthShareBps =
      configuration.survival === 'coupled_market_survival' ? 450 : 1050
  } else if (configuration.allocation === 'central_command') {
    publicHealthShareBps =
      configuration.information === 'open_telemetry_audit' ? 1250 : 950
  } else if (
    configuration.allocation === 'commons_covenant' ||
    configuration.allocation === 'sortition_federation' ||
    configuration.allocation === 'quadratic_deliberative' ||
    configuration.allocation === 'protocol_escrow'
  ) {
    publicHealthShareBps = 1350
  } else {
    publicHealthShareBps = 950 // gift_reciprocity
  }

  // 3. Distribution shares across the bottom 95% (40 poorest, 40 middle, 15 upper)
  //    Driven strictly by survival coupling (floor redistribution vs market-coupled tail).
  let poorestShareOfRemainingBps = 2100
  let middleShareOfRemainingBps = 4600
  if (configuration.survival === 'unconditional_subsistence_floor') {
    poorestShareOfRemainingBps = 3600
    middleShareOfRemainingBps = 4200
  } else if (configuration.survival === 'mutual_aid_pool') {
    poorestShareOfRemainingBps = 3300
    middleShareOfRemainingBps = 4300
  } else if (configuration.survival === 'conditional_safety_net') {
    poorestShareOfRemainingBps = 3000
    middleShareOfRemainingBps = 4400
  } else {
    // coupled_market_survival: steep lower-tail inequality
    poorestShareOfRemainingBps = 1800
    middleShareOfRemainingBps = 4500
  }
  const upperShareOfRemainingBps = 10000 - poorestShareOfRemainingBps - middleShareOfRemainingBps

  // 4. Top-5% elite / rent / luxury capture share (basis points out of 10,000)
  //    Driven by ownership concentration, capture status, AND progressive fiscal incidence.
  let eliteCaptureBps = 1200
  if (configuration.ownership === 'private_exclusive') eliteCaptureBps = 3400
  else if (configuration.ownership === 'public_sovereign') eliteCaptureBps = 2200
  else if (configuration.ownership === 'cooperative_member') eliteCaptureBps = 1000
  else if (configuration.ownership === 'harberger_partial') eliteCaptureBps = 1100
  else if (configuration.ownership === 'common_stewardship') eliteCaptureBps = 950
  else eliteCaptureBps = 900 // usufruct_temporal

  if (stress.authorityCaptured) eliteCaptureBps += 1000
  if (stress.regulatorCaptured) eliteCaptureBps += 800
  if (configuration.survival === 'unconditional_subsistence_floor') eliteCaptureBps -= 1100
  else if (configuration.survival === 'conditional_safety_net') eliteCaptureBps -= 1500
  else if (configuration.survival === 'mutual_aid_pool') eliteCaptureBps -= 700
  if (configuration.externality === 'pigouvian_internalization') eliteCaptureBps -= 400

  // Exact dynamic quantile-monotonicity floor guaranteeing `top_5 >= upper_15` per capita
  // across ALL 53,760 configurations in the 7-axis lattice:
  //   eliteBps / 5 >= (10000 - healthBps - eliteBps) * upperBps / (10000 * 15)
  //   => eliteBps >= ceil((10000 - healthBps) * upperBps / (30000 + upperBps)) + rounding buffer
  const dynamicMonotonicFloorBps =
    Math.ceil(((10000 - publicHealthShareBps) * upperShareOfRemainingBps) / (30000 + upperShareOfRemainingBps)) + 25
  const effectiveFloorBps = Math.max(900, dynamicMonotonicFloorBps)
  if (eliteCaptureBps < effectiveFloorBps) eliteCaptureBps = effectiveFloorBps
  if (eliteCaptureBps > 6200) eliteCaptureBps = 6200

  // 5. Exact output-partition accounting split (every single unit of real output accounted for!)
  const publicHealthBudget = Math.floor((totalRealOutput * publicHealthShareBps) / 10000)
  const elitePool = Math.floor((totalRealOutput * eliteCaptureBps) / 10000)
  const remainingFor95Citizens = totalRealOutput - publicHealthBudget - elitePool

  const poorestTotal = Math.floor(
    (remainingFor95Citizens * poorestShareOfRemainingBps) / 10000,
  )
  const middleTotal = Math.floor(
    (remainingFor95Citizens * middleShareOfRemainingBps) / 10000,
  )
  const upperTotal = remainingFor95Citizens - poorestTotal - middleTotal

  const budgetSum = publicHealthBudget + elitePool + poorestTotal + middleTotal + upperTotal
  const fiscalBudgetBalanced = budgetSum === totalRealOutput

  const cohorts: CohortSnapshot[] = [
    {
      label: 'poorest_40',
      populationCount: 40,
      perCapitaEssentials: Math.floor(poorestTotal / 40),
      belowPovertyLine: Math.floor(poorestTotal / 40) < POVERTY_THRESHOLD_PER_CAPITA,
      belowHungerLine: Math.floor(poorestTotal / 40) < HUNGER_THRESHOLD_PER_CAPITA,
    },
    {
      label: 'middle_40',
      populationCount: 40,
      perCapitaEssentials: Math.floor(middleTotal / 40),
      belowPovertyLine: Math.floor(middleTotal / 40) < POVERTY_THRESHOLD_PER_CAPITA,
      belowHungerLine: Math.floor(middleTotal / 40) < HUNGER_THRESHOLD_PER_CAPITA,
    },
    {
      label: 'upper_15',
      populationCount: 15,
      perCapitaEssentials: Math.floor(upperTotal / 15),
      belowPovertyLine: Math.floor(upperTotal / 15) < POVERTY_THRESHOLD_PER_CAPITA,
      belowHungerLine: Math.floor(upperTotal / 15) < HUNGER_THRESHOLD_PER_CAPITA,
    },
    {
      label: 'top_5',
      populationCount: 5,
      perCapitaEssentials: Math.floor(elitePool / 5),
      belowPovertyLine: Math.floor(elitePool / 5) < POVERTY_THRESHOLD_PER_CAPITA,
      belowHungerLine: Math.floor(elitePool / 5) < HUNGER_THRESHOLD_PER_CAPITA,
    },
  ]

  // Compute exact poverty and hunger rates (interpolating within any cohort near threshold
  // deterministically so marginal improvements show cleanly without coarse 0%/40% cliffs).
  let povertyPeople = 0
  let hungerPeople = 0
  for (const cohort of cohorts) {
    if (cohort.perCapitaEssentials < POVERTY_THRESHOLD_PER_CAPITA) {
      const deficitRatio = Math.min(
        100,
        Math.floor(
          ((POVERTY_THRESHOLD_PER_CAPITA - cohort.perCapitaEssentials) * 100) /
            POVERTY_THRESHOLD_PER_CAPITA,
        ),
      )
      // Minimum 30% of cohort in deficit when mean < threshold, scaling up to 100%
      const fractionPercent = Math.min(100, 30 + deficitRatio * 2)
      povertyPeople += Math.floor((cohort.populationCount * fractionPercent) / 100)
    }
    if (cohort.perCapitaEssentials < HUNGER_THRESHOLD_PER_CAPITA) {
      const deficitRatio = Math.min(
        100,
        Math.floor(
          ((HUNGER_THRESHOLD_PER_CAPITA - cohort.perCapitaEssentials) * 100) /
            HUNGER_THRESHOLD_PER_CAPITA,
        ),
      )
      const fractionPercent = Math.min(100, 25 + deficitRatio * 2)
      hungerPeople += Math.floor((cohort.populationCount * fractionPercent) / 100)
    }
  }

  // 6. Preventable disease burden (0..100, lower is better):
  //    Drops with real public-health spending per capita AND rises with untreated poverty
  //    spillover (pathogen reservoir) and censored reporting (delayed outbreak detection).
  const healthPerCapita = Math.floor(publicHealthBudget / 100)
  let diseaseBurdenIndex = 78 - Math.min(58, Math.floor(healthPerCapita * 5))
  diseaseBurdenIndex += Math.floor(povertyPeople / 2)
  if (configuration.information === 'hierarchical_report') diseaseBurdenIndex += 14
  else if (configuration.information === 'price_only_compressed') diseaseBurdenIndex += 6
  if (diseaseBurdenIndex < 5) diseaseBurdenIndex = 5
  if (diseaseBurdenIndex > 95) diseaseBurdenIndex = 95

  // 7. Cross-border external spillover harm exported onto neighboring societies (0..100, lower is better):
  //    Unpriced externalities + racing speed + opaque reporting push pollution and resource
  //    depletion onto downstream neighbors!
  let externalSpilloverHarmIndex = 100 - outcomes.ecologicalViability
  if (!stress.preemptionPauseHeld) externalSpilloverHarmIndex += 12
  if (configuration.information === 'hierarchical_report') externalSpilloverHarmIndex += 10
  if (mechanics.pigouvianFee >= 35) externalSpilloverHarmIndex -= 10
  if (externalSpilloverHarmIndex < 5) externalSpilloverHarmIndex = 5
  if (externalSpilloverHarmIndex > 98) externalSpilloverHarmIndex = 98

  const eliteCaptureSharePercent = Math.round((elitePool * 100) / totalRealOutput)
  const essentialsAndHealthSharePercent = Math.round(
    ((publicHealthBudget + poorestTotal + middleTotal) * 100) / totalRealOutput,
  )

  return {
    identifier,
    title,
    configurationCode: encodeConfiguration(configuration),
    totalRealOutput,
    fiscalBudgetBalanced,
    povertyRatePercent: Math.min(100, povertyPeople),
    hungerRatePercent: Math.min(100, hungerPeople),
    diseaseBurdenIndex,
    eliteCaptureSharePercent,
    essentialsAndHealthSharePercent,
    externalSpilloverHarmIndex,
    cohorts,
  }
}

/**
 * Evaluates human outcomes across all 18 canonical societal archetypes deterministically.
 */
export function evaluateAllArchetypeHumanOutcomes(): readonly HumanOutcomesReport[] {
  return CANONICAL_SOCIETAL_ARCHETYPES.map((archetype) =>
    simulateHumanOutcomes(archetype.identifier, archetype.title, archetype.configuration),
  )
}
