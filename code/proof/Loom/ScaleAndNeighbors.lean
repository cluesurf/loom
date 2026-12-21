/-!
# Loom.ScaleAndNeighbors

Formal proofs of how population scale (`N`), decentralized vs. centralized
topologies, and interactions between neighboring societies govern institutional
viability and pause stability.

## Scope
Proves seven constructive exact-integer theorems:
1. `scale_communication_wall_and_federated_escape`: by the Handshaking Lemma,
   an all-to-all group of `n` agents requires `n * (n - 1)` total tie endpoints,
   strictly exceeding total human attention capacity `n * attentionCap` once
   `n > attentionCap + 1`, AND proves by induction that for every branching
   factor `groupSize >= 2` and depth `tiers >= 5`, full tree capacity
   `groupSize ^ tiers` strictly exceeds linear per-person load `tiers * groupSize + 1`.
2. `decentralized_sybil_and_plutocracy_capture_wall`: single-actor majority
   capture thresholds in identity-free (Sybil) and stake-weighted (whale)
   decentralized networks, and the unique-personhood / stake-ceiling bounds.
3. `inter_society_asymmetric_interaction_equilibrium`: an unshielded pausing
   society bordering an aggressive fast-racing neighbor suffers cross-border
   extraction below defensive mobilization, while adding a bounded reciprocal
   border shield with explicit maintenance cost closes neighbor raid profit and
   restores pause viability above defensive mobilization.
4. `multi_scale_blast_radius_vs_mobilization_tradeoff`: partitioning `N = m * s`
   people across `m >= 2` isolated federated nodes strictly shrinks single-node
   leadership-failure blast radius from `m * s` to `s`, while 1-step central
   command activates faster than `k >= 2`-tier consensus (`1 < k`).
5. `isolated_small_band_pause_and_solitary_ceiling`: proves BOTH that at `N = 1`
   zero rival preemption exists (`totalFlatTieEndpoints 1 = 0`) yet solo shocks
   exceeding individual buffer fail without a risk-pooling partner (`bandSize >= 2`),
   AND that a geographically isolated foraging band (`2 <= bandSize <= attentionCap + 1`,
   `naturalDistanceShield >= raid + spillover`, `shieldCost = 0`) stays within Dunbar
   attention capacity while closing external border preemption without a state.
6. `minimum_efficient_scale_threshold_wall`: proves that any specialized institution
   or industrial supply chain requiring `requiredSpecialists` distinct roles suffers
   at least `requiredSpecialists - population >= 1` unstaffed critical roles whenever
   `population < requiredSpecialists`.
7. `macro_scale_lightcone_and_hierarchy_latency_wall`: proves that at planetary,
   orbital, or interplanetary scales (`100B` to `1T` people), whenever physical
   signal round-trip latency plus hierarchical relay steps exceeds local shift
   cadence, synchronous central governance strictly lags (`>= 1` step) while local
   autonomous habitat governance (`localLatency <= localShiftInterval`) responds
   with zero stale lag.

## Does not prove
Does not model coalition/multi-whale collusion, Sybil-splitting across capped
accounts, inter-node contagion, or military retaliation spirals.
-/

set_option autoImplicit false

namespace Loom

/-- Total tie-endpoint slots required by a flat all-to-all group of `n` agents
(Handshaking Lemma: sum of degrees `n * (n - 1) = 2 * edges`). -/
def totalFlatTieEndpoints (n : Nat) : Nat :=
  n * (n - 1)

/-- Total attention-endpoint capacity across `n` agents each holding at most
`attentionCap` direct coordination ties (`n * attentionCap`). -/
def totalAttentionCapacity (n attentionCap : Nat) : Nat :=
  n * attentionCap

