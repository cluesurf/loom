/**
 * Cross-Society Ecology, Geopolitical Interactions, and Survival Thresholds.
 *
 * Strictly discrete, exact-integer formal engine (zero PRNG, zero floating-point
 * drift) studying what happens when a focal society (such as a Paused-Exploration
 * Deliberative Commonwealth, Regulated Welfare Capitalism, Spot Capitalism, or
 * State-Directed Developmental Hybrid) is surrounded by neighboring societies of
 * the same or different institutional architectures.
 *
 * Models six explicit cross-society transmission channels:
 * 1. Mobile Capital, Talent, and Tax-Base Flight (factor arbitrage)
 * 2. Trade Dumping and Shared-Commons Pollution Leakage (CBAM vs open import)
 * 3. Frontier Tech / Standard-Setting Preemption (network lock-in)
 * 4. Coercive / Military Compounding and Garrison-State Conversion
 * 5. Cross-Border Political Subversion and Foreign-Wealth Capture Bypass
 * 6. Coalition Tipping (Treaty Club critical mass k* out of N societies)
 *
 * Scope: Parameterized exact-integer institutional interaction model aligned with
 * Lean module `Loom.InterSocietyEcology` (Theorems 32-35). Does not substitute for
 * empirical econometric forecasts of specific historical states.
 */

import { CANONICAL_SOCIETAL_ARCHETYPES, type SocietalArchetype } from './design-space'
import { evaluateSocietalConfiguration } from './societal-evaluator'

export type BorderDefenseConfiguration = {
  /** Immobile land, spectrum, and physical extraction revenue floor (cannot flee across borders). */
  readonly immobileRevenueBase: boolean
  /** Border Carbon / Externality Adjustment Tariff (CBAM) equalizing unpriced foreign imports. */
  readonly borderAdjustmentTariff: boolean
  /** Strict foreign political-finance, beneficial-ownership, and lobbying firewall. */
  readonly foreignInfluenceFirewall: boolean
  /** Asymmetric citizen/territorial defense multiplier (Swiss-style deterrence without garrison dictatorship). */
  readonly asymmetricDefensePosture: boolean
  /** Open-protocol interoperability mandate limiting foreign proprietary standard lock-in. */
  readonly openStandardInteroperability: boolean
  /** Number of reciprocal Treaty Club members (including focal society) out of `totalNeighborhoodSocieties`. */
  readonly treatyCoalitionSize: number
  /** Total societies in the interacting geopolitical region (default 8). */
  readonly totalNeighborhoodSocieties: number
}

export const UNSHIELDED_LONE_BORDER: BorderDefenseConfiguration = {
  immobileRevenueBase: false,
  borderAdjustmentTariff: false,
  foreignInfluenceFirewall: false,
  asymmetricDefensePosture: false,
  openStandardInteroperability: false,
  treatyCoalitionSize: 1,
  totalNeighborhoodSocieties: 8,
}

export const SHIELDED_LONE_BORDER: BorderDefenseConfiguration = {
  immobileRevenueBase: true,
  borderAdjustmentTariff: true,
  foreignInfluenceFirewall: true,
  asymmetricDefensePosture: true,
  openStandardInteroperability: true,
  treatyCoalitionSize: 1,
  totalNeighborhoodSocieties: 8,
}

export interface SocietyBorderProfile {
  readonly identifier: string
  readonly title: string
  /** Private return offered to mobile capital / impatient frontier founders (0..100). */
  readonly mobileCapitalPull: number
  /** Domestic externality price / ecological fee levied per production unit (0..40). */
  readonly externalityPrice: number
  /** Unpriced physical pollution / spillover emitted into shared global commons per round (0..45). */
  readonly sharedCommonsEmission: number
  /** Speed of frontier standard-setting / deployment preemption (0..100). */
  readonly frontierSprintSpeed: number
  /** Coercive / industrial military mobilization power per round (0..100). */
  readonly offensiveMobilization: number
  /** Uncapped oligarchic or sovereign cross-border political-influence budget (0..100). */
  readonly crossBorderInfluenceExport: number
  /** Domestic oversight threshold against political capture (0..100). */
  readonly domesticOversightBarrier: number
  /** Base domestic defense endurance without turning into a garrison dictatorship (0..100). */
  readonly baselineDefenseCapacity: number
  /** Share of domestic survival floor funded from immobile local substrate vs mobile tax base (0..100). */
  readonly defaultImmobileFundingShare: number
}

