/**
 * Parameterized Deterministic Scenario Evaluator across Eighteen Canonical
 * Societal Archetypes and Seven Stress Environments.
 *
 * Epistemic scope: Unlike the parameter-free Lean theorems under `code/proof/Loom/`,
 * this module maps 7-axis coordinates onto explicit integer scenario parameters
 * (`deriveInstitutionalMechanics`) and runs exact-integer stress models to compare
 * structural trade-offs (L1/L2 comparative rubric, not empirical measurement).
 *
 * Multi-objective Pareto dominance is computed strictly over the 6 primitive
 * domestic axes (`pauseStability`, `ecologicalViability`, `localAdaptability`,
 * `antiCaptureResilience`, `survivalSecurity`, `individualAutonomy`), while
 * `longRunWelfare` is reported separately as a derived composite summary.
 */

import {
  CANONICAL_SOCIETAL_ARCHETYPES,
  encodeConfiguration,
  type SocietalArchetype,
  type SocietalConfiguration,
  type SocietalOutcomeVector,
} from './design-space'
import {
  evaluateCaptureArena,
  evaluateExternalBorder,
  evaluateHayekLatency,
} from './pause-mechanisms'
import { simulateWeedsWorld, type WeedsWorldParameters } from './weeds-game'

export interface DerivedInstitutionalMechanics {
  readonly floorTotal: number
  readonly escrowBond: number
  readonly pigouvianFee: number
  readonly hardEcologicalCapVerified: boolean
  readonly selectiveReversibilitySplit: boolean
  readonly deliberationRounds: number
  readonly maximumSunsetRounds: number
  readonly localLatencySteps: number
  readonly reportChannelBits: number
  readonly discretionarySurplus: number
  readonly gatekeeperCount: number
  readonly corruptionCostPerOfficial: number
  readonly topPrivateWealth: number
  readonly regulatoryBoardSize: number
  readonly externalDefenseShield: number
  readonly externalShieldCost: number
}

export interface StressEnvironmentBreakdown {
  readonly preemptionPauseHeld: boolean
  readonly survivalBankruptcies: number
  readonly commonsSubstrateViable: boolean
  readonly deterministicSurveyGainPreserved: number
  readonly localShockStaleLag: number
  readonly authorityCaptured: boolean
  readonly regulatorCaptured: boolean
  readonly openBorderVulnerable: boolean
}

export interface SocietalEvaluationRecord {
  readonly identifier: string
  readonly title: string
  readonly family: SocietalArchetype['family']
  readonly configurationCode: number
  readonly configuration: SocietalConfiguration
  readonly mechanics: DerivedInstitutionalMechanics
  readonly stress: StressEnvironmentBreakdown
  readonly outcomes: SocietalOutcomeVector
  /** Computed strictly across the 6 primitive domestic axes (excluding derived `longRunWelfare` and external `Border`). */
  readonly paretoUndominated: boolean
}

function boundDisplayIndex(value: number, minimum: number, maximum: number): number {
  if (value < minimum) return minimum
  if (value > maximum) return maximum
  return value
}

/**
 * Derives explicit integer scenario parameters purely from the 7-axis coordinates.
 */