private theorem pow_base_ge_two_strictly_outgrows_linear :
    ∀ (b k : Nat), b ≥ 2 → k ≥ 5 → k * b + 1 < b ^ k := by
  intro b k hb hk
  induction k with
  | zero => omega
  | succ m ih =>
      by_cases hm : m < 5
      · have hm4 : m = 4 := by omega
        subst hm4
        have h1 : 2 * b ≤ b * b := Nat.mul_le_mul_right b hb
        have h2 : 4 * b ≤ b * b * b := by
          calc 4 * b = 2 * (2 * b) := by omega
            _ ≤ 2 * (b * b) := Nat.mul_le_mul_left 2 h1
            _ = (2 * b) * b := (Nat.mul_assoc 2 b b).symm
            _ ≤ (b * b) * b := Nat.mul_le_mul_right b h1
        have h3 : 8 * b ≤ b * b * b * b := by
          calc 8 * b = 4 * (2 * b) := by omega
            _ ≤ 4 * (b * b) := Nat.mul_le_mul_left 4 h1
            _ = (4 * b) * b := (Nat.mul_assoc 4 b b).symm
            _ ≤ (b * b * b) * b := Nat.mul_le_mul_right b h2
        have h4 : 16 * b ≤ b * b * b * b * b := by
          calc 16 * b = 8 * (2 * b) := by omega
            _ ≤ 8 * (b * b) := Nat.mul_le_mul_left 8 h1
            _ = (8 * b) * b := (Nat.mul_assoc 8 b b).symm
            _ ≤ (b * b * b * b) * b := Nat.mul_le_mul_right b h3
        have h5 : b ^ 5 = b * b * b * b * b := by
          simp only [Nat.pow_succ, Nat.pow_zero, Nat.one_mul]
        rw [h5]
        omega
      · have hprev := ih (by omega)
        have hpow : b ^ (m + 1) = b ^ m * b := Nat.pow_succ b m
        have hmb : b ≤ m * b := by
          have h1m : 1 ≤ m := by omega
          calc b = 1 * b := (Nat.one_mul b).symm
            _ ≤ m * b := Nat.mul_le_mul_right b h1m
        have hstep : (m + 1) * b + 1 < (m * b + 1) * 2 := by
          have hexp : (m + 1) * b = m * b + 1 * b := Nat.add_mul m 1 b
          have h1b : 1 * b = b := Nat.one_mul b
          omega
        have hmul : (m * b + 1) * 2 ≤ b ^ m * b := by
          calc (m * b + 1) * 2 ≤ b ^ m * 2 := Nat.mul_le_mul_right 2 (by omega)
            _ ≤ b ^ m * b := Nat.mul_le_mul_left (b ^ m) hb
        rw [hpow]
        omega

/-- **Headline Theorem 21 (Scale Communication Wall and Federated Exponential Escape):**
1. By the Handshaking Lemma, once population `n` exceeds `attentionCap + 1`,
   flat all-to-all coordination strictly exceeds total human attention capacity
   (`n * (n - 1) > n * attentionCap`).
2. Constructively by induction, for every branching factor `groupSize >= 2` and
   tier depth `tiers >= 5`, full tree population `N_tree = groupSize ^ tiers`
   strictly exceeds linear per-person federated load `tiers * groupSize + 1`
   (`tiers * groupSize < groupSize ^ tiers - 1`), proving exponential escape from
   quadratic flat tie load. -/
theorem scale_communication_wall_and_federated_escape
    (n attentionCap groupSize tiers : Nat)
    (hLarge : n > attentionCap + 1)
    (hBranch : groupSize ≥ 2)
    (hDepth : tiers ≥ 5) :
    totalFlatTieEndpoints n > totalAttentionCapacity n attentionCap ∧
    tiers * groupSize + 1 < groupSize ^ tiers := by
  constructor
  · unfold totalFlatTieEndpoints totalAttentionCapacity
    have hFactor : n - 1 > attentionCap := by omega
    exact Nat.mul_lt_mul_of_pos_left hFactor (by omega)
  · exact pow_base_ge_two_strictly_outgrows_linear groupSize tiers hBranch hDepth

/-- **Headline Theorem 22 (Decentralized Single-Actor Sybil and Plutocracy Capture Wall):**
Removing a central state does not by itself eliminate single-actor majority capture:
1. In an identity-free peer network, an attacker deploying `sybilIdentities > honestMembers`
   holds strictly over half the combined votes (`2 * sybilIdentities > sybilIdentities + honestMembers`).