export interface ChannelAssessment {
  readonly channel:
    | 'capital_flight'
    | 'trade_and_commons_leakage'
    | 'standard_preemption'
    | 'coercive_and_garrison_pressure'
    | 'foreign_capture_subversion'
    | 'shared_global_commons'
  readonly label: string
  readonly pressureScore: number
  readonly defenseScore: number
  readonly netMargin: number
  readonly status: 'HOLDING' | 'STRAINED' | 'BREACHED'
  readonly mechanism: string
}

export type SurvivalVerdict =
  | 'SURVIVES_STABLE'
  | 'NICHE_SURVIVAL_UNDER_STRAIN'
  | 'ERODES_TO_MARKET_CONVERGENCE'
  | 'CONVERTS_TO_GARRISON_STATE'
  | 'CAPTURED_OR_ANNEXED'

export interface SurroundingEcologyReport {
  readonly focalIdentifier: string
  readonly focalTitle: string
  readonly surroundingIdentifier: string
  readonly surroundingTitle: string
  readonly borderConfiguration: BorderDefenseConfiguration
  readonly channels: readonly ChannelAssessment[]
  readonly survivingChannels: number
  readonly breachedChannels: number
  readonly survivalScore: number
  readonly verdict: SurvivalVerdict
  readonly minimumCoalitionForCommonsClosure: number
  readonly minimumCoalitionForFullSurvival: number
  readonly summary: string
}

export interface PairwiseInteractionCell {
  readonly focalIdentifier: string
  readonly focalTitle: string
  readonly neighborIdentifier: string
  readonly neighborTitle: string
  readonly unshieldedSurvivalScore: number
  readonly unshieldedVerdict: SurvivalVerdict
  readonly shieldedLoneSurvivalScore: number
  readonly shieldedLoneVerdict: SurvivalVerdict
  readonly treatyClubHalfSurvivalScore: number
  readonly treatyClubHalfVerdict: SurvivalVerdict
  readonly dominantThreatChannel: string
  readonly explanation: string
}

function clampInteger(value: number, minimum: number, maximum: number): number {
  return Math.max(minimum, Math.min(maximum, Math.trunc(value)))
}

/**
 * Derives exact integer cross-border profile directly from an archetype's
 * 7-axis institutional configuration (zero ad-hoc per-name overrides).
 */
