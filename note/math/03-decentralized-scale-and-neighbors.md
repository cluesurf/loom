# Decentralized Topologies, Population Scale (`2` to `1 Trillion`), and Neighboring Societies

Formal specification of `Loom.ScaleAndNeighbors` and `code/base/scale-and-neighbors.ts`.

## 1. Ten Coordination Topologies Compared

"Decentralized" is not one architecture. The table below summarizes parameterized `L1/L2` topology rubric profiles (`COORDINATION_TOPOLOGIES` in `code/base/scale-and-neighbors.ts`, stylized comparative inputs rather than empirical measurements or Lean theorems) comparing eight distributed or federated topologies, one centralized sovereign state, and one two-speed federated hybrid across population spans from `2` people (minimum reproductive and cooperative dyad: man and woman) to `1,000,000,000,000` (1 trillion):

| Topology | Class | Viable Span | Crisis Trigger | Blast Radius | Primary Strengths | Primary Failure Modes |
| --- | --- | --- | --- | --- | --- | --- |
| Dyadic Pair / Household Covenant | decentralized | `2..12` | `1` step | `50%` | `1` direct tie at $N = 2$, zero bureaucracy, instant mutual care | Breaks beyond household span ($N > 12$), zero specialist depth ($N < M$), exposed to organized rivals |
| Isolated Hunter-Gatherer Band | decentralized | `10..151` | `2` steps | `10%` | Zero Dunbar overload, reverse-dominance leveling, mutual-aid sharing, natural distance shield | Collapses above $N > 151$, below industrial specialist scale ($N < M$), breaks under dense rival contact |
| Direct Horizontal Assembly | decentralized | `2..151` | `5` steps | `10%` | Zero intermediaries, equal face-to-face voice | Exact Handshaking Lemma tie load ($N - 1$) exceeds attention cap $D$ once $N > D + 1$ |
| Polycentric Ostrom Federation | federated | `30..1T` | `4` steps | `5%` | Matches nested watershed and habitat basins with $O(\log N)$ async scaling | Multi-tier ratification lags sudden continental shocks |
| Decentralized Price Market | decentralized | `30..1T` | `1` step | `15%` | $O(1)$ local price signals scale asynchronously across regional zones | Wealth concentrates into hubs, cannot enforce pauses or closed-habitat ceilings alone |
| Cryptographic Protocol and Escrow Mesh | decentralized | `1.5K..10B` | `2` steps | `25%` | Deterministic settlement removes executive gatekeepers | Oracle and physical-enforcement wall, Sybil and whale capture, breaks across `100B–1T` light-cone lag |
| Federated Guild and Cooperative Network | federated | `30..1T` | `4` steps | `8%` | Dispersed productive equity, solidarity shock buffers across habitats | Insider gatekeeping risk, limited non-commercial defense financing |
| Sortition and Rotating-Jury Federation | federated | `1.5K..1T` | `4` steps | `10%` | Removes permanent career-politician offices up to interplanetary federations | Slow operational cadence, expert agenda-setting risk |
| Centralized Sovereign Nation-State | centralized | `1.5K..10B` | `1` step | `100%` | Fastest unified mobilization, last-mile physical enforcement, legible treaty counterparty | `100%` blast radius, severe compression at `100M–10B`, physically broken by light-cone lag at `100B–1T` |
| Two-Speed Federated Commonwealth | hybrid | `1.5K..1T` | `2` steps | `12%` | Autonomous local habitats + fast local markets + async inter-polity escrow compacts | Highest institutional complexity, continuous tier-boundary audit overhead |

## 2. Population Scale Phase Transitions (`2` to `1,000,000,000,000` People)

Four constructive Lean `4.35.0` theorems in `Loom.ScaleAndNeighbors` govern scale phase transitions from the minimum reproductive dyad ($N = 2$) through isolated foraging bands ($N = 30$) up to an interplanetary archipelago ($N = 10^{12}$):

1. **Solitary Ceiling and Isolated Foraging-Band Closure (`isolated_small_band_pause_and_solitary_ceiling`):** At $N = 1$, zero rival ties exist (`totalFlatTieEndpoints 1 = 0`), yet any idiosyncratic shock in `(soloBuffer, 2 * soloBuffer]` causes strict solitary shortfall (`shock - soloBuffer >= 1`) while constructively covered by every band of size `bandSize >= 2` (`bandSize * soloBuffer >= shock`). Inside a geographically isolated band ($2 \le N \le D + 1$ with natural distance shield covering rival raid plus spillover at zero military cost), BOTH flat attention capacity ($N(N - 1) \le N \cdot D$) AND external border closure hold simultaneously without a central state.
2. **Minimum Efficient Scale Specialist Surjectivity Wall (`minimum_efficient_scale_threshold_wall`):** Constructively by finite-set Pigeonhole induction (zero `Classical.choice`), whenever $N < M$, NO staffing assignment `Fin N -> Fin M` can be surjective onto all $M$ distinct specialist roles, proving formally why small bands cannot staff specialized medical, scientific, or multi-branch judicial machinery.
3. **Exact Handshaking Bound and Exponential Tier Escape (`scale_communication_wall_and_federated_escape`):** Once $N > D + 1$ ($N \ge 152$ at $D = 150$), flat all-to-all coordination strictly exceeds human attention capacity $N \cdot D$, whereas nested tiers ($b \ge 2$, $k \ge 5$) constructively satisfy $k \cdot b + 1 < b^k$ (`10` tiers at $b = 20$ span $20^{10} = 10.24$ trillion people).
4. **Macro-Scale Light-Cone and Hierarchy Latency Wall (`macro_scale_lightcone_and_hierarchy_latency_wall`):** Driven by physical spatial separation exceeding local shift cadence (applied in stylized `100B` to `1T` orbital/interplanetary scenarios, not headcount $N$ alone), once physical round-trip signal delay exceeds local operational shift cadence (`signalRoundTripLatency > localShiftInterval`), even a zero-tier central computer lags strictly behind local reality (`lag >= 1`), making synchronous centralized local control physically impossible while autonomous local habitat tiers maintain `0` stale lag.