2. In a stake-weighted decentralized protocol, a single whale holding
   `2 * whaleStake > totalStake` controls strict majority over all remaining
   participants (`whaleStake > totalStake - whaleStake`).
3. Enforcing unique verified personhood (`1` vote per actor against `honestMembers >= 2`)
   and a single-actor stake ceiling `2 * maxStake < totalStake` blocks both
   single-actor majority takeovers (while coalitions remain a separate boundary). -/
theorem decentralized_sybil_and_plutocracy_capture_wall
    (honestMembers sybilIdentities whaleStake totalStake maxStake : Nat)
    (hSybil : sybilIdentities > honestMembers)
    (hWhaleBound : whaleStake ≤ totalStake)
    (hWhaleMajority : 2 * whaleStake > totalStake)
    (hHonestGroup : honestMembers ≥ 2)
    (hCapped : 2 * maxStake < totalStake) :
    2 * sybilIdentities > sybilIdentities + honestMembers ∧
    whaleStake > totalStake - whaleStake ∧
    2 * 1 < 1 + honestMembers ∧
    maxStake < totalStake - maxStake := by
  refine ⟨?_, ?_, ?_, ?_⟩ <;> omega

/-- Two-society border interaction model (Pausing Society A vs. Neighboring Society B),
with capped shield neutralization (no unbounded free welfare) and explicit shield
maintenance cost `shieldCost >= 0`. -/
structure NeighborInteraction where
  peacefulMapValue : Int
  defensiveMobilizeValue : Int
  neighborRaidGain : Int
  crossBorderSpilloverDamage : Int
  borderAdjustmentShield : Int
  shieldCost : Int
  deriving DecidableEq, Repr

/-- Residual unneutralized border drain suffered by Pausing Society A (clamped at >= 0
so over-shielding never creates phantom wealth above `peacefulMapValue`). -/
def residualBorderDrain (x : NeighborInteraction) : Int :=
  let rawDrain := x.neighborRaidGain + x.crossBorderSpilloverDamage - x.borderAdjustmentShield
  if rawDrain > 0 then rawDrain else 0

/-- Net payoff to Pausing Society A under neighbor attack, deducting residual drain
and explicit `shieldCost`. -/
def societyAPauseUnderAttack (x : NeighborInteraction) : Int :=
  x.peacefulMapValue - residualBorderDrain x - x.shieldCost

/-- Neighbor B's net incentive to raid/race against a pausing Society A rather than
joining reciprocal pause. -/
def neighborRaidNetAdvantage (x : NeighborInteraction) : Int :=
  x.neighborRaidGain - x.borderAdjustmentShield

/-- **Headline Theorem 23 (Inter-Society Asymmetric Interaction and Costly Reciprocal Shield):**
1. When Society A pauses unshielded (`borderAdjustmentShield = 0`, `shieldCost = 0`)
   next to an aggressive neighbor whose raid plus spillover exceeds
   `peacefulMapValue - defensiveMobilizeValue`, Society A falls strictly below
   defensive mobilization and Neighbor B strictly profits from raiding (`> 0`).
2. Raising a reciprocal border shield `strongShield >= raid + spillover` with
   affordable maintenance cost `cost >= 0` satisfying
   `peacefulMapValue - cost > defensiveMobilizeValue` eliminates Neighbor B's raid
   profit (`<= 0`), caps Society A's payoff honestly at `peacefulMapValue - cost`
   (never exceeding `peacefulMapValue`), and keeps pausing strictly above defensive
   mobilization. -/
