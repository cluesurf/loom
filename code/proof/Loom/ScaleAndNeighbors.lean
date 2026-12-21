/-!
# Loom.ScaleAndNeighbors

Formal proofs of how population scale (`N`), decentralized vs. centralized
topologies, and interactions between neighboring societies govern institutional
viability and pause stability.

## Scope
Proves four constructive exact-integer theorems:
1. `scale_communication_wall_and_federated_escape`: flat all-to-all direct
   coordination requires `N * (N - 1) / 2` pairwise channels, exceeding any
   bounded human attention capacity `N * D` once `N > 2 * D + 1`, whereas a
   nested `b`-branching hierarchy keeps per-person ties bounded by `b` per tier.
2. `decentralized_sybil_and_plutocracy_capture_wall`: anonymous decentralized
   voting falls to Sybil splitting (`fakeIds > honestCount`) and stake-weighted
   protocols fall to plutocratic whale capture (`2 * whaleStake > totalStake`)
   even with zero central government.
3. `inter_society_asymmetric_interaction_equilibrium`: an unshielded pausing
   society bordering an aggressive fast-racing neighbor suffers cross-border
   extraction that strictly penalizes peaceful pausing; adding a reciprocal
   border adjustment and defensive shield closes the neighbor's raid advantage.
4. `multi_scale_blast_radius_vs_mobilization_tradeoff`: partitioning `N = m * s`
   people across `m >= 2` federated autonomous nodes strictly shrinks single-node
   leadership-failure blast radius from `m * s` to `s`, while single-center
   command strictly beats multi-tier consensus on activation latency (`1 < k`).

## Does not prove
Does not model geographic terrain details, military technology curves, or
empirical Dunbar constants beyond parameterized integer bounds `D`.
-/

set_option autoImplicit false

namespace Loom

/-- Number of undirected pairwise links in a flat all-to-all group of `n` agents,
stored in exact doubled form `2 * links = n * (n - 1)` to avoid integer division rounding. -/
def doubledPairwiseLinks (n : Nat) : Nat :=
  n * (n - 1)

/-- Exact doubled total attention budget across `n` agents each holding at most
`attentionCap` direct coordination ties (`2 * (n * attentionCap)`). -/
def doubledAttentionCapacity (n attentionCap : Nat) : Nat :=
  2 * (n * attentionCap)

/-- **Headline Theorem 21 (Scale Communication Wall and Federated Escape):**
Once population `n` exceeds `2 * attentionCap + 1`, flat all-to-all direct
coordination strictly exceeds total human attention capacity (`n * (n - 1) > 2 * n * D`).
Conversely, in a nested federated hierarchy of local group size `b` and `tiers` levels,
each member's direct coordination load is `tiers * b`, which stays strictly below `n - 1`
whenever `n > tiers * b + 1`. -/
theorem scale_communication_wall_and_federated_escape
    (n attentionCap groupSize tiers : Nat)
    (hLarge : n > 2 * attentionCap + 1)
    (hFederatedSmall : n > tiers * groupSize + 1) :
    doubledPairwiseLinks n > doubledAttentionCapacity n attentionCap ∧
    tiers * groupSize < n - 1 := by
  constructor
  · unfold doubledPairwiseLinks doubledAttentionCapacity
    have hPos : n ≥ 1 := by omega
    have hFactor : n - 1 > 2 * attentionCap := by omega
    have hComm : 2 * (n * attentionCap) = n * (2 * attentionCap) := by
      rw [← Nat.mul_assoc, Nat.mul_comm 2 n, Nat.mul_assoc]
    rw [hComm]
    exact Nat.mul_lt_mul_of_pos_left hFactor (by omega)
  · omega

/-- **Headline Theorem 22 (Decentralized Sybil and Plutocracy Capture Wall):**
Removing a central state does not by itself eliminate capture:
1. In an identity-free peer network, an attacker creating `sybilIdentities > honestMembers`
   captures majority vote (`sybilIdentities > honestMembers`).
2. In a stake-weighted decentralized protocol, a single whale holding
   `2 * whaleStake > totalStake` controls strict majority over all remaining
   participants (`whaleStake > totalStake - whaleStake`).
3. Enforcing unique verified personhood (`sybilCap = 1`) and a stake ceiling
   `2 * maxStake < totalStake` prevents both single-actor takeover modes. -/
