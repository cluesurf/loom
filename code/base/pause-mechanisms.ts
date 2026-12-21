/**
 * Four-Pillar Coordinated Pause Mechanisms, Paired Ablation Controls,
 * Dual Capture Symmetry (Authority vs. Oligarchic Wealth Capture),
 * Discrete Information-Latency Stress, and Open-Border External Preemption.
 *
 * Strictly discrete exact-integer arithmetic mirroring `Loom.PauseMechanisms`
 * and `Loom.SocietalHardWalls`.
 */

import {
  analyzeWeedsEquilibriumClosedForm,
  simulateWeedsWorld,
  type WeedsWorldParameters,
} from './weeds-game'

export interface PauseProtocolSpecification {
  readonly world: WeedsWorldParameters
  readonly maximumSunsetRounds: number
  readonly discretionarySurplus: number
  readonly gatekeeperCount: number
  readonly corruptionCostPerOfficial: number
  readonly topPrivateWealth: number
  readonly regulatoryBoardSize: number
  readonly localShiftInterval: number
  readonly localStateBits: number
  readonly reportChannelBits: number
  readonly externalRivalPrize: number
  readonly externalDefenseShield: number
  readonly externalShieldCost: number
  readonly externalPeaceValue: number
}

export interface CaptureAuditResult {
  readonly authorityBribeNetProfit: number
  readonly authorityCaptured: boolean
  readonly oligarchicCaptureMargin: number
  readonly regulatorCaptured: boolean
  readonly captureResistant: boolean
}

export interface HayekLatencyAuditResult {
  readonly staleLagSteps: number
  readonly latencyBreached: boolean
  readonly localStatesCount: number
  readonly reportSymbolsCount: number
  readonly channelCompressed: boolean
}

export interface ExternalBorderAuditResult {
  readonly externalDefectionAdvantage: number
  readonly netPeacefulReturnAfterShieldCost: number
  readonly borderVulnerable: boolean
}

export interface ProtocolEvaluationReport {
  readonly label: string
  readonly allPauseStrictEquilibrium: boolean
  readonly pauseStrictlyDominates: boolean
  readonly stagHuntCoexistence: boolean
  readonly allPauseViableForAll: boolean
  readonly externalityInternallyClosed: boolean
  readonly sunsetBounded: boolean
  readonly deterministicSurveyGainPreserved: number
  readonly substrateBreached: boolean
  readonly lockedIntoLocalBasin: boolean
  readonly captureAudit: CaptureAuditResult
  readonly hayekAudit: HayekLatencyAuditResult
  readonly externalBorderAudit: ExternalBorderAuditResult
  readonly passesAllInternalPillars: boolean
}

function assertSafeInteger(value: number, label: string): void {
  if (!Number.isSafeInteger(value)) {
    throw new Error(`OUT_OF_DOMAIN: ${label} must be a safe integer (received ${value})`)
  }
}

function exactPowerOfTwo(bits: number, label: string): number {
  assertSafeInteger(bits, label)
  if (bits < 0 || bits > 52) {
    throw new Error(`OUT_OF_DOMAIN: ${label} must be in [0, 52] (received ${bits})`)
  }
  return 2 ** bits
}

export function evaluateCaptureArena(specification: {
  readonly discretionarySurplus: number
  readonly gatekeeperCount: number
  readonly corruptionCostPerOfficial: number
  readonly topPrivateWealth: number
  readonly regulatoryBoardSize: number
}): CaptureAuditResult {
  assertSafeInteger(specification.discretionarySurplus, 'discretionarySurplus')
  assertSafeInteger(specification.gatekeeperCount, 'gatekeeperCount')
  assertSafeInteger(specification.corruptionCostPerOfficial, 'corruptionCostPerOfficial')
  assertSafeInteger(specification.topPrivateWealth, 'topPrivateWealth')
  assertSafeInteger(specification.regulatoryBoardSize, 'regulatoryBoardSize')

  const authorityBribeNetProfit =
    specification.discretionarySurplus -
    specification.gatekeeperCount * specification.corruptionCostPerOfficial
  const oligarchicCaptureMargin =
    specification.topPrivateWealth -
    specification.regulatoryBoardSize * specification.corruptionCostPerOfficial

  const authorityCaptured = authorityBribeNetProfit > 0
  const regulatorCaptured = oligarchicCaptureMargin > 0

  return {
    authorityBribeNetProfit,
    authorityCaptured,
    oligarchicCaptureMargin,
    regulatorCaptured,
    captureResistant: !authorityCaptured && !regulatorCaptured,
  }
}