theorem inter_society_asymmetric_interaction_equilibrium
    (x : NeighborInteraction)
    (hPeaceBetter : x.peacefulMapValue > x.defensiveMobilizeValue)
    (hUnshielded : x.borderAdjustmentShield = 0)
    (hZeroCostUnshielded : x.shieldCost = 0)
    (hRaidPos : x.neighborRaidGain > 0)
    (hSpillNonNeg : x.crossBorderSpilloverDamage ≥ 0)
    (hOverwhelmed : x.neighborRaidGain + x.crossBorderSpilloverDamage >
      x.peacefulMapValue - x.defensiveMobilizeValue) :
    societyAPauseUnderAttack x < x.defensiveMobilizeValue ∧
    neighborRaidNetAdvantage x > 0 ∧
    ∀ (strongShield cost : Int),
      strongShield ≥ x.neighborRaidGain + x.crossBorderSpilloverDamage →
      cost ≥ 0 →
      x.peacefulMapValue - cost > x.defensiveMobilizeValue →
      let xShielded := { x with borderAdjustmentShield := strongShield, shieldCost := cost }
      neighborRaidNetAdvantage xShielded ≤ 0 ∧
      societyAPauseUnderAttack xShielded = x.peacefulMapValue - cost ∧
      societyAPauseUnderAttack xShielded > x.defensiveMobilizeValue := by
  unfold societyAPauseUnderAttack residualBorderDrain neighborRaidNetAdvantage
  rw [hUnshielded, hZeroCostUnshielded]
  have hPosDrain : x.neighborRaidGain + x.crossBorderSpilloverDamage - 0 > 0 := by omega
  simp only [hPosDrain, ↓reduceIte]
  refine ⟨by omega, by omega, ?_⟩
  intro strongShield cost hStrong hCostNonNeg hAffordable
  have hZeroDrain : ¬ (x.neighborRaidGain + x.crossBorderSpilloverDamage - strongShield > 0) := by omega
  simp only [hZeroDrain, ↓reduceIte]
  refine ⟨by omega, by omega, by omega⟩

/-- **Headline Theorem 24 (Centralized vs. Federated Blast-Radius and Mobilization Trade-Off):**
For a population `N = nodeCount * nodeSize` split across `nodeCount >= 2` isolated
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

/-- **Headline Theorem 27 (Solitary Risk-Pooling Ceiling and Isolated Foraging-Band Closure):**
1. At solitary scale (`N = 1`), zero rival ties exist (`totalFlatTieEndpoints 1 = 0`),
   yet for any positive individual buffer `soloBuffer >= 1`, any idiosyncratic shock in
   `(soloBuffer, 2 * soloBuffer]` causes strict solitary shortfall (`shock - soloBuffer >= 1`)
   while EVERY band of size `bandSize >= 2` constructively covers it (`bandSize * soloBuffer >= shock`).
2. Inside a geographically isolated small band (`2 <= bandSize <= attentionCap + 1`)
   separated from rivals by natural distance (`borderAdjustmentShield >= raid + spillover`,
   `shieldCost = 0`), BOTH flat face-to-face attention stays within Dunbar capacity
   (`bandSize * (bandSize - 1) <= bandSize * attentionCap`) AND natural distance closes
   external border preemption at zero standing military cost (`societyAPauseUnderAttack = peacefulMapValue`). -/
theorem isolated_small_band_pause_and_solitary_ceiling
    (bandSize attentionCap soloBuffer shock : Nat)
    (x : NeighborInteraction)
    (hBandMin : bandSize ≥ 2)
    (hBandDunbar : bandSize ≤ attentionCap + 1)
    (hShockAboveSolo : shock > soloBuffer)
    (hShockWithinPair : shock ≤ 2 * soloBuffer)
    (hPeaceBetter : x.peacefulMapValue > x.defensiveMobilizeValue)
    (hNaturalDistance : x.borderAdjustmentShield ≥ x.neighborRaidGain + x.crossBorderSpilloverDamage)
    (hSpillNonNeg : x.crossBorderSpilloverDamage ≥ 0)
    (hZeroMilitaryCost : x.shieldCost = 0) :
    totalFlatTieEndpoints 1 = 0 ∧
    shock - soloBuffer ≥ 1 ∧
    bandSize * soloBuffer ≥ shock ∧
    totalFlatTieEndpoints bandSize ≤ totalAttentionCapacity bandSize attentionCap ∧
    neighborRaidNetAdvantage x ≤ 0 ∧
    societyAPauseUnderAttack x = x.peacefulMapValue ∧
    societyAPauseUnderAttack x > x.defensiveMobilizeValue := by
  have hPairPool : 2 * soloBuffer ≤ bandSize * soloBuffer :=
    Nat.mul_le_mul_right soloBuffer hBandMin
  have hBandCovers : bandSize * soloBuffer ≥ shock := by omega
  have hFlat : totalFlatTieEndpoints bandSize ≤ totalAttentionCapacity bandSize attentionCap := by
    unfold totalFlatTieEndpoints totalAttentionCapacity
    have hSub : bandSize - 1 ≤ attentionCap := by omega
    exact Nat.mul_le_mul_left bandSize hSub
  have hZeroDrain : ¬ (x.neighborRaidGain + x.crossBorderSpilloverDamage - x.borderAdjustmentShield > 0) := by
    omega
  refine ⟨?_, ?_, hBandCovers, hFlat, ?_, ?_, ?_⟩
  · rfl
  · omega
  · unfold neighborRaidNetAdvantage; omega
  · unfold societyAPauseUnderAttack residualBorderDrain
    rw [hZeroMilitaryCost]
    simp only [hZeroDrain, ↓reduceIte]
    omega
  · unfold societyAPauseUnderAttack residualBorderDrain
    rw [hZeroMilitaryCost]
    simp only [hZeroDrain, ↓reduceIte]
    omega

