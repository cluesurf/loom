/**
 * Distributed and Decentralized Topologies vs. Centralized Sovereign Nodes,
 * Population Scale Phase Transitions (50 -> 500,000,000), and Multi-Society
 * Neighbor Interaction Simulator.
 *
 * Strictly discrete exact-integer arithmetic, zero Math.random().
 * Algebraic bounds mirror `Loom.ScaleAndNeighbors` (exact Handshaking Lemma
 * threshold `population > attentionCap + 1`, bounded costly border shields).
 * Note: topology rubric scores (`coordinationScore`) are bounded display indices
 * in `[5, 100]` illustrating scale/compression friction rather than empirical
 * measurements of state viability.
 */

export type CoordinationTopologyIdentifier =
  | 'direct-horizontal-assembly'
  | 'polycentric-ostrom-federation'
  | 'decentralized-price-market'
  | 'cryptographic-protocol-escrow'
  | 'federated-guild-cooperatives'
  | 'sortition-liquid-federation'
  | 'centralized-sovereign-state'
  | 'two-speed-federated-commonwealth'

export interface TopologySpecification {
  readonly identifier: CoordinationTopologyIdentifier
  readonly title: string
  readonly architectureClass: 'decentralized' | 'federated' | 'centralized' | 'hybrid'
  readonly perPersonLinkComplexity:
    | 'quadratic_all_to_all'
    | 'logarithmic_tiered'
    | 'constant_price'
    | 'star_hub'
  readonly maxFlatAttentionPopulation: number
  readonly sybilResistant: boolean
  readonly plutocracyCapped: boolean
  readonly physicalEnforcementAvailable: boolean
  readonly crisisActivationSteps: number
  readonly singlePointBlastRadiusFractionPercent: number
  readonly structuralPros: readonly string[]
  readonly structuralCons: readonly string[]
}

