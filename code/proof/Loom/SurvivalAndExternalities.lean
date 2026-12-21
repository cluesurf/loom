/-!
# Loom.SurvivalAndExternalities

Formal proofs of two structural mechanisms that force short-sighted racing even
among patient agents: the survival-coupling debt ratchet and unpriced externality
commons drift.

## Scope
Formalizes (1) discrete multi-round liquidity solvency during a deliberation
window `tau` with fixed subsistence/debt outflow `fixedCostPerRound`, proving
that cash-constrained agents become insolvent during `pause` even when immediate
hacking covers round-1 outflow (`immediateHackCashflow >= fixedCostPerRound`) and
long-horizon reward `longHorizonMapValue` is arbitrarily large, while a decoupled
floor restores solvency, and (2) `n`-agent symmetric `1/n`-shared externalities
where private gain `g` beats `E / n` while total damage `E` exceeds `g`, proving
the private-profit closure bound `n * f >= (n - 1) * E` for `E > g` and
finite-round breach of an initially viable substrate stock `initialStock >= minStock`.

## Does not prove
Does not prove fiscal/macroeconomic funding feasibility of universal transfers
when all producers halt simultaneously, nor optimal administrative implementation
of Pigouvian taxation.
-/

set_option autoImplicit false

namespace Loom

/-- Liquidity and subsistence parameters for a deliberation pause window. -/
structure SurvivalProfile where
  initialBuffer : Nat
  fixedCostPerRound : Nat
  deliberationRounds : Nat
  subsistenceFloorTotal : Nat
  immediateHackCashflow : Nat
  longHorizonMapValue : Nat
  deriving DecidableEq, Repr

/-- An agent survives the deliberation window iff initial buffer plus unconditional
floor covers total fixed subsistence and debt obligations during the pause. -/
def survivesDeliberation (p : SurvivalProfile) : Prop :=
  p.initialBuffer + p.subsistenceFloorTotal ≥ p.deliberationRounds * p.fixedCostPerRound

/-- An agent survives round 1 by hacking immediately iff initial buffer plus
immediate hack cashflow covers round-1 fixed obligation. -/
def survivesImmediateHack (p : SurvivalProfile) : Prop :=
  p.initialBuffer + p.immediateHackCashflow ≥ p.fixedCostPerRound

/-- **Headline Theorem 7:** When survival is coupled to immediate cashflow
(`subsistenceFloorTotal = 0`) and `initialBuffer < tau * fixedCostPerRound`,
pausing is strictly insolvent even if immediate hacking keeps the agent solvent
in round 1 and `longHorizonMapValue > immediateHackCashflow`. Supplying a
decoupled floor `F >= tau * fixedCostPerRound - initialBuffer` restores pause viability. -/
theorem survival_coupling_forces_hack_despite_long_horizon_preference
    (p : SurvivalProfile)
    (hNoFloor : p.subsistenceFloorTotal = 0)
    (hTight : p.initialBuffer < p.deliberationRounds * p.fixedCostPerRound)
    (hHackSolvent : p.initialBuffer + p.immediateHackCashflow ≥ p.fixedCostPerRound)
    (hLongBetter : p.longHorizonMapValue > p.immediateHackCashflow) :
    ¬ survivesDeliberation p ∧
    survivesImmediateHack p ∧
    p.longHorizonMapValue > p.immediateHackCashflow ∧
    ∀ floorAmount : Nat,
      floorAmount ≥ p.deliberationRounds * p.fixedCostPerRound - p.initialBuffer →
      survivesDeliberation { p with subsistenceFloorTotal := floorAmount } := by
  refine ⟨?_, hHackSolvent, hLongBetter, ?_⟩
  · unfold survivesDeliberation
    omega
  · intro floorAmount hFloor
    unfold survivesDeliberation
    dsimp only
    omega

/-- Exact integer `n`-agent symmetric `1/n`-shared externality accounting model.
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
depletion `netDepletion` (exact saturating integer subtraction). -/
def stockAfterRounds (initialStock netDepletion rounds : Nat) : Nat :=
  initialStock - rounds * netDepletion

/-- **Headline Theorem 9:** Starting from an initially viable substrate stock
(`initialStock >= minStock >= 1`), positive per-round depletion matching `r.totalDamage`
(`netDepletion = r.totalDamage.toNat >= 1`) breaches the viability floor within
`initialStock + 1` rounds, whereas setting a symmetric Pigouvian closure fee satisfying
`n * fee >= (n - 1) * totalDamage` makes socially harmful hacking (`totalDamage > privateGain`)
strictly unprofitable privately. -/
theorem cumulative_externality_breaches_viability_floor
    (initialStock minStock : Nat)
    (hInitiallyViable : initialStock ≥ minStock)
    (hFloorPos : minStock ≥ 1)
    (r : ExternalityRegime)
    (hAgents : r.agentCount ≥ 2)
    (hDamagePos : r.totalDamage ≥ 1)
    (hHarm : r.totalDamage > r.privateGain)
    (hFeeClosure : (r.agentCount : Int) * r.pigouvianFee ≥ ((r.agentCount : Int) - 1) * r.totalDamage) :
    stockAfterRounds initialStock r.totalDamage.toNat 0 ≥ minStock ∧
    stockAfterRounds initialStock r.totalDamage.toNat (initialStock + 1) < minStock ∧
    scaledPrivateNet r < 0 := by
  refine ⟨?_, ?_, ?_⟩
  · unfold stockAfterRounds
    omega
  · unfold stockAfterRounds
    have hDeplPos : r.totalDamage.toNat ≥ 1 := by omega
    have hMul : (initialStock + 1) * r.totalDamage.toNat ≥ initialStock + 1 := by
      calc (initialStock + 1) * r.totalDamage.toNat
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
