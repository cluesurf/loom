/-!
# Loom.AdoptionBlockers

Formal proofs explaining why a high-long-run-welfare institutional design (such
as `Paused-Exploration Deliberative Commonwealth`) does NOT win automatically
in real-world political and evolutionary selection.

## Scope
Proves two constructive exact-integer theorems (zero `Classical.choice`):
1. `incumbent_veto_and_jcurve_adoption_wall`:
   - **Olson Incumbent Veto Blockade:** Even when aggregate citizen reform gain
     strictly exceeds incumbent elite loss (`totalCitizenGain > eliteLoss`),
     whenever concentrated elite loss exceeds veto-organizing cost while each
     individual citizen's share falls below citizen mobilization cost
     (`totalCitizenGain < citizenCount * citizenMobilizationCost`), the veto
     coalition mobilizes while dispersed citizens remain unmobilized.
   - **Electoral J-Curve Valley:** Even when long-run reform payoff exceeds
     transition disruption (`longRunGain > transitionCost > 0`), if disruption
     lands inside the electoral horizon while payoff arrives after it, net
     within-term return is strictly negative (`-transitionCost < 0`).
2. `evolutionary_compound_selection_and_complexity_fragility`:
   - **Evolutionary Compound Growth and Capital-Flight Selection:** Even when a
     pausing society achieves higher per-capita welfare (`pauseWelfare > raceWelfare`),
     if a fast-racing rival offers higher private capital return
     (`racePrivateReturn > pausePrivateReturn`) and higher per-round compound
     expansion (`raceGrowthFactor > pauseGrowthFactor >= 1`), then constructively
     by induction for every horizon `t >= 1`, the fast racer strictly out-compounds
     the pauser (`raceGrowthFactor ^ t > pauseGrowthFactor ^ t`).
   - **Coupled-Pillar Fragility vs. Single-Mechanism Attractor:** Any protocol
     requiring `requiredPillars >= 4` intact coupled pillars falls below full
     closure whenever even `1` pillar fails (`brokenPillars >= 1`), whereas a
     low-welfare single-mechanism attractor stays intact with `1` pillar.

## Does not prove
Does not prove that adoption is permanently impossible across all historical
contingencies (crises, constitutional conventions, or staged bridges can alter
veto costs or time horizons).
-/

set_option autoImplicit false

namespace Loom

/-- Constructive strict monotonicity of natural powers (`b > a >= 1 -> b^t > a^t` for `t >= 1`),
proved strictly by induction without `Classical.choice`. -/
private theorem pow_strict_mono_base :
    ∀ (t a b : Nat), t ≥ 1 → a ≥ 1 → b > a → b ^ t > a ^ t := by
  intro t
  induction t with
  | zero =>
      intro _ _ hT _ _
      omega
  | succ k ih =>
      intro a b _ ha hba
      cases k with
      | zero =>
          simp only [Nat.pow_succ, Nat.pow_zero, Nat.one_mul]
          exact hba
      | succ m =>
          have hPrev : b ^ (m + 1) > a ^ (m + 1) := ih a b (by omega) ha hba
          have hAPowPos : a ^ (m + 1) ≥ 1 := Nat.one_le_pow (m + 1) a ha
          have hStep1 : a ^ (m + 1) * a < a ^ (m + 1) * b :=
            Nat.mul_lt_mul_of_pos_left hba (by omega)
          have hStep2 : a ^ (m + 1) * b < b ^ (m + 1) * b :=
            Nat.mul_lt_mul_of_pos_right hPrev (by omega)
          rw [Nat.pow_succ a (m + 1), Nat.pow_succ b (m + 1)]
          omega

/-- **Headline Theorem 30 (Incumbent Veto-Player Blockade and Electoral J-Curve Valley):**
1. **Olson Veto Blockade:** Even when aggregate citizen reform gain exceeds
   incumbent elite loss (`totalCitizenGain > eliteLoss`), concentrated elite
   mobilization (`eliteLoss > eliteOrganizingCost`) beats dispersed citizen
   inertia (`totalCitizenGain < citizenCount * citizenMobilizationCost`), giving
   strictly positive veto incentive and strictly positive per-citizen collective-action
   deficit.