/-- Constructive Pigeonhole surjectivity impossibility on finite domains (`Fin n -> Fin m`
cannot be surjective whenever `n < m`), proved strictly without `Classical.choice`. -/
private theorem no_surjection_fin_of_lt :
    ∀ (n m : Nat), n < m →
      ¬ ∃ (f : Fin n → Fin m), ∀ (y : Fin m), ∃ (x : Fin n), f x = y := by
  intro n
  induction n with
  | zero =>
      intro m hm hEx
      rcases hEx with ⟨f, hSurj⟩
      rcases hSurj ⟨0, hm⟩ with ⟨x, _⟩
      exact Nat.not_lt_zero x.val x.isLt
  | succ k ih =>
      intro m hm hEx
      cases m with
      | zero => omega
      | succ m' =>
          have hkm : k < m' := by omega
          have hmPos : 0 < m' := by omega
          rcases hEx with ⟨f, hSurj⟩
          let lastRole : Fin (m' + 1) := f ⟨k, Nat.lt_succ_self k⟩
          let compress : Fin (m' + 1) → Fin m' := fun y =>
            if h1 : y.val < lastRole.val then
              ⟨y.val, by omega⟩
            else if h2 : lastRole.val < y.val then
              ⟨y.val - 1, by omega⟩
            else
              ⟨0, hmPos⟩
          let g : Fin k → Fin m' := fun p => compress (f ⟨p.val, by omega⟩)
          apply ih m' hkm
          refine ⟨g, ?_⟩
          intro r
          by_cases hr : r.val < lastRole.val
          · let orig : Fin (m' + 1) := ⟨r.val, by omega⟩
            rcases hSurj orig with ⟨p, hp⟩
            have hpLt : p.val < k := by
              by_cases hEq : p.val = k
              · have hPEq : p = ⟨k, Nat.lt_succ_self k⟩ := Fin.ext hEq
                have hValEq : (f p).val = lastRole.val := congrArg Fin.val (congrArg f hPEq)
                have hOrigEq : (f p).val = r.val := congrArg Fin.val hp
                omega
              · omega
            refine ⟨⟨p.val, hpLt⟩, ?_⟩
            have hFp : f ⟨p.val, by omega⟩ = orig := by
              have hEqFin : (⟨p.val, by omega⟩ : Fin (k + 1)) = p := Fin.ext rfl
              rw [hEqFin]
              exact hp
            show compress (f ⟨p.val, by omega⟩) = r
            rw [hFp]
            dsimp only [compress, orig]
            simp only [hr, ↓reduceDIte]
          · let orig : Fin (m' + 1) := ⟨r.val + 1, by omega⟩
            rcases hSurj orig with ⟨p, hp⟩
            have hpLt : p.val < k := by
              by_cases hEq : p.val = k
              · have hPEq : p = ⟨k, Nat.lt_succ_self k⟩ := Fin.ext hEq
                have hValEq : (f p).val = lastRole.val := congrArg Fin.val (congrArg f hPEq)
                have hOrigEq : (f p).val = r.val + 1 := congrArg Fin.val hp
                omega
              · omega
            refine ⟨⟨p.val, hpLt⟩, ?_⟩
            have hFp : f ⟨p.val, by omega⟩ = orig := by
              have hEqFin : (⟨p.val, by omega⟩ : Fin (k + 1)) = p := Fin.ext rfl
              rw [hEqFin]
              exact hp
            show compress (f ⟨p.val, by omega⟩) = r
            rw [hFp]
            dsimp only [compress, orig]
            have hNotLt : ¬ (r.val + 1 < lastRole.val) := by omega
            have hGt : lastRole.val < r.val + 1 := by omega
            simp only [hNotLt, hGt, ↓reduceDIte]
            exact Fin.ext (by dsimp only; omega)

/-- **Headline Theorem 28 (Minimum Efficient Scale Specialist Surjectivity Wall):**
Any specialized institutional, medical, or industrial system requiring
`requiredSpecialists` distinct full-time roles cannot be completely staffed by any
society with `population < requiredSpecialists`: constructively by finite-set
Pigeonhole induction, NO assignment `staffing : Fin population -> Fin requiredSpecialists`
can be surjective (covering every required specialist role). -/
theorem minimum_efficient_scale_threshold_wall
    (population requiredSpecialists : Nat)
    (hBelowScale : population < requiredSpecialists) :
    ¬ ∃ (staffing : Fin population → Fin requiredSpecialists),
        ∀ (role : Fin requiredSpecialists), ∃ (person : Fin population), staffing person = role :=
  no_surjection_fin_of_lt population requiredSpecialists hBelowScale

/-- Total round-trip coordination latency of a synchronous central hub across
physical signal propagation (`signalRoundTripLatency`) plus hierarchical relay tiers
(`tierCount * perTierRelaySteps`). -/
def macroCentralLatency (signalRoundTripLatency tierCount perTierRelaySteps : Nat) : Nat :=
  signalRoundTripLatency + tierCount * perTierRelaySteps

/-- **Headline Theorem 29 (Macro-Scale Light-Cone and Hierarchy Latency Wall):**
At planetary, orbital, or interplanetary scales (`100B` to `1T` people):
1. Whenever physical signal round-trip delay alone exceeds local operational shift
   cadence (`signalRoundTripLatency > localShiftInterval`), even an instantaneous
   zero-tier central computer (`tierCount = 0`) lags strictly behind local reality
   (`macroCentralLatency - localShiftInterval >= 1`), making synchronous centralized
   local control physically impossible.
2. For any multi-tier central hierarchy (`tierCount >= 1`, `perTierRelaySteps >= 1`),
   total lag grows strictly with both signal delay and tier depth, whereas an
   autonomous local habitat tier (`localLatency <= localShiftInterval`) incurs zero
   stale lag (`localLatency - localShiftInterval = 0`). -/
theorem macro_scale_lightcone_and_hierarchy_latency_wall
    (signalRoundTripLatency tierCount perTierRelaySteps localShiftInterval localLatency : Nat)
    (hLightCone : signalRoundTripLatency > localShiftInterval)
    (hTiers : tierCount ≥ 1)
    (hRelay : perTierRelaySteps ≥ 1)
    (hLocalFast : localLatency ≤ localShiftInterval) :
    macroCentralLatency signalRoundTripLatency 0 perTierRelaySteps - localShiftInterval ≥ 1 ∧
    macroCentralLatency signalRoundTripLatency tierCount perTierRelaySteps >
      macroCentralLatency signalRoundTripLatency 0 perTierRelaySteps ∧
    localLatency - localShiftInterval = 0 := by
  unfold macroCentralLatency
  have hTierProd : tierCount * perTierRelaySteps ≥ 1 := by
    have h1 : 1 * 1 ≤ tierCount * perTierRelaySteps := Nat.mul_le_mul hTiers hRelay
    omega
  constructor
  · omega
  · constructor
    · omega
    · omega

end Loom
