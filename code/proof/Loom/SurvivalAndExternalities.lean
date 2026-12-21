/-!
# Loom.SurvivalAndExternalities

Formal proofs of two structural mechanisms that force short-sighted racing even
among patient agents: the survival-coupling debt ratchet and unpriced externality
commons drift.

## Scope
Formalizes (1) discrete multi-round liquidity solvency during a deliberation
window `tau` with fixed subsistence/debt outflow `fixedCostPerRound`, proving
that cash-constrained agents become insolvent during `pause` regardless of how
large the future survey reward `longHorizonMapValue` is, while an unconditional
subsistence floor restores viability; and (2) `n`-agent unpriced externalities
where private gain `g` beats the individual share `E / n` while total damage `E`
exceeds `g`, driving finite substrate stock strictly below viability floor `minStock`,
and proves the exact Pigouvian closure threshold.

## Does not prove
Does not prove empirical macroeconomic price elasticity of real-world cash
transfers or optimal administrative implementation of Pigouvian taxation.
-/

set_option autoImplicit false

namespace Loom

/-- Liquidity and subsistence parameters for a deliberation pause window. -/
structure SurvivalProfile where
  initialBuffer : Nat
  fixedCostPerRound : Nat
  deliberationRounds : Nat
  subsistenceFloorTotal : Nat
  longHorizonMapValue : Nat
  deriving DecidableEq, Repr

/-- An agent survives the deliberation window iff initial buffer plus unconditional
floor covers total fixed subsistence and debt obligations during the pause. -/
def survivesDeliberation (p : SurvivalProfile) : Prop :=
  p.initialBuffer + p.subsistenceFloorTotal ≥ p.deliberationRounds * p.fixedCostPerRound

/-- **Headline Theorem 7:** When survival is coupled to immediate cashflow
(`subsistenceFloorTotal = 0`) and an agent's buffer falls below `tau * fixedCostPerRound`,
pausing is strictly insolvent regardless of how huge `longHorizonMapValue` is;
supplying a decoupled floor `F >= tau * fixedCostPerRound - initialBuffer` restores viability. -/
theorem survival_coupling_forces_hack_despite_long_horizon_preference
    (p : SurvivalProfile)
    (hNoFloor : p.subsistenceFloorTotal = 0)
    (hTight : p.initialBuffer < p.deliberationRounds * p.fixedCostPerRound) :
    ¬ survivesDeliberation p ∧
    ∀ floorAmount : Nat,
      floorAmount ≥ p.deliberationRounds * p.fixedCostPerRound - p.initialBuffer →
      survivesDeliberation { p with subsistenceFloorTotal := floorAmount } := by
  constructor
  · unfold survivesDeliberation
    omega
  · intro floorAmount hFloor
    unfold survivesDeliberation
    dsimp only
    omega

/-- Exact integer `n`-agent externality accounting model.
To keep arithmetic exact with zero floating-point division, private net benefit
is scaled by `agentCount`: `scaledPrivateNet = n * privateGain - totalDamage - n * fee`. -/
structure ExternalityRegime where
  agentCount : Nat
  privateGain : Int
  totalDamage : Int
  pigouvianFee : Int
  deriving DecidableEq, Repr

/-- Scaled private net payoff (`n * (privateGain - totalDamage / n - fee)`). -/
def scaledPrivateNet (r : ExternalityRegime) : Int :=
  (r.agentCount : Int) * r.privateGain - r.totalDamage - (r.agentCount : Int) * r.pigouvianFee

/-- Aggregate societal net change per hacking move (`privateGain - totalDamage`). -/
def aggregateNetChange (r : ExternalityRegime) : Int :=
  r.privateGain - r.totalDamage

/-- **Headline Theorem 8:** Whenever `totalDamage > privateGain` yet `n * privateGain > totalDamage`
with zero externality pricing (`pigouvianFee = 0`), every agent sees a strictly positive
private net gain from hacking while total societal welfare strictly declines. -/
theorem unpriced_externality_private_gain_destroys_aggregate_welfare
    (r : ExternalityRegime)
    (hZeroFee : r.pigouvianFee = 0)
    (hSociallyHarmful : r.totalDamage > r.privateGain)
    (hPrivatelyProfitable : (r.agentCount : Int) * r.privateGain > r.totalDamage) :
    scaledPrivateNet r > 0 ∧ aggregateNetChange r < 0 := by
  unfold scaledPrivateNet aggregateNetChange
  rw [hZeroFee]
  constructor <;> omega

/-- Substrate stock after `rounds` rounds of unpriced hacking with per-round net
depletion `netDepletion > 0` (exact saturating integer subtraction). -/
def stockAfterRounds (initialStock netDepletion rounds : Nat) : Nat :=
  initialStock - rounds * netDepletion

/-- **Headline Theorem 9:** Positive net externality depletion drives any finite
initial substrate stock `initialStock` strictly below viability floor `minStock`
within `initialStock + 1` rounds, whereas setting a Pigouvian closure fee satisfying
`n * fee >= (n - 1) * totalDamage` makes socially harmful hacking (`totalDamage > privateGain`)
strictly unprofitable privately. -/
theorem cumulative_externality_breaches_viability_floor
    (initialStock minStock netDepletion : Nat)
    (hFloorPos : minStock ≥ 1)
    (hDeplPos : netDepletion ≥ 1)
    (r : ExternalityRegime)
    (hAgents : r.agentCount ≥ 2)
    (hHarm : r.totalDamage > r.privateGain)
    (hFeeClosure : (r.agentCount : Int) * r.pigouvianFee ≥ ((r.agentCount : Int) - 1) * r.totalDamage) :
    stockAfterRounds initialStock netDepletion (initialStock + 1) < minStock ∧
    scaledPrivateNet r < 0 := by
  constructor
  · unfold stockAfterRounds
    have hMul : (initialStock + 1) * netDepletion ≥ initialStock + 1 := by
      calc (initialStock + 1) * netDepletion
          ≥ (initialStock + 1) * 1 := Nat.mul_le_mul_left _ hDeplPos
        _ = initialStock + 1 := Nat.mul_one _
    omega
  · unfold scaledPrivateNet
    have hExpanded : ((r.agentCount : Int) - 1) * r.totalDamage =
        (r.agentCount : Int) * r.totalDamage - r.totalDamage := by
      have : (r.agentCount : Int) * r.totalDamage =
          ((r.agentCount : Int) - 1) * r.totalDamage + 1 * r.totalDamage := by
        rw [← Int.add_mul]
        have hSub : ((r.agentCount : Int) - 1) + 1 = (r.agentCount : Int) := by omega
        rw [hSub]
      omega
    have hDiff : (r.agentCount : Int) * r.privateGain < (r.agentCount : Int) * r.totalDamage := by
      have hPos : (0 : Int) < (r.agentCount : Int) := by omega
      have hSub : (0 : Int) < r.totalDamage - r.privateGain := by omega
      have hProd : (0 : Int) < (r.agentCount : Int) * (r.totalDamage - r.privateGain) :=
        Int.mul_pos hPos hSub
      rw [Int.mul_sub] at hProd
      omega
    omega

end Loom
