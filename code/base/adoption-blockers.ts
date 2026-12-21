/**
 * Why High-Long-Run-Welfare Systems Do NOT Win Automatically:
 * Formal Adoption-Blocker, Incumbent Veto, J-Curve Valley, Capital-Flight,
 * Complexity-Fragility, and Short-Run Evolutionary Selection Simulator.
 *
 * Strictly discrete exact-integer arithmetic, zero Math.random().
 * Algebraic bounds mirror `Loom.AdoptionBlockers` (`incumbent_veto_and_jcurve_adoption_wall`
 * and `evolutionary_compound_selection_and_complexity_fragility`).
 *
 * Anti-Bias Purpose: Explicitly distinguishes:
 * 1. Conditional Long-Run Welfare (assuming the regime already exists and is shielded), vs.
 * 2. Real-World Political & Evolutionary Selection Fitness (adoption ease past incumbent
 *    vetoes + electoral J-curve, short-run capital retention & compound growth, low
 *    institutional complexity fragility, and unilateral border survival).
 *
 * Under real-world short-run selection, `Paused-Exploration Deliberative Commonwealth`
 * does NOT win: incumbents veto it, mobile capital flees higher dispersion/escrow costs,
 * voters punish the J-curve transition valley, and faster-compounding market or
 * state-directed rivals out-grow and out-arm it before ecological limits hit.
 */

import { evaluateAllCanonicalArchetypes, type SocietalEvaluationRecord } from './societal-evaluator'

export interface VetoAndJCurveScenario {
  readonly label: string
  readonly totalCitizenGain: number
  readonly eliteLoss: number
  readonly eliteOrganizingCost: number
  readonly citizenCount: number
  readonly citizenMobilizationCost: number
  readonly transitionCost: number
  readonly longRunGain: number
}

export interface VetoAndJCurveOutcome {
  readonly label: string
  readonly sociallyBeneficial: boolean
  readonly eliteVetoMobilizes: boolean
  readonly citizensStayDiffuse: boolean
  readonly vetoBlocksReform: boolean
  readonly withinTermNetReturn: number
  readonly fullHorizonNetReturn: number
  readonly jCurveBlocksElectoralAdoption: boolean
}

/**
 * Exact integer mirror of `Loom.AdoptionBlockers.incumbent_veto_and_jcurve_adoption_wall`.
 */
export function evaluateVetoAndJCurve(scenario: VetoAndJCurveScenario): VetoAndJCurveOutcome {
  const sociallyBeneficial = scenario.totalCitizenGain > scenario.eliteLoss
  const eliteVetoMobilizes = scenario.eliteLoss > scenario.eliteOrganizingCost
  const citizensStayDiffuse =
    scenario.totalCitizenGain < scenario.citizenCount * scenario.citizenMobilizationCost
  const vetoBlocksReform = eliteVetoMobilizes && citizensStayDiffuse
  const withinTermNetReturn = -scenario.transitionCost
  const fullHorizonNetReturn = scenario.longRunGain - scenario.transitionCost
  const jCurveBlocksElectoralAdoption =
    withinTermNetReturn < 0 && fullHorizonNetReturn > 0

  return {
    label: scenario.label,
    sociallyBeneficial,
    eliteVetoMobilizes,
    citizensStayDiffuse,
    vetoBlocksReform,
    withinTermNetReturn,
    fullHorizonNetReturn,
    jCurveBlocksElectoralAdoption,
  }
}

export interface CompoundSelectionScenario {
  readonly label: string
  readonly pauseWelfare: number
  readonly raceWelfare: number
  readonly pausePrivateReturn: number
  readonly racePrivateReturn: number
  readonly pauseGrowthFactor: number
  readonly raceGrowthFactor: number
  readonly horizonRounds: number
}

export interface CompoundSelectionOutcome {
  readonly label: string
  readonly pauseHigherWelfare: boolean
  readonly capitalFleesToRacer: boolean
  readonly pauseCompoundedPower: bigint
  readonly raceCompoundedPower: bigint
  readonly racerOutCompoundsPauser: boolean
}

/**
 * Exact integer (BigInt power) mirror of
 * `Loom.AdoptionBlockers.evolutionary_compound_selection_and_complexity_fragility`.
 */
