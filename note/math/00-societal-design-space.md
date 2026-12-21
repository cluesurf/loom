# The Complete Societal Design Space

Formal specification of `Loom.DesignSpace` and `code/base/design-space.ts`.

## 1. Seven Orthogonal Institutional Axes

Rather than treating historical labels ("capitalism", "socialism", "feudalism") as indivisible monoliths, Loom Theory models any possible societal system as a point

$$\Sigma = (\mathcal{C}, \mathcal{O}, \mathcal{S}, \mathcal{T}, \mathcal{E}, \mathcal{I}, \mathcal{G})$$

inside a finite seven-axis orthogonal institutional lattice:

| Axis | Symbol | Discrete Variants | Count |
| --- | --- | --- | --- |
| Allocation and Coordination | $\mathcal{C}$ | `decentralized_market`, `central_command`, `commons_covenant`, `gift_reciprocity`, `quadratic_deliberative`, `sortition_federation`, `protocol_escrow` | `7` |
| Ownership and Residual Control | $\mathcal{O}$ | `private_exclusive`, `common_stewardship`, `public_sovereign`, `cooperative_member`, `harberger_partial`, `usufruct_temporal` | `6` |
| Survival and Floor Coupling | $\mathcal{S}$ | `coupled_market_survival`, `conditional_safety_net`, `unconditional_subsistence_floor`, `mutual_aid_pool` | `4` |
| Tempo and Commitment Gate | $\mathcal{T}$ | `unthrottled_preemption`, `unilateral_delay_only`, `synchronized_deliberation_window`, `assurance_threshold_gate`, `option_value_escrow` | `5` |
| Externality Accounting | $\mathcal{E}$ | `unpriced_externalities`, `pigouvian_internalization`, `hard_ecological_cap`, `shared_stock_equity` | `4` |
| Information Architecture | $\mathcal{I}$ | `price_only_compressed`, `hierarchical_report`, `open_telemetry_audit`, `deliberative_exploration` | `4` |
| Governance and Enforcement | $\mathcal{G}$ | `exit_competition`, `coercive_monopoly`, `polycentric_graduated`, `constitutional_veto_sunset` | `4` |

The exact discrete cardinality proved constructively in `Loom.design_space_exact_cardinality` is

$$\lvert \mathcal{L} \rvert = 7 \cdot 6 \cdot 4 \cdot 5 \cdot 4 \cdot 4 \cdot 4 = 53{,}760.$$

## 2. Structural Coherence Partition

Not every 7-tuple in $\mathcal{L}$ is internally self-consistent. `assessConfigurationCoherence` flags four explicit structural contradictions:

1. `central_command` paired with `exit_competition` (command quotas require binding enforcement).
2. `option_value_escrow` paired with `exit_competition` (escrow bonds require enforceable settlement).
3. `hard_ecological_cap` paired with `price_only_compressed` (physical stock ceilings cannot be enforced without non-price substrate monitoring).
4. `protocol_escrow` paired with `unthrottled_preemption` (escrow allocation contradicts unthrottled first-mover capture).

Exhaustive deterministic enumeration across all `53,760` configurations partitions the lattice into `45,000` structurally coherent configurations and `8,760` contradictory configurations.

## 3. Seven Orthogonal Outcome Axes

A society cannot be evaluated by one number. A coercive regime that freezes industry to protect an ecological ceiling scores high on short-run conservation while scoring low on individual autonomy and local adaptability. An unthrottled spot market scores high on local speed while collapsing on preemption stability and ecological viability.

Loom evaluates every configuration on seven separate exact-integer axes (`0` to `100`):

1. **Long-Run Welfare (`longRunWelfare`):** realized real option value, substrate survival, capture avoidance, and adaptability.
2. **Pause Stability (`pauseStability`):** whether coordinated deliberation is a stable equilibrium against unilateral defection.
3. **Ecological Viability (`ecologicalViability`):** whether shared substrate stocks stay above the irreversible viability floor under multi-round extraction pressure.
4. **Local Adaptability (`localAdaptability`):** response latency and information bandwidth when reversible local conditions shift rapidly.
5. **Anti-Capture Resilience (`antiCaptureResilience`):** exact integer safety margins against both central-authority bribery and oligarchic wealth regulatory capture.
6. **Survival Security (`survivalSecurity`):** fraction of agents remaining solvent across a standardized 3-round shock or deliberation horizon.
7. **Individual Autonomy (`individualAutonomy`):** freedom of personal action, dissent, and reversible local experimentation without coercive top-down permission.