export const COORDINATION_TOPOLOGIES: readonly TopologySpecification[] = [
  {
    identifier: 'direct-horizontal-assembly',
    title: 'Direct Horizontal Assembly',
    architectureClass: 'decentralized',
    perPersonLinkComplexity: 'quadratic_all_to_all',
    maxFlatAttentionPopulation: 150,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: false,
    crisisActivationSteps: 5,
    singlePointBlastRadiusFractionPercent: 10,
    structuralPros: [
      'Zero intermediaries and direct face-to-face voice equality.',
      'Strong mutual trust and informal accountability at village scale.',
    ],
    structuralCons: [
      'Direct ties per person equal N - 1 and total tie endpoints equal N*(N - 1), exceeding human attention cap D once N > D + 1.',
      'Cannot coordinate continental infrastructure or rapid defense without delegating tiers.',
    ],
  },
  {
    identifier: 'polycentric-ostrom-federation',
    title: 'Polycentric Ostrom Federation',
    architectureClass: 'federated',
    perPersonLinkComplexity: 'logarithmic_tiered',
    maxFlatAttentionPopulation: 500000000,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 4,
    singlePointBlastRadiusFractionPercent: 5,
    structuralPros: [
      'Matches governance tiers to physical watershed and commons boundaries with O(log N) scaling.',
      'Isolates local leadership failures to small blast radius without collapsing the federation.',
    ],
    structuralCons: [
      'Multi-tier ratification lags sudden continental shocks compared to single-center decree.',
      'Cross-basin spillovers (global atmosphere, pandemics) require binding upper-tier compacts.',
    ],
  },
  {
    identifier: 'decentralized-price-market',
    title: 'Decentralized Price Market',
    architectureClass: 'decentralized',
    perPersonLinkComplexity: 'constant_price',
    maxFlatAttentionPopulation: 500000000,
    sybilResistant: true,
    plutocracyCapped: false,
    physicalEnforcementAvailable: false,
    crisisActivationSteps: 1,
    singlePointBlastRadiusFractionPercent: 15,
    structuralPros: [
      'Scales to hundreds of millions of strangers with O(1) local price signals and no central planner.',
      'Fast local adaptation to reversible supply and demand shifts.',
    ],
    structuralCons: [
      'Unthrottled wealth concentration silently re-centralizes power into oligarchic hubs.',
      'Cannot enforce system-wide pauses, ecological caps, or border defense on its own.',
    ],
  },
  {
    identifier: 'cryptographic-protocol-escrow',
    title: 'Cryptographic Protocol and Escrow Mesh',
    architectureClass: 'decentralized',
    perPersonLinkComplexity: 'constant_price',
    maxFlatAttentionPopulation: 500000000,
    sybilResistant: false,
    plutocracyCapped: false,
    physicalEnforcementAvailable: false,
    crisisActivationSteps: 2,
    singlePointBlastRadiusFractionPercent: 25,
    structuralPros: [
      'Zero discretionary human gatekeepers inside deterministic settlement rules (cuts official bribery).',
      'Global permissionless auditability across non-trusting counterparties.',
    ],
    structuralCons: [
      'Oracle and last-mile physical enforcement wall: code alone cannot stop kinetic or off-ledger defection.',
      'Vulnerable to Sybil attacks without personhood proofs and whale takeover under stake-weighted voting.',
      'Rigid code rules can freeze dangerously during unforeseen physical crises.',
    ],
  },
  {
    identifier: 'federated-guild-cooperatives',
    title: 'Federated Guild and Cooperative Network',
    architectureClass: 'federated',
    perPersonLinkComplexity: 'logarithmic_tiered',
    maxFlatAttentionPopulation: 500000000,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 4,
    singlePointBlastRadiusFractionPercent: 8,
    structuralPros: [
      'Disperses productive ownership across worker-members and preserves craft quality standards.',
      'Cross-cooperative solidarity buffers absorb local shocks without mass layoffs.',
    ],
    structuralCons: [
      'Prone to insider gatekeeping blocking outside entrants unless bound by open entry and sunsets.',
      'Struggles to fund non-commercial continental defense and mega-infrastructure alone.',
    ],
  },
  {
    identifier: 'sortition-liquid-federation',
    title: 'Sortition and Rotating-Jury Federation',
    architectureClass: 'federated',
    perPersonLinkComplexity: 'logarithmic_tiered',
    maxFlatAttentionPopulation: 500000000,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 4,
    singlePointBlastRadiusFractionPercent: 10,
    structuralPros: [
      'Scales to nations via rotating random assemblies that remove permanent career-politician offices.',
      'Represents everyday populations more accurately than donor-funded election cycles.',
    ],
    structuralCons: [
      'Slow on high-frequency operational trade-offs and exposed to expert agenda-setting without open adversarial briefs.',
      'Pure liquid proxy delegation can re-centralize into celebrity super-delegates.',
    ],
  },
  {
    identifier: 'centralized-sovereign-state',
    title: 'Centralized Sovereign Nation-State',
    architectureClass: 'centralized',
    perPersonLinkComplexity: 'star_hub',
    maxFlatAttentionPopulation: 500000000,
    sybilResistant: true,
    plutocracyCapped: false,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 1,
    singlePointBlastRadiusFractionPercent: 100,
    structuralPros: [
      '1-step unified mobilization for defense, disaster response, pandemics, and continental infrastructure.',
      'Provides physical last-mile enforcement and a single legible counterparty for cross-border treaties.',
    ],
    structuralCons: [
      '100% single-point leadership blast radius when the center is captured or incompetent.',
      'Severe central-to-local information compression and single-hub bribery target concentration.',
    ],
  },
  {
    identifier: 'two-speed-federated-commonwealth',
    title: 'Two-Speed Federated Commonwealth',
    architectureClass: 'hybrid',
    perPersonLinkComplexity: 'logarithmic_tiered',
    maxFlatAttentionPopulation: 500000000,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 2,
    singlePointBlastRadiusFractionPercent: 12,
    structuralPros: [
      'Combines local polycentric autonomy and fast markets with protocol-triggered continental emergency compacts.',
      'Bounds single-node blast radius while keeping physical enforcement and treaty-level border deterrence.',
    ],
    structuralCons: [
      'Highest institutional design complexity: requires continuous public audit of tier boundaries and sunset triggers.',
      'Still faces negotiation friction when federating across culturally distinct regions.',
    ],
  },
] as const

export const POPULATION_SCALES = [
  { label: 'Band / Village', population: 50 },
  { label: 'Town / Commons', population: 500 },
  { label: 'City / Metro', population: 50_000 },
  { label: 'Region / Province', population: 5_000_000 },
  { label: 'Continent / Nation', population: 500_000_000 },
] as const

export interface ScaleViabilityCell {
  readonly topologyIdentifier: CoordinationTopologyIdentifier
  readonly topologyTitle: string
  readonly scaleLabel: string
  readonly population: number
  readonly tiersRequired: number
  readonly perPersonLoad: number
  readonly viableAtScale: boolean
  /** Parameterized local-information and coordination fidelity rubric index in [5, 100]. */
  readonly coordinationScore: number
  readonly failureReasons: readonly string[]
}

