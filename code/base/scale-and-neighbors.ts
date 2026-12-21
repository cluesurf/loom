/**
 * Distributed and Decentralized Topologies vs. Centralized Sovereign Nodes,
 * Population Scale Phase Transitions and Full Ranking (`2` -> `1,000,000,000,000`),
 * Geographic Isolation vs. Neighbor Contact, and Multi-Society Border Dynamics.
 *
 * Strictly discrete exact-integer arithmetic, zero Math.random().
 * Algebraic bounds mirror `Loom.ScaleAndNeighbors`:
 * - Exact Handshaking Lemma threshold `population > attentionCap + 1` (`152` at `D = 150`),
 * - Solitary ceiling (`N = 1`) vs. minimum reproductive/cooperative dyad (`N = 2`) and
 *   isolated foraging-band closure (`2 <= N <= D + 1`, `naturalDistanceShield >= raid + spillover`),
 * - Minimum Efficient Scale specialist staffing wall (`N < requiredSpecialists`),
 * - Macro-scale physical light-cone and tier-relay latency wall (`100B` to `1T`),
 * - Bounded costly border shields.
 *
 * Epistemic scope: Scale ranking scores (`coordinationScore` and `archetypeScaleScore`)
 * are parameterized L1/L2 comparative rubric indices in `[5, 100]` illustrating structural
 * feasibility, bandwidth, isolation, and latency trade-offs rather than empirical measurements.
 */

import { CANONICAL_SOCIETAL_ARCHETYPES, type SocietalArchetype } from './design-space'
import { evaluateAllCanonicalArchetypes } from './societal-evaluator'

export type CoordinationTopologyIdentifier =
  | 'dyadic-pair-covenant'
  | 'egalitarian-foraging-band'
  | 'direct-horizontal-assembly'
  | 'polycentric-ostrom-federation'
  | 'decentralized-price-market'
  | 'cryptographic-protocol-escrow'
  | 'federated-guild-cooperatives'
  | 'sortition-liquid-federation'
  | 'centralized-sovereign-state'
  | 'two-speed-federated-commonwealth'

export type BorderContactMode = 'isolated' | 'neighbor_contact'

export interface TopologySpecification {
  readonly identifier: CoordinationTopologyIdentifier
  readonly title: string
  readonly architectureClass: 'decentralized' | 'federated' | 'centralized' | 'hybrid'
  readonly perPersonLinkComplexity:
    | 'quadratic_all_to_all'
    | 'logarithmic_tiered'
    | 'constant_price'
    | 'star_hub'
  readonly minimumViablePopulation: number
  readonly maximumViablePopulation: number
  readonly maxFlatAttentionPopulation: number
  readonly requiresSynchronousGlobalConsensus: boolean
  readonly supportsAsynchronousHabitatAutonomy: boolean
  readonly reliesOnGeographicIsolation: boolean
  readonly sybilResistant: boolean
  readonly plutocracyCapped: boolean
  readonly physicalEnforcementAvailable: boolean
  readonly crisisActivationSteps: number
  readonly singlePointBlastRadiusFractionPercent: number
  readonly structuralPros: readonly string[]
  readonly structuralCons: readonly string[]
}

export const ONE_TRILLION = 1_000_000_000_000