export function evaluateHayekLatency(specification: {
  readonly localShiftInterval: number
  readonly deliberationRounds: number
  readonly localStateBits: number
  readonly reportChannelBits: number
}): HayekLatencyAuditResult {
  assertSafeInteger(specification.localShiftInterval, 'localShiftInterval')
  assertSafeInteger(specification.deliberationRounds, 'deliberationRounds')
  const localStatesCount = exactPowerOfTwo(specification.localStateBits, 'localStateBits')
  const reportSymbolsCount = exactPowerOfTwo(
    specification.reportChannelBits,
    'reportChannelBits',
  )
  const staleLagSteps = Math.max(
    0,
    specification.deliberationRounds - specification.localShiftInterval,
  )
  return {
    staleLagSteps,
    latencyBreached: specification.deliberationRounds > specification.localShiftInterval,
    localStatesCount,
    reportSymbolsCount,
    channelCompressed: specification.reportChannelBits < specification.localStateBits,
  }
}

export function evaluateExternalBorder(specification: {
  readonly externalRivalPrize: number
  readonly externalDefenseShield: number
  readonly externalShieldCost: number
  readonly externalPeaceValue: number
}): ExternalBorderAuditResult {
  assertSafeInteger(specification.externalRivalPrize, 'externalRivalPrize')
  assertSafeInteger(specification.externalDefenseShield, 'externalDefenseShield')
  assertSafeInteger(specification.externalShieldCost, 'externalShieldCost')
  assertSafeInteger(specification.externalPeaceValue, 'externalPeaceValue')

  const externalDefectionAdvantage =
    specification.externalRivalPrize -
    specification.externalDefenseShield -
    specification.externalPeaceValue
  const netPeacefulReturnAfterShieldCost =
    specification.externalPeaceValue - specification.externalShieldCost

  return {
    externalDefectionAdvantage,
    netPeacefulReturnAfterShieldCost,
    borderVulnerable: externalDefectionAdvantage > 0,
  }
}

export function evaluatePauseProtocol(
  label: string,
  specification: PauseProtocolSpecification,
): ProtocolEvaluationReport {
  const closedForm = analyzeWeedsEquilibriumClosedForm(specification.world)
  const simulation = simulateWeedsWorld(specification.world)
  const sunsetBounded =
    specification.world.deliberationRounds <= specification.maximumSunsetRounds

  const captureAudit = evaluateCaptureArena({
    discretionarySurplus: specification.discretionarySurplus,
    gatekeeperCount: specification.gatekeeperCount,
    corruptionCostPerOfficial: specification.corruptionCostPerOfficial,
    topPrivateWealth: specification.topPrivateWealth,
    regulatoryBoardSize: specification.regulatoryBoardSize,
  })

  const hayekAudit = evaluateHayekLatency({
    localShiftInterval: specification.localShiftInterval,
    deliberationRounds: specification.world.deliberationRounds,
    localStateBits: specification.localStateBits,
    reportChannelBits: specification.reportChannelBits,
  })

  const externalBorderAudit = evaluateExternalBorder({
    externalRivalPrize: specification.externalRivalPrize,
    externalDefenseShield: specification.externalDefenseShield,
    externalShieldCost: specification.externalShieldCost,
    externalPeaceValue: specification.externalPeaceValue,
  })

  const passesAllInternalPillars =
    closedForm.allPauseStrictEquilibrium &&
    simulation.allPauseEquilibrium &&
    closedForm.allPauseViableForAll &&
    closedForm.externalityInternallyClosed &&
    sunsetBounded &&
    !hayekAudit.latencyBreached &&
    !simulation.substrateBreached &&
    !simulation.lockedIntoLocalBasin &&
    captureAudit.captureResistant

  return {
    label,
    allPauseStrictEquilibrium:
      closedForm.allPauseStrictEquilibrium && simulation.allPauseEquilibrium,
    pauseStrictlyDominates:
      closedForm.pauseStrictlyDominatesHack && simulation.pauseStrictlyDominates,
    stagHuntCoexistence:
      closedForm.stagHuntCoexistence && simulation.stagHuntCoexistence,
    allPauseViableForAll: closedForm.allPauseViableForAll,
    externalityInternallyClosed: closedForm.externalityInternallyClosed,
    sunsetBounded,
    deterministicSurveyGainPreserved: simulation.deterministicSurveyGainPreserved,
    substrateBreached: simulation.substrateBreached,
    lockedIntoLocalBasin: simulation.lockedIntoLocalBasin,
    captureAudit,
    hayekAudit,
    externalBorderAudit,
    passesAllInternalPillars,
  }
}