export function deriveSocietyBorderProfile(
  archetype: SocietalArchetype,
): SocietyBorderProfile {
  const configuration = archetype.configuration
  const evaluation = evaluateSocietalConfiguration(configuration)

  // 1. Mobile capital pull: high when private exclusive + unpriced + unthrottled, low under Harberger/escrow/caps
  let mobileCapitalPull = 45
  if (configuration.ownership === 'private_exclusive') mobileCapitalPull += 30
  else if (configuration.ownership === 'public_sovereign') mobileCapitalPull += 10
  else if (configuration.ownership === 'harberger_partial') mobileCapitalPull -= 25
  else if (configuration.ownership === 'common_stewardship') mobileCapitalPull -= 20
  else if (configuration.ownership === 'cooperative_member') mobileCapitalPull -= 10
  else mobileCapitalPull -= 15

  if (configuration.tempo === 'unthrottled_preemption') mobileCapitalPull += 20
  else if (configuration.tempo === 'unilateral_delay_only') mobileCapitalPull += 8
  else if (configuration.tempo === 'option_value_escrow' || configuration.tempo === 'assurance_threshold_gate') {
    mobileCapitalPull -= 14
  } else {
    mobileCapitalPull -= 10
  }

  if (configuration.externality === 'unpriced_externalities') mobileCapitalPull += 12
  else if (configuration.externality === 'pigouvian_internalization') mobileCapitalPull -= 8
  else if (configuration.externality === 'hard_ecological_cap') mobileCapitalPull -= 12

  // 2. Domestic externality price (0..40) and shared commons emission (5..45)
  let externalityPrice = 0
  let sharedCommonsEmission = 40
  if (configuration.externality === 'unpriced_externalities') {
    externalityPrice = 0
    sharedCommonsEmission = 42
  } else if (configuration.externality === 'pigouvian_internalization') {
    externalityPrice = 34
    sharedCommonsEmission = 10
  } else if (configuration.externality === 'hard_ecological_cap') {
    if (configuration.information === 'hierarchical_report') {
      // Censored upward reporting allows significant off-ledger industrial emissions
      externalityPrice = 14
      sharedCommonsEmission = 36
    } else {
      externalityPrice = 38
      sharedCommonsEmission = 6
    }
  } else {
    // shared_stock_equity
    externalityPrice = 24
    sharedCommonsEmission = 16
  }

  // 3. Frontier sprint speed (standard-setting / race preemption pressure on neighbors)
  let frontierSprintSpeed = 40
  if (configuration.allocation === 'decentralized_market') frontierSprintSpeed += 28
  else if (configuration.allocation === 'central_command') frontierSprintSpeed += 12
  else if (configuration.allocation === 'protocol_escrow') frontierSprintSpeed += 8
  else frontierSprintSpeed -= 10

  if (configuration.tempo === 'unthrottled_preemption') frontierSprintSpeed += 26
  else if (configuration.tempo === 'unilateral_delay_only') frontierSprintSpeed += 12
  else if (
    configuration.tempo === 'synchronized_deliberation_window' &&
    configuration.governance === 'coercive_monopoly'
  ) {
    // State-directed mobilization sprints on strategic state targets
    frontierSprintSpeed += 22
  } else {
    frontierSprintSpeed -= 14
  }

  // 4. Offensive mobilization capacity (military / geopolitical coercion capability)
  let offensiveMobilization = 25
  if (configuration.governance === 'coercive_monopoly') offensiveMobilization += 52
  else if (configuration.governance === 'constitutional_veto_sunset') offensiveMobilization += 24
  else if (configuration.governance === 'polycentric_graduated') offensiveMobilization += 12
  else offensiveMobilization += 4

  if (configuration.allocation === 'decentralized_market') offensiveMobilization += 18
  else if (configuration.allocation === 'central_command') offensiveMobilization += 16
  else if (configuration.allocation === 'gift_reciprocity') offensiveMobilization -= 18

  if (configuration.ownership === 'public_sovereign') offensiveMobilization += 10
  else if (configuration.ownership === 'private_exclusive') offensiveMobilization += 8

  // 5. Cross-border political influence export (uncapped oligarchs or sovereign funds)
  let crossBorderInfluenceExport = 15
  if (configuration.ownership === 'private_exclusive') crossBorderInfluenceExport += 55
  else if (configuration.ownership === 'public_sovereign') crossBorderInfluenceExport += 50
  else if (configuration.ownership === 'cooperative_member') crossBorderInfluenceExport += 8
  else if (configuration.ownership === 'harberger_partial') crossBorderInfluenceExport += 5

  if (configuration.information === 'hierarchical_report') crossBorderInfluenceExport += 18
  else if (configuration.information === 'price_only_compressed') crossBorderInfluenceExport += 12

  // 6. Domestic oversight barrier against capture (from antiCaptureResilience)
  const domesticOversightBarrier = clampInteger(evaluation.outcomes.antiCaptureResilience, 10, 98)

  // 7. Baseline defense capacity
  let baselineDefenseCapacity = 30
  if (configuration.governance === 'coercive_monopoly') baselineDefenseCapacity = 88
  else if (configuration.governance === 'constitutional_veto_sunset') baselineDefenseCapacity = 54
  else if (configuration.governance === 'polycentric_graduated') baselineDefenseCapacity = 44
  else baselineDefenseCapacity = 24

  // 8. Default immobile funding share (Harberger & sovereign land hold stronger immobile base than pure income tax)
  let defaultImmobileFundingShare = 38
  if (configuration.ownership === 'harberger_partial') defaultImmobileFundingShare = 52
  else if (configuration.ownership === 'public_sovereign') defaultImmobileFundingShare = 60
  else if (configuration.ownership === 'common_stewardship') defaultImmobileFundingShare = 55
  else if (configuration.ownership === 'private_exclusive') defaultImmobileFundingShare = 30

  return {
    identifier: archetype.identifier,
    title: archetype.title,
    mobileCapitalPull: clampInteger(mobileCapitalPull, 5, 100),
    externalityPrice: clampInteger(externalityPrice, 0, 40),
    sharedCommonsEmission: clampInteger(sharedCommonsEmission, 5, 45),
    frontierSprintSpeed: clampInteger(frontierSprintSpeed, 5, 100),
    offensiveMobilization: clampInteger(offensiveMobilization, 5, 100),
    crossBorderInfluenceExport: clampInteger(crossBorderInfluenceExport, 5, 100),
    domesticOversightBarrier,
    baselineDefenseCapacity,
    defaultImmobileFundingShare,
  }
}

