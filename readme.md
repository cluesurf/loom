<br/>
<br/>

<h3 align='center'>Loom Theory</h3>
<p align='center'>
  A general formal model of societal systems
</p>
<p align='center'>
  <b>A strictly discrete, deterministic model of how societies coordinate, why competitive systems race blindly instead of pausing, why top-down control triggers bribery and blindness, how systems solve or neglect poverty and disease, and which institutional mechanisms support safe collective deliberation.</b>
</p>
<p align='center'>
  <a href='#the-idea-in-plain-terms'>How It Works</a> ·
  <a href='#five-stage-mental-ladder'>Mental Ladder</a> ·
  <a href='#why-societies-do-not-just-pause'>Why Pausing Fails</a> ·
  <a href='#a-seven-axis-institutional-design-lattice'>Design Lattice</a> ·
  <a href='#human-outcomes-and-regime-transitions'>Human Outcomes</a> ·
  <a href='#decentralized-topologies-vs-centralized-nodes'>Decentralized vs. States</a> ·
  <a href='#population-scale-2-to-1-trillion-and-neighboring-societies'>Scale and Neighbors</a> ·
  <a href='#models-that-support-coordinated-pausing'>Pause Mechanisms</a> ·
  <a href='#why-high-welfare-pause-systems-get-blocked'>Why It Gets Blocked</a> ·
  <a href='#foundation-theorems'>Theorems</a> ·
  <a href='#empirical-evidence-and-real-world-trade-offs'>Evidence</a> ·
  <a href='#scope-and-hard-walls'>Hard Walls</a> ·
  <a href='#verification-and-reproduction'>Verify</a>
</p>

<br/>

## The Idea in Plain Terms

Look at how modern economies actually behave. In many high-stakes domains, competitive capitalism acts like a crowd hacking through thick weeds as fast as possible just to reach the other side first. Fast decentralized trial-and-error works well for **reversible, local choices** where mistakes are cheap and easily undone. The breakdown happens on **irreversible, shared-substrate bets** (climate, ecosystems, urban lock-in, financial stability, frontier technology), where pausing to map the terrain before committing prevents permanent lock-in or collapse.

Yet societies almost never pause on those irreversible bets. And whenever someone proposes fixing it by putting a central committee or leader in charge to make everyone stop and plan carefully, a different set of failures appears immediately: who gets to be in charge, who bribes them, how they restrict personal freedom to enforce compliance, and how they go blind when local reality moves faster than reports travel upward.

Meanwhile, decentralized market capitalism avoids having one single boss over daily trade, yet it brings its own structural failures: short-sighted preemption races, solvency pressure on cash-constrained households and small firms, unpriced ecological damage, under-investment in public health and basic needs relative to elite luxury sinks, and wealth concentration large enough to bribe politicians and capture regulators anyway.

Loom Theory turns this puzzle into a formal mathematical and computational system without picking a political ideology up front. Instead of debating slogans, Loom represents discrete institutional configurations inside a **seven-axis orthogonal design lattice** (`53,760` rule combinations, `45,000` structurally coherent under four consistency checks), maps `18` canonical historical and theoretical societal archetypes (from isolated hunter-gatherer bands to two-speed federated commonwealths) onto exact coordinates, ranks societal systems across population scales from **`2` people (dyad) to `1,000,000,000,000` (1 trillion)** (stylized `L1/L2` rubric), models why high-welfare pause systems get blocked in real-world political and evolutionary selection, proves threshold walls inside Lean `4.35.0`, and evaluates parameterized `L1/L2` scenarios across **six primitive domestic axes** (plus derived composite welfare `Welf*`):

1. **Pause Stability (`Paus`):** whether coordinated deliberation survives defection pressure.
2. **Ecological Viability (`Ecol`):** whether shared physical substrates stay above irreversible collapse thresholds.
3. **Local Adaptability (`Adap`):** response speed and signal fidelity when reversible local conditions shift rapidly.
4. **Anti-Capture Resilience (`Anti`):** integer safety margins against both central-official bribery and wealthy-oligarch regulatory capture.
5. **Survival Security (`Surv`):** whether cash-constrained households and firms remain solvent across a standardized 3-round shock or pause horizon.
6. **Individual Autonomy (`Auto`):** freedom of speech, dissent, and reversible personal choice without top-down permission.

Every formal proof and integer simulation in `@cluesurf/loom` uses exact integer arithmetic and zero randomness so every theorem and simulation output reproduces identically on any machine.

## Five-Stage Mental Ladder

You can build the complete picture of Loom Theory in five stages, climbing from a simple two-move race up to multi-scale societal transitions.

1. **Preemption Races in the Weeds.** Start with agents facing unknown terrain where everyone can either `hack` blindly right now or `pause` to survey the best route. Even when every single participant agrees that `all-pause` beats `all-hack`, any individual who pauses while a rival hacks loses the territory, market share, or standard. Blind speed strictly dominates patience in one-shot irreversible races.
2. **Survival Ratchets and Unpriced Damage.** Now add fixed living costs, rent, debt service, and shared ecological stocks. Even deeply patient actors cannot pause if their liquid buffer runs out before deliberation finishes. At the same time, each fast move gives its private gain to one actor while spreading its damage across everyone else, draining the shared commons below recovery.
3. **Who Is in Charge and Dual Capture.** Now try the obvious fix: put an authority in charge to stop the race. Concentrating discretionary power into one gatekeeper immediately creates a high-value bribery target. Yet leaving everything to unthrottled markets fails by mirror symmetry: winners concentrate private wealth until they acquire budget feasibility to buy politicians and regulators to waive safety rules.
4. **Coercion vs. Freedom and the Slow Center.** Now compare top-down developmental states (such as modern China) against liberal market democracies. Strong sovereign command can mobilize multi-decade infrastructure or clean-energy buildouts faster than fragmented spot markets, yet it buys that steering by restricting individual civic autonomy, distorting upward local reports, and concentrating leadership risk.
5. **Two-Speed Pause-and-Steer Protocols.** Finally, separate **irreversible shared-substrate moves** from **reversible local experiments**. Keep reversible local trade fast and decentralized so society avoids slow-center blindness. Gate only high-externality irreversible commitments using four coupled mechanisms: an unconditional survival floor funded from real output, conditional escrow bonds (narrowing and splitting discretion onto open rotating juries), externality pricing, and automatic time-bounded sunsets paired with wealth dispersion.

## Why Societies Do Not Just Pause

Loom Theory isolates **seven exact structural mechanisms** explaining why societies do not simply pause and do things right, formalized in [`note/math/01-preemption-and-pause-mechanisms.md`](note/math/01-preemption-and-pause-mechanisms.md) and [`note/math/02-societal-hard-walls.md`](note/math/02-societal-hard-walls.md):