export function deriveInstitutionalMechanics(
  configuration: SocietalConfiguration,
): DerivedInstitutionalMechanics {
  // 1. Survival floor derived strictly from SurvivalCoupling
  let floorTotal = 0
  if (configuration.survival === 'coupled_market_survival') floorTotal = 0
  else if (configuration.survival === 'conditional_safety_net') floorTotal = 25
  else if (configuration.survival === 'mutual_aid_pool') floorTotal = 32
  else floorTotal = 45 // unconditional_subsistence_floor

  // 2. Escrow deterrence & deliberation window derived strictly from TempoGate
  let escrowBond = 0
  let deliberationRounds = 1
  let selectiveReversibilitySplit = false
  if (configuration.tempo === 'unthrottled_preemption') {
    escrowBond = 0
    deliberationRounds = 1
    selectiveReversibilitySplit = false
  } else if (configuration.tempo === 'unilateral_delay_only') {
    escrowBond = 0
    deliberationRounds = 2
    selectiveReversibilitySplit = false
  } else if (configuration.tempo === 'synchronized_deliberation_window') {
    escrowBond = 48
    deliberationRounds = 4
    selectiveReversibilitySplit = false
  } else if (configuration.tempo === 'assurance_threshold_gate') {
    escrowBond = 52
    deliberationRounds = 3
    selectiveReversibilitySplit = true
  } else {
    // option_value_escrow: gates irreversible moves while leaving reversible ones fast
    escrowBond = 56
    deliberationRounds = 3
    selectiveReversibilitySplit = true
  }

  // 3. Externality pricing & verified ecological cap derived from ExternalityAccounting + Information + Governance
  let pigouvianFee = 0
  let hardEcologicalCapRequested = false
  if (configuration.externality === 'unpriced_externalities') {
    pigouvianFee = 0
  } else if (configuration.externality === 'pigouvian_internalization') {
    pigouvianFee = 36
  } else if (configuration.externality === 'shared_stock_equity') {
    pigouvianFee = 30
  } else {
    // hard_ecological_cap
    pigouvianFee = 42
    hardEcologicalCapRequested = true
  }

  // A hard ecological cap prevents breach ONLY when backed by open telemetry/audit
  // AND binding enforcement. Under censored hierarchical reporting (e.g. Soviet central
  // command), upward reporting distortion causes compliance leakage!
  const openMonitoring =
    configuration.information === 'open_telemetry_audit' ||
    configuration.information === 'deliberative_exploration'
  const hardEcologicalCapVerified =
    hardEcologicalCapRequested &&
    openMonitoring &&
    configuration.governance !== 'exit_competition'

  // 4. Local responsiveness latency derived from AllocationMode + TempoGate + Ownership friction
  let baseLocalLatency = 2
  if (configuration.allocation === 'decentralized_market') baseLocalLatency = 1
  else if (configuration.allocation === 'protocol_escrow') baseLocalLatency = 2
  else if (configuration.allocation === 'quadratic_deliberative') baseLocalLatency = 3
  else if (configuration.allocation === 'commons_covenant') baseLocalLatency = 3
  else if (configuration.allocation === 'gift_reciprocity') baseLocalLatency = 3
  else if (configuration.allocation === 'sortition_federation') baseLocalLatency = 5
  else baseLocalLatency = 6 // central_command

  const bindingWindowEnforced =
    configuration.governance !== 'exit_competition' &&
    (configuration.tempo === 'synchronized_deliberation_window' ||
      configuration.tempo === 'assurance_threshold_gate' ||
      configuration.tempo === 'option_value_escrow')

  const tempoFriction = !bindingWindowEnforced
    ? 0
    : selectiveReversibilitySplit
      ? 1
      : 2

  const cooperativeReallocationLag =
    configuration.ownership === 'cooperative_member' &&
    configuration.allocation === 'decentralized_market'
      ? 1
      : 0

  const localLatencySteps = selectiveReversibilitySplit
    ? Math.min(baseLocalLatency + tempoFriction + cooperativeReallocationLag, 4)
    : baseLocalLatency + tempoFriction + cooperativeReallocationLag

  // 5. Information channel fidelity & audit transparency
  let reportChannelBits = 4
  let auditCorruptionBonus = 0
  if (configuration.information === 'price_only_compressed') {
    reportChannelBits = 5
    auditCorruptionBonus = 0
  } else if (configuration.information === 'hierarchical_report') {
    reportChannelBits = 3
    auditCorruptionBonus = 0
  } else if (configuration.information === 'open_telemetry_audit') {
    reportChannelBits = 6
    auditCorruptionBonus = 15
  } else {
    reportChannelBits = 6
    auditCorruptionBonus = 20
  }

  // 6. Wealth concentration & discretionary surplus tied to Ownership + Allocation + Governance
  let topPrivateWealth = 200
  if (configuration.ownership === 'private_exclusive') topPrivateWealth = 520
  else if (configuration.ownership === 'public_sovereign') {
    // Pure central command suppresses private oligarchy (`20`), whereas market-hybrid state
    // capitalism (`decentralized_market` + `public_sovereign`) still accumulates large private capital (`140`).
    topPrivateWealth = configuration.allocation === 'central_command' ? 20 : 140
  } else if (configuration.ownership === 'cooperative_member') topPrivateWealth = 190
  else if (configuration.ownership === 'harberger_partial') topPrivateWealth = 165
  else if (configuration.ownership === 'common_stewardship') {
    // Immediate-return foraging bands have portable non-storable goods (no oligarchic hoarding),
    // whereas settled commons still accumulate modest household assets.
    topPrivateWealth = configuration.allocation === 'gift_reciprocity' ? 40 : 140
  } else topPrivateWealth = 130

  let discretionarySurplus = 120
  if (configuration.governance === 'exit_competition') {
    // No central licensing/command state to bribe directly
    discretionarySurplus = 40
  } else if (configuration.allocation === 'central_command') {
    discretionarySurplus = 340
  } else if (configuration.allocation === 'protocol_escrow') {
    // Residual oracle/classification jury surface (non-zero, strictly smaller than executive command)
    discretionarySurplus = 65
  } else if (configuration.allocation === 'sortition_federation') {
    discretionarySurplus = 85
  } else if (configuration.allocation === 'quadratic_deliberative') {
    discretionarySurplus = 80
  } else if (configuration.allocation === 'commons_covenant') {
    discretionarySurplus = 95
  } else if (configuration.allocation === 'gift_reciprocity') {
    discretionarySurplus = 70
  } else {
    discretionarySurplus = 180
  }

  if (
    configuration.ownership === 'public_sovereign' &&
    configuration.governance === 'coercive_monopoly'
  ) {
    discretionarySurplus = Math.max(discretionarySurplus, 300)
  }

  // 7. Gatekeeper dispersion, regulatory board size, corruption cost, sunset bound, and external shield
  let gatekeeperCount = 3
  let regulatoryBoardSize = 4
  let baseCorruptionCost = 30
  let maximumSunsetRounds = 5
  let externalDefenseShield = 45
  let externalShieldCost = 6

  if (configuration.governance === 'coercive_monopoly') {
    gatekeeperCount = 1
    regulatoryBoardSize = 2
    baseCorruptionCost = 25
    maximumSunsetRounds = 12
    externalDefenseShield = 75
    externalShieldCost = 14
  } else if (configuration.governance === 'exit_competition') {
    gatekeeperCount = 3
    regulatoryBoardSize = 3
    baseCorruptionCost = 25
    maximumSunsetRounds = 4
    externalDefenseShield = 30
    externalShieldCost = 3
  } else if (configuration.governance === 'polycentric_graduated') {
    gatekeeperCount = 7
    regulatoryBoardSize = 6
    baseCorruptionCost = 35
    maximumSunsetRounds = 4
    externalDefenseShield = 45
    externalShieldCost = 7
  } else {
    // constitutional_veto_sunset
    gatekeeperCount = 8
    regulatoryBoardSize = 7
    baseCorruptionCost = 38
    maximumSunsetRounds = 4
    externalDefenseShield = 55
    externalShieldCost = 9
  }

  const sortitionRotationBonus = configuration.allocation === 'sortition_federation' ? 15 : 0
  const corruptionCostPerOfficial = baseCorruptionCost + auditCorruptionBonus + sortitionRotationBonus

  const effectiveDeliberationRounds =
    configuration.governance === 'coercive_monopoly' &&
    configuration.tempo === 'synchronized_deliberation_window'
      ? 5
      : deliberationRounds

  const effectiveEscrowBond =
    configuration.governance === 'exit_competition' ? 0 : escrowBond

  return {
    floorTotal,
    escrowBond: effectiveEscrowBond,
    pigouvianFee,
    hardEcologicalCapVerified,
    selectiveReversibilitySplit,
    deliberationRounds: effectiveDeliberationRounds,
    maximumSunsetRounds,
    localLatencySteps,
    reportChannelBits,
    discretionarySurplus,
    gatekeeperCount,
    corruptionCostPerOfficial,
    topPrivateWealth,
    regulatoryBoardSize,
    externalDefenseShield,
    externalShieldCost,
  }
}