export function evaluateCompoundSelection(
  scenario: CompoundSelectionScenario,
): CompoundSelectionOutcome {
  if (!Number.isInteger(scenario.horizonRounds) || scenario.horizonRounds < 1) {
    throw new Error(`OUT_OF_DOMAIN: horizonRounds must be >= 1`)
  }
  const pausePower = BigInt(scenario.pauseGrowthFactor) ** BigInt(scenario.horizonRounds)
  const racePower = BigInt(scenario.raceGrowthFactor) ** BigInt(scenario.horizonRounds)
  return {
    label: scenario.label,
    pauseHigherWelfare: scenario.pauseWelfare > scenario.raceWelfare,
    capitalFleesToRacer: scenario.racePrivateReturn > scenario.pausePrivateReturn,
    pauseCompoundedPower: pausePower,
    raceCompoundedPower: racePower,
    racerOutCompoundsPauser: racePower > pausePower,
  }
}

export interface RealWorldSelectionRecord {
  readonly identifier: string
  readonly title: string
  /** Conditional long-run domestic welfare rubric (0..100, assuming regime already exists). */
  readonly conditionalLongRunWelfare: number
  /** How easily the system clears incumbent vetoes and electoral J-curves (0..100, higher = easier). */
  readonly adoptionEaseScore: number
  /** Short-run private capital retention and compound growth competitiveness (0..100, higher = faster). */
  readonly shortRunGrowthAndCapitalScore: number
  /** Simplicity and maintenance robustness (fewer coupled pillars required; 0..100, higher = simpler/more robust). */
  readonly institutionalSimplicityScore: number
  /** Unilateral external geopolitical survival without waiting on treaties (0..100). */
  readonly unilateralBorderSurvivalScore: number
  /** Composite real-world political & evolutionary selection fitness (0..100). */
  readonly realWorldSelectionFitness: number
  /** Primary blocking walls explaining why this system fails to win or expand. */
  readonly primaryBlockers: readonly string[]
}

function clamp100(value: number): number {
  if (value < 5) return 5
  if (value > 100) return 100
  return value
}

/**
 * Evaluates every canonical archetype on BOTH Conditional Long-Run Welfare AND
 * Real-World Political/Evolutionary Selection Fitness (parameterized L1/L2 rubric).
 *
 * Notice the core structural divergence: the exact features that lift Conditional
 * Long-Run Welfare (wealth dispersion, binding escrow bonds, 6 coupled pillars,
 * non-coercive consensus) directly depress Adoption Ease, Short-Run Capital Retention,
 * Institutional Simplicity, and Unilateral Border Survival!
 */
