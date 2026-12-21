/**
 * Complete 7-Axis Orthogonal Design Space of Discrete Societal Systems.
 *
 * Exact discrete cardinality: 7 * 6 * 4 * 5 * 4 * 4 * 4 = 53,760 configurations.
 * Mirrors Lean module `Loom.DesignSpace` with identical axis order, mixed-radix
 * bijection, and strict integer arithmetic (zero floating-point drift, zero PRNG).
 */

export const ALLOCATION_MODES = [
  'decentralized_market',
  'central_command',
  'commons_covenant',
  'gift_reciprocity',
  'quadratic_deliberative',
  'sortition_federation',
  'protocol_escrow',
] as const

export const OWNERSHIP_MODES = [
  'private_exclusive',
  'common_stewardship',
  'public_sovereign',
  'cooperative_member',
  'harberger_partial',
  'usufruct_temporal',
] as const

export const SURVIVAL_COUPLINGS = [
  'coupled_market_survival',
  'conditional_safety_net',
  'unconditional_subsistence_floor',
  'mutual_aid_pool',
] as const

export const TEMPO_GATES = [
  'unthrottled_preemption',
  'unilateral_delay_only',
  'synchronized_deliberation_window',
  'assurance_threshold_gate',
  'option_value_escrow',
] as const

export const EXTERNALITY_ACCOUNTINGS = [
  'unpriced_externalities',
  'pigouvian_internalization',
  'hard_ecological_cap',
  'shared_stock_equity',
] as const

export const INFORMATION_ARCHITECTURES = [
  'price_only_compressed',
  'hierarchical_report',
  'open_telemetry_audit',
  'deliberative_exploration',
] as const

export const GOVERNANCE_REGIMES = [
  'exit_competition',
  'coercive_monopoly',
  'polycentric_graduated',
  'constitutional_veto_sunset',
] as const

export type AllocationMode = (typeof ALLOCATION_MODES)[number]
export type OwnershipMode = (typeof OWNERSHIP_MODES)[number]
export type SurvivalCoupling = (typeof SURVIVAL_COUPLINGS)[number]
export type TempoGate = (typeof TEMPO_GATES)[number]
export type ExternalityAccounting = (typeof EXTERNALITY_ACCOUNTINGS)[number]
export type InformationArchitecture = (typeof INFORMATION_ARCHITECTURES)[number]
export type GovernanceRegime = (typeof GOVERNANCE_REGIMES)[number]

export interface SocietalConfiguration {
  readonly allocation: AllocationMode
  readonly ownership: OwnershipMode
  readonly survival: SurvivalCoupling
  readonly tempo: TempoGate
  readonly externality: ExternalityAccounting
  readonly information: InformationArchitecture
  readonly governance: GovernanceRegime
}

export interface SocietalOutcomeVector {
  readonly longRunWelfare: number
  readonly pauseStability: number
  readonly ecologicalViability: number
  readonly localAdaptability: number
  readonly antiCaptureResilience: number
  readonly survivalSecurity: number
  readonly individualAutonomy: number
}

export interface SocietalArchetype {
  readonly identifier: string
  readonly title: string
  readonly family: 'market' | 'command' | 'commons' | 'hybrid' | 'deliberative'
  readonly summary: string
  readonly configuration: SocietalConfiguration
  readonly structuralPros: readonly string[]
  readonly structuralCons: readonly string[]
}

export const DESIGN_SPACE_CARDINALITY =
  ALLOCATION_MODES.length *
  OWNERSHIP_MODES.length *
  SURVIVAL_COUPLINGS.length *
  TEMPO_GATES.length *
  EXTERNALITY_ACCOUNTINGS.length *
  INFORMATION_ARCHITECTURES.length *
  GOVERNANCE_REGIMES.length

function indexOfValue<T extends string>(values: readonly T[], value: T, axisName: string): number {
  const index = values.indexOf(value)
  if (index < 0) {
    throw new Error(`Invalid value "${value}" for societal axis "${axisName}"`)
  }
  return index
}