/**
 * Evaluates any 7-axis `SocietalConfiguration` deterministically across all 7 stress
 * environments and returns exact integer 0..100 display indices on 6 primitive axes
 * plus derived `longRunWelfare`.
 */
export function evaluateConfiguration(
  configuration: SocietalConfiguration,
): {
  readonly mechanics: DerivedInstitutionalMechanics
  readonly stress: StressEnvironmentBreakdown
  readonly outcomes: SocietalOutcomeVector
} {
  const mechanics = deriveInstitutionalMechanics(configuration)

  const baseWorld: WeedsWorldParameters = {
    agentCount: 6,
    firstMoverPrize: 140,
    coordinatedMapValue: 100,
    racePayoff: 60,
    displacedPausePayoff: 20,
    initialBuffers: [15, 20, 30, 45, 70, 110],
    fixedCostPerRound: 15,
    deliberationRounds: mechanics.deliberationRounds,
    subsistenceFloorTotal: mechanics.floorTotal,
    escrowBond: mechanics.escrowBond,
    privateHackGain: 30,
    externalityDamagePerHack: 42,
    pigouvianFee: mechanics.pigouvianFee,
    initialSubstrateStock: 240,
    minimumViableStock: 100,
    localBasinValue: 70,
    globalOptimumValue: 150,
    surveyCost: 20,
    switchingCost: 110,
    simulationRounds: 6,
  }

  const simulation = simulateWeedsWorld(baseWorld)

  // Only verified hard ecological caps (open telemetry + binding enforcement) prevent breach.
  const effectiveSubstrateBreached = mechanics.hardEcologicalCapVerified
    ? false
    : simulation.substrateBreached

  const hayekAudit = evaluateHayekLatency({
    localShiftInterval: 3,
    deliberationRounds: mechanics.localLatencySteps,
    localStateBits: 6,
    reportChannelBits: mechanics.reportChannelBits,
  })

  const captureAudit = evaluateCaptureArena({
    discretionarySurplus: mechanics.discretionarySurplus,
    gatekeeperCount: mechanics.gatekeeperCount,
    corruptionCostPerOfficial: mechanics.corruptionCostPerOfficial,
    topPrivateWealth: mechanics.topPrivateWealth,
    regulatoryBoardSize: mechanics.regulatoryBoardSize,
  })

  const borderAudit = evaluateExternalBorder({
    externalRivalPrize: 160,
    externalDefenseShield: mechanics.externalDefenseShield,
    externalShieldCost: mechanics.externalShieldCost,
    externalPeaceValue: 100,
  })

  // Primitive Axis 1: Pause Stability
  let pauseStability = 10
  if (simulation.allPauseEquilibrium) {
    pauseStability = 96
  } else if (mechanics.escrowBond > 0 && !simulation.lockedIntoLocalBasin) {
    pauseStability = 84
  } else if (
    mechanics.escrowBond > 0 &&
    configuration.governance === 'coercive_monopoly'
  ) {
    // Coercive state can force macro industrial pauses by decree despite cash-constrained agents
    pauseStability = 72
  } else if (mechanics.escrowBond > 0) {
    pauseStability = 62
  } else if (
    configuration.tempo === 'unilateral_delay_only' ||
    (configuration.tempo === 'synchronized_deliberation_window' &&
      configuration.governance === 'exit_competition')
  ) {
    pauseStability = 25
  }

  // Primitive Axis 2: Ecological Viability
  let ecologicalViability = 0
  if (!effectiveSubstrateBreached) {
    ecologicalViability = 68
    if (mechanics.hardEcologicalCapVerified) ecologicalViability += 24
    else if (mechanics.pigouvianFee >= 35) ecologicalViability += 18
    else if (mechanics.pigouvianFee >= 30) ecologicalViability += 12
    if (mechanics.reportChannelBits >= 6) ecologicalViability += 8
  } else {
    const stockRatioPercent = Math.floor(
      (simulation.finalSubstrateStock * 40) / baseWorld.initialSubstrateStock,
    )
    // Partial mitigation if externality pricing exists with open monitoring (e.g. Nordic carbon taxes)
    const pricingBonus =
      mechanics.pigouvianFee >= 30 && mechanics.reportChannelBits >= 6
        ? 36
        : mechanics.pigouvianFee >= 30
          ? 18
          : 0
    // Censored hierarchical command reporting suffers compliance concealment penalty
    const hierarchicalLeakagePenalty =
      configuration.information === 'hierarchical_report' ? 8 : 0
    ecologicalViability = stockRatioPercent + pricingBonus - hierarchicalLeakagePenalty
  }
  ecologicalViability = boundDisplayIndex(ecologicalViability, 5, 100)

  // Primitive Axis 3: Local Adaptability
  let localAdaptability = 100
  localAdaptability -= (mechanics.localLatencySteps - 1) * 14
  localAdaptability -= hayekAudit.staleLagSteps * 10
  localAdaptability -= (6 - mechanics.reportChannelBits) * 5
  localAdaptability = boundDisplayIndex(localAdaptability, 8, 100)

  // Primitive Axis 4: Anti-Capture Resilience (scales with integer safety margins)
  const authoritySafetyMargin = -captureAudit.authorityBribeNetProfit
  const regulatorSafetyMargin = -captureAudit.oligarchicCaptureMargin
  const authorityScore =
    authoritySafetyMargin > 0
      ? 25 + boundDisplayIndex(Math.floor(authoritySafetyMargin / 16), 1, 25)
      : boundDisplayIndex(25 + Math.floor(authoritySafetyMargin / 10), 2, 24)
  const regulatorScore =
    regulatorSafetyMargin > 0
      ? 25 + boundDisplayIndex(Math.floor(regulatorSafetyMargin / 16), 1, 25)
      : boundDisplayIndex(25 + Math.floor(regulatorSafetyMargin / 10), 2, 24)
  const antiCaptureResilience = boundDisplayIndex(authorityScore + regulatorScore, 5, 100)

  // Primitive Axis 5: Survival Security (standardized 3-round shock/pause horizon = 45)
  const standardHorizonLiquidity = 3 * baseWorld.fixedCostPerRound
  const solventAcrossStandardHorizon = baseWorld.initialBuffers.filter(
    (buffer) => buffer + mechanics.floorTotal >= standardHorizonLiquidity,
  ).length
  const standardHorizonScore = Math.floor(
    (solventAcrossStandardHorizon * 65) / baseWorld.agentCount,
  )
  const endSolventScore = Math.floor(
    ((baseWorld.agentCount - simulation.bankruptAgentCount) * 35) / baseWorld.agentCount,
  )
  const survivalSecurity = boundDisplayIndex(standardHorizonScore + endSolventScore, 5, 100)

  // Primitive Axis 6: Individual Autonomy (structural institutional-rule rubric)
  let individualAutonomy = 70
  if (configuration.governance === 'coercive_monopoly') individualAutonomy -= 48
  else if (configuration.governance === 'constitutional_veto_sunset') individualAutonomy += 16
  else if (configuration.governance === 'polycentric_graduated') individualAutonomy += 14
  else individualAutonomy += 12

  if (configuration.allocation === 'central_command') individualAutonomy -= 16
  else if (configuration.allocation === 'decentralized_market') individualAutonomy += 6

  if (configuration.ownership === 'harberger_partial') individualAutonomy -= 8
  else if (configuration.ownership === 'cooperative_member') individualAutonomy += 2

  if (configuration.survival === 'unconditional_subsistence_floor') individualAutonomy += 10
  else if (configuration.survival === 'coupled_market_survival') individualAutonomy -= 10

  if (
    configuration.tempo === 'synchronized_deliberation_window' &&
    !mechanics.selectiveReversibilitySplit &&
    mechanics.escrowBond > 0
  ) {
    individualAutonomy -= 10
  }
  individualAutonomy = boundDisplayIndex(individualAutonomy, 5, 100)

  // Derived Composite Summary (excluded from 6-axis primitive Pareto check!)
  const surveyGainBonus = simulation.deterministicSurveyGainPreserved > 0 ? 32 : 0
  const substrateBonus = effectiveSubstrateBreached ? 0 : 24
  const captureBonus = Math.floor((antiCaptureResilience * 24) / 100)
  const adaptabilityBonus = Math.floor((localAdaptability * 20) / 100)
  const longRunWelfare = boundDisplayIndex(
    surveyGainBonus + substrateBonus + captureBonus + adaptabilityBonus,
    5,
    100,
  )

  return {
    mechanics,
    stress: {
      preemptionPauseHeld: simulation.allPauseEquilibrium && !simulation.lockedIntoLocalBasin,
      survivalBankruptcies: simulation.bankruptAgentCount,
      commonsSubstrateViable: !effectiveSubstrateBreached,
      deterministicSurveyGainPreserved: simulation.deterministicSurveyGainPreserved,
      localShockStaleLag: hayekAudit.staleLagSteps,
      authorityCaptured: captureAudit.authorityCaptured,
      regulatorCaptured: captureAudit.regulatorCaptured,
      openBorderVulnerable: borderAudit.borderVulnerable,
    },
    outcomes: {
      longRunWelfare,
      pauseStability,
      ecologicalViability,
      localAdaptability,
      antiCaptureResilience,
      survivalSecurity,
      individualAutonomy,
    },
  }
}

