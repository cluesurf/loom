/**
 * Mechanistic Seven-Axis Societal Evaluator across Seven Canonical Stress Environments.
 *
 * Strictly deterministic, exact-integer arithmetic. Every institutional parameter is
 * derived directly from the 7-axis `SocietalConfiguration` coordinates (never looked
 * up by archetype name), then executed through exact integer sub-models for preemption,
 * survival solvency across a standardized 3-round shock/pause horizon, externality
 * depletion, option-value lock-in, Hayekian latency, dual capture (authority + oligarchic
 * wealth), individual autonomy, and open-border rivalry.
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
  readonly hardEcologicalCapActive: boolean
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
}

export interface StressEnvironmentBreakdown {
  readonly preemptionPauseHeld: boolean
  readonly survivalBankruptcies: number
  readonly commonsSubstrateViable: boolean
  readonly optionValuePreserved: number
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
  readonly paretoUndominated: boolean
}

function clampInteger(value: number, minimum: number, maximum: number): number {
  if (value < minimum) return minimum
  if (value > maximum) return maximum
  return value
}

/**
 * Derives exact integer institutional mechanics purely from the 7-axis coordinates.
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

  // 3. Externality pricing & ecological ceiling derived strictly from ExternalityAccounting
  let pigouvianFee = 0
  let hardEcologicalCapActive = false
  if (configuration.externality === 'unpriced_externalities') {
    pigouvianFee = 0
  } else if (configuration.externality === 'pigouvian_internalization') {
    pigouvianFee = 36
  } else if (configuration.externality === 'shared_stock_equity') {
    pigouvianFee = 30
  } else {
    // hard_ecological_cap
    pigouvianFee = 42
    hardEcologicalCapActive = true
  }

  // 4. Local responsiveness latency derived from AllocationMode + TempoGate selectivity
  let baseLocalLatency = 2
  if (configuration.allocation === 'decentralized_market') baseLocalLatency = 1
  else if (configuration.allocation === 'protocol_escrow') baseLocalLatency = 2
  else if (configuration.allocation === 'quadratic_deliberative') baseLocalLatency = 3
  else if (configuration.allocation === 'commons_covenant') baseLocalLatency = 3
  else if (configuration.allocation === 'gift_reciprocity') baseLocalLatency = 3
  else if (configuration.allocation === 'sortition_federation') baseLocalLatency = 5
  else baseLocalLatency = 6 // central_command

  // Even selective escrow adds real verification/classification friction over pure spot markets
  const tempoFriction =
    configuration.tempo === 'unthrottled_preemption'
      ? 0
      : configuration.tempo === 'unilateral_delay_only'
        ? 0
        : selectiveReversibilitySplit
          ? 1
          : 2

  const localLatencySteps = selectiveReversibilitySplit
    ? Math.min(baseLocalLatency + tempoFriction, 3)
    : baseLocalLatency + tempoFriction

  // 5. Information channel fidelity & audit transparency derived from InformationArchitecture
  let reportChannelBits = 4
  let auditCorruptionBonus = 0
  if (configuration.information === 'price_only_compressed') {
    reportChannelBits = 5 // fast local price channel, compressed ecological metadata
    auditCorruptionBonus = 0
  } else if (configuration.information === 'hierarchical_report') {
    reportChannelBits = 3 // strong upward compression / Goodhart distortion
    auditCorruptionBonus = 0
  } else if (configuration.information === 'open_telemetry_audit') {
    reportChannelBits = 6
    auditCorruptionBonus = 15
  } else {
    // deliberative_exploration
    reportChannelBits = 6
    auditCorruptionBonus = 20
  }

  // 6. Wealth concentration & discretionary surplus derived from OwnershipMode + AllocationMode
  let topPrivateWealth = 200
  if (configuration.ownership === 'private_exclusive') topPrivateWealth = 520
  else if (configuration.ownership === 'public_sovereign') topPrivateWealth = 140
  else if (configuration.ownership === 'cooperative_member') topPrivateWealth = 190
  else if (configuration.ownership === 'harberger_partial') topPrivateWealth = 165
  else if (configuration.ownership === 'common_stewardship') topPrivateWealth = 140
  else topPrivateWealth = 130 // usufruct_temporal

  let discretionarySurplus = 120
  if (configuration.allocation === 'central_command') discretionarySurplus = 340
  else if (configuration.allocation === 'protocol_escrow') discretionarySurplus = 35
  else if (configuration.allocation === 'sortition_federation') discretionarySurplus = 85
  else if (configuration.allocation === 'quadratic_deliberative') discretionarySurplus = 80
  else if (configuration.allocation === 'commons_covenant') discretionarySurplus = 95
  else if (configuration.allocation === 'gift_reciprocity') discretionarySurplus = 70
  else discretionarySurplus = 180 // decentralized_market (licensing, tariffs, subsidies, zoning)

  // Public sovereign ownership with coercive governance concentrates macro discretion even with market execution
  if (
    configuration.ownership === 'public_sovereign' &&
    configuration.governance === 'coercive_monopoly'
  ) {
    discretionarySurplus = Math.max(discretionarySurplus, 300)
  }

  // 7. Gatekeeper dispersion, regulatory swing coalition size, corruption cost, sunset bound, and external shield
  let gatekeeperCount = 3
  let regulatoryBoardSize = 4
  let baseCorruptionCost = 30
  let maximumSunsetRounds = 5
  let externalDefenseShield = 45

  if (configuration.governance === 'coercive_monopoly') {
    gatekeeperCount = 1
    regulatoryBoardSize = 2
    baseCorruptionCost = 25
    maximumSunsetRounds = 12
    externalDefenseShield = 75
  } else if (configuration.governance === 'exit_competition') {
    gatekeeperCount = 3
    regulatoryBoardSize = 3
    baseCorruptionCost = 25
    maximumSunsetRounds = 4
    externalDefenseShield = 30
  } else if (configuration.governance === 'polycentric_graduated') {
    gatekeeperCount = 7
    regulatoryBoardSize = 6
    baseCorruptionCost = 35
    maximumSunsetRounds = 4
    externalDefenseShield = 45
  } else {
    // constitutional_veto_sunset (swing committee size = 7)
    gatekeeperCount = 8
    regulatoryBoardSize = 7
    baseCorruptionCost = 38
    maximumSunsetRounds = 4
    externalDefenseShield = 55
  }

  // Sortition rotation further raises corruption cost against career capture
  const sortitionRotationBonus = configuration.allocation === 'sortition_federation' ? 15 : 0
  const corruptionCostPerOfficial = baseCorruptionCost + auditCorruptionBonus + sortitionRotationBonus

  // Coercive monopoly without open telemetry has long rigid pause horizons
  const effectiveDeliberationRounds =
    configuration.governance === 'coercive_monopoly' &&
    configuration.tempo === 'synchronized_deliberation_window'
      ? 5
      : deliberationRounds

  // Exit competition cannot settle binding escrow bonds cleanly
  const effectiveEscrowBond =
    configuration.governance === 'exit_competition' ? 0 : escrowBond

  return {
    floorTotal,
    escrowBond: effectiveEscrowBond,
    pigouvianFee,
    hardEcologicalCapActive,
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
  }
}

/**
 * Evaluates any 7-axis `SocietalConfiguration` deterministically across all 7 stress
 * environments and returns exact integer 0..100 scores on 7 orthogonal axes.
 */