/**
 * Computes exact integer ceil(log_b(n)) with explicit domain checking.
 */
export function integerLogCeil(value: number, base: number): number {
  if (!Number.isInteger(value) || value < 1 || !Number.isInteger(base) || base < 2) {
    throw new Error(`OUT_OF_DOMAIN: integerLogCeil(${value}, ${base})`)
  }
  let power = 1
  let exponent = 0
  while (power < value) {
    power *= base
    exponent += 1
  }
  return Math.max(1, exponent)
}

/**
 * Evaluates a coordination topology at population `N` under exact Handshaking Lemma
 * human attention cap `attentionCap = 150` (`N > attentionCap + 1` breaks flat assembly).
 */
export function evaluateTopologyAtScale(
  topology: TopologySpecification,
  scaleLabel: string,
  population: number,
  attentionCap = 150,
): ScaleViabilityCell {
  if (!Number.isSafeInteger(population) || population < 2) {
    throw new Error(`OUT_OF_DOMAIN: population must be an integer >= 2 (received ${population})`)
  }
  const localBranching = 20
  let tiersRequired = 1
  let perPersonLoad = 1
  let viableAtScale = true
  const failureReasons: string[] = []

  if (topology.perPersonLinkComplexity === 'quadratic_all_to_all') {
    tiersRequired = 1
    perPersonLoad = population - 1
    // Exact Handshaking Lemma threshold: per-person ties (N - 1) > attentionCap iff N > attentionCap + 1
    if (population > attentionCap + 1) {
      viableAtScale = false
      failureReasons.push('flat_ties_exceed_human_attention_cap')
    }
  } else if (topology.perPersonLinkComplexity === 'logarithmic_tiered') {
    tiersRequired = integerLogCeil(population, localBranching)
    perPersonLoad = Math.min(population - 1, tiersRequired * localBranching)
    if (population > topology.maxFlatAttentionPopulation) {
      viableAtScale = false
      failureReasons.push('exceeds_modeled_network_envelope')
    }
  } else if (topology.perPersonLinkComplexity === 'constant_price') {
    tiersRequired = 1
    perPersonLoad = Math.min(population - 1, 12)
  } else {
    tiersRequired = integerLogCeil(population, localBranching)
    perPersonLoad = Math.min(population - 1, 10)
  }

  let coordinationScore = viableAtScale ? 85 : 10
  if (viableAtScale) {
    if (topology.perPersonLinkComplexity === 'star_hub' && tiersRequired >= 4) {
      coordinationScore -= (tiersRequired - 2) * 14
    }
    if (topology.perPersonLinkComplexity === 'logarithmic_tiered' && tiersRequired >= 5) {
      coordinationScore -= (tiersRequired - 4) * 6
    }
    if (!topology.physicalEnforcementAvailable && population >= 50_000) {
      coordinationScore -= 20
      failureReasons.push('no_physical_last_mile_enforcement_at_anonymous_scale')
    }
    if (!topology.sybilResistant && population >= 500) {
      coordinationScore -= 18
      failureReasons.push('sybil_identity_vulnerability_beyond_face_to_face_scale')
    }
    if (!topology.plutocracyCapped && population >= 50_000) {
      coordinationScore -= 14
      failureReasons.push('unbounded_wealth_or_stake_concentration_risk')
    }
  }
  if (coordinationScore < 5) coordinationScore = 5
  if (coordinationScore > 100) coordinationScore = 100

  return {
    topologyIdentifier: topology.identifier,
    topologyTitle: topology.title,
    scaleLabel,
    population,
    tiersRequired,
    perPersonLoad,
    viableAtScale,
    coordinationScore,
    failureReasons,
  }
}

export interface NeighborBorderScenario {
  readonly label: string
  readonly peacefulMapValue: number
  readonly defensiveMobilizeValue: number
  readonly neighborRaidGain: number
  readonly crossBorderSpilloverDamage: number
  readonly borderAdjustmentShield: number
  readonly shieldCost: number
}

export interface NeighborBorderOutcome {
  readonly label: string
  readonly residualDrain: number
  readonly societyAPausePayoff: number
  readonly societyADefensivePayoff: number
  readonly neighborRaidAdvantage: number
  readonly pauseSurvivesBorderContact: boolean
  readonly mutualPauseStable: boolean
}