| Structural Trap | Exact Mechanism | Primary Module |
| --- | --- | --- |
| **1. First-Mover Preemption** | When first-mover capture beats coordinated surveying ($R_{\text{first}} > V_{\text{map}}$) and crowded racing beats pausing alone ($R_{\text{race}} > V_{\text{sucker}}$), `hack` strictly dominates `pause` in one-shot irreversible races despite $V_{\text{map}} > R_{\text{race}}$. | `Loom.PreemptionDilemma` |
| **2. Survival-Coupling Debt Ratchet** | Rent, debt service, and basic subsistence drain reserves every round. Whenever liquid buffer $w_0 < \tau \cdot C_{\text{fixed}}$, pausing hits insolvency before deliberation finishes regardless of how large the long-term payoff is. | `Loom.SurvivalAndExternalities` |
| **3. Unpriced Externality Drift** | Under symmetric $1/n$ sharing, a move giving private gain $g$ while imposing shared damage $E$ yields positive private return whenever $n \cdot g > E$ even while destroying aggregate welfare ($g < E$), driving finite stocks below viability. | `Loom.SurvivalAndExternalities` |
| **4. Irreversible Path Lock-In** | Fast blind action commits society to a local basin $U_{\text{local}}$ with switching barrier $K_{\text{switch}} > U_{\text{global}} - U_{\text{local}}$. Once locked in, switching afterward yields strictly less than staying trapped. | `Loom.OptionValueAndLockIn` |
| **5. Dual Capture and Bribery** | Putting one central boss in charge enables direct authority bribery ($W_{\text{disc}} > C_{\text{corrupt}}$). Leaving wealth unthrottled gives top private wealth budget feasibility to buy regulatory boards ($W_{\text{top}} > k_{\text{reg}} \cdot C_{\text{corrupt}}$). | `Loom.SocietalHardWalls` |
| **6. Information Latency and Compression** | Forcing every local choice through slow central deliberation ($\tau_{\text{delib}} > \tau_{\text{shift}}$) forces positive lag $\ge 1$ step, and narrow upward reports ($k < m$ bits) force $2^k < 2^m$ state collisions precluding lossless recovery. | `Loom.SocietalHardWalls` |
| **7. Open-Border External Rivalry** | Even if one society solves all six traps domestically, an outside rival unbound by internal escrow gates re-introduces preemption whenever $R_{\text{ext}} - D_{\text{shield}} > V_{\text{peace}}$. | `Loom.SocietalHardWalls` |

## A Seven-Axis Institutional Design Lattice

Loom models discrete institutional configurations inside a seven-axis orthogonal design lattice ([`code/base/design-space.ts`](code/base/design-space.ts), [`code/proof/Loom/DesignSpace.lean`](code/proof/Loom/DesignSpace.lean)). This finite taxonomy covers a stylized structural slice of coordination incentives and does not exhaust monetary regimes, independent judiciaries, mixed multi-sector ownership, or cultural norms:

$$\Sigma = (\mathcal{C}, \mathcal{O}, \mathcal{S}, \mathcal{T}, \mathcal{E}, \mathcal{I}, \mathcal{G}), \qquad \lvert \mathcal{L} \rvert = 7 \cdot 6 \cdot 4 \cdot 5 \cdot 4 \cdot 4 \cdot 4 = 53{,}760.$$

- **Allocation ($\mathcal{C}$, 7):** `decentralized_market` (spot prices), `central_command` (hierarchical quotas), `commons_covenant` (local shared-pool rules), `gift_reciprocity` (non-priced solidarity), `quadratic_deliberative` (convex preference voting and funding), `sortition_federation` (rotating citizen assemblies, modeled deterministically without an RNG while real-world sortition uses lotteries), `protocol_escrow` (verifiable conditional commitment contracts).
- **Ownership ($\mathcal{O}$, 6):** `private_exclusive` (individual or shareholder residual control), `common_stewardship` (indivisible shared stewardship), `public_sovereign` (state title), `cooperative_member` (worker or user joint equity), `harberger_partial` (continuous self-assessed partial common ownership where holders pay a holding tax on their declared buyout price), `usufruct_temporal` (active-use rights reverting on disuse).
- **Survival Coupling ($\mathcal{S}$, 4):** `coupled_market_survival`, `conditional_safety_net`, `unconditional_subsistence_floor`, `mutual_aid_pool`.
- **Tempo and Commitment Gate ($\mathcal{T}$, 5):** `unthrottled_preemption`, `unilateral_delay_only`, `synchronized_deliberation_window`, `assurance_threshold_gate`, `option_value_escrow`.
- **Externality Accounting ($\mathcal{E}$, 4):** `unpriced_externalities`, `pigouvian_internalization` (per-unit externality fees equal to external harm), `hard_ecological_cap`, `shared_stock_equity`.
- **Information Architecture ($\mathcal{I}$, 4):** `price_only_compressed`, `hierarchical_report`, `open_telemetry_audit`, `deliberative_exploration`.
- **Governance and Enforcement ($\mathcal{G}$, 4):** `exit_competition`, `coercive_monopoly`, `polycentric_graduated` (nested local and federated rules with graduated sanctions), `constitutional_veto_sunset`.

A TypeScript structural coherence filter (`assessConfigurationCoherence`) partitions all `53,760` points into `45,000` coherent designs and `8,760` contradictory combinations (such as central command without enforcement or hard ecological caps without monitoring).

### Parameterized Scenario Comparison of Eighteen Canonical Archetypes (`L1/L2` Rubric)

> **Model Grade and Column Legend.** Unlike the parameter-free Lean theorems below, this table is a **parameterized deterministic scenario rubric (`L1/L2`)** generated from explicit axis-to-parameter mappings (`deriveInstitutionalMechanics` in `code/base/societal-evaluator.ts`, live output from `pnpm demo:societies`) on a 6-agent anonymous stress world. Every `0..100` number is a comparative scenario index (higher is stronger), NOT an empirical national statistic. `Code` is the exact mixed-radix lattice index (`0..53759`). `Welf*` is a derived composite summary excluded from Pareto checks. `Capture (A/R)` reports whether Central Authority (`A`) or Regulatory Board (`R`) capture thresholds are breached. `Border` reports whether an outside rival breaks domestic pause (`OPEN`) or is deterred (`SHIELD`). `Pareto (6D)` marks models undominated within these `18` archetypes across the **six primitive domestic axes** (`Paus`, `Ecol`, `Adap`, `Anti`, `Surv`, `Auto`). Note that `Isolated Hunter-Gatherer Band` scores modestly on this anonymous industrial stress world yet ranks `#1` at small isolated scale (`N = 2..30`) in the full scale ranking below.

