/**
 * Societal Failure Points, Success Points, Inflection Thresholds, and
 * Directed Regime Transition Graph.
 *
 * Formally maps:
 * - Each regime's stability basin (success points where it stays self-reinforcing),
 * - Each regime's quantitative inflection thresholds (failure points where it breaks),
 * - Exact directed transition edges (`collapse`, `capture`, `reform`, `federation`)
 *   explaining WHICH successor regime emerges from each inflection point and WHY,
 * - Deterministic multi-step shock-trajectory simulation and safe-reform BFS pathfinder.
 */

export type TransitionShock =
  | 'wealth_concentration'
  | 'debt_liquidity_crunch'
  | 'ecological_overshoot'
  | 'hayekian_info_shortage'
  | 'external_rival_race'
  | 'democratic_reform_wave'
  | 'scale_expansion'
  | 'capture_erosion'

export type TransitionKind = 'capture' | 'collapse' | 'reform' | 'federation' | 'hardening'

export interface SocietalInflectionEdge {
  readonly from: string
  readonly to: string
  readonly shock: TransitionShock
  readonly kind: TransitionKind
  readonly inflectionCondition: string
  readonly transitionCost: number
  readonly coerciveJump: boolean
  readonly mechanismExplanation: string
}

export interface RegimeStabilityProfile {
  readonly identifier: string
  readonly successPoints: readonly string[]
  readonly failurePoints: readonly string[]
}

export const REGIME_STABILITY_PROFILES: readonly RegimeStabilityProfile[] = [
  {
    identifier: 'isolated-hunter-gatherer-band',
    successPoints: [
      'Low regional population density (natural geographic distance shielding) with N <= 150 and non-storable immediate-return foraging.',
      'High face-to-face transparency and fission-fusion exit mobility preventing alpha dominance or wealth accumulation.',
    ],
    failurePoints: [
      'Population growth past Dunbar attention cap (N > 151) breaks direct face-to-face consensus.',
      'Sedentism, storable grain/salmon surplus, and dense rival neighbors expose bands to raiding and chiefdom consolidation.',
    ],
  },
  {
    identifier: 'spot-competitive-capitalism',
    successPoints: [
      'Reversible low-externality markets with low entry barriers and dispersed small competitors.',
      'Stable external peace and abundant uncontested ecological headroom.',
    ],
    failurePoints: [
      'Winner-take-all network effects concentrate wealth past regulatory capture threshold.',
      'Preemption races and debt leverage trigger cascading insolvencies or commons collapse.',
    ],
  },
  {
    identifier: 'financialized-rentier-capitalism',
    successPoints: [
      'Deep liquid capital pools mobilizing short-horizon scalable assets.',
    ],
    failurePoints: [
      'Household/firm solvency crunch plus elite capture erodes democratic legitimacy.',
      'Unpriced ecological and systemic-risk tail events break private credit markets.',
    ],
  },
  {
    identifier: 'regulated-social-democracy',
    successPoints: [
      'High civic trust, universal healthcare/education, recycled carbon pricing, and independent courts.',
    ],
    failurePoints: [
      'Persistent corporate lobbying gradually erodes taxes and safety nets (drift toward financialized rentierism).',
      'Cross-border capital flight and frontier races force unilateral deregulation without international treaties.',
    ],
  },
  {
    identifier: 'central-command-planning',
    successPoints: [
      'Short-horizon wartime mobilization or early heavy-infrastructure catch-up with few product varieties.',
    ],
    failurePoints: [
      'Consumer and technological complexity exceeds upward reporting channel capacity (chronic shortages and falsified quotas).',
      'Censored local ecological telemetry compounds industrial disasters and fiscal exhaustion.',
    ],
  },
  {
    identifier: 'state-directed-developmental-hybrid',
    successPoints: [
      'Directed multi-decade physical infrastructure (grid, rail, clean tech) paired with domestic market competition.',
    ],
    failurePoints: [
      'Provincial/firm involution races (overcapacity, hidden local debt) plus upward reporting distortion.',
      'Succession concentration and suppressed civic feedback delay correction of top-level strategic errors.',
    ],
  },
  {
    identifier: 'ostrom-polycentric-commons',
    successPoints: [
      'Bounded ecological basins with clear membership, local monitoring, and graduated peer sanctions.',
    ],
    failurePoints: [
      'Rapid population growth beyond local visibility or outside market enclosure.',
      'Continental-scale externalities exceeding single-basin boundaries.',
    ],
  },
  {
    identifier: 'cooperative-market-socialism',
    successPoints: [
      'Dispersed worker ownership with strong internal solidarity and zero oligarchic wealth concentration.',
    ],
    failurePoints: [
      'Preemption pressure from outside non-cooperative competitors when lacking cross-firm escrow gates.',
      'Capital allocation bottlenecks into capital-intensive frontier sectors.',
    ],
  },
  {
    identifier: 'georgist-harberger-market',
    successPoints: [
      'Land/monopoly rents continuously recycled into an unconditional survival dividend.',
    ],
    failurePoints: [
      'Political backlash from incumbent asset owners during transition or valuation-oracle disputes.',
    ],
  },
  {
    identifier: 'sortition-deliberative-federation',
    successPoints: [
      'High anti-capture legitimacy on constitutional, ecological, and long-horizon priority setting.',
    ],
    failurePoints: [
      'Operational slowness on high-frequency local supply shocks if not paired with fast reversible markets.',
    ],
  },
  {
    identifier: 'assurance-escrow-commonwealth',
    successPoints: [
      'Verifiable conditional commitment breaks domestic preemption races with high personal autonomy.',
    ],
    failurePoints: [
      'Covert off-ledger defection or unshielded aggressive neighboring regimes.',
    ],
  },
  {
    identifier: 'paused-exploration-commonwealth',
    successPoints: [
      'Two-speed separation (fast reversible markets + gated irreversible escrows), universal survival floor, wealth dispersion, open telemetry, and hard sunsets.',
    ],
    failurePoints: [
      'Oracle/classification jury capture if audits degrade.',
      'Open-border external preemption unless linked to reciprocal treaty clubs and affordable defensive shields.',
    ],
  },
] as const