/**
 * Exact integer mirror of `Loom.ScaleAndNeighbors.inter_society_asymmetric_interaction_equilibrium`
 * with capped drain neutralization and explicit `shieldCost`.
 */
export function evaluateNeighborInteraction(
  scenario: NeighborBorderScenario,
): NeighborBorderOutcome {
  const residualDrain = Math.max(
    0,
    scenario.neighborRaidGain +
      scenario.crossBorderSpilloverDamage -
      scenario.borderAdjustmentShield,
  )
  const societyAPausePayoff =
    scenario.peacefulMapValue - residualDrain - scenario.shieldCost
  const neighborRaidAdvantage =
    scenario.neighborRaidGain - scenario.borderAdjustmentShield
  const pauseSurvivesBorderContact =
    societyAPausePayoff > scenario.defensiveMobilizeValue
  const mutualPauseStable =
    neighborRaidAdvantage <= 0 &&
    residualDrain === 0 &&
    societyAPausePayoff > scenario.defensiveMobilizeValue

  return {
    label: scenario.label,
    residualDrain,
    societyAPausePayoff,
    societyADefensivePayoff: scenario.defensiveMobilizeValue,
    neighborRaidAdvantage,
    pauseSurvivesBorderContact,
    mutualPauseStable,
  }
}

export interface MultiSocietyRingResult {
  readonly regimeLabel: string
  readonly rounds: number
  readonly initialPausingCount: number
  readonly finalPausingCount: number
  readonly finalRacingCount: number
  readonly pausingSocietiesSurvived: boolean
}

/**
 * Deterministic 8-society border ring simulation with explicit per-member shield cost
 * and projected-payoff stability check (preventing R <-> P oscillation).
 */
export function simulateMultiSocietyBorderRing(options: {
  readonly regimeLabel: string
  readonly borderShieldPerTreatyMember: number
  readonly shieldCostPerTreatyMember: number
  readonly raidGain: number
  readonly spilloverDamage: number
  readonly peacefulMapValue: number
  readonly racingPayoff: number
  readonly rounds: number
}): MultiSocietyRingResult {
  let ring: ('P' | 'R')[] = ['P', 'P', 'P', 'P', 'R', 'R', 'R', 'R']
  const initialPausingCount = ring.filter((entry) => entry === 'P').length

  for (let round = 0; round < options.rounds; round += 1) {
    const nextRing: ('P' | 'R')[] = [...ring]
    const treatyMemberCount = ring.filter((entry) => entry === 'P').length
    const effectiveShield = treatyMemberCount * options.borderShieldPerTreatyMember

    for (let index = 0; index < ring.length; index += 1) {
      const left = ring[(index + ring.length - 1) % ring.length]!
      const right = ring[(index + 1) % ring.length]!
      const adjacentRacers = (left === 'R' ? 1 : 0) + (right === 'R' ? 1 : 0)
      const adjacentPausers = 2 - adjacentRacers

      if (ring[index] === 'P') {
        const netExternalDrain = Math.max(
          0,
          adjacentRacers * (options.raidGain + options.spilloverDamage) - effectiveShield,
        )
        const realizedPausePayoff =
          options.peacefulMapValue - netExternalDrain - options.shieldCostPerTreatyMember
        if (realizedPausePayoff < options.racingPayoff) {
          nextRing[index] = 'R'
        }
      } else {
        // A racing society joins the pausing club only if adjacent to a treaty member,
        // raiding is unprofitable, AND its projected net pause payoff (accounting for
        // shield cost and any remaining racing neighbor) strictly beats racing!
        const projectedShield = (treatyMemberCount + 1) * options.borderShieldPerTreatyMember
        const projectedDrain = Math.max(
          0,
          adjacentRacers * (options.raidGain + options.spilloverDamage) - projectedShield,
        )
        const projectedPausePayoff =
          options.peacefulMapValue - projectedDrain - options.shieldCostPerTreatyMember
        if (
          adjacentPausers >= 1 &&
          options.raidGain <= effectiveShield &&
          projectedPausePayoff > options.racingPayoff
        ) {
          nextRing[index] = 'P'
        }
      }
    }
    ring = nextRing
  }

  const finalPausingCount = ring.filter((entry) => entry === 'P').length
  return {
    regimeLabel: options.regimeLabel,
    rounds: options.rounds,
    initialPausingCount,
    finalPausingCount,
    finalRacingCount: ring.length - finalPausingCount,
    pausingSocietiesSurvived: finalPausingCount > 0,
  }
}