| Societal Archetype | Code | Welf* | Paus | Ecol | Adap | Anti | Surv | Auto | Capture (A/R) | Border | Pareto (6D) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Isolated Hunter-Gatherer Band** | `25468` | `28` | `25` | `36` | `72` | `60` | `100` | `82` | `no/no` | `OPEN` | dominated |
| **Spot Competitive Capitalism** | `0` | `25` | `10` | `5` | `95` | `29` | `67` | `78` | `no/YES` | `OPEN` | dominated |
| **Financialized Rentier Capitalism** | `7` | `25` | `10` | `5` | `85` | `34` | `67` | `82` | `no/YES` | `OPEN` | dominated |
| **Regulated Welfare Capitalism** | `411` | `32` | `25` | `36` | `100` | `50` | `89` | `92` | `no/YES` | `OPEN` | **FRONTIER** |
| **State-Directed Developmental Hybrid** | `3045` | `15` | `72` | `10` | `57` | `18` | `65` | `18` | `YES/YES` | `SHIELD` | dominated |
| **Cooperative Market Socialism** | `4602` | `32` | `25` | `36` | `86` | `66` | `100` | `100` | `no/no` | `OPEN` | **FRONTIER** |
| **Georgist and Harberger Partial-Commons Market** | `6043` | `91` | `96` | `94` | `86` | `77` | `100` | `94` | `no/no` | `OPEN` | **FRONTIER** |
| **Feudal Tributary Hierarchy** | `7749` | `5` | `25` | `5` | `8` | `5` | `67` | `5` | `YES/YES` | `SHIELD` | dominated |
| **Central Command Planning** | `10725` | `7` | `72` | `10` | `8` | `28` | `65` | `5` | `YES/no` | `SHIELD` | dominated |
| **Cybernetic Open-Telemetry Planning** | `11051` | `75` | `96` | `100` | `8` | `76` | `100` | `70` | `no/no` | `OPEN` | dominated |
| **Steady-State Ecological Stewardship** | `17454` | `78` | `96` | `100` | `24` | `79` | `100` | `84` | `no/no` | `OPEN` | **FRONTIER** |
| **Ostrom Polycentric Commons** | `17770` | `46` | `62` | `100` | `24` | `75` | `76` | `74` | `no/no` | `OPEN` | dominated |
| **Guild and Craft Federation** | `20474` | `82` | `96` | `88` | `48` | `71` | `100` | `86` | `no/no` | `OPEN` | dominated |
| **Gift and Reciprocity Economy** | `30526` | `33` | `25` | `36` | `72` | `81` | `100` | `84` | `no/no` | `OPEN` | dominated |
| **Quadratic Plurality Hybrid** | `36702` | `83` | `96` | `94` | `48` | `79` | `100` | `86` | `no/no` | `OPEN` | dominated |
| **Sortition Deliberative Federation** | `40511` | `80` | `96` | `88` | `8` | `98` | `100` | `86` | `no/no` | `OPEN` | **FRONTIER** |
| **Assurance-Contract Escrow Commonwealth** | `50779` | `89` | `96` | `94` | `72` | `83` | `100` | `98` | `no/no` | `OPEN` | **FRONTIER** |
| **Paused-Exploration Deliberative Commonwealth** | `52127` | `91` | `96` | `94` | `72` | `89` | `100` | `88` | `no/no` | `OPEN` | **FRONTIER** |

Every major societal family shows structural trade-offs inside this scenario rubric:

- **Spot and Regulated Market Capitalism** achieve peak raw local adaptability (`95` to `100`) and high civic autonomy (`78` to `92`) without a central command boss (`authority capture = no`), yet fail pause stability (`10` to `25`), suffer shared-substrate depletion (unpriced in spot markets, and overridden by preemption races even with Pigouvian fees in regulated capitalism), and remain exposed to oligarchic regulatory capture (`regulator capture = YES`).
- **State-Directed Developmental Hybrids and Central Command** achieve strong unilateral macro freeze capacity (`72`) and strong unilateral border defense (`SHIELD`), yet suffer low civic autonomy (`5` to `18`), central authority capture (`authority capture = YES`, with the developmental hybrid also triggering `regulator capture = YES` from private-sector wealth concentration), and ecological leakage whenever censored hierarchical reports hide local compliance failures (`Ecol = 10`).
- **Seven archetypes sit on the 6-axis domestic Pareto frontier** within this 18-model set, and crucially **all seven remain `Border = OPEN`**, underscoring that open domestic commonwealths must build reciprocal cross-border treaties or affordable defensive shields when bordering aggressive rivals. Note also that Harberger partial common ownership introduces asset-tenure friction and under-investment risk in asset-specific non-contractible improvements (Posner and Weyl 2018).

## Human Outcomes and Regime Transitions

Beyond abstract equilibrium scores, Loom simulates whether each societal system solves concrete human needs (**poverty**, **hunger**, **preventable disease**, and **cross-border spillover harm**) rather than funneling output into a narrow top-5% luxury sink (`code/base/human-outcomes.ts`, `pnpm demo:human`).

> **Model Grade (`L1/L2` Parameterized Scenario Rubric).** The numbers below are deterministic comparative scenario indices, NOT empirical national accounts or Lean theorems. Every archetype is evaluated inside the same 100-citizen anonymous modern-throughput stress environment (so `Isolated Hunter-Gatherer Band` reflects band-level informal governance exposed to an anonymous extraction economy, NOT an isolated foraging range). `Real Output` includes a stylized `+1400` lock-in-avoidance bonus for pause-gated regimes AND explicitly deducts `-500` Harberger asset-tenure/specific-investment drag (`harberger_partial`) and `-350` multi-committee escrow/deliberation overhead (`option_value_escrow`, `protocol_escrow`, `quadratic_deliberative`). `Poverty` and `Hunger` are synthetic `0..100%` cohort-adequacy indices under an exact **output-partition accounting identity** with a dynamic monotonicity floor guaranteeing `poorest_40 <= middle_40 <= upper_15 <= top_5` per capita across all `53,760` lattice points.

| Representative Archetype | Real Output | Poverty | Hunger | Disease | Top-5% Capture | Essentials + Health | Spillover Harm |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Isolated Hunter-Gatherer Band | `6316` | `30%` | `0%` | `63` | `9%` | `71%` | `76` |
| Spot Competitive Capitalism | `6960` | `72%` | `40%` | `95` | `42%` | `38%` | `98` |
| Regulated Welfare Capitalism | `7100` | `57%` | `15%` | `71` | `23%` | `60%` | `66` |
| Central Command Planning | `4524` | `79%` | `52%` | `95` | `17%` | `64%` | `98` |
| State-Directed Developmental Hybrid | `5896` | `72%` | `30%` | `95` | `25%` | `58%` | `98` |
| Cooperative Market Socialism | `6708` | `21%` | `0%` | `53` | `9%` | `73%` | `76` |
| Georgist and Harberger Partial-Commons Market | `8158` | `0%` | `0%` | `38` | `9%` | `73%` | `5` |
| Assurance-Contract Escrow Commonwealth | `8266` | `0%` | `0%` | `23` | `9%` | `74%` | `5` |
| Paused-Exploration Deliberative Commonwealth | `7766` | `12%` | `0%` | `34` | `9%` | `74%` | `5` |

Full 18-archetype table and formal transition graph live in [`note/math/04-human-outcomes-and-transitions.md`](note/math/04-human-outcomes-and-transitions.md). Using `code/base/transitions.ts` (`pnpm demo:transitions`) and `Loom.Transitions`, Loom maps each regime's success points, failure thresholds, shock trajectories, and shortest non-coercive staged reform paths:

- **Neolithic Scale and Sedentism Split:** `Isolated Hunter-Gatherer Band` + `scale_expansion` ($N > 151$) -> `Ostrom Polycentric Commons` (federated watershed rules), whereas `external_rival_race` (storable surplus plus loss of geographic isolation) -> `Feudal Tributary Hierarchy`.

- **Capture and Hardening Spiral:** `Spot Capitalism` + `wealth_concentration` -> `Financialized Rentier` + `debt_liquidity_crunch` -> `State-Directed Developmental Hybrid`.
- **Command Shortage Escape:** `Central Command` + `hayekian_info_shortage` -> `State-Directed Developmental Hybrid` + `democratic_reform_wave` -> `Regulated Welfare Capitalism`.
- **Staged Non-Coercive Reform Path (`3` hops, cost `55`):** `Spot Capitalism -> Regulated Welfare Capitalism -> Georgist/Harberger Market -> Paused-Exploration Commonwealth` (a concrete multi-stage path illustrating the generic two-stage cost-conserving bridge inequality in `Loom.reform_transition_requires_bridge_viability`).
- **Honest Regression Transitions:** Even `Paused-Exploration Commonwealth` regresses to `Regulated Welfare Capitalism` if classification juries are captured (`capture_erosion`), or hardens toward `State-Directed Developmental Hybrid` under an unshielded aggressive rival (`external_rival_race`).