> **Model Grade Disclosure (`L1/L2` Parameterized Scale Rubric).** The `5..100` scores below (`pnpm demo:scale`, `attention_cap = 150`, `local_branching = 20`, `local_shift = 3`, `light_lag = 4` at `100B` and `12` at `1T`) are a parameterized **local-information and coordination fidelity rubric**, NOT empirical national measurements or Lean theorems. `FAIL` indicates structural infeasibility (below minimum institutional scale, above Dunbar attention cap, or broken by interplanetary light-cone delay).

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

### Geographic Isolation vs. Dense Neighbor Contact at Band Scale (`N = 30`)

- **Isolated (`natural_distance_shield = 60`, `shield_cost = 0`):** `#1 Isolated Hunter-Gatherer Band (92)` | `#2 Direct Horizontal Assembly (88)`.
- **Dense Neighbor Contact (`natural_distance_shield = 0`):** `#1 Polycentric Ostrom Federation (87)`, while `Isolated Hunter-Gatherer Band` drops sharply from `92` to `68` (`loss_of_geographic_isolation_exposes_band_to_raiding`).

## 3. Full Societal Archetype Ranking from `2` People to `1 Trillion` People (`L1/L2` Rubric)

> **Model Grade Disclosure.** Each scale row below ranks all `18` canonical societal archetypes deterministically (`rankArchetypesAcrossAllScales` in `code/base/scale-and-neighbors.ts`, live verbatim output from `pnpm demo:scale`) by combining domestic institutional rubric scores with archetype-derived scale viability, isolation mode, and light-cone latency constraints. These rankings are comparative `L1/L2` model outputs, NOT empirical predictions or Lean theorems.

| Scale (`N`) | Regime Context | Contact Mode | Viable | `#1` Top-Ranked System | `#2` Runner-Up | `#3` Third |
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

## 4. Why Decentralization Alone Does Not Prevent Capture

`Loom.decentralized_sybil_and_plutocracy_capture_wall` proves two single-actor capture pathways inside decentralized networks with zero central government:

1. **Sybil Capture:** An attacker creating $S > M$ fake identities holds strictly over half of combined votes ($2 S > S + M$).
2. **Plutocratic Whale Capture:** A single actor holding $2 \cdot W_{\text{whale}} > W_{\text{total}}$ controls strict majority over all remaining participants.

Unique verified personhood and single-actor stake ceilings ($2 \cdot W_{\max} < W_{\text{total}}$) block single-actor takeover (while multi-whale coalitions and physical off-ledger enforcement remain separate boundaries modeled in `scale-and-neighbors.ts`).

## 5. Centralized Nodes vs. Federated Autonomy

`Loom.multi_scale_blast_radius_vs_mobilization_tradeoff` formalizes the exact structural tension between sovereign hubs and federated nodes: splitting $N = m \cdot s$ people into $m \ge 2$ isolated federated nodes shrinks single-node failure blast radius from $m \cdot s$ to $s$, while a single command trigger activates in `1` step versus $k \ge 2$ multi-tier consensus steps.

## 6. Interacting Neighboring Societies with Costly Border Shields

`Loom.inter_society_asymmetric_interaction_equilibrium` formalizes border contact between Pausing Society $A$ and aggressive Neighbor $B$ with **bounded drain neutralization** (never exceeding `peacefulMapValue`) and **explicit shield maintenance cost** `shieldCost >= 0`:

- **Isolated Band Natural Distance Shield (`shield = 60`, `cost = 0`):** Geographic separation neutralizes drain cleanly at zero military cost (`A_pause = 100 > 70`, `B_raid_adv = -25`).
- **Unshielded Contact (`shield = 0`, `cost = 0`):** Cross-border raid (`35`) plus spillover (`20`) drops Society $A$ to `45 < 70` (defensive mobilization) while giving Neighbor $B$ `+35` raid advantage.
- **Affordable Reciprocal Shield (`shield = 55`, `cost = 10`):** Neutralizes drain cleanly, drops Neighbor $B$'s raid advantage to `-20`, and leaves Society $A$ at `90 > 70` (honestly below `100` by the `10`-unit defense cost).
- **Prohibitively Costly Shield (`shield = 55`, `cost = 35`):** Defense burden drops Society $A$ to `65 < 70`, showing that border protection fails if its economic cost exceeds the gains from pausing.

In the stylized 8-society border ring (`pnpm demo:scale`, `6` rounds starting from `4` pausing and `4` racing societies, assuming linear club shield `15 * members` at cost `8` per member without alliance free-riding):

- **Unshielded ring (`shield = 0`):** `final_pausing = 0/8`, `final_racing = 8/8`.
- **Weak club ring (`shield = 4/member`, `cost = 4`):** `final_pausing = 0/8`, `final_racing = 8/8`.
- **Reciprocal treaty-club ring (`shield = 15/member`, `cost = 8`):** `final_pausing = 8/8`, `final_racing = 0/8`.