export const SOCIETAL_TRANSITION_EDGES: readonly SocietalInflectionEdge[] = [
  // From Isolated Hunter-Gatherer Band (Neolithic scale and neighbor-contact inflections)
  {
    from: 'isolated-hunter-gatherer-band',
    to: 'ostrom-polycentric-commons',
    shock: 'scale_expansion',
    kind: 'federation',
    inflectionCondition: 'population crosses Dunbar attention cap (N > 151) and bands federate across shared watersheds',
    transitionCost: 15,
    coerciveJump: false,
    mechanismExplanation:
      'Crossing face-to-face band size without coercive conquest leads groups to formalize nested watershed commons and graduated peer rules.',
  },
  {
    from: 'isolated-hunter-gatherer-band',
    to: 'feudal-tributary-hierarchy',
    shock: 'external_rival_race',
    kind: 'hardening',
    inflectionCondition: 'sedentary storable surplus + loss of geographic isolation trigger territorial raiding and hierarchical chiefdoms',
    transitionCost: 15,
    coerciveJump: true,
    mechanismExplanation:
      'Once storable surplus and dense neighboring rivals remove fission exit, defensive mobilization hardens into hereditary tributary hierarchy.',
  },

  // From Spot Competitive Capitalism
  {
    from: 'spot-competitive-capitalism',
    to: 'financialized-rentier-capitalism',
    shock: 'wealth_concentration',
    kind: 'capture',
    inflectionCondition: 'topPrivateWealth > regulatoryBoardSize * corruptionCost',
    transitionCost: 0,
    coerciveJump: false,
    mechanismExplanation:
      'Compounding first-mover wins concentrate capital into rent-extracting hubs that capture legislatures and financial rules.',
  },
  {
    from: 'spot-competitive-capitalism',
    to: 'regulated-social-democracy',
    shock: 'democratic_reform_wave',
    kind: 'reform',
    inflectionCondition: 'crisis triggers universal safety net + Pigouvian pricing + open audit',
    transitionCost: 20,
    coerciveJump: false,
    mechanismExplanation:
      'Voters and coalitions introduce safety nets and externality fees while preserving fast local markets.',
  },
  {
    from: 'spot-competitive-capitalism',
    to: 'state-directed-developmental-hybrid',
    shock: 'external_rival_race',
    kind: 'hardening',
    inflectionCondition: 'externalPrize - defenseShield > peaceValue under national security crisis',
    transitionCost: 30,
    coerciveJump: true,
    mechanismExplanation:
      'Acute geopolitical or supply-chain crisis drives top-down state industrial control over private firms.',
  },

  // From Financialized Rentier Capitalism
  {
    from: 'financialized-rentier-capitalism',
    to: 'regulated-social-democracy',
    shock: 'democratic_reform_wave',
    kind: 'reform',
    inflectionCondition: 'debt crisis breaks lobbying veto and restores antitrust + social floor',
    transitionCost: 25,
    coerciveJump: false,
    mechanismExplanation:
      'Anti-monopoly and financial deleveraging reforms rebuild regulated welfare institutions.',
  },
  {
    from: 'financialized-rentier-capitalism',
    to: 'state-directed-developmental-hybrid',
    shock: 'debt_liquidity_crunch',
    kind: 'hardening',
    inflectionCondition: 'widespread household insolvency + legitimacy collapse triggers executive takeover',
    transitionCost: 20,
    coerciveJump: true,
    mechanismExplanation:
      'Populist or technocratic centralization overrides gridlocked captured institutions at the cost of civic autonomy.',
  },
  {
    from: 'financialized-rentier-capitalism',
    to: 'feudal-tributary-hierarchy',
    shock: 'capture_erosion',
    kind: 'collapse',
    inflectionCondition: 'hereditary asset monopoly + eroded courts lock out mobility permanently',
    transitionCost: 0,
    coerciveJump: true,
    mechanismExplanation:
      'Unchecked rent extraction hardens into neo-feudal hereditary gatekeeping.',
  },

  // From Regulated Welfare Capitalism
  {
    from: 'regulated-social-democracy',
    to: 'financialized-rentier-capitalism',
    shock: 'capture_erosion',
    kind: 'capture',
    inflectionCondition: 'chronic lobbying erodes Pigouvian fees and deregulates leverage',
    transitionCost: 0,
    coerciveJump: false,
    mechanismExplanation:
      'Concentrated private wealth slowly hollows out regulatory guardrails and safety-net funding.',
  },
  {
    from: 'regulated-social-democracy',
    to: 'georgist-harberger-market',
    shock: 'democratic_reform_wave',
    kind: 'reform',
    inflectionCondition: 'land/monopoly rent dividend replaces distortive labor taxes + funds universal floor',
    transitionCost: 20,
    coerciveJump: false,
    mechanismExplanation:
      'Converting bottleneck monopoly rents into an unconditional commons dividend decouples survival and lowers capture pressure.',
  },
  {
    from: 'regulated-social-democracy',
    to: 'assurance-escrow-commonwealth',
    shock: 'ecological_overshoot',
    kind: 'reform',
    inflectionCondition: 'irreversible climate/tech frontier shocks trigger verifiable escrow pause gates',
    transitionCost: 25,
    coerciveJump: false,
    mechanismExplanation:
      'High-externality frontier sectors adopt protocol-locked assurance escrows while routine trade stays open.',
  },

  // From Georgist/Harberger & Assurance-Escrow -> Paused-Exploration Commonwealth (Staged Viable Reform!)
  {
    from: 'georgist-harberger-market',
    to: 'paused-exploration-commonwealth',
    shock: 'democratic_reform_wave',
    kind: 'reform',
    inflectionCondition: 'adds protocol-locked escrow pause gates + open deliberative exploration',
    transitionCost: 15,
    coerciveJump: false,
    mechanismExplanation:
      'With survival floor and wealth dispersion already funded by commons dividends, adding selective escrow gates completes all four pause pillars.',
  },
  {
    from: 'assurance-escrow-commonwealth',
    to: 'paused-exploration-commonwealth',
    shock: 'democratic_reform_wave',
    kind: 'reform',
    inflectionCondition: 'adds Harberger bottleneck dispersion + funded deliberative exploration',
    transitionCost: 15,
    coerciveJump: false,
    mechanismExplanation:
      'Pairing working escrow gates with structural wealth dispersion closes residual oligarchic lobbying.',
  },

  // From Central Command Planning
  {
    from: 'central-command-planning',
    to: 'state-directed-developmental-hybrid',
    shock: 'hayekian_info_shortage',
    kind: 'reform',
    inflectionCondition: 'central latency > shiftInterval and upward report compression force local market opening',
    transitionCost: 20,
    coerciveJump: false,
    mechanismExplanation:
      'Opening decentralized product markets inside state strategic rails relieves Hayekian consumer shortages while preserving sovereign control.',
  },
  {
    from: 'central-command-planning',
    to: 'financialized-rentier-capitalism',
    shock: 'debt_liquidity_crunch',
    kind: 'collapse',
    inflectionCondition: 'rapid unbuffered privatization transfers state assets to insider oligarchs',
    transitionCost: 10,
    coerciveJump: false,
    mechanismExplanation:
      'Sudden shock-therapy collapse without dispersion or safety nets turns state monopolies into private oligarchies.',
  },

  // From State-Directed Developmental Hybrid
  {
    from: 'state-directed-developmental-hybrid',
    to: 'regulated-social-democracy',
    shock: 'democratic_reform_wave',
    kind: 'reform',
    inflectionCondition: 'middle-class civic pressure + open-audit reforms establish constitutional checks',
    transitionCost: 30,
    coerciveJump: false,
    mechanismExplanation:
      'Transitioning from top-down administrative steering to constitutional accountability preserves market dynamism while expanding civic autonomy.',
  },
  {
    from: 'state-directed-developmental-hybrid',
    to: 'central-command-planning',
    shock: 'external_rival_race',
    kind: 'hardening',
    inflectionCondition: 'security crisis or succession consolidation recentralizes private sectors',
    transitionCost: 15,
    coerciveJump: true,
    mechanismExplanation:
      'Leadership tightens control over independent markets, re-triggering upward reporting distortion.',
  },

  // From Ostrom Polycentric Commons & Cooperatives
  {
    from: 'ostrom-polycentric-commons',
    to: 'paused-exploration-commonwealth',
    shock: 'scale_expansion',
    kind: 'federation',
    inflectionCondition: 'nested local commons federate via open telemetry + protocol escrows',
    transitionCost: 20,
    coerciveJump: false,
    mechanismExplanation:
      'Federating Ostrom basins upward with verifiable escrows extends commons stewardship beyond face-to-face scale.',
  },
  {
    from: 'ostrom-polycentric-commons',
    to: 'spot-competitive-capitalism',
    shock: 'external_rival_race',
    kind: 'capture',
    inflectionCondition: 'unshielded outside market enclosure breaks local commons boundaries',
    transitionCost: 0,
    coerciveJump: false,
    mechanismExplanation:
      'External commercial rivals enclose unprotected local commons without federated legal defense.',
  },
  {
    from: 'cooperative-market-socialism',
    to: 'assurance-escrow-commonwealth',
    shock: 'ecological_overshoot',
    kind: 'reform',
    inflectionCondition: 'cooperatives bind high-externality sectors via mutual assurance escrows',
    transitionCost: 15,
    coerciveJump: false,
    mechanismExplanation:
      'Adding cross-cooperative escrow gates closes the remaining preemption gap without losing workplace democracy.',
  },

  // From Paused-Exploration Commonwealth (Honest failure/regression transitions!)
  {
    from: 'paused-exploration-commonwealth',
    to: 'regulated-social-democracy',
    shock: 'capture_erosion',
    kind: 'capture',
    inflectionCondition: 'oracle/classification jury capture weakens selective escrow enforcement',
    transitionCost: 0,
    coerciveJump: false,
    mechanismExplanation:
      'If public telemetry audits decay and classification juries are captured, pause gates erode back into ordinary regulated markets.',
  },
  {
    from: 'paused-exploration-commonwealth',
    to: 'state-directed-developmental-hybrid',
    shock: 'external_rival_race',
    kind: 'hardening',
    inflectionCondition: 'unshielded aggressive neighbor forces emergency centralization without sunset enforcement',
    transitionCost: 15,
    coerciveJump: true,
    mechanismExplanation:
      'Severe external military or economic preemption without reciprocal treaty shields pushes societies toward coercive mobilization.',
  },
] as const

