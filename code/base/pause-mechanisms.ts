/**
 * Four-Pillar Coordinated Pause Mechanisms, Paired Ablation Controls,
 * Dual Capture Symmetry (Authority vs. Oligarchic Wealth Capture),
 * Hayekian Information-Latency Stress, and Open-Border External Preemption.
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
  readonly borderVulnerable: boolean
}

export interface ProtocolEvaluationReport {
  readonly label: string
  readonly allPauseStrictEquilibrium: boolean
  readonly allPauseViableForAll: boolean
  readonly externalityInternallyClosed: boolean
  readonly sunsetBounded: boolean
  readonly realOptionValuePreserved: number
  readonly substrateBreached: boolean
  readonly lockedIntoLocalBasin: boolean
  readonly captureAudit: CaptureAuditResult
  readonly hayekAudit: HayekLatencyAuditResult
  readonly externalBorderAudit: ExternalBorderAuditResult
  readonly passesAllInternalPillars: boolean
}

export function evaluateCaptureArena(specification: {
  readonly discretionarySurplus: number
  readonly gatekeeperCount: number
  readonly corruptionCostPerOfficial: number
  readonly topPrivateWealth: number
  readonly regulatoryBoardSize: number
}): CaptureAuditResult {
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
  const staleLagSteps = Math.max(
    0,
    specification.deliberationRounds - specification.localShiftInterval,
  )
  const localStatesCount = 1 << specification.localStateBits
  const reportSymbolsCount = 1 << specification.reportChannelBits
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
  readonly externalPeaceValue: number
}): ExternalBorderAuditResult {
  const externalDefectionAdvantage =
    specification.externalRivalPrize -
    specification.externalDefenseShield -
    specification.externalPeaceValue
  return {
    externalDefectionAdvantage,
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
    externalPeaceValue: specification.externalPeaceValue,
  })

  const passesAllInternalPillars =
    closedForm.allPauseStrictEquilibrium &&
    closedForm.allPauseViableForAll &&
    closedForm.externalityInternallyClosed &&
    sunsetBounded &&
    !simulation.substrateBreached &&
    !simulation.lockedIntoLocalBasin &&
    captureAudit.captureResistant

  return {
    label,
    allPauseStrictEquilibrium: closedForm.allPauseStrictEquilibrium,
    allPauseViableForAll: closedForm.allPauseViableForAll,
    externalityInternallyClosed: closedForm.externalityInternallyClosed,
    sunsetBounded,
    realOptionValuePreserved: simulation.realOptionValuePreserved,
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
 * anti-capture dispersion (used as the reference for paired ablation controls).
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
    externalPeaceValue: 100,
  }
}

/**
 * Runs the complete paired negative-control ablation suite:
 * 1. Full Four-Pillar + Anti-Capture Protocol (passes)
 * 2. Ablation 1: Drop Survival Floor -> cash-constrained agents forced to hack
 * 3. Ablation 2: Drop Escrow Gate -> preemption defection breaks all-pause equilibrium
 * 4. Ablation 3: Drop Externality Closure -> destructive hacking stays privately profitable
 * 5. Ablation 4: Drop Sunset Bound -> deliberation exceeds shift interval (Hayek stall)
 * 6. Ablation 5: Concentrate Gatekeeper -> single discretionary official captured by bribe
 * 7. Ablation 6: Concentrate Private Wealth -> oligarchic faction captures regulatory board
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
    evaluatePauseProtocol('ablation_drop_sunset_bound', {
      ...baseline,
      world: { ...baseline.world, deliberationRounds: 7 },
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
    }),
  ]
}