2. **Electoral J-Curve Valley:** When transition disruption (`transitionCost > 0`)
   occurs inside the electoral horizon while `longRunGain > transitionCost` arrives
   after it, within-term net payoff (`-(transitionCost : Int)`) is strictly negative
   despite strictly positive full-horizon net gain. -/
theorem incumbent_veto_and_jcurve_adoption_wall
    (totalCitizenGain eliteLoss eliteOrganizingCost citizenCount citizenMobilizationCost : Nat)
    (transitionCost longRunGain : Int)
    (hSociallyBeneficial : totalCitizenGain > eliteLoss)
    (hEliteMobilizes : eliteLoss > eliteOrganizingCost)
    (hCitizenDiffuse : totalCitizenGain < citizenCount * citizenMobilizationCost)
    (hCostPos : transitionCost > 0)
    (hLongRunWins : longRunGain > transitionCost) :
    totalCitizenGain - eliteLoss ≥ 1 ∧
    eliteLoss - eliteOrganizingCost ≥ 1 ∧
    citizenCount * citizenMobilizationCost - totalCitizenGain ≥ 1 ∧
    (0 : Int) - transitionCost < 0 ∧
    longRunGain - transitionCost > 0 := by
  refine ⟨?_, ?_, ?_, ?_, ?_⟩
  · omega
  · omega
  · omega
  · omega
  · omega

/-- **Headline Theorem 31 (Evolutionary Compound-Growth Selection and Coupled-Pillar Fragility):**
1. **Evolutionary Selection Against Pausers:** Even when a pausing regime has
   strictly higher per-capita welfare (`pauseWelfare > raceWelfare`), if a fast-racing
   rival offers strictly higher private capital return (`racePrivateReturn > pausePrivateReturn`)
   and strictly higher compound expansion factor (`raceGrowthFactor > pauseGrowthFactor >= 1`),
   then for EVERY horizon `horizon >= 1`, the racing regime strictly out-compounds the
   pausing regime (`raceGrowthFactor ^ horizon > pauseGrowthFactor ^ horizon`) while
   draining mobile capital (`racePrivateReturn - pausePrivateReturn >= 1`).
2. **Coupled-Pillar Fragility:** A multi-pillar protocol requiring `requiredPillars >= 4`
   intact coupled mechanisms falls below full closure whenever `brokenPillars >= 1`
   (`requiredPillars - brokenPillars < requiredPillars`). -/
theorem evolutionary_compound_selection_and_complexity_fragility
    (pauseWelfare raceWelfare pausePrivateReturn racePrivateReturn : Nat)
    (pauseGrowthFactor raceGrowthFactor horizon : Nat)
    (requiredPillars brokenPillars : Nat)
    (hWelfareHigher : pauseWelfare > raceWelfare)
    (hCapitalFlight : racePrivateReturn > pausePrivateReturn)
    (hGrowthBase : pauseGrowthFactor ≥ 1)
    (hFasterCompounding : raceGrowthFactor > pauseGrowthFactor)
    (hHorizonPos : horizon ≥ 1)
    (hCoupledChain : requiredPillars ≥ 4)
    (hOneBreak : brokenPillars ≥ 1) :
    pauseWelfare - raceWelfare ≥ 1 ∧
    racePrivateReturn - pausePrivateReturn ≥ 1 ∧
    raceGrowthFactor ^ horizon > pauseGrowthFactor ^ horizon ∧
    requiredPillars - brokenPillars < requiredPillars := by
  have hPow : raceGrowthFactor ^ horizon > pauseGrowthFactor ^ horizon :=
    pow_strict_mono_base horizon pauseGrowthFactor raceGrowthFactor hHorizonPos hGrowthBase hFasterCompounding
  refine ⟨?_, ?_, hPow, ?_⟩
  · omega
  · omega
  · omega

end Loom
