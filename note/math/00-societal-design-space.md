# A Seven-Axis Institutional Design Lattice

Formal specification of `Loom.DesignSpace` and `code/base/design-space.ts`.

## 1. Seven Orthogonal Institutional Axes

Rather than treating historical labels ("capitalism", "socialism", "feudalism") as indivisible monoliths, Loom Theory models discrete institutional configurations inside a finite seven-axis orthogonal lattice:

$$\Sigma = (\mathcal{C}, \mathcal{O}, \mathcal{S}, \mathcal{T}, \mathcal{E}, \mathcal{I}, \mathcal{G}).$$

> **Scope Boundary.** This seven-axis lattice models a structured slice of institutional coordination incentives (`53,760` discrete rule combinations). It does not exhaust every conceivable human society and intentionally omits monetary and credit regimes, independent judiciaries, mixed multi-sector ownership, military command structures, and cultural norms (`Loom/DesignSpace.lean`).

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

## 2. Structural Coherence Partition (TypeScript Heuristic Filter)

Not every 7-tuple in $\mathcal{L}$ is internally self-consistent. The TypeScript coherence filter `assessConfigurationCoherence` (not a Lean theorem) flags four explicit structural contradictions:

1. `central_command` paired with `exit_competition`.
2. `option_value_escrow` paired with `exit_competition`.
3. `hard_ecological_cap` paired with `price_only_compressed`.
4. `protocol_escrow` paired with `unthrottled_preemption`.

Exhaustive enumeration across all `53,760` configurations partitions the lattice into `45,000` structurally coherent designs and `8,760` contradictory combinations under those four rules.

## 3. Six Primitive Domestic Axes and Derived Composite Welfare

A society cannot be collapsed to one scalar score (`Loom.institutional_profile_axis_independence` proves constructively that two abstract 7-axis outcome vectors with identical unweighted sums can hold strictly opposite adaptability, autonomy, pause stability, ecological viability, and anti-capture profiles).

Loom's parameterized scenario evaluator (`code/base/societal-evaluator.ts`) computes `0..100` comparative indices on **six primitive domestic axes** (`Pause Stability`, `Ecological Viability`, `Local Adaptability`, `Anti-Capture Resilience`, `Survival Security`, `Individual Autonomy`) plus a **derived composite summary** (`Welf*`). Multi-objective Pareto status is computed strictly across the **six primitive domestic axes** within the 17-archetype benchmark set (excluding derived `Welf*` and external `Border`).

## 4. Eighteen Canonical Societal Archetypes (`L1/L2` Parameterized Scenario Rubric)

> **Model Grade Disclosure.** The numbers below are deterministic `L1/L2` comparative rubric outputs generated from explicit axis-to-parameter rules (`deriveInstitutionalMechanics`) on a single 6-agent anonymous stress scenario (`pnpm demo:societies`). They are NOT Lean-proved theorems or empirical national measurements. (At small geographically isolated scale `N = 2..150`, `Isolated Hunter-Gatherer Band` rises to `#1` in the scale-conditioned ranking in `03-decentralized-scale-and-neighbors.md`.)

| Archetype | Code | Welf* | Paus | Ecol | Adap | Anti | Surv | Auto | Capture (A/R) | Border | Pareto (6D) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Isolated Hunter-Gatherer Band | `25468` | `18` | `10` | `36` | `24` | `60` | `100` | `72` | `no/no` | `OPEN` | dominated |
| Spot Competitive Capitalism | `0` | `25` | `10` | `5` | `95` | `29` | `67` | `78` | `no/YES` | `OPEN` | dominated |
| Financialized Rentier Capitalism | `7` | `25` | `10` | `5` | `85` | `34` | `67` | `82` | `no/YES` | `OPEN` | dominated |
| Regulated Welfare Capitalism | `411` | `32` | `25` | `36` | `100` | `50` | `89` | `92` | `no/YES` | `OPEN` | **FRONTIER** |
| State-Directed Developmental Hybrid | `3045` | `15` | `72` | `10` | `57` | `18` | `65` | `18` | `YES/YES` | `SHIELD` | dominated |
| Cooperative Market Socialism | `4602` | `32` | `25` | `36` | `86` | `66` | `100` | `100` | `no/no` | `OPEN` | **FRONTIER** |
| Georgist and Harberger Partial-Commons Market | `6043` | `91` | `96` | `94` | `86` | `77` | `100` | `94` | `no/no` | `OPEN` | **FRONTIER** |
| Feudal Tributary Hierarchy | `7749` | `5` | `25` | `5` | `8` | `5` | `67` | `5` | `YES/YES` | `SHIELD` | dominated |
| Central Command Planning | `10725` | `7` | `72` | `10` | `8` | `28` | `65` | `5` | `YES/no` | `SHIELD` | dominated |
| Cybernetic Open-Telemetry Planning | `11051` | `75` | `96` | `100` | `8` | `76` | `100` | `70` | `no/no` | `OPEN` | dominated |
| Steady-State Ecological Stewardship | `17454` | `78` | `96` | `100` | `24` | `79` | `100` | `84` | `no/no` | `OPEN` | **FRONTIER** |
| Ostrom Polycentric Commons | `17770` | `46` | `62` | `100` | `24` | `75` | `76` | `74` | `no/no` | `OPEN` | dominated |
| Guild and Craft Federation | `20474` | `82` | `96` | `88` | `48` | `71` | `100` | `86` | `no/no` | `OPEN` | dominated |
| Gift and Reciprocity Economy | `30526` | `33` | `25` | `36` | `72` | `81` | `100` | `84` | `no/no` | `OPEN` | dominated |
| Quadratic Plurality Hybrid | `36702` | `83` | `96` | `94` | `48` | `79` | `100` | `86` | `no/no` | `OPEN` | dominated |
| Sortition Deliberative Federation | `40511` | `80` | `96` | `88` | `8` | `98` | `100` | `86` | `no/no` | `OPEN` | **FRONTIER** |
| Assurance-Contract Escrow Commonwealth | `50779` | `89` | `96` | `94` | `72` | `83` | `100` | `98` | `no/no` | `OPEN` | **FRONTIER** |
| Paused-Exploration Deliberative Commonwealth | `52127` | `91` | `96` | `94` | `72` | `89` | `100` | `88` | `no/no` | `OPEN` | **FRONTIER** |

Seven distinct archetypes sit on the 6-axis primitive domestic Pareto frontier within this 17-model benchmark set, and notably **all seven remain `Border = OPEN`** against aggressive non-member rivals, while coercive sovereign models (`Central Command`, `State-Directed Developmental Hybrid`, `Feudal`) maintain unilateral `Border = SHIELD` at the cost of severe authority capture and low civic autonomy. Note also that Harberger partial common ownership trades allocative dispersion against reduced incentive for asset-specific non-contractible improvements (Posner and Weyl 2018).