export interface TrajectoryStep {
  readonly stepIndex: number
  readonly shockApplied: TransitionShock
  readonly fromRegime: string
  readonly toRegime: string
  readonly transitioned: boolean
  readonly kind: TransitionKind | 'stable'
  readonly explanation: string
}

/**
 * Deterministically simulates a societal regime trajectory under a sequence of shocks.
 */
export function simulateSocietalTrajectory(
  startingRegime: string,
  shocks: readonly TransitionShock[],
): readonly TrajectoryStep[] {
  let current = startingRegime
  const steps: TrajectoryStep[] = []

  for (let stepIndex = 0; stepIndex < shocks.length; stepIndex += 1) {
    const shock = shocks[stepIndex]!
    const edge = SOCIETAL_TRANSITION_EDGES.find(
      (candidate) => candidate.from === current && candidate.shock === shock,
    )
    if (edge) {
      steps.push({
        stepIndex,
        shockApplied: shock,
        fromRegime: current,
        toRegime: edge.to,
        transitioned: true,
        kind: edge.kind,
        explanation: edge.mechanismExplanation,
      })
      current = edge.to
    } else {
      steps.push({
        stepIndex,
        shockApplied: shock,
        fromRegime: current,
        toRegime: current,
        transitioned: false,
        kind: 'stable',
        explanation: 'Incumbent regime stayed within its modeled stability basin under this shock.',
      })
    }
  }

  return steps
}

/**
 * Finds the shortest non-coercive staged reform pathway (BFS) from `startRegime`
 * to `targetRegime` across the formal transition graph.
 */
export function findNonCoerciveReformPath(
  startRegime: string,
  targetRegime: string,
): readonly SocietalInflectionEdge[] | null {
  if (startRegime === targetRegime) return []

  const visited = new Set<string>([startRegime])
  const queue: { readonly node: string; readonly path: readonly SocietalInflectionEdge[] }[] = [
    { node: startRegime, path: [] },
  ]

  while (queue.length > 0) {
    const current = queue.shift()!
    const outgoing = SOCIETAL_TRANSITION_EDGES.filter(
      (edge) =>
        edge.from === current.node &&
        !edge.coerciveJump &&
        (edge.kind === 'reform' || edge.kind === 'federation'),
    )
    for (const edge of outgoing) {
      if (visited.has(edge.to)) continue
      const nextPath = [...current.path, edge]
      if (edge.to === targetRegime) {
        return nextPath
      }
      visited.add(edge.to)
      queue.push({ node: edge.to, path: nextPath })
    }
  }

  return null
}