export function evaluateRealWorldSelectionLandscape(): {
  readonly bySelectionFitness: readonly RealWorldSelectionRecord[]
  readonly byConditionalWelfare: readonly RealWorldSelectionRecord[]
} {
  const evaluated = evaluateAllCanonicalArchetypes()

  const records: RealWorldSelectionRecord[] = evaluated.map((record: SocietalEvaluationRecord) => {
    const cfg = record.configuration
    const blockers: string[] = []

    // 1. Adoption Ease (Olson incumbent veto + electoral J-curve valley)
    let adoptionEase = 82
    if (cfg.ownership === 'harberger_partial') {
      adoptionEase -= 34
      blockers.push('incumbent_asset_owner_veto_against_harberger_buyout_tax')
    } else if (cfg.ownership === 'common_stewardship' || cfg.ownership === 'cooperative_member') {
      adoptionEase -= 20
      blockers.push('incumbent_equity_holder_resistance')
    }
    if (cfg.tempo === 'option_value_escrow' || cfg.tempo === 'assurance_threshold_gate') {
      adoptionEase -= 22
      blockers.push('jcurve_transition_valley_and_escrow_setup_friction')
    } else if (cfg.tempo === 'synchronized_deliberation_window' && cfg.governance !== 'coercive_monopoly') {
      adoptionEase -= 16
    }
    if (cfg.survival === 'unconditional_subsistence_floor') {
      adoptionEase -= 10
      blockers.push('upfront_fiscal_transition_resistance')
    }
    if (cfg.allocation === 'sortition_federation' || cfg.allocation === 'quadratic_deliberative') {
      adoptionEase -= 16
      blockers.push('incumbent_political_party_veto')
    }
    if (cfg.governance === 'coercive_monopoly') {
      // Coercive regimes can be imposed top-down during crisis/war without voter consensus
      adoptionEase += 12
    }
    adoptionEase = clamp100(adoptionEase)

    // 2. Short-Run Compound Growth & Capital Retention (evolutionary speed before ecological cliff)
    let shortRunGrowth = 55
    if (cfg.allocation === 'decentralized_market') shortRunGrowth += 26
    else if (cfg.allocation === 'central_command') shortRunGrowth -= 22
    else if (cfg.allocation === 'gift_reciprocity' || cfg.allocation === 'commons_covenant') {
      shortRunGrowth -= 14
    }
    if (cfg.ownership === 'private_exclusive') shortRunGrowth += 14
    else if (cfg.ownership === 'harberger_partial') {
      shortRunGrowth -= 16
      blockers.push('mobile_capital_flight_and_specific_investment_drag')
    }
    if (cfg.tempo === 'unthrottled_preemption') shortRunGrowth += 12
    else if (cfg.tempo === 'option_value_escrow' || cfg.tempo === 'assurance_threshold_gate') {
      shortRunGrowth -= 16
      blockers.push('slower_short_run_compounding_vs_unthrottled_rivals')
    }
    if (cfg.externality === 'unpriced_externalities') {
      // Externalizing real costs artificially boosts short-run private capital returns!
      shortRunGrowth += 10
    } else if (cfg.externality === 'hard_ecological_cap') {
      shortRunGrowth -= 14
    }
    if (cfg.governance === 'coercive_monopoly' && cfg.allocation === 'decentralized_market') {
      // State-directed mobilization of strategic capital inside market execution
      shortRunGrowth += 14
    }
    shortRunGrowth = clamp100(shortRunGrowth)

    // 3. Institutional Simplicity & Coupled-Pillar Robustness (how few mechanisms must all stay unbroken)
    let coupledPillars = 1
    if (cfg.survival === 'unconditional_subsistence_floor') coupledPillars += 1
    if (cfg.tempo === 'option_value_escrow' || cfg.tempo === 'assurance_threshold_gate') coupledPillars += 2
    if (cfg.ownership === 'harberger_partial') coupledPillars += 1
    if (cfg.externality !== 'unpriced_externalities') coupledPillars += 1
    if (cfg.information === 'open_telemetry_audit' || cfg.information === 'deliberative_exploration') {
      coupledPillars += 1
    }
    if (cfg.governance === 'constitutional_veto_sunset') coupledPillars += 1

    const institutionalSimplicity = clamp100(98 - (coupledPillars - 1) * 11)
    if (coupledPillars >= 6) {
      blockers.push('high_coupled_pillar_complexity_and_oracle_erosion_surface')
    }

    // 4. Unilateral External Border Survival (without waiting on reciprocal treaties)
    let unilateralBorder = record.stress.openBorderVulnerable ? 38 : 92
    if (cfg.governance === 'constitutional_veto_sunset' && record.stress.openBorderVulnerable) {
      unilateralBorder = 52
    }
    if (cfg.allocation === 'gift_reciprocity') unilateralBorder = 20
    if (record.stress.openBorderVulnerable) {
      blockers.push('open_border_vulnerability_without_reciprocal_treaty_club')
    }

    const realWorldSelectionFitness = Math.round(
      (adoptionEase * 30 +
        shortRunGrowth * 30 +
        institutionalSimplicity * 20 +
        unilateralBorder * 20) /
        100,
    )

    return {
      identifier: record.identifier,
      title: record.title,
      conditionalLongRunWelfare: record.outcomes.longRunWelfare,
      adoptionEaseScore: adoptionEase,
      shortRunGrowthAndCapitalScore: shortRunGrowth,
      institutionalSimplicityScore: institutionalSimplicity,
      unilateralBorderSurvivalScore: unilateralBorder,
      realWorldSelectionFitness,
      primaryBlockers: blockers,
    }
  })

  const bySelectionFitness = [...records].sort((left, right) => {
    if (right.realWorldSelectionFitness !== left.realWorldSelectionFitness) {
      return right.realWorldSelectionFitness - left.realWorldSelectionFitness
    }
    return left.title.localeCompare(right.title)
  })

  const byConditionalWelfare = [...records].sort((left, right) => {
    if (right.conditionalLongRunWelfare !== left.conditionalLongRunWelfare) {
      return right.conditionalLongRunWelfare - left.conditionalLongRunWelfare
    }
    return left.title.localeCompare(right.title)
  })

  return {
    bySelectionFitness,
    byConditionalWelfare,
  }
}