/**
 * Evaluates all 6 cross-society interaction channels when `focalArchetype` sits inside
 * a region of `totalNeighborhoodSocieties` societies where `totalNeighborhoodSocieties - treatyCoalitionSize`
 * neighbors run `surroundingArchetype`.
 */
export function evaluateSurroundingEcology(
  focalArchetype: SocietalArchetype,
  surroundingArchetype: SocietalArchetype,
  borderConfiguration: BorderDefenseConfiguration = UNSHIELDED_LONE_BORDER,
): SurroundingEcologyReport {
  const total = Math.max(2, Math.trunc(borderConfiguration.totalNeighborhoodSocieties))
  const coalition = clampInteger(borderConfiguration.treatyCoalitionSize, 1, total)
  const rivalCount = total - coalition

  const focal = deriveSocietyBorderProfile(focalArchetype)
  const rival = deriveSocietyBorderProfile(surroundingArchetype)

  // Channel 1: Mobile capital, talent, and tax-base flight
  const rawArbitrageGap = Math.max(0, rival.mobileCapitalPull - focal.mobileCapitalPull)
  const capitalFlightPressure =
    rivalCount === 0
      ? 0
      : clampInteger(Math.floor((rawArbitrageGap * (rivalCount + 2)) / total) + (rawArbitrageGap > 0 ? 12 : 0), 0, 100)
  const immobileDefense = borderConfiguration.immobileRevenueBase
    ? 68
    : Math.floor(focal.defaultImmobileFundingShare / 2)
  const coalitionCapitalDefense = Math.floor((coalition * 36) / total)
  const capitalDefense = clampInteger(immobileDefense + coalitionCapitalDefense, 0, 100)
  const capitalMargin = capitalDefense - capitalFlightPressure

  // Channel 2: Trade dumping and domestic price undercutting
  const feeGap = Math.max(0, focal.externalityPrice - rival.externalityPrice)
  const tradeDumpingPressure =
    rivalCount === 0 ? 0 : clampInteger(feeGap * 2 + Math.floor((rivalCount * 16) / total), 0, 100)
  const cbamDefense = borderConfiguration.borderAdjustmentTariff ? feeGap * 2 + 12 : 0
  const coalitionTradeDefense = Math.floor((coalition * 40) / total)
  const tradeDefense = clampInteger(12 + cbamDefense + coalitionTradeDefense, 0, 100)
  const tradeMargin = tradeDefense - tradeDumpingPressure

  // Channel 3: Frontier standard-setting and network lock-in preemption
  const sprintGap = Math.max(0, rival.frontierSprintSpeed - focal.frontierSprintSpeed)
  const standardPressure =
    rivalCount === 0 ? 0 : clampInteger(sprintGap + Math.floor((rivalCount * 28) / total), 0, 100)
  const interopDefense = borderConfiguration.openStandardInteroperability ? 32 : 8
  const coalitionStandardDefense = Math.floor((coalition * 56) / total)
  const standardDefense = clampInteger(interopDefense + coalitionStandardDefense, 0, 100)
  const standardMargin = standardDefense - standardPressure

  // Channel 4: Coercive / military compounding and garrison-state conversion
  const coercivePressure =
    rivalCount === 0
      ? 0
      : clampInteger(
          Math.floor((rival.offensiveMobilization * (rivalCount + 3)) / (total + 1)),
          0,
          100,
        )
  const asymmetricBonus = borderConfiguration.asymmetricDefensePosture ? 30 : 0
  const coalitionShield = (coalition - 1) * 14
  const coerciveDefense = clampInteger(
    focal.baselineDefenseCapacity + asymmetricBonus + coalitionShield,
    0,
    100,
  )
  const coerciveMargin = coerciveDefense - coercivePressure

  // Channel 5: Foreign oligarchic or sovereign political subversion
  // Note: Domestic oversight barrier alone does NOT stop uncapped foreign dark money/media without a firewall.
  const subversionPressure =
    rivalCount === 0
      ? 0
      : clampInteger(
          Math.floor((rival.crossBorderInfluenceExport * (rivalCount + 2)) / total),
          0,
          100,
        )
  const firewallBonus = borderConfiguration.foreignInfluenceFirewall ? 58 : 0
  const domesticPartialResistance = Math.floor(focal.domesticOversightBarrier / 3)
  const subversionDefense = clampInteger(
    domesticPartialResistance + firewallBonus + (coalition - 1) * 5,
    0,
    100,
  )
  const subversionMargin = subversionDefense - subversionPressure

  // Channel 6: Shared global physical commons (atmosphere, oceans, climate)
  // Even a perfectly shielded LONE society cannot stop N-1 dirty neighbors from breaching global regeneration!
  const sharedRegenerationBudget = 110
  const totalRegionalEmission =
    coalition * focal.sharedCommonsEmission + rivalCount * rival.sharedCommonsEmission
  const commonsPressure = clampInteger(Math.floor((totalRegionalEmission * 100) / 320), 0, 100)
  const commonsDefense = clampInteger(Math.floor((sharedRegenerationBudget * 100) / 320), 0, 100)
  const commonsMargin = sharedRegenerationBudget - totalRegionalEmission

  function classify(margin: number): 'HOLDING' | 'STRAINED' | 'BREACHED' {
    if (margin >= 6) return 'HOLDING'
    if (margin >= -10) return 'STRAINED'
    return 'BREACHED'
  }

  const channels: ChannelAssessment[] = [
    {
      channel: 'capital_flight',
      label: 'Mobile Capital & Talent Flight',
      pressureScore: capitalFlightPressure,
      defenseScore: capitalDefense,
      netMargin: capitalMargin,
      status: classify(capitalMargin),
      mechanism:
        capitalMargin < 0
          ? `Rival private-return arbitrage (${rival.mobileCapitalPull} vs ${focal.mobileCapitalPull}) drains mobile tax base and starves the domestic survival floor.`
          : `Immobile land/spectrum funding plus coalition scale keeps the survival floor solvent even if mobile capital exits.`,
    },
    {
      channel: 'trade_and_commons_leakage',
      label: 'Trade Dumping & Price Undercutting',
      pressureScore: tradeDumpingPressure,
      defenseScore: tradeDefense,
      netMargin: tradeMargin,
      status: classify(tradeMargin),
      mechanism:
        tradeMargin < 0
          ? `Unpriced foreign imports (externality fee ${rival.externalityPrice} vs ${focal.externalityPrice}) undercut domestic producers who internalize ecological costs.`
          : `Border Externality Adjustment Tariff (CBAM) and coalition market scale neutralize unpriced import dumping.`,
    },
    {
      channel: 'standard_preemption',
      label: 'Frontier Standard & Tech Lock-In',
      pressureScore: standardPressure,
      defenseScore: standardDefense,
      netMargin: standardMargin,
      status: classify(standardMargin),
      mechanism:
        standardMargin < 0
          ? `Faster-sprinting neighbors (${rival.frontierSprintSpeed} vs ${focal.frontierSprintSpeed}) lock in global tech and supply-chain standards during domestic survey windows.`
          : `Open-protocol interoperability mandates and treaty-club market mass prevent unilateral foreign standard lock-in.`,
    },
    {
      channel: 'coercive_and_garrison_pressure',
      label: 'Military Compounding & Garrison Trap',
      pressureScore: coercivePressure,
      defenseScore: coerciveDefense,
      netMargin: coerciveMargin,
      status: classify(coerciveMargin),
      mechanism:
        coerciveMargin < 0
          ? `Surrounding offensive mobilization (${rival.offensiveMobilization}) outstrips peaceful baseline defense (${focal.baselineDefenseCapacity}), forcing either annexation or garrison-state conversion.`
          : `Asymmetric territorial defense and coalition deterrence neutralize external coercion without domestic dictatorship.`,
    },
    {
      channel: 'foreign_capture_subversion',
      label: 'Foreign Wealth & Political Subversion',
      pressureScore: subversionPressure,
      defenseScore: subversionDefense,
      netMargin: subversionMargin,
      status: classify(subversionMargin),
      mechanism:
        subversionMargin < 0
          ? `Uncapped foreign oligarchs or sovereign funds (export power ${rival.crossBorderInfluenceExport}) bypass domestic wealth caps through cross-border media, shells, and political spending.`
          : `Beneficial-ownership transparency and a strict foreign-lobbying firewall block cross-border capture without domestic censorship.`,
    },
    {
      channel: 'shared_global_commons',
      label: 'Global Physical Commons Ceiling',
      pressureScore: commonsPressure,
      defenseScore: commonsDefense,
      netMargin: commonsMargin,
      status: commonsMargin >= 0 ? 'HOLDING' : commonsMargin >= -35 ? 'STRAINED' : 'BREACHED',
      mechanism:
        commonsMargin < 0
          ? `Even with domestic shields active, ${rivalCount} high-emission neighbors emit ${rivalCount * rival.sharedCommonsEmission} units (total ${totalRegionalEmission} > ceiling ${sharedRegenerationBudget}), degrading the shared climate and biosphere.`
          : `Regional emissions (${totalRegionalEmission}) stay inside the shared ecological regeneration ceiling (${sharedRegenerationBudget}).`,
    },
  ]

  const survivingChannels = channels.filter((item) => item.status === 'HOLDING').length
  const breachedChannels = channels.filter((item) => item.status === 'BREACHED').length

  // Exact integer survival score (0..100)
  let rawScore = 100
  for (const item of channels) {
    if (item.status === 'BREACHED') rawScore -= 18
    else if (item.status === 'STRAINED') rawScore -= 8
  }
  const survivalScore = clampInteger(rawScore, 0, 100)

  // Compute exact minimum coalition sizes by exact discrete sweep k = 1..total
  let minimumCoalitionForCommonsClosure = total + 1
  let minimumCoalitionForFullSurvival = total + 1
  for (let k = 1; k <= total; k += 1) {
    const regionalEmissionAtK =
      k * focal.sharedCommonsEmission + (total - k) * rival.sharedCommonsEmission
    if (
      minimumCoalitionForCommonsClosure > total &&
      regionalEmissionAtK <= sharedRegenerationBudget
    ) {
      minimumCoalitionForCommonsClosure = k
    }
    if (minimumCoalitionForFullSurvival > total) {
      const kRivals = total - k
      const kCapGap = Math.max(0, rival.mobileCapitalPull - focal.mobileCapitalPull)
      const kCapPress =
        kRivals === 0
          ? 0
          : clampInteger(Math.floor((kCapGap * (kRivals + 2)) / total) + (kCapGap > 0 ? 12 : 0), 0, 100)
      const kCapDef = clampInteger(immobileDefense + Math.floor((k * 36) / total), 0, 100)

      const kTradePress =
        kRivals === 0 ? 0 : clampInteger(feeGap * 2 + Math.floor((kRivals * 16) / total), 0, 100)
      const kTradeDef = clampInteger(12 + cbamDefense + Math.floor((k * 40) / total), 0, 100)

      const kStdPress =
        kRivals === 0 ? 0 : clampInteger(sprintGap + Math.floor((kRivals * 28) / total), 0, 100)
      const kStdDef = clampInteger(interopDefense + Math.floor((k * 56) / total), 0, 100)

      const kCoercPress =
        kRivals === 0
          ? 0
          : clampInteger(
              Math.floor((rival.offensiveMobilization * (kRivals + 3)) / (total + 1)),
              0,
              100,
            )
      const kCoercDef = clampInteger(
        focal.baselineDefenseCapacity + asymmetricBonus + (k - 1) * 14,
        0,
        100,
      )

      const kSubvPress =
        kRivals === 0
          ? 0
          : clampInteger(
              Math.floor((rival.crossBorderInfluenceExport * (kRivals + 2)) / total),
              0,
              100,
            )
      const kSubvDef = clampInteger(
        domesticPartialResistance + firewallBonus + (k - 1) * 5,
        0,
        100,
      )

      const allSixHold =
        kCapDef - kCapPress >= 6 &&
        kTradeDef - kTradePress >= 6 &&
        kStdDef - kStdPress >= 6 &&
        kCoercDef - kCoercPress >= 6 &&
        kSubvDef - kSubvPress >= 6 &&
        regionalEmissionAtK <= sharedRegenerationBudget
      if (allSixHold) {
        minimumCoalitionForFullSurvival = k
      }
    }
  }

  let verdict: SurvivalVerdict = 'SURVIVES_STABLE'
  if (breachedChannels === 0 && survivalScore >= 84) {
    verdict = 'SURVIVES_STABLE'
  } else if (breachedChannels <= 1 && survivalScore >= 64) {
    verdict = 'NICHE_SURVIVAL_UNDER_STRAIN'
  } else if (coerciveMargin < -10 && rival.offensiveMobilization >= 70) {
    verdict = 'CONVERTS_TO_GARRISON_STATE'
  } else if (subversionMargin < -10 && capitalMargin < -10) {
    verdict = 'ERODES_TO_MARKET_CONVERGENCE'
  } else if (breachedChannels >= 3) {
    verdict = 'CAPTURED_OR_ANNEXED'
  } else {
    verdict = 'ERODES_TO_MARKET_CONVERGENCE'
  }

  const summary =
    `${focal.title} (${coalition}/${total} coalition) surrounded by ${rivalCount} ${rival.title} neighbors: ` +
    `${verdict} (score=${survivalScore}/100, holding=${survivingChannels}/6, breached=${breachedChannels}/6). ` +
    `Critical mass: k>=${minimumCoalitionForCommonsClosure}/${total} for global commons, ` +
    `k>=${minimumCoalitionForFullSurvival}/${total} for full 6-channel stability under current shields.`

  return {
    focalIdentifier: focal.identifier,
    focalTitle: focal.title,
    surroundingIdentifier: rival.identifier,
    surroundingTitle: rival.title,
    borderConfiguration: {
      ...borderConfiguration,
      treatyCoalitionSize: coalition,
      totalNeighborhoodSocieties: total,
    },
    channels,
    survivingChannels,
    breachedChannels,
    survivalScore,
    verdict,
    minimumCoalitionForCommonsClosure,
    minimumCoalitionForFullSurvival,
    summary,
  }
}