/**
 * Exact mixed-radix bijection matching `Loom.encodeConfiguration` in Lean 4.
 */
export function encodeConfiguration(configuration: SocietalConfiguration): number {
  const allocationIndex = indexOfValue(ALLOCATION_MODES, configuration.allocation, 'allocation')
  const ownershipIndex = indexOfValue(OWNERSHIP_MODES, configuration.ownership, 'ownership')
  const survivalIndex = indexOfValue(SURVIVAL_COUPLINGS, configuration.survival, 'survival')
  const tempoIndex = indexOfValue(TEMPO_GATES, configuration.tempo, 'tempo')
  const externalityIndex = indexOfValue(
    EXTERNALITY_ACCOUNTINGS,
    configuration.externality,
    'externality',
  )
  const informationIndex = indexOfValue(
    INFORMATION_ARCHITECTURES,
    configuration.information,
    'information',
  )
  const governanceIndex = indexOfValue(GOVERNANCE_REGIMES, configuration.governance, 'governance')

  return (
    (((((allocationIndex * 6 + ownershipIndex) * 4 + survivalIndex) * 5 + tempoIndex) * 4 +
      externalityIndex) *
      4 +
      informationIndex) *
      4 +
    governanceIndex
  )
}

/**
 * Exact inverse decoder matching `Loom.decodeConfiguration` in Lean 4.
 */
export function decodeConfiguration(index: number): SocietalConfiguration {
  if (!Number.isInteger(index) || index < 0 || index >= DESIGN_SPACE_CARDINALITY) {
    throw new Error(
      `OUT_OF_DOMAIN: configuration index ${index} must be an integer in [0, ${DESIGN_SPACE_CARDINALITY - 1}]`,
    )
  }

  let remainder = index
  const governanceIndex = remainder % 4
  remainder = Math.floor(remainder / 4)
  const informationIndex = remainder % 4
  remainder = Math.floor(remainder / 4)
  const externalityIndex = remainder % 4
  remainder = Math.floor(remainder / 4)
  const tempoIndex = remainder % 5
  remainder = Math.floor(remainder / 5)
  const survivalIndex = remainder % 4
  remainder = Math.floor(remainder / 4)
  const ownershipIndex = remainder % 6
  const allocationIndex = Math.floor(remainder / 6)

  return {
    allocation: ALLOCATION_MODES[allocationIndex]!,
    ownership: OWNERSHIP_MODES[ownershipIndex]!,
    survival: SURVIVAL_COUPLINGS[survivalIndex]!,
    tempo: TEMPO_GATES[tempoIndex]!,
    externality: EXTERNALITY_ACCOUNTINGS[externalityIndex]!,
    information: INFORMATION_ARCHITECTURES[informationIndex]!,
    governance: GOVERNANCE_REGIMES[governanceIndex]!,
  }
}

export interface CoherenceAssessment {
  readonly coherent: boolean
  readonly contradictions: readonly string[]
}

/**
 * Identifies structurally contradictory institutional combinations in the 53,760-point
 * lattice (for example, central command without coercive or constitutional enforcement,
 * or hard ecological caps with zero telemetry or audit visibility).
 */
export function assessConfigurationCoherence(
  configuration: SocietalConfiguration,
): CoherenceAssessment {
  const contradictions: string[] = []

  if (
    configuration.allocation === 'central_command' &&
    configuration.governance === 'exit_competition'
  ) {
    contradictions.push('central_command_requires_binding_enforcement_beyond_exit_competition')
  }

  if (
    configuration.tempo === 'option_value_escrow' &&
    configuration.governance === 'exit_competition'
  ) {
    contradictions.push('option_value_escrow_requires_enforceable_bond_settlement')
  }

  if (
    configuration.externality === 'hard_ecological_cap' &&
    configuration.information === 'price_only_compressed'
  ) {
    contradictions.push('hard_ecological_cap_requires_substrate_monitoring_beyond_spot_prices')
  }

  if (
    configuration.allocation === 'protocol_escrow' &&
    configuration.tempo === 'unthrottled_preemption'
  ) {
    contradictions.push('protocol_escrow_allocation_conflicts_with_unthrottled_preemption')
  }

  return {
    coherent: contradictions.length === 0,
    contradictions,
  }
}