/**
 * Strict multi-objective Pareto dominance over the 6 primitive domestic axes only
 * (never double-counting derived `longRunWelfare`).
 */
function strictlyDominatesPrimitiveAxes(
  a: SocietalOutcomeVector,
  b: SocietalOutcomeVector,
): boolean {
  const allAtLeast =
    a.pauseStability >= b.pauseStability &&
    a.ecologicalViability >= b.ecologicalViability &&
    a.localAdaptability >= b.localAdaptability &&
    a.antiCaptureResilience >= b.antiCaptureResilience &&
    a.survivalSecurity >= b.survivalSecurity &&
    a.individualAutonomy >= b.individualAutonomy

  const anyStrict =
    a.pauseStability > b.pauseStability ||
    a.ecologicalViability > b.ecologicalViability ||
    a.localAdaptability > b.localAdaptability ||
    a.antiCaptureResilience > b.antiCaptureResilience ||
    a.survivalSecurity > b.survivalSecurity ||
    a.individualAutonomy > b.individualAutonomy

  return allAtLeast && anyStrict
}

/**
 * Evaluates all 18 canonical societal archetypes through the parameterized scenario
 * evaluator and computes 6-axis primitive domestic Pareto undominated status within
 * the 18-archetype benchmark set.
 */
export function evaluateAllCanonicalArchetypes(): readonly SocietalEvaluationRecord[] {
  const provisional = CANONICAL_SOCIETAL_ARCHETYPES.map((archetype) => {
    const result = evaluateConfiguration(archetype.configuration)
    return {
      identifier: archetype.identifier,
      title: archetype.title,
      family: archetype.family,
      configurationCode: encodeConfiguration(archetype.configuration),
      configuration: archetype.configuration,
      mechanics: result.mechanics,
      stress: result.stress,
      outcomes: result.outcomes,
    }
  })

  return provisional.map((record, index) => {
    const dominatedByAnother = provisional.some(
      (other, otherIndex) =>
        otherIndex !== index && strictlyDominatesPrimitiveAxes(other.outcomes, record.outcomes),
    )
    return {
      ...record,
      paretoUndominated: !dominatedByAnother,
    }
  })
}