## Decentralized Topologies vs. Centralized Nodes

Decentralization is not a single alternative to nation-states. Loom models eight distributed or federated topologies (from a 2-person dyad and isolated foraging band up to polycentric and sortition federations), one centralized sovereign state, and one two-speed hybrid (`code/base/scale-and-neighbors.ts`, [`note/math/03-decentralized-scale-and-neighbors.md`](note/math/03-decentralized-scale-and-neighbors.md)):

> **Model Grade (`L1/L2` Parameterized Topology Rubric).** Viable spans, crisis trigger steps, and single-node blast-radius percentages below are stylized comparative rubric parameters (`COORDINATION_TOPOLOGIES`), NOT empirical measurements or Lean theorems.

| Topology | Class | Viable Span | Crisis Trigger | Single-Node Blast Radius | Primary Strengths | Primary Failure Modes |
| --- | --- | --- | --- | --- | --- | --- |
| **Dyadic Pair / Household Covenant** | decentralized | `2..12` | `1` step | `50%` | `1` direct tie at $N = 2$ (man and woman), zero bureaucracy, instant mutual care | Breaks beyond household span ($N > 12$), zero specialist depth ($N < M$), unshielded against organized rivals |
| **Isolated Hunter-Gatherer Band** | decentralized | `10..151` | `2` steps | `10%` | Zero Dunbar overload, reverse-dominance leveling, mutual-aid food sharing, natural distance shield | Collapses above $N > 151$, below industrial specialist scale ($N < M$), breaks under dense rival contact |
| **Direct Horizontal Assembly** | decentralized | `2..151` | `5` steps | `10%` | Zero intermediaries, equal face-to-face voice | Direct ties per person ($N - 1$) exceed human attention capacity $D$ once $N > D + 1$ |
| **Polycentric Ostrom Federation** | federated | `30..1T` | `4` steps | `5%` | Matches nested physical basins and habitats with async $O(\log N)$ scaling | Multi-tier ratification lags sudden continental crises |
| **Decentralized Price Market** | decentralized | `30..1T` | `1` step | `15%` | Scales asynchronously across regional price zones via $O(1)$ local signals | Wealth silently re-centralizes into oligarchic hubs, cannot enforce pauses or defense alone |
| **Cryptographic Protocol and Escrow Mesh** | decentralized | `1.5K..10B` | `2` steps | `25%` | Deterministic settlement removes executive gatekeepers | Oracle and physical enforcement walls, Sybil and whale capture, breaks across `100B–1T` light-cone lag |
| **Federated Guild and Cooperative Network** | federated | `30..1T` | `4` steps | `8%` | Dispersed productive ownership and solidarity buffers across habitats | Insider gatekeeping risk without open entry and sunsets |
| **Sortition and Rotating-Jury Federation** | federated | `1.5K..1T` | `4` steps | `10%` | Removes permanent career-politician offices up to interplanetary scale | Slow operational cadence, expert agenda-setting risk |
| **Centralized Sovereign Nation-State** | centralized | `1.5K..10B` | `1` step | `100%` | Fastest unified mobilization, physical last-mile enforcement, legible treaty counterparty | `100%` leadership blast radius, severe compression at `100M–10B`, physically broken by light-cone lag at `100B–1T` |
| **Two-Speed Federated Commonwealth** | hybrid | `1.5K..1T` | `2` steps | `12%` | Autonomous local habitats plus fast local markets and async emergency/escrow compacts | Highest design complexity and continuous tier-boundary audit overhead |

Two Lean theorems (alongside the Handshaking attention bound, isolated-band closure, specialist-scale wall, and light-cone latency theorems below) explain why pure decentralization does not automatically replace sovereign states:

1. **Decentralized Single-Actor Capture Wall (`Loom.decentralized_sybil_and_plutocracy_capture_wall`):** Removing a central government leaves anonymous peer networks open to Sybil fake-identity splitting ($2 S > S + M$) and stake-weighted networks open to whale takeover ($2 \cdot W_{\text{whale}} > W_{\text{total}}$). Separately, software protocols cannot physically stop kinetic or off-ledger defection without physical enforcement nodes (`scale-and-neighbors.ts`).
2. **Blast-Radius vs. Mobilization Trade-Off (`Loom.multi_scale_blast_radius_vs_mobilization_tradeoff`):** Splitting $N = m \cdot s$ people into $m \ge 2$ isolated federated nodes shrinks a single-node leadership failure from $m \cdot s$ victims down to $s$, while a centralized sovereign hub activates in `1` step versus $k \ge 2$ multi-tier consensus steps during a sudden continental emergency.

## Population Scale (`2` to `1 Trillion`) and Neighboring Societies

The minimum cooperative and reproductive social unit starts at **`N = 2` (man and woman)** because a solitary individual (`N = 1`) has zero social ties and zero risk-pooling partner (`Loom.isolated_small_band_pause_and_solitary_ceiling`). From `2` people up to `1,000,000,000,000` (1 trillion), four mathematical and physical phase transitions reshape which societal architectures remain feasible:

- **Isolated Hunter-Gatherer Bands (`N = 2..151`):** Inside face-to-face attention capacity ($N \le D + 1 = 151$), pooled buffers cover shocks that overwhelm a solitary actor and natural geographic distance (`borderAdjustmentShield >= raid + spillover` at zero military cost) closes external border preemption without a state (`Loom.isolated_small_band_pause_and_solitary_ceiling`). Ethnographic studies of *immediate-return nomadic* foragers without storable surplus further document repeated lifetime visibility, mutual-aid food sharing, and reverse-dominance leveling curbing bosses and hoarding (Case I in [`empirical-societal-casebook.md`](note/evidence/empirical-societal-casebook.md)). The exact price is the **Minimum Efficient Scale Specialist Wall** (`Loom.minimum_efficient_scale_threshold_wall`): by constructive Pigeonhole induction, whenever $N < M$ no staffing assignment can cover $M$ distinct specialist roles (hospitals, labs, industrial supply chains), and losing geographic isolation (`N = 30`, dense neighbor contact) drops foraging bands sharply from `92` to `68`.
- **The Dunbar / Handshaking Edge (`N > 151`):** Once $N > D + 1$, flat all-to-all coordination strictly exceeds human attention capacity (`Loom.scale_communication_wall_and_federated_escape`), collapsing horizontal assemblies and foraging bands permanently while unlocking multi-tier federations, markets, escrows, and sovereign states.
- **Planetary Unification (`N = 10B`, `8` nested tiers at $b = 20$):** Reaching full Earth scale closes external planetary borders (leaving internal bloc coordination and shared atmospheric ceilings as the primary challenge).
- **Orbital and Interplanetary Light-Cone Wall (`N = 100B` to `1T`, `9..10` tiers):** In this stylized spatial-dispersion scenario, physical signal separation (not headcount $N$ alone) drives round-trip delay past local operational shift cadence (`signalRoundTripLatency > localShiftInterval`), forcing synchronous central lag $\ge 1$ even at `0` tiers (`Loom.macro_scale_lightcone_and_hierarchy_latency_wall`). Synchronous centralized sovereign states and synchronous global cryptographic ledgers both fail (`FAIL`), leaving asynchronous locally autonomous architectures (`5/10` topologies and `11/18` archetypes below, including decentralized regional price markets, federated guilds, sortition federations, and polycentric or two-speed compacts) feasible across light-cone lag.