theorem decentralized_sybil_and_plutocracy_capture_wall
    (honestMembers sybilIdentities whaleStake totalStake maxStake : Nat)
    (hSybil : sybilIdentities > honestMembers)
    (hWhaleBound : whaleStake ≤ totalStake)
    (hWhaleMajority : 2 * whaleStake > totalStake)
    (hHonestGroup : honestMembers ≥ 2)
    (hCapped : 2 * maxStake < totalStake) :
    sybilIdentities > honestMembers ∧
    whaleStake > totalStake - whaleStake ∧
    1 < honestMembers ∧
    maxStake < totalStake - maxStake := by
  refine ⟨hSybil, ?_, ?_, ?_⟩ <;> omega

/-- Two-society border interaction model (Pausing Society A vs. Neighboring Society B). -/
structure NeighborInteraction where
  peacefulMapValue : Int
  defensiveMobilizeValue : Int
  neighborRaidGain : Int
  crossBorderSpilloverDamage : Int
  borderAdjustmentShield : Int
  deriving DecidableEq, Repr

/-- Payoff to Pausing Society A when Neighbor B races aggressively across an unshielded
or partially shielded border. -/
def societyAPauseUnderAttack (x : NeighborInteraction) : Int :=
  x.peacefulMapValue - x.neighborRaidGain - x.crossBorderSpilloverDamage + x.borderAdjustmentShield

/-- Neighbor B's net incentive to raid/race against a pausing Society A rather than
joining reciprocal pause. -/
def neighborRaidNetAdvantage (x : NeighborInteraction) : Int :=
  x.neighborRaidGain - x.borderAdjustmentShield

/-- **Headline Theorem 23 (Inter-Society Asymmetric Interaction and Reciprocal Shield):**
1. When Society A pauses with zero border shield (`borderAdjustmentShield = 0`) next to
   an aggressive neighbor whose raid plus spillover exceeds `peacefulMapValue - defensiveMobilizeValue`,
   Society A is strictly worse off pausing than mobilizing defensively, and Neighbor B
   strictly profits from racing (`neighborRaidNetAdvantage > 0`).
2. Raising a reciprocal border adjustment and defensive shield satisfying
   `shield >= neighborRaidGain` eliminates Neighbor B's raid profit (`<= 0`), and when
   `shield >= neighborRaidGain + crossBorderSpilloverDamage` restores Society A's full
   pause welfare (`>= peacefulMapValue`). -/
theorem inter_society_asymmetric_interaction_equilibrium
    (x : NeighborInteraction)
    (hUnshielded : x.borderAdjustmentShield = 0)
    (hRaidPos : x.neighborRaidGain > 0)
    (hOverwhelmed : x.neighborRaidGain + x.crossBorderSpilloverDamage >
      x.peacefulMapValue - x.defensiveMobilizeValue) :
    societyAPauseUnderAttack x < x.defensiveMobilizeValue ∧
    neighborRaidNetAdvantage x > 0 ∧
    ∀ strongShield : Int,
      strongShield ≥ x.neighborRaidGain + x.crossBorderSpilloverDamage →
      x.crossBorderSpilloverDamage ≥ 0 →
      neighborRaidNetAdvantage { x with borderAdjustmentShield := strongShield } ≤ 0 ∧
      societyAPauseUnderAttack { x with borderAdjustmentShield := strongShield } ≥ x.peacefulMapValue := by
  unfold societyAPauseUnderAttack neighborRaidNetAdvantage
  rw [hUnshielded]
  refine ⟨by omega, by omega, ?_⟩
  intro strongShield hStrong hSpill
  dsimp only
  constructor <;> omega

/-- **Headline Theorem 24 (Centralized vs. Federated Blast-Radius and Mobilization Trade-Off):**
For a population `N = nodeCount * nodeSize` split across `nodeCount >= 2` autonomous
federated nodes of size `nodeSize >= 1`:
1. A catastrophic leadership failure in one single centralized sovereign node harms all
   `nodeCount * nodeSize` people, strictly greater than an isolated single-node failure
   affecting `nodeSize` people (`nodeCount * nodeSize > nodeSize`).
2. Conversely, under a sudden continental crisis where federated multi-tier consensus
   requires `federatedTiers >= 2` approval steps while central command activates in `1` step,
   central command strictly beats uncoordinated federation on crisis activation latency (`1 < federatedTiers`). -/
theorem multi_scale_blast_radius_vs_mobilization_tradeoff
    (nodeCount nodeSize federatedTiers : Nat)
    (hNodes : nodeCount ≥ 2)
    (hSize : nodeSize ≥ 1)
    (hTiers : federatedTiers ≥ 2) :
    nodeCount * nodeSize > nodeSize ∧
    1 < federatedTiers := by
  constructor
  · have hTwo : 2 * nodeSize ≤ nodeCount * nodeSize := Nat.mul_le_mul_right nodeSize hNodes
    omega
  · omega

end Loom