/**
 * Exact count of structurally coherent configurations across the entire 53,760-point lattice.
 */
export function countCoherentConfigurations(): {
  readonly total: number
  readonly coherent: number
  readonly contradictory: number
} {
  let coherent = 0
  for (let index = 0; index < DESIGN_SPACE_CARDINALITY; index += 1) {
    if (assessConfigurationCoherence(decodeConfiguration(index)).coherent) {
      coherent += 1
    }
  }
  return {
    total: DESIGN_SPACE_CARDINALITY,
    coherent,
    contradictory: DESIGN_SPACE_CARDINALITY - coherent,
  }
}

/**
 * Eighteen canonical societal archetypes mapped onto exact 7-axis coordinates.
 */
export const CANONICAL_SOCIETAL_ARCHETYPES: readonly SocietalArchetype[] = [
  {
    identifier: 'isolated-hunter-gatherer-band',
    title: 'Isolated Hunter-Gatherer Band',
    family: 'commons',
    summary:
      'Geographically separated immediate-return foraging band (10 to 150 people) using gift food-sharing, common land stewardship, campfire consensus, and fission-fusion exit to prevent domination.',
    configuration: {
      allocation: 'gift_reciprocity',
      ownership: 'common_stewardship',
      survival: 'mutual_aid_pool',
      tempo: 'synchronized_deliberation_window',
      externality: 'shared_stock_equity',
      information: 'deliberative_exploration',
      governance: 'exit_competition',
    },
    structuralPros: [
      'Zero Dunbar overload at band scale (N - 1 <= 150), with repeated face-to-face monitoring and reverse-dominance leveling blocking both official bosses and wealth hoarding.',
      'Natural geographic separation closes external border preemption at zero military cost while mutual-aid meat sharing buffers daily foraging luck.',
    ],
    structuralCons: [
      'Cannot sustain specialized medical, scientific, or industrial supply chains below minimum efficient scale (N < M).',
      'Collapses rapidly if population exceeds Dunbar capacity or if sedentism and dense neighbors remove geographic isolation and add storable surplus.',
    ],
  },
  {
    identifier: 'spot-competitive-capitalism',
    title: 'Spot Competitive Capitalism',
    family: 'market',
    summary:
      'Decentralized spot markets with exclusive private ownership, coupled survival, and unthrottled first-mover competition.',
    configuration: {
      allocation: 'decentralized_market',
      ownership: 'private_exclusive',
      survival: 'coupled_market_survival',
      tempo: 'unthrottled_preemption',
      externality: 'unpriced_externalities',
      information: 'price_only_compressed',
      governance: 'exit_competition',
    },
    structuralPros: [
      'Fast local price discovery and rapid adaptation to reversible local supply or demand shifts.',
      'No single central planner holding total discretionary command over daily production.',
    ],
    structuralCons: [
      'Preemption races force blind speed even when every firm prefers coordinated pausing.',
      'Survival coupling punishes patience and pushes cash-constrained actors into myopic moves.',
      'Unpriced externalities deplete shared ecological and social substrates.',
      'Concentrated winners acquire wealth large enough to buy political and regulatory capture.',
    ],
  },
  {
    identifier: 'financialized-rentier-capitalism',
    title: 'Financialized Rentier Capitalism',
    family: 'market',
    summary:
      'Leveraged private capital markets with opaque hierarchical corporate reporting where debt obligations and concentrated wealth accelerate short-horizon preemption and regulatory capture.',
    configuration: {
      allocation: 'decentralized_market',
      ownership: 'private_exclusive',
      survival: 'coupled_market_survival',
      tempo: 'unthrottled_preemption',
      externality: 'unpriced_externalities',
      information: 'hierarchical_report',
      governance: 'constitutional_veto_sunset',
    },
    structuralPros: [
      'High short-run capital mobilization into liquid financial and scalable network assets while preserving formal legal speech rights.',
    ],
    structuralCons: [
      'Combines unthrottled preemption races with heavy lobbying capture of legislatures and regulators.',
      'Debt-service ratchets force liquidation of long-horizon survey value during liquidity crunches.',
      'Severe regulatory capture risk as top private wealth dwarfs official oversight budgets.',
    ],
  },
  {
    identifier: 'regulated-social-democracy',
    title: 'Regulated Welfare Capitalism',
    family: 'hybrid',
    summary:
      'Private market allocation paired with a conditional safety net, Pigouvian externality fees, open public reporting, and constitutional checks.',
    configuration: {
      allocation: 'decentralized_market',
      ownership: 'private_exclusive',
      survival: 'conditional_safety_net',
      tempo: 'unilateral_delay_only',
      externality: 'pigouvian_internalization',
      information: 'open_telemetry_audit',
      governance: 'constitutional_veto_sunset',
    },
    structuralPros: [
      'Retains fast market responsiveness while partially pricing major externalities.',
      'Constitutional checks and open telemetry reduce crude single-official bribery.',
    ],
    structuralCons: [
      'Lacks a binding synchronized pause gate, so frontier races remain preemption-dominated.',
      'Private wealth concentration still sustains chronic lobbying pressure to erode Pigouvian fees.',
      'Conditional safety nets leave gaps during structural technological transitions.',
    ],
  },
  {
    identifier: 'central-command-planning',
    title: 'Central Command Planning',
    family: 'command',
    summary:
      'Hierarchical state allocation with public ownership, upward administrative reporting, and coercive monopoly enforcement.',
    configuration: {
      allocation: 'central_command',
      ownership: 'public_sovereign',
      survival: 'conditional_safety_net',
      tempo: 'synchronized_deliberation_window',
      externality: 'hard_ecological_cap',
      information: 'hierarchical_report',
      governance: 'coercive_monopoly',
    },
    structuralPros: [
      'Can decree an immediate system-wide pause or mobilize resources on one explicit target.',
      'Can impose direct quantity ceilings without waiting for market consensus.',
    ],
    structuralCons: [
      'Hits the Hayekian information-latency and channel-compression wall on fast local shifts.',
      'Concentrates total discretionary power into a tiny leadership core vulnerable to bribery and capture.',
      'Upward reporting suffers Goodhart distortion when local officials hide bad news.',
    ],
  },
  {
    identifier: 'feudal-tributary-hierarchy',
    title: 'Feudal Tributary Hierarchy',
    family: 'command',
    summary:
      'Hereditary coercive command extracting fixed tribute from cash-constrained subjects with zero accountability or open audit.',
    configuration: {
      allocation: 'central_command',
      ownership: 'private_exclusive',
      survival: 'coupled_market_survival',
      tempo: 'unilateral_delay_only',
      externality: 'unpriced_externalities',
      information: 'hierarchical_report',
      governance: 'coercive_monopoly',
    },
    structuralPros: [
      'Low coordination overhead inside static agrarian domains with slow technological change.',
    ],
    structuralCons: [
      'Extreme authority capture, hereditary rent extraction, and zero exit or voice for subjects.',
      'Fails simultaneously on adaptability, survival security, ecological stewardship, and anti-capture.',
    ],
  },
  {
    identifier: 'cooperative-market-socialism',
    title: 'Cooperative Market Socialism',
    family: 'hybrid',
    summary:
      'Decentralized market exchange among worker-owned cooperatives backed by an unconditional floor, shared equity accounting, and polycentric rules.',
    configuration: {
      allocation: 'decentralized_market',
      ownership: 'cooperative_member',
      survival: 'unconditional_subsistence_floor',
      tempo: 'unilateral_delay_only',
      externality: 'shared_stock_equity',
      information: 'open_telemetry_audit',
      governance: 'polycentric_graduated',
    },
    structuralPros: [
      'Disperses enterprise equity across members, slashing oligarchic wealth-capture pressure.',
      'Unconditional floor removes individual panic and supports longer planning horizons.',
    ],
    structuralCons: [
      'Without an explicit cross-firm pause escrow, competing cooperatives can still enter preemption races.',
      'Slower capital reallocation into high-risk unfamiliar sectors compared to equity markets.',
    ],
  },
  {
    identifier: 'ostrom-polycentric-commons',
    title: 'Ostrom Polycentric Commons',
    family: 'commons',
    summary:
      'Nested self-governed commons covenants with stewardship rights, mutual aid, hard ecological ceilings, and graduated peer sanctions.',
    configuration: {
      allocation: 'commons_covenant',
      ownership: 'common_stewardship',
      survival: 'mutual_aid_pool',
      tempo: 'synchronized_deliberation_window',
      externality: 'hard_ecological_cap',
      information: 'open_telemetry_audit',
      governance: 'polycentric_graduated',
    },
    structuralPros: [
      'Empirically resilient ecological conservation through local monitoring and graduated sanctions.',
      'High resistance to single-center bribery because authority is nested across many local arenas.',
    ],
    structuralCons: [
      'Coordination latency rises when scaling beyond bounded resource basins to global supply chains.',
      'Mutual aid pools strain under correlated region-wide shocks.',
    ],
  },
  {
    identifier: 'georgist-harberger-market',
    title: 'Georgist and Harberger Partial-Commons Market',
    family: 'hybrid',
    summary:
      'Decentralized markets paired with continuous self-assessed partial common ownership of land and bottlenecks funding an unconditional dividend.',
    configuration: {
      allocation: 'decentralized_market',
      ownership: 'harberger_partial',
      survival: 'unconditional_subsistence_floor',
      tempo: 'option_value_escrow',
      externality: 'pigouvian_internalization',
      information: 'open_telemetry_audit',
      governance: 'constitutional_veto_sunset',
    },
    structuralPros: [
      'Breaks monopoly land and patent hoarding while funding a permanent survival floor from commons rent.',
      'Preserves fast decentralized local trade while bonding high-externality irreversible moves.',
    ],
    structuralCons: [
      'Continuous forced-sale rules create investment-security friction on highly customized long-lived assets.',
      'Requires credible, tamper-resistant valuation and escrow infrastructure.',
    ],
  },
  {
    identifier: 'gift-reciprocity-economy',
    title: 'Gift and Reciprocity Economy',
    family: 'commons',
    summary:
      'Non-priced social circulation based on usufruct access, mutual aid solidarity, and local reputation visibility.',
    configuration: {
      allocation: 'gift_reciprocity',
      ownership: 'usufruct_temporal',
      survival: 'mutual_aid_pool',
      tempo: 'unilateral_delay_only',
      externality: 'shared_stock_equity',
      information: 'deliberative_exploration',
      governance: 'polycentric_graduated',
    },
    structuralPros: [
      'High local solidarity, zero monetary debt-ratchet pressure, and strong informal care networks.',
    ],
    structuralCons: [
      'Reputation visibility degrades sharply beyond Dunbar-scale communities into anonymous industrial coordination.',
      'Vulnerable to outside competitive preemption and free-riding when social boundaries open.',
    ],
  },
  {
    identifier: 'cybernetic-telemetry-planning',
    title: 'Cybernetic Open-Telemetry Planning',
    family: 'command',
    summary:
      'Algorithmic real-time telemetry planning over public infrastructure with hard ecological caps and constitutional sunset review.',
    configuration: {
      allocation: 'central_command',
      ownership: 'public_sovereign',
      survival: 'unconditional_subsistence_floor',
      tempo: 'synchronized_deliberation_window',
      externality: 'hard_ecological_cap',
      information: 'open_telemetry_audit',
      governance: 'constitutional_veto_sunset',
    },
    structuralPros: [
      'Open telemetry reduces upward reporting distortion and enforces strict physical viability ceilings.',
      'Decoupled survival floor eliminates individual solvency panics.',
    ],
    structuralCons: [
      'Central optimization still lags unmodeled tacit local preferences and novel inventions.',
      'Whoever controls model objective weights holds concentrated political leverage.',
    ],
  },
  {
    identifier: 'sortition-deliberative-federation',
    title: 'Sortition Deliberative Federation',
    family: 'deliberative',
    summary:
      'Federated randomly selected rotating citizen assemblies governing commons stewardship with explicit deliberation windows and sunset clauses.',
    configuration: {
      allocation: 'sortition_federation',
      ownership: 'common_stewardship',
      survival: 'unconditional_subsistence_floor',
      tempo: 'synchronized_deliberation_window',
      externality: 'shared_stock_equity',
      information: 'deliberative_exploration',
      governance: 'constitutional_veto_sunset',
    },
    structuralPros: [
      'Rotating assemblies eliminate career-politician capture targets and raise bribery cost dramatically.',
      'Explicit funded exploration windows give citizens time to survey options before irreversible decisions.',
    ],
    structuralCons: [
      'Purely deliberative allocation moves slowly on high-frequency reversible supply adjustments.',
      'Assemblies can be swayed by agenda-setting experts unless expert briefs are strictly adversarial and open.',
    ],
  },
  {
    identifier: 'assurance-escrow-commonwealth',
    title: 'Assurance-Contract Escrow Commonwealth',
    family: 'deliberative',
    summary:
      'Protocol-enforced assurance thresholds and verifiable commitment escrows allowing actors to pause conditionally without unilateral vulnerability.',
    configuration: {
      allocation: 'protocol_escrow',
      ownership: 'cooperative_member',
      survival: 'unconditional_subsistence_floor',
      tempo: 'assurance_threshold_gate',
      externality: 'pigouvian_internalization',
      information: 'open_telemetry_audit',
      governance: 'constitutional_veto_sunset',
    },
    structuralPros: [
      'Directly flips preemption dilemmas into safe conditional cooperation with minimal human gatekeeper discretion.',
      'Protocol-locked triggers strip away discretionary windfalls that attract bribes.',
    ],
    structuralCons: [
      'Relies on verifiable observable triggers, and covert off-ledger defection weakens escrow deterrence.',
      'Cannot bind outside geopolitical actors beyond its treaty or border shield.',
    ],
  },
  {
    identifier: 'steady-state-ecological-stewardship',
    title: 'Steady-State Ecological Stewardship',
    family: 'commons',
    summary:
      'Commons stewardship anchored by non-negotiable physical ecological ceilings, synchronized deliberation, and polycentric enforcement.',
    configuration: {
      allocation: 'commons_covenant',
      ownership: 'common_stewardship',
      survival: 'unconditional_subsistence_floor',
      tempo: 'synchronized_deliberation_window',
      externality: 'hard_ecological_cap',
      information: 'deliberative_exploration',
      governance: 'polycentric_graduated',
    },
    structuralPros: [
      'Highest long-run ecological viability and zero tolerance for irreversible substrate overshoot.',
      'Guarantees baseline subsistence while protecting deliberation from market panic.',
    ],
    structuralCons: [
      'Strict throughput caps slow rapid pivot capacity during unexpected technological or external crises.',
      'Requires broad cultural and federated agreement to prevent black-market leakage.',
    ],
  },
  {
    identifier: 'quadratic-plurality-hybrid',
    title: 'Quadratic Plurality Hybrid',
    family: 'hybrid',
    summary:
      'Quadratic public-goods funding and voting paired with Harberger partial common ownership, unconditional floor, and assurance gates.',
    configuration: {
      allocation: 'quadratic_deliberative',
      ownership: 'harberger_partial',
      survival: 'unconditional_subsistence_floor',
      tempo: 'assurance_threshold_gate',
      externality: 'pigouvian_internalization',
      information: 'deliberative_exploration',
      governance: 'polycentric_graduated',
    },
    structuralPros: [
      'Captures intensity of preferences across plural groups while preventing simple majority tyranny.',
      'Combines wealth dispersion with threshold-triggered public coordination.',
    ],
    structuralCons: [
      'Quadratic mechanisms require strong Sybil-resistance and anti-collusion identity proofs.',
      'Cognitive overhead is higher than simple price signals for routine everyday goods.',
    ],
  },
  {
    identifier: 'guild-craft-federation',
    title: 'Guild and Craft Federation',
    family: 'commons',
    summary:
      'Cooperative craft guilds regulating quality, apprenticeship, and production tempo with mutual aid and peer standards.',
    configuration: {
      allocation: 'commons_covenant',
      ownership: 'cooperative_member',
      survival: 'mutual_aid_pool',
      tempo: 'option_value_escrow',
      externality: 'shared_stock_equity',
      information: 'open_telemetry_audit',
      governance: 'polycentric_graduated',
    },
    structuralPros: [
      'Protects craft durability, long-horizon skill stewardship, and anti-race quality floors.',
    ],
    structuralCons: [
      'Historically prone to insider gatekeeping and blocking beneficial outside entrants without sunset rules.',
    ],
  },
  {
    identifier: 'state-directed-developmental-hybrid',
    title: 'State-Directed Developmental Hybrid',
    family: 'hybrid',
    summary:
      'Top-down sovereign macro steering and synchronized state industrial pauses layered over competitive market execution inside state-set rails.',
    configuration: {
      allocation: 'decentralized_market',
      ownership: 'public_sovereign',
      survival: 'conditional_safety_net',
      tempo: 'synchronized_deliberation_window',
      externality: 'hard_ecological_cap',
      information: 'hierarchical_report',
      governance: 'coercive_monopoly',
    },
    structuralPros: [
      'Can override domestic private preemption races rapidly to execute multi-decade infrastructure, clean-energy buildouts, and coordinated industrial pivots.',
      'Combines local market production incentives with top-down capacity to freeze or redirect strategic sectors.',
    ],
    structuralCons: [
      'Relies on coercive monopoly governance that sharply restricts individual civic autonomy, speech, and political dissent.',
      'Concentrated top-down authority creates severe leadership capture, corruption, and succession fragility.',
      'Hierarchical upward reporting suffers Goodhart distortion when local officials conceal failures or environmental violations until crises compound.',
    ],
  },
  {
    identifier: 'paused-exploration-commonwealth',
    title: 'Paused-Exploration Deliberative Commonwealth',
    family: 'deliberative',
    summary:
      'Dual-speed architecture: protocol-locked escrow pause gates, Harberger commons dispersion, unconditional survival floor, selective externality closure, open exploration telemetry, and sunset-bounded polycentric governance.',
    configuration: {
      allocation: 'protocol_escrow',
      ownership: 'harberger_partial',
      survival: 'unconditional_subsistence_floor',
      tempo: 'option_value_escrow',
      externality: 'pigouvian_internalization',
      information: 'deliberative_exploration',
      governance: 'constitutional_veto_sunset',
    },
    structuralPros: [
      'Satisfies all four Pause-and-Steer Closure pillars: safe coordinated pausing becomes a strict equilibrium.',
      'Applies pause gates selectively to irreversible high-externality moves while keeping reversible local experimentation fast.',
      'Minimizes both central-authority bribery (protocol-locked triggers + rotating audits) and oligarchic regulatory capture (Harberger dispersion).',
    ],
    structuralCons: [
      'Requires robust public telemetry and verifiable reversibility classification to avoid misclassifying moves.',
      'Still bounded by the Open-Border External Preemption Wall against outside non-member rivals.',
      'Transitioning from incumbent concentrated wealth and short-term debt structures requires deliberate staging.',
    ],
  },
] as const
