/-!
# Loom.Transitions

Formal proofs of societal inflection-threshold predicates and cost-conserving
staged bridge viability in institutional transitions.

## Scope
1. `inflection_point_triggers_regime_transition`: proves logical equivalence
   between the deterministic Boolean predicate `inflectionTriggered h` and
   exiting the four-threshold stability basin `¬ inStabilityBasin h`
   (directed regime-transition edges live in `code/base/transitions.ts`).
2. `reform_transition_requires_bridge_viability`: under cost conservation
   (`stage1Cost + stage2Cost >= directJumpCost`) and an unpayable direct cold
   jump (`reserves < directJumpCost`), proves BOTH:
   - Necessity of positive bridge gain: with `bridgeGain = 0`, every
     cost-conserving two-stage split fails solvency (`reserves < stage1Cost ∨ reserves - stage1Cost < stage2Cost`).
   - Exact minimum bridge gain: any viable cost-conserving two-stage split
     (`reserves >= stage1Cost ∧ reserves - stage1Cost + bridgeGain >= stage2Cost`)
     forces `bridgeGain >= directJumpCost - reserves` (`bridgeGain >= 1`).

## Does not prove
Does not predict historical dates, political coalitions, or stochastic shocks
in real-world institutional transitions.
-/

set_option autoImplicit false

namespace Loom

/-- Discrete societal health state used to evaluate inflection thresholds. -/
structure RegimeHealthState where
  substrateStock : Nat
  minViableStock : Nat
  liquidityBuffer : Nat
  fixedObligation : Nat
  captureMargin : Int
  latencyLag : Nat
  deriving DecidableEq, Repr

/-- An incumbent regime remains inside its stability basin iff all four structural
stress indicators stay strictly on the safe side of their inflection thresholds. -/
def inStabilityBasin (h : RegimeHealthState) : Prop :=
  h.substrateStock ≥ h.minViableStock ∧
  h.liquidityBuffer ≥ h.fixedObligation ∧
  h.captureMargin ≤ 0 ∧
  h.latencyLag = 0

/-- Deterministic Boolean inflection indicator: returns `true` iff at least one
structural stress threshold is breached. -/
def inflectionTriggered (h : RegimeHealthState) : Bool :=
  (h.substrateStock < h.minViableStock) ||
  (h.liquidityBuffer < h.fixedObligation) ||
  (h.captureMargin > 0) ||
  (h.latencyLag > 0)

/-- **Headline Theorem 25 (Inflection-Threshold Stability-Basin Equivalence):**
The Boolean indicator `inflectionTriggered h = true` holds if and only if
`h` exits the four-threshold stability basin (`¬ inStabilityBasin h`). -/
theorem inflection_point_triggers_regime_transition (h : RegimeHealthState) :
    (inflectionTriggered h = true ↔ ¬ inStabilityBasin h) ∧
    (inflectionTriggered h = false ↔ inStabilityBasin h) := by
  unfold inflectionTriggered inStabilityBasin
  constructor
  · constructor
    · intro hTrig hStable
      rcases hStable with ⟨h1, h2, h3, h4⟩
      have hb1 : decide (h.substrateStock < h.minViableStock) = false := by
        simp only [decide_eq_false_iff_not]; omega
      have hb2 : decide (h.liquidityBuffer < h.fixedObligation) = false := by
        simp only [decide_eq_false_iff_not]; omega
      have hb3 : decide (h.captureMargin > 0) = false := by
        simp only [decide_eq_false_iff_not]; omega
      have hb4 : decide (h.latencyLag > 0) = false := by
        simp only [decide_eq_false_iff_not]; omega
      simp only [hb1, hb2, hb3, hb4, Bool.or_false] at hTrig
      exact Bool.noConfusion hTrig
    · intro hNotStable
      by_cases h1 : h.substrateStock < h.minViableStock
      · simp only [h1, decide_true, Bool.true_or]
      · by_cases h2 : h.liquidityBuffer < h.fixedObligation
        · simp only [h2, decide_true, Bool.or_true, Bool.true_or]
        · by_cases h3 : h.captureMargin > 0
          · simp only [h3, decide_true, Bool.or_true, Bool.true_or]
          · by_cases h4 : h.latencyLag > 0
            · simp only [h4, decide_true, Bool.or_true]
            · exfalso
              exact hNotStable ⟨by omega, by omega, by omega, by omega⟩
  · constructor
    · intro hFalse
      by_cases h1 : h.substrateStock < h.minViableStock
      · simp only [h1, decide_true, Bool.true_or] at hFalse
        exact Bool.noConfusion hFalse
      · by_cases h2 : h.liquidityBuffer < h.fixedObligation
        · simp only [h2, decide_true, Bool.or_true, Bool.true_or] at hFalse
          exact Bool.noConfusion hFalse
        · by_cases h3 : h.captureMargin > 0
          · simp only [h3, decide_true, Bool.or_true, Bool.true_or] at hFalse
            exact Bool.noConfusion hFalse
          · by_cases h4 : h.latencyLag > 0
            · simp only [h4, decide_true, Bool.or_true] at hFalse
              exact Bool.noConfusion hFalse
            · exact ⟨by omega, by omega, by omega, by omega⟩
    · intro hStable
      rcases hStable with ⟨h1, h2, h3, h4⟩
      have hb1 : decide (h.substrateStock < h.minViableStock) = false := by
        simp only [decide_eq_false_iff_not]; omega
      have hb2 : decide (h.liquidityBuffer < h.fixedObligation) = false := by
        simp only [decide_eq_false_iff_not]; omega
      have hb3 : decide (h.captureMargin > 0) = false := by
        simp only [decide_eq_false_iff_not]; omega
      have hb4 : decide (h.latencyLag > 0) = false := by
        simp only [decide_eq_false_iff_not]; omega
      simp only [hb1, hb2, hb3, hb4, Bool.or_false]

/-- Viability predicate for a two-stage transition with intermediate bridge gain. -/
def twoStageViable (reserves stage1Cost bridgeGain stage2Cost : Nat) : Prop :=
  reserves ≥ stage1Cost ∧ reserves - stage1Cost + bridgeGain ≥ stage2Cost

/-- **Headline Theorem 26 (Cost-Conserving Bridge Viability Bound):**
Whenever a direct transition exceeds reserves (`reserves < directJumpCost`) and
a two-stage split conserves total cost (`stage1Cost + stage2Cost >= directJumpCost`):
1. Any zero-gain split (`bridgeGain = 0`) fails two-stage viability (`¬ twoStageViable`).
2. Any viable two-stage split strictly requires intermediate gain
   `bridgeGain >= directJumpCost - reserves` (`bridgeGain >= 1`). -/
theorem reform_transition_requires_bridge_viability
    (reserves directJumpCost stage1Cost stage2Cost : Nat)
    (hDirectFails : reserves < directJumpCost)
    (hCostConservation : stage1Cost + stage2Cost ≥ directJumpCost) :
    ¬ twoStageViable reserves stage1Cost 0 stage2Cost ∧
    (∀ bridgeGain : Nat,
      twoStageViable reserves stage1Cost bridgeGain stage2Cost →
      bridgeGain ≥ directJumpCost - reserves ∧ bridgeGain ≥ 1) := by
  unfold twoStageViable
  constructor
  · intro hZero
    rcases hZero with ⟨h1, h2⟩
    omega
  · intro bridgeGain hViable
    rcases hViable with ⟨h1, h2⟩
    constructor
    · omega
    · omega

end Loom
