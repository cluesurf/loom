# Decentralized Topologies, Population Scale, and Neighboring Societies

Formal specification of `Loom.ScaleAndNeighbors` and `code/base/scale-and-neighbors.ts`.

## 1. Eight Coordination Topologies Compared

"Decentralized" is not one architecture. Loom maps six distinct distributed and federated topologies directly against centralized sovereign nation-states and a two-speed federated hybrid:

| Topology | Class | Crisis Trigger | Single-Node Blast Radius | Core Strengths | Core Shortcomings |
| --- | --- | --- | --- | --- | --- |
| **Direct Horizontal Assembly** | decentralized | `5` steps | `10%` | Zero intermediaries, equal voice | Pairwise links scale as $N(N - 1)/2$ and collapse past Dunbar attention capacity |
| **Polycentric Ostrom Federation** | federated | `4` steps | `5%` | Matches nested resource basins, tiny local blast radius | Multi-tier ratification lags sudden continental shocks |
| **Decentralized Price Market** | decentralized | `1` step | `15%` | $O(1)$ local price signals scale to hundreds of millions | Wealth concentrates into hubs, cannot enforce pauses or border defense alone |
| **Cryptographic Protocol Mesh** | decentralized | `2` steps | `25%` | Zero discretionary officials inside settlement rules | Oracle and physical-enforcement wall, Sybil attacks, stake plutocracy, crisis rigidity |
| **Federated Guild Cooperatives** | federated | `4` steps | `8%` | Dispersed productive equity, solidarity shock buffers | Insider gatekeeping risk, limited non-commercial defense financing |
| **Sortition Rotating Federation** | federated | `4` steps | `10%` | Eliminates career-politician capture targets at nation scale | Slow operational cadence, expert agenda-setting risk |
| **Centralized Sovereign State** | centralized | `1` step | `100%` | Fastest unified mobilization, last-mile physical enforcement, legible treaty counterparty | `100%` blast radius on bad leadership, severe Hayekian compression and bribery target |
| **Two-Speed Federated Commonwealth** | hybrid | `2` steps | `12%` | Local polycentric autonomy plus pre-agreed protocol emergency compacts | Highest institutional complexity, requires continuous audit of tier boundaries |

## 2. Population Scale Phase Transitions

`Loom.scale_communication_wall_and_federated_escape` proves that once population $N$ exceeds $2 D + 1$ (where $D$ is direct human attention capacity), flat all-to-all coordination strictly exceeds total attention budget ($N(N - 1) > 2 N D$).

Live deterministic evaluation (`pnpm demo:scale`, `attention_cap = 150`, `local_branching = 20`) shows how viability shifts across five orders of magnitude:

| Topology | `50` | `500` | `50,000` | `5,000,000` | `500,000,000` |
| --- | --- | --- | --- | --- | --- |
| Direct Horizontal Assembly | `85` | `FAIL` | `FAIL` | `FAIL` | `FAIL` |
| Polycentric Ostrom Federation | `85` | `85` | `85` | `73` | `67` |
| Decentralized Price Market | `85` | `85` | `51` | `51` | `51` |
| Cryptographic Protocol and Escrow Mesh | `85` | `67` | `33` | `33` | `33` |
| Federated Guild and Cooperative Network | `85` | `85` | `85` | `73` | `FAIL` |
| Sortition and Rotating-Jury Federation | `85` | `85` | `85` | `73` | `67` |
| Centralized Sovereign Nation-State | `85` | `85` | `43` | `15` | `5` |
| Two-Speed Federated Commonwealth | `85` | `85` | `85` | `73` | `67` |

## 3. Why Decentralization Alone Does Not Prevent Capture

`Loom.decentralized_sybil_and_plutocracy_capture_wall` proves that removing a central state leaves two immediate non-state capture pathways open:

1. **Sybil Capture:** In an anonymous identity-free peer network, an attacker creating $S > M$ fake identities outvotes $M$ honest participants.
2. **Plutocratic Whale Capture:** In a stake-weighted decentralized protocol, any actor accumulating $2 \cdot W_{\text{whale}} > W_{\text{total}}$ captures strict majority control with zero central government.

Both modes require explicit defenses: verified unique personhood for civic governance and concentration ceilings ($2 \cdot W_{\max} < W_{\text{total}}$) on rule-setting stakes.

## 4. Centralized Nodes vs. Federated Autonomy

`Loom.multi_scale_blast_radius_vs_mobilization_tradeoff` proves the exact structural tension explaining why centralized sovereign nation-states persisted historically alongside why they fail catastrophically when captured:

- **Blast-Radius Advantage of Federation:** Splitting $N = m \cdot s$ people into $m \ge 2$ autonomous nodes bounds an isolated leadership failure to $s$ people rather than all $m \cdot s$ people ($m \cdot s > s$).
- **Crisis-Mobilization Advantage of Sovereign Nodes:** Under a sudden continent-wide emergency, a single command trigger activates in `1` step whereas multi-tier federated ratification requires $k \ge 2$ steps ($1 < k$).

## 5. Interacting Neighboring Societies

A society does not exist on an isolated planet. `Loom.inter_society_asymmetric_interaction_equilibrium` formalizes contact between a pausing Society $A$ and an aggressive fast-racing Neighbor $B$:

- **Unshielded Asymmetric Contact (`borderAdjustmentShield = 0`):** Neighbor $B$ captures positive raid advantage (`+35`) while cross-border raid and spillover drop Society $A$'s pause payoff to `45` (strictly below defensive mobilization `70`). Society $A$ is forced out of pausing.
- **Reciprocal Border Adjustment and Treaty Shield (`borderAdjustmentShield = 55`):** Eliminating cross-border extraction drops Neighbor $B$'s raid advantage to `-20` and restores Society $A$'s full pause payoff (`100`).

In the deterministic 8-society border ring (`pnpm demo:scale`, `6` rounds starting from `4` pausing and `4` racing societies):

- **Unshielded ring (`borderShieldPerTreatyMember = 0`):** Racing neighbors absorb or force every pausing society into defensive speed (`final_pausing = 0/8`, `final_racing = 8/8`).
- **Reciprocal treaty-club ring (`borderShieldPerTreatyMember = 15`):** Shared border adjustment makes raiding unprofitable and draws neighboring societies into the higher-welfare pausing club (`final_pausing = 8/8`, `final_racing = 0/8`).
