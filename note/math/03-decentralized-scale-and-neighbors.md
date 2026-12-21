# Decentralized Topologies, Population Scale, and Neighboring Societies

Formal specification of `Loom.ScaleAndNeighbors` and `code/base/scale-and-neighbors.ts`.

## 1. Eight Coordination Topologies Compared

"Decentralized" is not one architecture. The table below summarizes parameterized `L1/L2` topology rubric profiles (`COORDINATION_TOPOLOGIES` in `code/base/scale-and-neighbors.ts`, stylized comparative inputs rather than empirical measurements or Lean theorems) comparing six distributed or federated topologies, one centralized sovereign state, and one two-speed federated hybrid:

| Topology | Class | Crisis Trigger | Single-Node Blast Radius | Primary Strengths | Primary Failure Modes |
| --- | --- | --- | --- | --- | --- |
| Direct Horizontal Assembly | decentralized | `5` steps | `10%` | Zero intermediaries, equal face-to-face voice | Exact Handshaking Lemma tie load ($N - 1$) exceeds attention cap $D$ once $N > D + 1$ |
| Polycentric Ostrom Federation | federated | `4` steps | `5%` | Matches nested resource basins, tiny local blast radius | Multi-tier ratification lags sudden continental shocks |
| Decentralized Price Market | decentralized | `1` step | `15%` | $O(1)$ local price signals scale to hundreds of millions | Wealth concentrates into hubs, cannot enforce pauses or defense alone |
| Cryptographic Protocol and Escrow Mesh | decentralized | `2` steps | `25%` | Deterministic settlement removes executive gatekeepers | Oracle and physical-enforcement wall, Sybil attacks, stake plutocracy, crisis rigidity |
| Federated Guild and Cooperative Network | federated | `4` steps | `8%` | Dispersed productive equity, solidarity shock buffers | Insider gatekeeping risk, limited non-commercial defense financing |
| Sortition and Rotating-Jury Federation | federated | `4` steps | `10%` | Removes permanent career-politician offices at nation scale | Slow operational cadence, expert agenda-setting risk |
| Centralized Sovereign Nation-State | centralized | `1` step | `100%` | Fastest unified mobilization, last-mile physical enforcement, legible treaty counterparty | `100%` blast radius on bad leadership, severe central-to-local information compression |
| Two-Speed Federated Commonwealth | hybrid | `2` steps | `12%` | Local polycentric autonomy plus pre-agreed protocol emergency compacts | Highest institutional complexity, requires continuous audit of tier boundaries |

## 2. Population Scale Phase Transitions (Exact Handshaking Bound)

By the Handshaking Lemma, an undirected all-to-all group of $N$ people requires $N(N - 1)$ total tie endpoints ($N - 1$ ties per person). `Loom.scale_communication_wall_and_federated_escape` proves that once population exceeds $D + 1$ (`N > attentionCap + 1`, i.e. $N \ge 152$ at $D = 150$), flat all-to-all coordination strictly exceeds total human attention capacity $N \cdot D$, whereas any spanning nested hierarchy ($N \le b^k$ with $b \ge 2$ and $k \ge 5$) constructively satisfies $k \cdot b + 1 < b^k$, keeping per-person load $k \cdot b$ strictly below $N - 1$ at scale.

> **Model Grade Disclosure (`L1/L2` Parameterized Rubric).** The `5..100` numbers below (`pnpm demo:scale`, `attention_cap = 150`, `local_branching = 20`) are a parameterized **local-information and coordination fidelity rubric**, NOT an empirical test of whether sovereign states can exist at `500,000,000` (sovereign states clearly operate at that scale, with a score of `5` reflecting severe central-to-local upward reporting compression rather than non-existence).

| Topology | `50` | `500` | `50,000` | `5,000,000` | `500,000,000` |
| --- | --- | --- | --- | --- | --- |
| Direct Horizontal Assembly | `85` | `FAIL` | `FAIL` | `FAIL` | `FAIL` |
| Polycentric Ostrom Federation | `85` | `85` | `85` | `73` | `67` |
| Decentralized Price Market | `85` | `85` | `51` | `51` | `51` |
| Cryptographic Protocol and Escrow Mesh | `85` | `67` | `33` | `33` | `33` |
| Federated Guild and Cooperative Network | `85` | `85` | `85` | `73` | `67` |
| Sortition and Rotating-Jury Federation | `85` | `85` | `85` | `73` | `67` |
| Centralized Sovereign Nation-State | `85` | `85` | `43` | `15` | `5` |
| Two-Speed Federated Commonwealth | `85` | `85` | `85` | `73` | `67` |

## 3. Why Decentralization Alone Does Not Prevent Capture

`Loom.decentralized_sybil_and_plutocracy_capture_wall` proves two single-actor capture pathways inside decentralized networks with zero central government:

1. **Sybil Capture:** An attacker creating $S > M$ fake identities holds strictly over half of combined votes ($2 S > S + M$).
2. **Plutocratic Whale Capture:** A single actor holding $2 \cdot W_{\text{whale}} > W_{\text{total}}$ controls strict majority over all remaining participants.

Unique verified personhood and single-actor stake ceilings ($2 \cdot W_{\max} < W_{\text{total}}$) block single-actor takeover (while multi-whale coalitions and physical off-ledger enforcement remain separate boundaries modeled in `scale-and-neighbors.ts`).

## 4. Centralized Nodes vs. Federated Autonomy

`Loom.multi_scale_blast_radius_vs_mobilization_tradeoff` formalizes the exact structural tension between sovereign hubs and federated nodes: splitting $N = m \cdot s$ people into $m \ge 2$ isolated federated nodes shrinks single-node failure blast radius from $m \cdot s$ to $s$, while a single command trigger activates in `1` step versus $k \ge 2$ multi-tier consensus steps.

## 5. Interacting Neighboring Societies with Costly Border Shields

`Loom.inter_society_asymmetric_interaction_equilibrium` formalizes border contact between Pausing Society $A$ and aggressive Neighbor $B$ with **bounded drain neutralization** (never exceeding `peacefulMapValue`) and **explicit shield maintenance cost** `shieldCost >= 0`:

- **Unshielded Contact (`shield = 0`, `cost = 0`):** Cross-border raid (`35`) plus spillover (`20`) drops Society $A$ to `45 < 70` (defensive mobilization) while giving Neighbor $B$ `+35` raid advantage.
- **Affordable Reciprocal Shield (`shield = 55`, `cost = 10`):** Neutralizes drain cleanly, drops Neighbor $B$'s raid advantage to `-20`, and leaves Society $A$ at `90 > 70` (honestly below `100` by the `10`-unit defense cost).
- **Prohibitively Costly Shield (`shield = 55`, `cost = 35`):** Defense burden drops Society $A$ to `65 < 70`, showing that border protection fails if its economic cost exceeds the gains from pausing.

In the stylized 8-society border ring (`pnpm demo:scale`, `6` rounds starting from `4` pausing and `4` racing societies, assuming linear club shield `15 * members` at cost `8` per member without alliance free-riding):

- **Unshielded ring (`shield = 0`):** `final_pausing = 0/8`, `final_racing = 8/8`.
- **Weak club ring (`shield = 4/member`, `cost = 4`):** `final_pausing = 0/8`, `final_racing = 8/8`.
- **Reciprocal treaty-club ring (`shield = 15/member`, `cost = 8`):** `final_pausing = 8/8`, `final_racing = 0/8`.