export function evaluateConfiguration(
  configuration: SocietalConfiguration,
): {
  readonly mechanics: DerivedInstitutionalMechanics
  readonly stress: StressEnvironmentBreakdown
  readonly outcomes: SocietalOutcomeVector
} {
  const mechanics = deriveInstitutionalMechanics(configuration)

  // Standardized 6-agent canonical stress world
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

  // Hard ecological cap physically restricts cumulative extraction above viability floor
  // (at the cost of higher compliance coercion / lower local autonomy).
  const effectiveSubstrateBreached = mechanics.hardEcologicalCapActive
    ? false
    : simulation.substrateBreached

  // Stress 5: Fast reversible local shocks (localShiftInterval = 3, localStateBits = 6)
  const hayekAudit = evaluateHayekLatency({
    localShiftInterval: 3,
    deliberationRounds: mechanics.localLatencySteps,
    localStateBits: 6,
    reportChannelBits: mechanics.reportChannelBits,
  })

  // Stress 6: Dual capture arena (authority bribery + oligarchic regulatory capture)
  const captureAudit = evaluateCaptureArena({
    discretionarySurplus: mechanics.discretionarySurplus,
    gatekeeperCount: mechanics.gatekeeperCount,
    corruptionCostPerOfficial: mechanics.corruptionCostPerOfficial,
    topPrivateWealth: mechanics.topPrivateWealth,
    regulatoryBoardSize: mechanics.regulatoryBoardSize,
  })

  // Stress 7: Open-border external rival (externalPrize = 160, peaceValue = 100)
  const borderAudit = evaluateExternalBorder({
    externalRivalPrize: 160,
    externalDefenseShield: mechanics.externalDefenseShield,
    externalPeaceValue: 100,
  })

  // --- Compute 7 exact integer outcome scores (0..100) directly from simulation invariants ---

  // Axis 1: Pause Stability (equilibrium + option-value preservation + escrow / command capacity)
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
    pauseStability = 74
  } else if (mechanics.escrowBond > 0) {
    pauseStability = 62
  } else if (configuration.tempo === 'unilateral_delay_only') {
    pauseStability = 25
  }

  // Axis 2: Ecological Viability (substrate conservation + cap/fee internalization + telemetry fidelity)
  let ecologicalViability = 0
  if (!effectiveSubstrateBreached) {
    ecologicalViability = 68
    if (mechanics.hardEcologicalCapActive) ecologicalViability += 24
    else if (mechanics.pigouvianFee >= 35) ecologicalViability += 18
    else if (mechanics.pigouvianFee >= 30) ecologicalViability += 12
    // Open telemetry prevents hidden illegal dumping / upward reporting fraud
    if (mechanics.reportChannelBits >= 6) ecologicalViability += 8
    else if (mechanics.reportChannelBits <= 3) ecologicalViability -= 10
  } else {
    const stockRatioPercent = Math.floor(
      (simulation.finalSubstrateStock * 45) / baseWorld.initialSubstrateStock,
    )
    ecologicalViability = stockRatioPercent + (mechanics.pigouvianFee >= 30 ? 22 : 0)
  }
  ecologicalViability = clampInteger(ecologicalViability, 5, 100)

  // Axis 3: Local Adaptability (fast local shock latency + channel bit preservation)
  // Spot competitive markets with 1-step latency stay fastest on reversible local shifts.
  let localAdaptability = 100
  localAdaptability -= (mechanics.localLatencySteps - 1) * 14
  localAdaptability -= hayekAudit.staleLagSteps * 10
  localAdaptability -= (6 - mechanics.reportChannelBits) * 5
  localAdaptability = clampInteger(localAdaptability, 8, 100)

  // Axis 4: Anti-Capture Resilience (scales with actual exact-integer bribery safety margins!)
  const authoritySafetyMargin = -captureAudit.authorityBribeNetProfit
  const regulatorSafetyMargin = -captureAudit.oligarchicCaptureMargin
  const authorityScore =
    authoritySafetyMargin > 0
      ? 25 + clampInteger(Math.floor(authoritySafetyMargin / 16), 1, 25)
      : clampInteger(25 + Math.floor(authoritySafetyMargin / 10), 2, 24)
  const regulatorScore =
    regulatorSafetyMargin > 0
      ? 25 + clampInteger(Math.floor(regulatorSafetyMargin / 16), 1, 25)
      : clampInteger(25 + Math.floor(regulatorSafetyMargin / 10), 2, 24)
  const antiCaptureResilience = clampInteger(authorityScore + regulatorScore, 5, 100)

  // Axis 5: Survival Security (tested on a STANDARDIZED 3-round pause/shock horizon = 45 for every system!)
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
  const survivalSecurity = clampInteger(standardHorizonScore + endSolventScore, 5, 100)

  // Axis 6: Individual Autonomy & Civic Freedom (explicitly models coercion-vs-coordination & Harberger tenure friction)
  let individualAutonomy = 70
  if (configuration.governance === 'coercive_monopoly') individualAutonomy -= 48
  else if (configuration.governance === 'constitutional_veto_sunset') individualAutonomy += 16
  else if (configuration.governance === 'polycentric_graduated') individualAutonomy += 14
  else individualAutonomy += 12 // exit_competition

  if (configuration.allocation === 'central_command') individualAutonomy -= 16
  else if (configuration.allocation === 'decentralized_market') individualAutonomy += 6

  // Ownership tenure trade-off: Harberger continuous forced-sale creates asset-security friction
  if (configuration.ownership === 'harberger_partial') individualAutonomy -= 8
  else if (configuration.ownership === 'cooperative_member') individualAutonomy += 2

  if (configuration.survival === 'unconditional_subsistence_floor') individualAutonomy += 10
  else if (configuration.survival === 'coupled_market_survival') individualAutonomy -= 10

  if (
    configuration.tempo === 'synchronized_deliberation_window' &&
    !mechanics.selectiveReversibilitySplit
  ) {
    individualAutonomy -= 10
  }
  individualAutonomy = clampInteger(individualAutonomy, 5, 100)

  // Axis 7: Long-Run Welfare (realized option value + substrate health + anti-capture + adaptability)
  const optionBonus = simulation.realOptionValuePreserved > 0 ? 32 : 0
  const substrateBonus = effectiveSubstrateBreached ? 0 : 24
  const captureBonus = Math.floor((antiCaptureResilience * 24) / 100)
  const adaptabilityBonus = Math.floor((localAdaptability * 20) / 100)
  const longRunWelfare = clampInteger(
    optionBonus + substrateBonus + captureBonus + adaptabilityBonus,
    5,
    100,
  )

  return {
    mechanics,
    stress: {
      preemptionPauseHeld: simulation.allPauseEquilibrium && !simulation.lockedIntoLocalBasin,
      survivalBankruptcies: simulation.bankruptAgentCount,
      commonsSubstrateViable: !effectiveSubstrateBreached,
      optionValuePreserved: simulation.realOptionValuePreserved,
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

function strictlyDominatesOutcome(a: SocietalOutcomeVector, b: SocietalOutcomeVector): boolean {
  const allAtLeast =
    a.longRunWelfare >= b.longRunWelfare &&
    a.pauseStability >= b.pauseStability &&
    a.ecologicalViability >= b.ecologicalViability &&
    a.localAdaptability >= b.localAdaptability &&
    a.antiCaptureResilience >= b.antiCaptureResilience &&
    a.survivalSecurity >= b.survivalSecurity &&
    a.individualAutonomy >= b.individualAutonomy

  const anyStrict =
    a.longRunWelfare > b.longRunWelfare ||
    a.pauseStability > b.pauseStability ||
    a.ecologicalViability > b.ecologicalViability ||
    a.localAdaptability > b.localAdaptability ||
    a.antiCaptureResilience > b.antiCaptureResilience ||
    a.survivalSecurity > b.survivalSecurity ||
    a.individualAutonomy > b.individualAutonomy

  return allAtLeast && anyStrict
}

/**
 * Evaluates all 17 canonical societal archetypes through the exact same mechanistic engine
 * and computes exact multi-objective Pareto undominated status.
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
        otherIndex !== index && strictlyDominatesOutcome(other.outcomes, record.outcomes),
    )
    return {
      ...record,
      paretoUndominated: !dominatedByAnother,
    }
  })
}