/**
 * Evaluates a focused pairwise relationship matrix across flagship societal families
 * so readers can inspect every asymmetric pairing (e.g. Paused Commonwealth surrounded
 * by Spot Capitalism vs State-Directed Developmental vs Regulated Welfare, and vice versa).
 */
export function evaluateFlagshipInterSocietyMatrix(): readonly PairwiseInteractionCell[] {
  const flagshipIdentifiers = [
    'paused-exploration-commonwealth',
    'spot-competitive-capitalism',
    'financialized-rentier-capitalism',
    'regulated-social-democracy',
    'state-directed-developmental-hybrid',
    'ostrom-polycentric-commons',
  ] as const

  const archetypes = flagshipIdentifiers.map((identifier) => {
    const found = CANONICAL_SOCIETAL_ARCHETYPES.find((entry) => entry.identifier === identifier)
    if (!found) {
      throw new Error(`Missing flagship archetype: ${identifier}`)
    }
    return found
  })

  const cells: PairwiseInteractionCell[] = []
  for (const focal of archetypes) {
    for (const neighbor of archetypes) {
      if (focal.identifier === neighbor.identifier) continue
      const unshielded = evaluateSurroundingEcology(focal, neighbor, UNSHIELDED_LONE_BORDER)
      const shieldedLone = evaluateSurroundingEcology(focal, neighbor, SHIELDED_LONE_BORDER)
      const treatyHalf = evaluateSurroundingEcology(focal, neighbor, {
        ...SHIELDED_LONE_BORDER,
        treatyCoalitionSize: 5,
        totalNeighborhoodSocieties: 8,
      })

      const worstChannel = [...unshielded.channels].sort((a, b) => a.netMargin - b.netMargin)[0]!
      cells.push({
        focalIdentifier: focal.identifier,
        focalTitle: focal.title,
        neighborIdentifier: neighbor.identifier,
        neighborTitle: neighbor.title,
        unshieldedSurvivalScore: unshielded.survivalScore,
        unshieldedVerdict: unshielded.verdict,
        shieldedLoneSurvivalScore: shieldedLone.survivalScore,
        shieldedLoneVerdict: shieldedLone.verdict,
        treatyClubHalfSurvivalScore: treatyHalf.survivalScore,
        treatyClubHalfVerdict: treatyHalf.verdict,
        dominantThreatChannel: worstChannel.label,
        explanation: worstChannel.mechanism,
      })
    }
  }
  return cells
}