/**
 * Canonical baseline protocol satisfying all four internal pause pillars plus
 * anti-capture dispersion (and `escrowBond = 50 > max(140 - 100, 60 - 20) = 40`,
 * eliminating even the Stag-Hunt `all-hack` equilibrium).
 */
export function buildCanonicalFourPillarSpecification(): PauseProtocolSpecification {
  return {
    world: {
      agentCount: 6,
      firstMoverPrize: 140,
      coordinatedMapValue: 100,
      racePayoff: 60,
      displacedPausePayoff: 20,
      initialBuffers: [15, 20, 25, 40, 60, 100],
      fixedCostPerRound: 15,
      deliberationRounds: 3,
      subsistenceFloorTotal: 35,
      escrowBond: 50,
      privateHackGain: 30,
      externalityDamagePerHack: 42,
      pigouvianFee: 36,
      initialSubstrateStock: 240,
      minimumViableStock: 100,
      localBasinValue: 70,
      globalOptimumValue: 150,
      surveyCost: 20,
      switchingCost: 110,
      simulationRounds: 6,
    },
    maximumSunsetRounds: 4,
    discretionarySurplus: 0,
    gatekeeperCount: 9,
    corruptionCostPerOfficial: 40,
    topPrivateWealth: 180,
    regulatoryBoardSize: 9,
    localShiftInterval: 4,
    localStateBits: 6,
    reportChannelBits: 6,
    externalRivalPrize: 160,
    externalDefenseShield: 70,
    externalShieldCost: 10,
    externalPeaceValue: 100,
  }
}

/**
 * Runs the complete paired negative-control ablation suite isolating each pillar
 * cleanly one at a time:
 * 1. Full Four-Pillar + Anti-Capture Protocol (passes)
 * 2. Ablation 1: Drop Survival Floor -> cash-constrained agents insolvent during pause
 * 3. Ablation 2: Drop Escrow Gate -> preemption defection breaks all-pause equilibrium
 * 4. Ablation 3: Drop Externality Closure -> destructive hacking stays privately profitable
 * 5. Ablation 4: Breach Sunset / Latency Bound (keeping solvency intact!) -> stalls behind shift cadence
 * 6. Ablation 5: Concentrate Central Gatekeeper -> single discretionary official captured by bribe
 * 7. Ablation 6: Concentrate Private Wealth -> oligarchic faction exceeds regulatory capture budget
 * 8. Ablation 7: Lower External Border Shield -> external rival breaks pause from outside
 */
export function runFourPillarAblationSuite(): readonly ProtocolEvaluationReport[] {
  const baseline = buildCanonicalFourPillarSpecification()

  return [
    evaluatePauseProtocol('full_four_pillar_protocol', baseline),
    evaluatePauseProtocol('ablation_drop_survival_floor', {
      ...baseline,
      world: { ...baseline.world, subsistenceFloorTotal: 0 },
    }),
    evaluatePauseProtocol('ablation_drop_escrow_gate', {
      ...baseline,
      world: { ...baseline.world, escrowBond: 0 },
    }),
    evaluatePauseProtocol('ablation_drop_externality_closure', {
      ...baseline,
      world: { ...baseline.world, pigouvianFee: 0 },
    }),
    evaluatePauseProtocol('ablation_breach_sunset_latency', {
      ...baseline,
      // Keep solvency intact (`deliberationRounds = 3`, `Viable = YES`) while shrinking
      // sunset cap and shift interval to `2` to isolate Pillar 4 purely from Pillar 1!
      maximumSunsetRounds: 2,
      localShiftInterval: 2,
    }),
    evaluatePauseProtocol('ablation_concentrate_central_gatekeeper', {
      ...baseline,
      discretionarySurplus: 200,
      gatekeeperCount: 1,
    }),
    evaluatePauseProtocol('ablation_concentrate_private_wealth', {
      ...baseline,
      topPrivateWealth: 500,
      regulatoryBoardSize: 5,
    }),
    evaluatePauseProtocol('ablation_weak_external_border_shield', {
      ...baseline,
      externalDefenseShield: 20,
      externalShieldCost: 0,
    }),
  ]
}