export const COORDINATION_TOPOLOGIES: readonly TopologySpecification[] = [
  {
    identifier: 'dyadic-pair-covenant',
    title: 'Dyadic Pair / Household Covenant',
    architectureClass: 'decentralized',
    perPersonLinkComplexity: 'quadratic_all_to_all',
    minimumViablePopulation: 2,
    maximumViablePopulation: 12,
    maxFlatAttentionPopulation: 12,
    requiresSynchronousGlobalConsensus: false,
    supportsAsynchronousHabitatAutonomy: true,
    reliesOnGeographicIsolation: true,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: false,
    crisisActivationSteps: 1,
    singlePointBlastRadiusFractionPercent: 50,
    structuralPros: [
      'Minimum reproductive and cooperative society (starts at N = 2, man and woman): 1 direct tie, zero bureaucracy, instant mutual coordination.',
      'Full repeated-game transparency and deep mutual care eliminate principal-agent distortion.',
    ],
    structuralCons: [
      'Cannot scale beyond immediate household span (N > 12) or maintain specialized medical/industrial roles (N < M).',
      'Zero external defense against organized larger bands unless separated by geographic distance.',
    ],
  },
  {
    identifier: 'egalitarian-foraging-band',
    title: 'Isolated Hunter-Gatherer Band',
    architectureClass: 'decentralized',
    perPersonLinkComplexity: 'quadratic_all_to_all',
    minimumViablePopulation: 10,
    maximumViablePopulation: 151,
    maxFlatAttentionPopulation: 150,
    requiresSynchronousGlobalConsensus: false,
    supportsAsynchronousHabitatAutonomy: true,
    reliesOnGeographicIsolation: true,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: false,
    crisisActivationSteps: 2,
    singlePointBlastRadiusFractionPercent: 10,
    structuralPros: [
      'Zero Dunbar overload (N - 1 <= 150): reverse-dominance leveling, mutual-aid food sharing, and fission-fusion exit block both central bosses and wealth hoarding.',
      'Geographic distance closes the external border wall at zero military cost when bands stay separated.',
    ],
    structuralCons: [
      'Breaks once population crosses Dunbar cap (N > 151) or when sedentism, storable surplus, and dense rivals remove geographic isolation.',
      'Below minimum efficient scale for specialized medicine, scientific infrastructure, or complex industrial supply chains (N < M).',
    ],
  },
  {
    identifier: 'direct-horizontal-assembly',
    title: 'Direct Horizontal Assembly',
    architectureClass: 'decentralized',
    perPersonLinkComplexity: 'quadratic_all_to_all',
    minimumViablePopulation: 2,
    maximumViablePopulation: 151,
    maxFlatAttentionPopulation: 150,
    requiresSynchronousGlobalConsensus: false,
    supportsAsynchronousHabitatAutonomy: true,
    reliesOnGeographicIsolation: false,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: false,
    crisisActivationSteps: 5,
    singlePointBlastRadiusFractionPercent: 10,
    structuralPros: [
      'Zero intermediaries and direct face-to-face voice equality.',
      'Strong mutual trust and informal accountability at band and village scale.',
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
    minimumViablePopulation: 30,
    maximumViablePopulation: ONE_TRILLION,
    maxFlatAttentionPopulation: ONE_TRILLION,
    requiresSynchronousGlobalConsensus: false,
    supportsAsynchronousHabitatAutonomy: true,
    reliesOnGeographicIsolation: false,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 4,
    singlePointBlastRadiusFractionPercent: 5,
    structuralPros: [
      'Matches governance tiers to physical watershed, planetary, or orbital-habitat boundaries with O(log N) scaling up to 1 trillion.',
      'Isolates local leadership failures to small blast radius and stays viable asynchronously across light-cone delays.',
    ],
    structuralCons: [
      'Multi-tier ratification lags sudden continental shocks compared to single-center decree.',
      'Cross-basin spillovers (atmosphere, pandemics, orbital debris) require binding upper-tier compacts.',
    ],
  },
  {
    identifier: 'decentralized-price-market',
    title: 'Decentralized Price Market',
    architectureClass: 'decentralized',
    perPersonLinkComplexity: 'constant_price',
    minimumViablePopulation: 30,
    maximumViablePopulation: ONE_TRILLION,
    maxFlatAttentionPopulation: ONE_TRILLION,
    requiresSynchronousGlobalConsensus: false,
    supportsAsynchronousHabitatAutonomy: true,
    reliesOnGeographicIsolation: false,
    sybilResistant: true,
    plutocracyCapped: false,
    physicalEnforcementAvailable: false,
    crisisActivationSteps: 1,
    singlePointBlastRadiusFractionPercent: 15,
    structuralPros: [
      'Scales asynchronously across regional price zones up to 1 trillion with O(1) local price signals and no central planner.',
      'Fast local adaptation to reversible supply and demand shifts.',
    ],
    structuralCons: [
      'Unthrottled wealth concentration silently re-centralizes power into oligarchic hubs.',
      'Cannot enforce system-wide pauses, ecological caps, closed-habitat life-support ceilings, or border defense alone.',
    ],
  },
  {
    identifier: 'cryptographic-protocol-escrow',
    title: 'Cryptographic Protocol and Escrow Mesh',
    architectureClass: 'decentralized',
    perPersonLinkComplexity: 'constant_price',
    minimumViablePopulation: 1_500,
    maximumViablePopulation: 10_000_000_000,
    maxFlatAttentionPopulation: 10_000_000_000,
    requiresSynchronousGlobalConsensus: true,
    supportsAsynchronousHabitatAutonomy: false,
    reliesOnGeographicIsolation: false,
    sybilResistant: false,
    plutocracyCapped: false,
    physicalEnforcementAvailable: false,
    crisisActivationSteps: 2,
    singlePointBlastRadiusFractionPercent: 25,
    structuralPros: [
      'Zero discretionary human gatekeepers inside deterministic settlement rules (cuts official bribery).',
      'Global permissionless auditability across non-trusting planetary counterparties.',
    ],
    structuralCons: [
      'Oracle and last-mile physical enforcement wall: code alone cannot stop kinetic or off-ledger defection.',
      'Vulnerable to Sybil attacks without personhood proofs and whale takeover under stake-weighted voting.',
      'Synchronous global consensus breaks across interplanetary light-cone delays at 100B to 1T scale (forcing regional shards).',
    ],
  },
  {
    identifier: 'federated-guild-cooperatives',
    title: 'Federated Guild and Cooperative Network',
    architectureClass: 'federated',
    perPersonLinkComplexity: 'logarithmic_tiered',
    minimumViablePopulation: 30,
    maximumViablePopulation: ONE_TRILLION,
    maxFlatAttentionPopulation: ONE_TRILLION,
    requiresSynchronousGlobalConsensus: false,
    supportsAsynchronousHabitatAutonomy: true,
    reliesOnGeographicIsolation: false,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 4,
    singlePointBlastRadiusFractionPercent: 8,
    structuralPros: [
      'Disperses productive ownership across worker-members and preserves craft and safety standards across autonomous habitats.',
      'Cross-cooperative solidarity buffers absorb local shocks without mass layoffs.',
    ],
    structuralCons: [
      'Prone to insider gatekeeping blocking outside entrants unless bound by open entry and sunsets.',
      'Struggles to fund non-commercial macro defense and mega-infrastructure alone.',
    ],
  },
  {
    identifier: 'sortition-liquid-federation',
    title: 'Sortition and Rotating-Jury Federation',
    architectureClass: 'federated',
    perPersonLinkComplexity: 'logarithmic_tiered',
    minimumViablePopulation: 1_500,
    maximumViablePopulation: ONE_TRILLION,
    maxFlatAttentionPopulation: ONE_TRILLION,
    requiresSynchronousGlobalConsensus: false,
    supportsAsynchronousHabitatAutonomy: true,
    reliesOnGeographicIsolation: false,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 4,
    singlePointBlastRadiusFractionPercent: 10,
    structuralPros: [
      'Scales to planetary and interplanetary federations via local and nested rotating citizen assemblies without permanent career offices.',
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
    minimumViablePopulation: 1_500,
    maximumViablePopulation: 10_000_000_000,
    maxFlatAttentionPopulation: 10_000_000_000,
    requiresSynchronousGlobalConsensus: true,
    supportsAsynchronousHabitatAutonomy: false,
    reliesOnGeographicIsolation: false,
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
      'Severe central-to-local information compression at continental/planetary scale and physically broken by light-cone latency at 100B to 1T scale.',
    ],
  },
  {
    identifier: 'two-speed-federated-commonwealth',
    title: 'Two-Speed Federated Commonwealth',
    architectureClass: 'hybrid',
    perPersonLinkComplexity: 'logarithmic_tiered',
    minimumViablePopulation: 1_500,
    maximumViablePopulation: ONE_TRILLION,
    maxFlatAttentionPopulation: ONE_TRILLION,
    requiresSynchronousGlobalConsensus: false,
    supportsAsynchronousHabitatAutonomy: true,
    reliesOnGeographicIsolation: false,
    sybilResistant: true,
    plutocracyCapped: true,
    physicalEnforcementAvailable: true,
    crisisActivationSteps: 2,
    singlePointBlastRadiusFractionPercent: 12,
    structuralPros: [
      'Combines autonomous local habitats and fast reversible markets with asynchronous protocol-triggered treaty and emergency compacts up to 1 trillion.',
      'Bounds single-node blast radius while keeping physical enforcement, ecological ceilings, and cross-polity deterrence.',
    ],
    structuralCons: [
      'Highest institutional design complexity: requires continuous public audit of tier boundaries and sunset triggers.',
      'Still faces negotiation friction when federating across culturally or spatially distant polities.',
    ],
  },
] as const

export interface PopulationScaleCheckpoint {
  readonly label: string
  readonly shortLabel: string
  readonly population: number
  readonly physicalSpan: string
  /** Physical round-trip signal delay in operational steps (`0` on Earth, `4` cis-lunar/inner-solar, `12` interplanetary). */
  readonly signalRoundTripLatencySteps: number
  readonly localShiftIntervalSteps: number
  readonly defaultBorderMode: BorderContactMode
  readonly naturalDistanceShield: number
}

/**
 * Full 10-tier logarithmic scale ladder from `2` (minimum reproductive/cooperative dyad:
 * man and woman) through isolated hunter-gatherer bands (`30`) up to `1,000,000,000,000`
 * (1 trillion interplanetary civilization).
 */
export const POPULATION_SCALES: readonly PopulationScaleCheckpoint[] = [
  {
    label: 'Dyad / Pair',
    shortLabel: '2',
    population: 2,
    physicalSpan: 'household',
    signalRoundTripLatencySteps: 0,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'isolated',
    naturalDistanceShield: 60,
  },
  {
    label: 'Isolated Foraging Band',
    shortLabel: '30',
    population: 30,
    physicalSpan: 'foraging_range',
    signalRoundTripLatencySteps: 0,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'isolated',
    naturalDistanceShield: 60,
  },
  {
    label: 'Dunbar Village / Tribe',
    shortLabel: '150',
    population: 150,
    physicalSpan: 'local_valley',
    signalRoundTripLatencySteps: 0,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'neighbor_contact',
    naturalDistanceShield: 10,
  },
  {
    label: 'Town / Multi-Village',
    shortLabel: '1.5K',
    population: 1_500,
    physicalSpan: 'watershed',
    signalRoundTripLatencySteps: 0,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'neighbor_contact',
    naturalDistanceShield: 0,
  },
  {
    label: 'City-State / Basin',
    shortLabel: '50K',
    population: 50_000,
    physicalSpan: 'region',
    signalRoundTripLatencySteps: 0,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'neighbor_contact',
    naturalDistanceShield: 0,
  },
  {
    label: 'Metro / Small Nation',
    shortLabel: '1M',
    population: 1_000_000,
    physicalSpan: 'small_nation',
    signalRoundTripLatencySteps: 0,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'neighbor_contact',
    naturalDistanceShield: 0,
  },
  {
    label: 'Continental Nation-State',
    shortLabel: '100M',
    population: 100_000_000,
    physicalSpan: 'continent',
    signalRoundTripLatencySteps: 0,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'neighbor_contact',
    naturalDistanceShield: 0,
  },
  {
    label: 'Planetary Civilization',
    shortLabel: '10B',
    population: 10_000_000_000,
    physicalSpan: 'planet_earth',
    signalRoundTripLatencySteps: 0,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'isolated',
    naturalDistanceShield: 60,
  },
  {
    label: 'Orbital / Inner-Solar',
    shortLabel: '100B',
    population: 100_000_000_000,
    physicalSpan: 'cis_lunar_inner_solar',
    signalRoundTripLatencySteps: 4,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'isolated',
    naturalDistanceShield: 35,
  },
  {
    label: 'Interplanetary Archipelago',
    shortLabel: '1T',
    population: 1_000_000_000_000,
    physicalSpan: 'solar_system_archipelago',
    signalRoundTripLatencySteps: 12,
    localShiftIntervalSteps: 3,
    defaultBorderMode: 'isolated',
    naturalDistanceShield: 50,
  },
] as const

export interface ScaleViabilityCell {
  readonly topologyIdentifier: CoordinationTopologyIdentifier
  readonly topologyTitle: string
  readonly scaleLabel: string
  readonly population: number
  readonly borderMode: BorderContactMode
  readonly tiersRequired: number
  readonly perPersonLoad: number
  readonly viableAtScale: boolean
  /** Parameterized L1/L2 local-information and coordination rubric index in [5, 100]. */
  readonly coordinationScore: number
  readonly failureReasons: readonly string[]
}

/**
 * Computes exact integer ceil(log_b(n)) using BigInt powers so populations up to
 * 1,000,000,000,000 (1 trillion) and beyond never overflow safe integers.
 */
export function integerLogCeil(value: number, base: number): number {
  if (!Number.isSafeInteger(value) || value < 1 || !Number.isSafeInteger(base) || base < 2) {
    throw new Error(`OUT_OF_DOMAIN: integerLogCeil(${value}, ${base})`)
  }
  const target = BigInt(value)
  const bigBase = BigInt(base)
  let power = 1n
  let exponent = 0
  while (power < target) {
    power *= bigBase
    exponent += 1
  }
  return exponent
}

/**
 * Evaluates a coordination topology at population `N` (`2 <= N <= 1,000,000,000,000`)
 * under exact Handshaking Lemma attention cap `attentionCap = 150` (`N > D + 1`),
 * universal minimum/maximum institutional scale envelopes, geographic isolation vs.
 * dense neighbor contact, and macro-scale physical signal latency.
 */
export function evaluateTopologyAtScale(
  topology: TopologySpecification,
  scaleLabel: string,
  population: number,
  attentionCap = 150,
  options?: {
    readonly borderMode?: BorderContactMode
    readonly signalRoundTripLatencySteps?: number
    readonly localShiftIntervalSteps?: number
    readonly physicalEnforcementOverride?: boolean
    readonly plutocracyCappedOverride?: boolean
    readonly sybilResistantOverride?: boolean
  },
): ScaleViabilityCell {
  if (!Number.isSafeInteger(population) || population < 2) {
    throw new Error(`OUT_OF_DOMAIN: population must be an integer >= 2 (received ${population})`)
  }
  const borderMode: BorderContactMode =
    options?.borderMode ?? (population <= 30 ? 'isolated' : 'neighbor_contact')
  const signalLatency =
    options?.signalRoundTripLatencySteps ??
    (population >= 1_000_000_000_000 ? 12 : population >= 100_000_000_000 ? 4 : 0)
  const localShiftInterval = options?.localShiftIntervalSteps ?? 3
  const physicalEnforcementAvailable =
    options?.physicalEnforcementOverride ?? topology.physicalEnforcementAvailable
  const plutocracyCapped = options?.plutocracyCappedOverride ?? topology.plutocracyCapped
  const sybilResistant = options?.sybilResistantOverride ?? topology.sybilResistant

  const localBranching = 20
  let tiersRequired = 1
  let perPersonLoad = 1
  let viableAtScale = true
  const failureReasons: string[] = []

  // 1. Universal minimum and maximum institutional population checks
  if (population < topology.minimumViablePopulation) {
    viableAtScale = false
    failureReasons.push('population_below_minimum_institutional_scale')
  }
  if (population > topology.maximumViablePopulation) {
    viableAtScale = false
    failureReasons.push(
      topology.perPersonLinkComplexity === 'quadratic_all_to_all' &&
        topology.maximumViablePopulation < attentionCap + 1
        ? 'exceeds_household_span_without_band_or_tiers'
        : 'exceeds_modeled_network_envelope',
    )
  }

  // 2. Link complexity & Dunbar / Handshaking attention wall
  if (topology.perPersonLinkComplexity === 'quadratic_all_to_all') {
    tiersRequired = 1
    perPersonLoad = population - 1
    if (population > attentionCap + 1) {
      viableAtScale = false
      if (!failureReasons.includes('flat_ties_exceed_human_attention_cap')) {
        failureReasons.push('flat_ties_exceed_human_attention_cap')
      }
    }
  } else if (topology.perPersonLinkComplexity === 'logarithmic_tiered') {
    tiersRequired = Math.max(1, integerLogCeil(population, localBranching))
    perPersonLoad = Math.min(population - 1, tiersRequired * localBranching)
  } else if (topology.perPersonLinkComplexity === 'constant_price') {
    tiersRequired = 1
    perPersonLoad = Math.min(population - 1, 12)
  } else {
    tiersRequired = Math.max(1, integerLogCeil(population, localBranching))
    perPersonLoad = Math.min(population - 1, 10)
  }

  // 3. Macro-scale physical light-cone latency wall (`Loom.macro_scale_lightcone_and_hierarchy_latency_wall`)
  if (signalLatency > localShiftInterval && topology.requiresSynchronousGlobalConsensus) {
    viableAtScale = false
    failureReasons.push('lightcone_latency_breaks_synchronous_global_control')
  }

  // 4. Parameterized L1/L2 local-information and coordination fidelity rubric (`0` when non-viable)
  let coordinationScore = viableAtScale ? 85 : 0
  if (viableAtScale) {
    if (topology.identifier === 'dyadic-pair-covenant' && population <= 12) {
      coordinationScore = 94
      if (borderMode === 'neighbor_contact') {
        coordinationScore -= 26
        failureReasons.push('unshielded_dyad_exposed_to_organized_neighbors')
      }
    } else if (topology.identifier === 'egalitarian-foraging-band' && population <= 151) {
      coordinationScore = 92
      if (borderMode === 'neighbor_contact') {
        coordinationScore -= 24
        failureReasons.push('loss_of_geographic_isolation_exposes_band_to_raiding')
      }
    } else if (topology.identifier === 'direct-horizontal-assembly' && population <= 151) {
      coordinationScore = 88
      if (borderMode === 'neighbor_contact' && population <= 30) {
        coordinationScore -= 14
      }
    } else if (topology.identifier === 'two-speed-federated-commonwealth') {
      coordinationScore = 90
    } else if (topology.identifier === 'polycentric-ostrom-federation') {
      coordinationScore = 87
    } else if (topology.identifier === 'sortition-liquid-federation') {
      coordinationScore = 84
    } else if (topology.identifier === 'federated-guild-cooperatives') {
      coordinationScore = 83
    }

    if (topology.perPersonLinkComplexity === 'star_hub' && tiersRequired >= 4) {
      coordinationScore -= (tiersRequired - 2) * 14
    }
    if (topology.perPersonLinkComplexity === 'logarithmic_tiered' && tiersRequired >= 5) {
      coordinationScore -= (tiersRequired - 4) * 4
    }
    if (signalLatency > localShiftInterval && topology.supportsAsynchronousHabitatAutonomy) {
      coordinationScore -= signalLatency >= 10 ? 8 : 4
    }
    if (!physicalEnforcementAvailable && population >= 50_000) {
      coordinationScore -= 20
      failureReasons.push('no_physical_last_mile_enforcement_at_anonymous_scale')
    }
    if (!sybilResistant && population >= 500) {
      coordinationScore -= 18
      failureReasons.push('sybil_identity_vulnerability_beyond_face_to_face_scale')
    }
    if (!plutocracyCapped && population >= 50_000) {
      coordinationScore -= 14
      failureReasons.push('unbounded_wealth_or_stake_concentration_risk')
    }
    if (coordinationScore < 5) coordinationScore = 5
    if (coordinationScore > 100) coordinationScore = 100
  }

  return {
    topologyIdentifier: topology.identifier,
    topologyTitle: topology.title,
    scaleLabel,
    population,
    borderMode,
    tiersRequired,
    perPersonLoad,
    viableAtScale,
    coordinationScore,
    failureReasons,
  }
}

export interface RankedTopologyEntry {
  readonly rank: number
  readonly topologyIdentifier: CoordinationTopologyIdentifier
  readonly topologyTitle: string
  readonly viableAtScale: boolean
  readonly coordinationScore: number
  readonly tiersRequired: number
  readonly failureReasons: readonly string[]
}

export interface ScaleTopologyRanking {
  readonly scale: PopulationScaleCheckpoint
  readonly borderMode: BorderContactMode
  readonly viableCount: number
  readonly ranked: readonly RankedTopologyEntry[]
}

/**
 * Ranks all 10 coordination topologies at a given scale checkpoint (`2` to `1,000,000,000,000`).
 */
export function rankTopologiesAtScale(
  scale: PopulationScaleCheckpoint,
  borderMode: BorderContactMode = scale.defaultBorderMode,
): ScaleTopologyRanking {
  const cells = COORDINATION_TOPOLOGIES.map((topology) =>
    evaluateTopologyAtScale(topology, scale.label, scale.population, 150, {
      borderMode,
      signalRoundTripLatencySteps: scale.signalRoundTripLatencySteps,
      localShiftIntervalSteps: scale.localShiftIntervalSteps,
    }),
  )

  const sorted = [...cells].sort((left, right) => {
    if (left.viableAtScale !== right.viableAtScale) return left.viableAtScale ? -1 : 1
    if (right.coordinationScore !== left.coordinationScore) {
      return right.coordinationScore - left.coordinationScore
    }
    return left.topologyTitle.localeCompare(right.topologyTitle)
  })

  return {
    scale,
    borderMode,
    viableCount: sorted.filter((entry) => entry.viableAtScale).length,
    ranked: sorted.map((entry, index) => ({
      rank: index + 1,
      topologyIdentifier: entry.topologyIdentifier,
      topologyTitle: entry.topologyTitle,
      viableAtScale: entry.viableAtScale,
      coordinationScore: entry.coordinationScore,
      tiersRequired: entry.tiersRequired,
      failureReasons: entry.failureReasons,
    })),
  }
}

/**
 * Computes the complete scale ranking of all 10 topologies across all 10 scales (`2` -> `1T`).
 */
export function rankTopologiesAcrossAllScales(): readonly ScaleTopologyRanking[] {
  return POPULATION_SCALES.map((scale) => rankTopologiesAtScale(scale, scale.defaultBorderMode))
}

/**
 * Maps each of the 18 canonical societal archetypes onto its native coordination topology
 * so all 18 systems can be ranked across every population scale from `2` to `1,000,000,000,000`.
 */
export function nativeTopologyForArchetype(
  archetype: SocietalArchetype,
): CoordinationTopologyIdentifier {
  switch (archetype.identifier) {
    case 'isolated-hunter-gatherer-band':
      return 'egalitarian-foraging-band'
    case 'gift-reciprocity-economy':
      return 'direct-horizontal-assembly'
    case 'spot-competitive-capitalism':
    case 'financialized-rentier-capitalism':
      return 'decentralized-price-market'
    case 'regulated-social-democracy':
    case 'georgist-harberger-market':
      return 'two-speed-federated-commonwealth'
    case 'cooperative-market-socialism':
    case 'guild-craft-federation':
      return 'federated-guild-cooperatives'
    case 'ostrom-polycentric-commons':
    case 'steady-state-ecological-stewardship':
      return 'polycentric-ostrom-federation'
    case 'sortition-deliberative-federation':
    case 'quadratic-plurality-hybrid':
      return 'sortition-liquid-federation'
    case 'assurance-escrow-commonwealth':
      return 'cryptographic-protocol-escrow'
    case 'central-command-planning':
    case 'feudal-tributary-hierarchy':
    case 'cybernetic-telemetry-planning':
    case 'state-directed-developmental-hybrid':
      return 'centralized-sovereign-state'
    case 'paused-exploration-commonwealth':
    default:
      return 'two-speed-federated-commonwealth'
  }
}

export interface RankedArchetypeAtScale {
  readonly rank: number
  readonly identifier: string
  readonly title: string
  readonly nativeTopology: CoordinationTopologyIdentifier
  readonly viableAtScale: boolean
  readonly scaleConditionedScore: number
  readonly domesticComposite: number
  readonly topologyScore: number
  readonly failureReasons: readonly string[]
}

export interface ScaleArchetypeRanking {
  readonly scale: PopulationScaleCheckpoint
  readonly borderMode: BorderContactMode
  readonly viableCount: number
  readonly topThree: readonly RankedArchetypeAtScale[]
  readonly ranked: readonly RankedArchetypeAtScale[]
}

/**
 * Ranks all 18 canonical societal archetypes at a specific population scale (`2` -> `1T`)
 * and border contact mode (`isolated` vs `neighbor_contact`), combining their domestic
 * institutional rubric score with their topology scale viability and border-isolation fit.
 */
export function rankArchetypesAtScale(
  scale: PopulationScaleCheckpoint,
  borderMode: BorderContactMode = scale.defaultBorderMode,
): ScaleArchetypeRanking {
  const evaluated = evaluateAllCanonicalArchetypes()
  const topologyMap = new Map(COORDINATION_TOPOLOGIES.map((entry) => [entry.identifier, entry]))

  const entries = CANONICAL_SOCIETAL_ARCHETYPES.map((archetype) => {
    const record = evaluated.find((item) => item.identifier === archetype.identifier)!
    const nativeId = nativeTopologyForArchetype(archetype)
    const topology = topologyMap.get(nativeId)!

    // For N = 2 (dyad), an immediate-return foraging/gift band reduces cleanly to the dyadic pair covenant.
    const effectiveTopology =
      scale.population <= 12 &&
      (archetype.identifier === 'isolated-hunter-gatherer-band' ||
        archetype.identifier === 'gift-reciprocity-economy')
        ? topologyMap.get('dyadic-pair-covenant')!
        : topology

    // Derive effective enforcement, wealth-cap, and Sybil-resistance flags directly from the
    // archetype's actual 7-axis institutional coordinates rather than blindly inheriting raw flags.
    const physicalEnforcementOverride =
      archetype.configuration.governance !== 'exit_competition'
    const plutocracyCappedOverride =
      archetype.configuration.ownership !== 'private_exclusive' &&
      !record.stress.regulatorCaptured
    const sybilResistantOverride =
      archetype.configuration.governance === 'constitutional_veto_sunset' ||
      archetype.configuration.governance === 'polycentric_graduated' ||
      archetype.configuration.governance === 'coercive_monopoly' ||
      scale.population <= 151

    const cell = evaluateTopologyAtScale(effectiveTopology, scale.label, scale.population, 150, {
      borderMode,
      signalRoundTripLatencySteps: scale.signalRoundTripLatencySteps,
      localShiftIntervalSteps: scale.localShiftIntervalSteps,
      physicalEnforcementOverride,
      plutocracyCappedOverride,
      sybilResistantOverride,
    })

    const failureReasons = [...cell.failureReasons]
    let viableAtScale = cell.viableAtScale

    // Market/escrow/state systems requiring modern institutions need minimum population
    if (
      (archetype.identifier === 'georgist-harberger-market' ||
        archetype.identifier === 'regulated-social-democracy' ||
        archetype.identifier === 'financialized-rentier-capitalism') &&
      scale.population < 1_500
    ) {
      viableAtScale = false
      failureReasons.push('requires_institutional_scale_above_village_level')
    }
    if (
      archetype.identifier === 'cybernetic-telemetry-planning' &&
      scale.signalRoundTripLatencySteps > scale.localShiftIntervalSteps
    ) {
      viableAtScale = false
      failureReasons.push('lightcone_latency_breaks_central_cybernetic_loop')
    }

    // Domestic 6-axis mean (`0..100`)
    const domesticMean = Math.round(
      (record.outcomes.pauseStability +
        record.outcomes.ecologicalViability +
        record.outcomes.localAdaptability +
        record.outcomes.antiCaptureResilience +
        record.outcomes.survivalSecurity +
        record.outcomes.individualAutonomy) /
        6,
    )

    // Geographic isolation bonus for band/gift economies at exact Handshaking Dunbar scale (`N <= 151`):
    // natural distance closes the open-border wall and face-to-face repeated play replaces escrow.
    // At N = 2 (dyad), deduct -6 for thin risk-pooling and specialist fragility vs. a 30-person band.
    let isolationAdjustment = 0
    if (
      scale.population <= 151 &&
      borderMode === 'isolated' &&
      (archetype.identifier === 'isolated-hunter-gatherer-band' ||
        archetype.identifier === 'gift-reciprocity-economy')
    ) {
      isolationAdjustment = archetype.identifier === 'isolated-hunter-gatherer-band' ? 18 : 14
    } else if (
      borderMode === 'neighbor_contact' &&
      record.stress.openBorderVulnerable &&
      scale.population >= 1_500
    ) {
      isolationAdjustment = -8
    }
    const dyadFragilityAdjustment = scale.population <= 2 ? -6 : 0

    const rawScore = viableAtScale
      ? Math.round((domesticMean * 55 + cell.coordinationScore * 45) / 100) +
        isolationAdjustment +
        dyadFragilityAdjustment
      : 0
    const scaleConditionedScore = viableAtScale ? Math.max(5, Math.min(100, rawScore)) : 0

    return {
      identifier: archetype.identifier,
      title: archetype.title,
      nativeTopology: effectiveTopology.identifier,
      viableAtScale,
      scaleConditionedScore,
      domesticComposite: domesticMean,
      topologyScore: cell.coordinationScore,
      failureReasons,
    }
  })

  const sorted = [...entries].sort((left, right) => {
    if (left.viableAtScale !== right.viableAtScale) return left.viableAtScale ? -1 : 1
    if (right.scaleConditionedScore !== left.scaleConditionedScore) {
      return right.scaleConditionedScore - left.scaleConditionedScore
    }
    return left.title.localeCompare(right.title)
  })

  const ranked = sorted.map((entry, index) => ({
    rank: index + 1,
    ...entry,
  }))

  return {
    scale,
    borderMode,
    viableCount: ranked.filter((entry) => entry.viableAtScale).length,
    topThree: ranked.filter((entry) => entry.viableAtScale).slice(0, 3),
    ranked,
  }
}

/**
 * Computes the complete scale ranking of all 18 societal archetypes across all 10 scales (`2` -> `1T`).
 */
export function rankArchetypesAcrossAllScales(): readonly ScaleArchetypeRanking[] {
  return POPULATION_SCALES.map((scale) => rankArchetypesAtScale(scale, scale.defaultBorderMode))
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