> **Model Grade (`L1/L2` Parameterized Scale Rubric).** The `5..100` scores below (`pnpm demo:scale`) are stylized comparative indices of **local-information and coordination fidelity** across `10` scales from `2` to `1,000,000,000,000`, NOT empirical national measurements or Lean theorems. `FAIL` marks structural infeasibility (below minimum institutional scale, above Dunbar attention cap, or broken by interplanetary light-cone latency).

| Topology | `2` | `30` | `150` | `1.5K` | `50K` | `1M` | `100M` | `10B` | `100B` | `1T` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dyadic Pair / Household Covenant | `94` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` |
| Isolated Hunter-Gatherer Band | `FAIL` | `92` | `68` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` |
| Direct Horizontal Assembly | `88` | `88` | `88` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` | `FAIL` |
| Polycentric Ostrom Federation | `FAIL` | `87` | `87` | `87` | `87` | `83` | `75` | `71` | `63` | `55` |
| Decentralized Price Market | `FAIL` | `85` | `85` | `85` | `51` | `51` | `51` | `51` | `47` | `43` |
| Cryptographic Protocol and Escrow Mesh | `FAIL` | `FAIL` | `FAIL` | `67` | `33` | `33` | `33` | `33` | `FAIL` | `FAIL` |
| Federated Guild and Cooperative Network | `FAIL` | `83` | `83` | `83` | `83` | `79` | `71` | `67` | `59` | `51` |
| Sortition and Rotating-Jury Federation | `FAIL` | `FAIL` | `FAIL` | `84` | `84` | `80` | `72` | `68` | `60` | `52` |
| Centralized Sovereign Nation-State | `FAIL` | `FAIL` | `FAIL` | `85` | `43` | `29` | `5` | `5` | `FAIL` | `FAIL` |
| Two-Speed Federated Commonwealth | `FAIL` | `FAIL` | `FAIL` | `90` | `90` | `86` | `78` | `74` | `66` | `58` |

### Full Ranking of All `18` Societal Systems from `2` People to `1 Trillion` People (`L1/L2` Rubric)

> **Model Grade (`L1/L2` Parameterized Scale Ranking).** Deterministic output from `rankArchetypesAcrossAllScales()` (`pnpm demo:scale`), combining domestic institutional rubric scores with archetype-derived scale viability, geographic isolation vs. neighbor contact, and light-cone latency constraints (NOT empirical predictions or Lean theorems).

| Scale (`N`) | Regime | Contact Mode | Viable | `#1` Top-Ranked System | `#2` Runner-Up | `#3` Third |
| --- | --- | --- | --- | --- | --- | --- |
| `2` | Dyad / Pair | `isolated` | `2/18` | Isolated Hunter-Gatherer Band (`89`, dyad mode) | Gift and Reciprocity Economy (`87`) | none |
| `30` | Isolated Foraging Band | `isolated` | `7/18` | Isolated Hunter-Gatherer Band (`94`) | Gift and Reciprocity Economy (`90`) | Steady-State Ecological Stewardship (`84`) |
| `150` | Dunbar Village / Tribe | `neighbor_contact` | `7/18` | Steady-State Ecological Stewardship (`84`) | Guild and Craft Federation (`82`) | Ostrom Polycentric Commons (`77`) |
| `1,500` | Town / Multi-Village | `neighbor_contact` | `16/18` | Georgist and Harberger Market (`83`) | Paused-Exploration Commonwealth (`82`) | Assurance-Contract Escrow (`80`) |
| `50,000` | City-State / Basin | `neighbor_contact` | `16/18` | Georgist and Harberger Market (`83`) | Paused-Exploration Commonwealth (`82`) | Assurance-Contract Escrow (`80`) |
| `1,000,000` | Metro / Small Nation | `neighbor_contact` | `16/18` | Georgist and Harberger Market (`81`) | Assurance-Contract Escrow (`80`) | Paused-Exploration Commonwealth (`80`) |
| `100,000,000` | Continental Nation-State | `neighbor_contact` | `16/18` | Assurance-Contract Escrow (`80`) | Georgist and Harberger Market (`77`) | Paused-Exploration Commonwealth (`77`) |
| `10,000,000,000` | Planetary Civilization | `isolated` | `16/18` | Assurance-Contract Escrow (`88`) | Georgist and Harberger Market (`83`) | Paused-Exploration Commonwealth (`83`) |
| `100,000,000,000` | Orbital / Inner-Solar | `isolated` | `11/18` | Georgist and Harberger Market (`80`) | Paused-Exploration Commonwealth (`79`) | Quadratic Plurality Hybrid (`73`) |
| `1,000,000,000,000` | Interplanetary Archipelago | `isolated` | `11/18` | Georgist and Harberger Market (`76`) | Paused-Exploration Commonwealth (`76`) | Quadratic Plurality Hybrid (`70`) |

Societies also interact across borders (`Loom.inter_society_asymmetric_interaction_equilibrium`, with bounded drain neutralization and explicit shield maintenance cost):

- **Isolated Band Natural Distance Shield (`shield = 60`, `cost = 0`):** Geographic separation closes external preemption at zero standing military cost (`100 > 70`, neighbor raid advantage `-25`).
- **Unshielded Contact (`shield = 0`, `cost = 0`):** An aggressive racing neighbor (`raid = 35`, `spillover = 20`) pulls a pausing society ($V_{\text{map}} = 100$) down to `45 < 70` (defensive mobilization) while capturing `+35` raid advantage.
- **Affordable Reciprocal Shield (`shield = 55`, `cost = 10`):** Neutralizes drain, turns neighbor raid advantage negative (`-20`), and leaves the pausing society at `90 > 70` (paying the real `10`-unit defense cost). If defense becomes prohibitively expensive (`cost = 35`), pausing drops to `65 < 70` and fails.
- **Stylized 8-Society Border Ring (`4` pausing vs. `4` racing, `6` rounds):** Under unshielded borders (`0/8`) or a weak club (`0/8`), racing converts every pausing society. Under a reciprocal treaty club (`shield = 15/member`, `cost = 8/member`, assuming no alliance free-riding or escalation spiral), the treaty stabilizes and expands (`8/8`).

## Models That Support Coordinated Pausing

Inside the discrete Weeds-vs-Survey game, `Loom.PauseMechanisms` proves constructively that four coupled mechanisms are jointly sufficient to make `all-pause` a viable, time-bounded strict Nash equilibrium with negative private externality return on harmful hacking (and strictly dominant when $B_{\text{escrow}} > R_{\text{race}} - V_{\text{sucker}}$, eliminating the Stag-Hunt `all-hack` equilibrium). Pairing those four pillars with selective reversibility (`Loom.OptionValueAndLockIn`) and dual-capture dispersion (`Loom.SocietalHardWalls`) defines a two-speed architecture:

1. **Decoupled Survival Floor (Funded From Real Output):** Guarantee baseline subsistence through the deliberation window ($w_0 + F_{\text{floor}} \ge \tau \cdot C_{\text{fixed}}$) backed by real reserves or ongoing essential production.
2. **Conditional Escrow Bonds (With Open Audited Classification Juries):** Enforce bond forfeiture ($B_{\text{escrow}} > R_{\text{first}} - V_{\text{map}}$) on premature defection within binding jurisdictions. Protocol triggers do not erase human judgment on physical-world disputes, but they narrow and split discretion away from one executive boss onto open rotating classification and telemetry juries (which remain a residual capture surface requiring continuous audit).
3. **Selective Reversibility Split and Externality Pricing:** Apply pause gates and Pigouvian fees ($f^{\ast} = \frac{n - 1}{n} E$ under symmetric sharing, or $f^{\ast} = E$ for directional harm) selectively to **irreversible or high-externality moves**, while keeping reversible local experimentation fast (`Loom.reversibility_split_preserves_local_speed`).
4. **Wealth Dispersion, Rotating Audits, and Hard Sunsets:** Cap pause duration ($\tau \le \tau_{\max}$) so deliberation cannot stall behind local shift cadences, and disperse extreme wealth and single-gatekeeper discretion so both capture branches close (`Loom.dual_capture_symmetry_authority_and_wealth`).

Every single pillar is isolated and tested in the paired negative-control ablation suite (`pnpm demo:pause-gate`, where Pillar 4 keeps solvency intact at `deliberationRounds = 3` while tightening `maximumSunsetRounds = localShiftInterval = 2`):

| Protocol Variant | Pause Eq | Viable | Ext Closed | Sunset | Gain | Auth Cap | Reg Cap | Border | Internal Gate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `full_four_pillar_protocol` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `ok` | `ok` | `PASS` |
| `ablation_drop_survival_floor` | `NO` | `NO` | `YES` | `YES` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_escrow_gate` | `NO` | `YES` | `YES` | `YES` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_externality_closure` | `YES` | `YES` | `NO` | `YES` | `60` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_breach_sunset_latency` | `YES` | `YES` | `YES` | `NO` | `60` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_concentrate_central_gatekeeper` | `YES` | `YES` | `YES` | `YES` | `60` | `FAIL` | `ok` | `ok` | `BLOCK` |
| `ablation_concentrate_private_wealth` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `FAIL` | `ok` | `BLOCK` |
| `ablation_weak_external_border_shield` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `ok` | `FAIL` | `PASS` (external wall exposed) |

## Why High-Welfare Pause Systems Get Blocked

If pause-capable commonwealths (`Georgist and Harberger`, `Assurance-Contract Escrow`, `Paused-Exploration Commonwealth`) score at the top on **conditional long-run domestic welfare**, why have zero continental nations implemented them, and why do market capitalism, state-directed hybrids, and hierarchical regimes dominate real history?

To guard against ideological bias, `Loom.AdoptionBlockers` and `code/base/adoption-blockers.ts` (`pnpm demo:blockers`, [`note/math/05-why-paused-systems-get-blocked.md`](note/math/05-why-paused-systems-get-blocked.md)) explicitly model **four structural blocking walls**:

1. **Olson Incumbent Veto Blockade (`Loom.incumbent_veto_and_jcurve_adoption_wall`):** Wealth dispersion and escrow gates inflict concentrated immediate losses on incumbent asset owners and political gatekeepers while spreading gains thinly across millions of citizens, so veto coalitions organize and block adoption even when net aggregate citizen gain is large.
2. **Electoral J-Curve Valley (`Loom.incumbent_veto_and_jcurve_adoption_wall`):** Upfront institutional disruption lands inside the current election or succession horizon (`-400`), while long-run survey and ecological gains (`+2000`) arrive after incumbents would already be ousted.
3. **Evolutionary Compound-Growth and Capital-Flight Selection (`Loom.evolutionary_compound_selection_and_complexity_fragility`):** Before ecological limits bind, fast-racing regimes that externalize costs offer higher short-run private capital returns (pulling mobile capital away) and faster compound growth (`3^10 = 59,049` vs. `2^10 = 1,024` over `10` rounds), out-growing and out-arming careful pausers despite lower per-capita human welfare.
4. **Coupled-Pillar Complexity Fragility (`Loom.evolutionary_compound_selection_and_complexity_fragility`):** A six-mechanism commonwealth fails whenever any single pillar erodes, whereas crude single-mechanism attractors (spot property rights or coercive police monopoly) self-stabilize robustly at low welfare.

> **Model Grade (`L1/L2` Selection vs. Welfare Rubric).** Live verbatim output from `pnpm demo:blockers` (stylized comparative rubric, NOT empirical econometrics or Lean theorems). The exact top six systems in real-world selection fitness are the six regimes that historically dominated large societies, while `Paused-Exploration Deliberative Commonwealth` ranks **#17 of 18 (`26`)** on raw real-world selection:

| Representative Archetype | Selection Fitness | Adopt | Growth / Capital | Simplicity | Border | Conditional Welfare |
| --- | --- | --- | --- | --- | --- | --- |
| State-Directed Developmental Hybrid | `88` | `94` | `81` | `87` | `92` | `15` |
| Feudal Tributary Hierarchy | `83` | `94` | `57` | `98` | `92` | `5` |
| Financialized Rentier Capitalism | `82` | `82` | `100` | `87` | `52` | `25` |
| Spot Competitive Capitalism | `82` | `82` | `100` | `98` | `38` | `25` |
| Regulated Welfare Capitalism | `77` | `82` | `95` | `65` | `52` | `32` |
| Central Command Planning | `70` | `94` | `19` | `87` | `92` | `7` |
| Georgist and Harberger Partial-Commons Market | `34` | `16` | `49` | `21` | `52` | `91` |
| Paused-Exploration Deliberative Commonwealth | `26` | `16` | `23` | `21` | `52` | `91` |

## Foundation Theorems

Thirty-one headline theorems across nine modules in [`code/proof/Loom/`](code/proof/Loom/) machine-check Loom's discrete integer specifications, algebraic boundary inequalities, and structural impossibility walls in Lean `4.35.0` with zero warnings, zero `sorry`, zero `Classical.choice`, zero `native_decide`, and zero custom axioms (strictly within `{propext, Quot.sound}`, verified by [`code/proof/Axioms.lean`](code/proof/Axioms.lean)):