`Loom.institutional_profile_axis_independence` proves constructively that two profiles with identical unweighted sums can hold strictly opposite values across adaptability, autonomy, pause stability, ecological viability, and anti-capture resilience.

## 4. Seventeen Canonical Societal Archetypes

Every major historical, contemporary, and proposed societal model maps onto a unique mixed-radix index in `0..53759` and is evaluated mechanically through the same simulator (`task/demo-societies.ts`):

| Archetype | Code | Welf | Paus | Ecol | Adap | Anti | Surv | Auto | Capture (A/R) | Border | Pareto |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Spot Competitive Capitalism | `0` | `22` | `10` | `5` | `95` | `16` | `67` | `78` | `YES/YES` | `OPEN` | dominated |
| Financialized Rentier Capitalism | `1` | `21` | `10` | `5` | `95` | `11` | `67` | `18` | `YES/YES` | `SHIELD` | dominated |
| Regulated Welfare Capitalism | `411` | `32` | `25` | `22` | `100` | `50` | `65` | `92` | `no/YES` | `OPEN` | dominated |
| State-Directed Developmental Hybrid | `3045` | `39` | `74` | `82` | `57` | `18` | `59` | `18` | `YES/YES` | `SHIELD` | dominated |
| Cooperative Market Socialism | `4602` | `35` | `25` | `22` | `100` | `66` | `100` | `100` | `no/no` | `OPEN` | **FRONTIER** |
| Georgist and Harberger Partial-Commons Market | `6043` | `91` | `96` | `94` | `86` | `77` | `100` | `94` | `no/no` | `OPEN` | **FRONTIER** |
| Feudal Tributary Hierarchy | `7749` | `5` | `25` | `5` | `8` | `5` | `67` | `5` | `YES/YES` | `SHIELD` | dominated |
| Central Command Planning | `10725` | `29` | `74` | `82` | `8` | `18` | `59` | `5` | `YES/YES` | `SHIELD` | dominated |
| Cybernetic Open-Telemetry Planning | `11051` | `73` | `96` | `100` | `8` | `69` | `100` | `70` | `no/no` | `OPEN` | dominated |
| Steady-State Ecological Stewardship | `17454` | `78` | `96` | `100` | `24` | `79` | `100` | `84` | `no/no` | `OPEN` | **FRONTIER** |
| Ostrom Polycentric Commons | `17770` | `46` | `62` | `100` | `24` | `75` | `88` | `74` | `no/no` | `OPEN` | dominated |
| Guild and Craft Federation | `20474` | `87` | `96` | `88` | `72` | `71` | `100` | `86` | `no/no` | `OPEN` | dominated |
| Gift and Reciprocity Economy | `30526` | `33` | `25` | `22` | `72` | `81` | `100` | `84` | `no/no` | `OPEN` | dominated |
| Quadratic Plurality Hybrid | `36702` | `88` | `96` | `94` | `72` | `79` | `100` | `86` | `no/no` | `OPEN` | dominated |
| Sortition Deliberative Federation | `40511` | `80` | `96` | `88` | `8` | `98` | `100` | `86` | `no/no` | `OPEN` | **FRONTIER** |
| Assurance-Contract Escrow Commonwealth | `50779` | `90` | `96` | `94` | `72` | `85` | `100` | `98` | `no/no` | `OPEN` | **FRONTIER** |
| Paused-Exploration Deliberative Commonwealth | `52127` | `91` | `96` | `94` | `72` | `90` | `100` | `88` | `no/no` | `OPEN` | **FRONTIER** |

Notice that six distinct archetypes sit on the multi-objective Pareto frontier across the seven domestic axes, and coercive sovereign states (`Central Command Planning`, `State-Directed Developmental Hybrid`, `Financialized Rentier Capitalism`, `Feudal Tributary Hierarchy`) additionally exhibit stronger unilateral external border shields (`SHIELD`) at the direct cost of individual civic autonomy (`5` to `18`) and internal authority capture (`YES`). No single societal model dominates every dimension simultaneously.