| Module and Theorem | What It Proves |
| --- | --- |
| `Loom.design_space_exact_cardinality` | Constructive bijection between the 7-axis institutional lattice and `Fin 53760` (`7 * 6 * 4 * 5 * 4 * 4 * 4`). |
| `Loom.design_space_coordinate_injectivity` | Equal mixed-radix configuration codes force equality across all seven institutional axes. |
| `Loom.institutional_profile_axis_independence` | Two abstract 7-axis outcome vectors with identical unweighted sums can hold strictly opposite adaptability, autonomy, pause stability, ecological viability, and anti-capture values. |
| `Loom.unthrottled_preemption_hack_strictly_dominates_pause` | In one-shot preemption regimes ($n \ge 2$), `hack` strictly dominates `pause` for every count of rival hackers. |
| `Loom.preemption_equilibrium_strictly_pareto_dominated` | `all-pause` strictly Pareto-dominates the unique `all-hack` equilibrium with exact aggregate welfare loss $n \cdot (V_{\text{map}} - R_{\text{race}}) > 0$. |
| `Loom.unilateral_virtuous_pauser_penalized` | A lone virtuous pauser suffers strict displacement loss $R_{\text{race}} - V_{\text{sucker}} > 0$ while any lone defector gains $R_{\text{first}} - V_{\text{map}} > 0$. |
| `Loom.survival_coupling_forces_hack_despite_long_horizon_preference` | Coupled survival with buffer $w_0 < \tau \cdot C_{\text{fixed}}$ renders pausing insolvent even when round-1 hacking stays solvent and $V_{\text{map}} > c_{\text{hack}}$, while a decoupled floor restores viability. |
| `Loom.unpriced_externality_private_gain_destroys_aggregate_welfare` | Whenever $n \cdot g > E > g$ with zero fee, hacking yields positive scaled private return ($n \cdot g - E > 0$) while aggregate net welfare drops ($g - E < 0$). |
| `Loom.cumulative_externality_breaches_viability_floor` | From an initially viable stock $S_0 \ge V_{\min} \ge 1$, positive damage $E \ge 1$ breaches $V_{\min}$ within $S_0 + 1$ rounds, while symmetric fee $n \cdot f \ge (n - 1) \cdot E$ makes socially harmful hacking ($E > g$) privately unprofitable. |
| `Loom.premature_hack_lock_in_blocks_global_optimum` | Under $C_{\text{survey}} \ge 0$ and switching barrier $K_{\text{switch}} > U_{\text{global}} - U_{\text{local}}$, switching after lock-in yields strictly less than staying trapped. |
| `Loom.coordinated_pause_positive_real_option_value` | Pausing before irreversible commitment strictly dominates staying stuck and hacking-then-switching, preserving exact deterministic pre-commitment survey gain $U_{\text{global}} - C_{\text{survey}} - U_{\text{local}} > 0$. |
| `Loom.reversibility_split_preserves_local_speed` | In a zero-switching-cost terrain ($K_{\text{switch}} = 0$) where local trial discovers the superior route at cost $C_{\text{trial}} < C_{\text{survey}}$, mandatory pre-action surveying strictly reduces payoff by $C_{\text{survey}} - C_{\text{trial}} > 0$. |
| `Loom.four_pillar_pause_protocol_makes_all_pause_strict_equilibrium` | Floor, escrow, symmetric externality closure, and sunset jointly make `all-pause` viable, time-bounded, strict Nash with negative private externality return, and strictly dominant when $B > R_{\text{race}} - V_{\text{sucker}}$. |
| `Loom.ablation_without_escrow_restores_preemption_defection` | Removing the escrow bond (`B = 0`) immediately restores profitable unilateral defection from `all-pause`. |
| `Loom.ablation_without_survival_floor_breaks_viability` | Removing the survival floor (`F = 0`) breaks solvency viability for cash-constrained agents even when escrow remains active. |
| `Loom.ablation_without_externality_closure_or_sunset_fails` | Removing externality pricing restores harmful private profit under $n \cdot g > E$, and exceeding sunset bounds breaks bounded responsiveness. |
| `Loom.hayek_information_latency_wall` | Central latency exceeding local shift intervals forces stale lag $\ge 1$ step, and $k < m$ upward report bits yield strictly fewer report codes than states ($2^k < 2^m$), making collisions unavoidable under any encoder. |
| `Loom.dual_capture_symmetry_authority_and_wealth` | Single-official discretion and concentrated single-actor private wealth both permit full-board capture feasibility, while zero-discretion triggers, dispersed audited juries, and dispersed private wealth close both single-actor branches (majority-vote and Olson coalition pooling remain open boundaries). |
| `Loom.open_border_external_preemption_wall` | An external rival outside domestic escrow captures positive preemption advantage whenever $R_{\text{ext}} - D_{\text{shield}} > V_{\text{peace}}$ until the shield or treaty closes the gap. |
| `Loom.non_unanimous_holon_surrogate_drift` | Collapsing disagreeing subgroups ($a_1 \neq a_2$) into one institutional surrogate forces L1 trajectory discrepancy $\ge 1$, whereas unanimity yields zero error. |
| `Loom.scale_communication_wall_and_federated_escape` | By the Handshaking Lemma, flat all-to-all coordination exceeds attention capacity once $N > D + 1$, whereas spanning nested tiers ($N \le b^k$ with $b \ge 2$, $k \ge 5$) constructively satisfy $k \cdot b + 1 < b^k$, keeping per-person load $k \cdot b$ strictly below $N - 1$ at scale. |
| `Loom.decentralized_sybil_and_plutocracy_capture_wall` | Identity-free peer networks fall to single-actor Sybil majorities and stake-weighted networks fall to whale majorities, blocked for single actors by unique personhood and stake ceilings. |
| `Loom.inter_society_asymmetric_interaction_equilibrium` | An unshielded pausing society next to an aggressive neighbor falls below defensive mobilization, whereas a bounded costly reciprocal shield closes raid profit and keeps pausing above mobilization. |
| `Loom.multi_scale_blast_radius_vs_mobilization_tradeoff` | Partitioning $N = m \cdot s$ people into $m \ge 2$ isolated federated nodes shrinks single-node failure blast radius from $m \cdot s$ to $s$, while 1-step central command activates faster than $k \ge 2$ federated tiers. |
| `Loom.isolated_small_band_pause_and_solitary_ceiling` | At $N = 1$, zero rival ties exist yet shocks in `(soloBuffer, 2 * soloBuffer]` fail solo while constructively covered by every band $N \ge 2$; isolated bands ($2 \le N \le D + 1$, natural distance shield, zero military cost) stay inside Dunbar attention capacity and close border preemption without a state. |
| `Loom.minimum_efficient_scale_threshold_wall` | Constructively by finite-set Pigeonhole induction (zero `Classical.choice`), whenever $N < M$, no staffing assignment `Fin N -> Fin M` can be surjective onto all $M$ distinct specialist roles. |
| `Loom.macro_scale_lightcone_and_hierarchy_latency_wall` | Whenever physical round-trip signal delay exceeds local shift cadence (applied in stylized `100B` to `1T` spatial-dispersion scenarios), synchronous central lag is $\ge 1$ even at `0` tiers, while autonomous local habitat tiers keep `0` stale lag. |
| `Loom.inflection_point_triggers_regime_transition` | Crossing any structural stress threshold (substrate, liquidity, capture, or latency) is logically equivalent to exiting the incumbent stability basin. |
| `Loom.reform_transition_requires_bridge_viability` | Under cost conservation ($\text{stage}_1 + \text{stage}_2 \ge \text{directJumpCost}$) when a direct cold jump exceeds reserves, every zero-gain split fails solvency and any viable two-stage split strictly requires intermediate bridge gain $\ge \text{directJumpCost} - \text{reserves} \ge 1$. |
| `Loom.incumbent_veto_and_jcurve_adoption_wall` | Proves Olson concentrated incumbent veto blockade despite net-positive citizen gain, plus electoral J-curve negative within-term return despite positive full-horizon gain. |
| `Loom.evolutionary_compound_selection_and_complexity_fragility` | Constructive induction proves faster-compounding rivals (`raceGrowthFactor > pauseGrowthFactor >= 1`) strictly out-compound higher-welfare pausers at every horizon $t \ge 1$ while draining mobile capital, and coupled multi-pillar protocols fail on any single pillar break. |

## Empirical Evidence and Real-World Trade-Offs

Formal proofs establish exact properties of discrete models. Real countries illustrate those pressures in noisy historical mixtures. The comparative casebook in [`note/evidence/empirical-societal-casebook.md`](note/evidence/empirical-societal-casebook.md) maps nine documented real-world cases onto Loom's seven axes while keeping comparative history strictly separate from formal proof:

- **Immediate-Return vs. Delayed-Return Hunter-Gatherer Bands (Hadza, Ju/'hoansi, Mbuti vs. Pacific Northwest Coast):** Illustrate how low-density nomadic foraging bands (`20` to `50` people) stay egalitarian without bosses or escrow via face-to-face transparency, reverse dominance, and natural geographic separation, while dense storable-surplus foragers rapidly developed chiefdoms and territorial raiding.

- **China (State-Directed Developmental Hybrid):** Illustrates rapid top-down infrastructure and clean-tech buildout (high-speed rail, solar, wind, batteries, EVs) alongside tight restrictions on civic speech and dissent, high total industrial coal emissions (with lower per-capita emissions than the US), internal provincial involution/overcapacity races (*neijuan*), and upward local-reporting distortion.
- **United States (Spot and Financialized Market Hybrid):** Illustrates deep commercial experimentation, independent courts, broad speech protections, public basic research (DARPA, NIH, NSF), and post-2007 emissions declines alongside frontier preemption races, corporate lobbying capture, high per-capita footprint, and household survival pressure.
- **Nordic Social Democracies and Switzerland:** Illustrate high civic autonomy, low everyday administrative corruption, progressive safety nets, tripartite wage coordination (and Norwegian oil rents), and polycentric subsidiarity alongside cross-border capital constraints and slower consensus timelines.
- **Singapore, Ostrom Commons, and Mondragon Cooperatives:** Illustrate public land-lease housing and congestion pricing (paired with political speech limits and migrant-worker exclusions), centuries-long common-pool conservation nested inside enabling state law, and worker-owned industrial solidarity under outside market pressure.
- **Soviet Central Command:** Illustrates that abolishing markets does not automatically protect the environment or produce wisdom: upward reporting censorship, Hayekian shortages, Aral Sea and Chernobyl ecological disasters, and authoritarian suppression compounded together.

## Scope and Hard Walls

Loom Theory states its remaining mathematical, economic, and methodological limits plainly (see also [`note/experimental-methodology.md`](note/experimental-methodology.md)):

- **Oracle and Classification Capture Surface:** Protocol-locked escrow does not erase human judgment on physical-world disputes. Whichever rotating jury classifies moves as "irreversible" or adjudicates covert off-ledger defection remains a residual capture surface requiring open telemetry and strict rotation.
- **Limited-Liability and Bond-Collateral Wall:** Escrow bonds deter preemption only when participants can post liquid collateral covering the forfeiture bound ($w_0 \ge B_{\text{escrow}}$). Cash-poor startups, shell entities, or judgment-proof actors with $w_0 < B_{\text{escrow}}$ cannot post full bonds without mutual insurance pools, third-party underwriting, or regulatory pre-clearance.
- **Fiscal and Real-Resource Funding Wall:** Monetary transfers cannot create food, housing, or energy if everyone stops producing simultaneously. Unconditional floors during pauses require pre-accumulated real reserves or strict two-speed selectivity keeping essential output balanced.
- **Social-Choice and Incentive-Compatibility Walls:** Even after pausing cleanly, collectives still face Arrow/Condorcet preference cycling and agenda control across $\ge 3$ competing goals, Gibbard-Satterthwaite strategic voting, Myerson-Satterthwaite bilateral trade impossibility, and private misreporting of damages $E$ or reversibility.
- **Open-Border Geopolitical and Coalition Limits:** Domestic pause protocols cannot bind sovereign external rivals without credible treaties or affordable defensive shields, and real shields carry economic cost, alliance free-riding, and escalation risks.
- **Holon Compression Testbed Status:** The nested holon commuting-square engine (`code/agent/`, `code/compress/`, `test/run.ts`) models composite institutional agents ("holons": entities acting as wholes from outside while containing sub-agents inside). Its test runner (`pnpm test:holon`) currently passes `18/18` conformance tests with `0` crashes and records `2 pass / 4 scientific negative-result fail` experiments (published candidly under `note/experimental-methodology.md` rather than tuned to green).

## The Bottom Line

- **What is impossible inside Loom's modeled constraints:** No single societal architecture in Loom's lattice maximizes raw local speed, ecological conservation, individual civic autonomy, anti-capture resilience, and unilateral border defense simultaneously. Unthrottled markets hit preemption, externality, and oligarchic-capture walls. Top-down command hits Hayekian latency, authority-capture, and civic-freedom walls. Flat all-to-all assemblies hit the Handshaking attention bound once $N > D + 1$, while anonymous or stake-weighted decentralized protocols hit Sybil, whale-plutocracy, oracle, and physical-enforcement walls.
- **What supports pausing inside Loom's model (a theoretical design hypothesis, untested at continental scale):** A **two-speed federated architecture** that keeps reversible local choices fast and decentralized while gating only high-externality irreversible commitments behind four coupled rules: a real-output-funded survival floor, conditional escrow bonds, recycled externality pricing, and hard sunsets paired with wealth dispersion and rotating open-telemetry audits.
- **Why it does not win automatically:** The exact features that lift conditional long-run welfare (wealth dispersion, escrow bonds, six coupled checks, non-coercive consensus) trigger Olson incumbent vetoes, electoral J-curve rejection, short-run capital flight, slower compounding against racing rivals, and coupled-pillar fragility (`#17` of `18` on raw real-world selection fitness).
- **What stays permanently open:** Honest physical-world classification oracles, non-coercive staged transitions past incumbent vetoes, reciprocal cross-border treaties, and irreducible human pluralism over which values come first.

## Interactive Explorers and Animations

- Open [`view/loom-animations.html`](view/loom-animations.html) directly in a browser for four live deterministic Dark Instrument animations: **Weeds-vs-Survey Race vs. Coordinated Pause**, **8-Society Border Ring Propagation**, the **Interactive Societal Inflection-Point State Machine**, and **Population Scale Phase Transitions (`2` to `1 Trillion` People)**.
- Open [`view/societal-explorer.html`](view/societal-explorer.html) to inspect the **Top 3 Systems by Scale (`2` to `1 Trillion`)** right up front, view the **Real-World Selection vs. Conditional Welfare** anti-bias comparison, compare all `18` societal archetypes with hover header tooltips and inline expandable Pros/Cons/Human Outcomes, and toggle each pause pillar live.

## Verification and Reproduction

Every formal claim in this repository is tied to `31` machine-checked Lean `4.35.0` headline theorems (plus `1` manifest theorem, `32` total checked with zero warnings, zero `sorry`, zero `Classical.choice`, and zero custom axioms), `9` deterministic exact-integer TypeScript verification suites, and `6` live societal simulation demos. Full ledger: [`note/master-closure-ledger.md`](note/master-closure-ledger.md).

```bash
# Machine-check all 31 Lean 4.35.0 headline theorems and run the fail-closed axiom audit
pnpm check:lean

# Run TypeScript typecheck, MathJax hygiene gate, and all 9 fail-closed verification suites
pnpm check
pnpm check:math
pnpm verify

# Run all 6 live societal, pause-ablation, scale/neighbor, human-outcome, transition, and blocker demos
pnpm demo:societies
pnpm demo:pause-gate
pnpm demo:scale
pnpm demo:human
pnpm demo:transitions
pnpm demo:blockers

# Run the nested holon commuting-square testbed (18/18 conformance, 2 pass and 4 candid negative-result fail)
pnpm test:holon
```

## License

MIT. See [`LICENSE`](LICENSE).
