/-!
# Loom.SocietalHardWalls

Boundary inequalities for discrete institutional latency, capture, border,
and aggregation models:
1. Discrete Latency and Channel-Compression Wall (inspired by Hayek's local
   knowledge critique).
2. Dual Capture Symmetry (concentrated central discretionary authority AND
   concentrated private wealth budget feasibility, plus dispersion closure of both).
3. Open-Border External Preemption Wall.
4. Non-Unanimous Holon Surrogate Drift.

## Scope
Exact integer and finite-combinatorial theorems over discrete shift intervals,
bribery thresholds, border defense shields, and 2-member composite institutions.

## Does not prove
Does not claim that these bounds exhaust real-world political economy (e.g.
majority-vote vs veto-capture thresholds, Olson industry-coalition pooling, or
continuous geopolitical treaty dynamics).
-/

set_option autoImplicit false

namespace Loom

private theorem pow_two_pos (n : Nat) : 1 ≤ 2 ^ n := by
  induction n with
  | zero => decide
  | succ k ih =>
      have : 2 ^ (k + 1) = 2 ^ k * 2 := Nat.pow_succ 2 k
      omega

private theorem pow_two_lt_of_lt {a b : Nat} (h : a < b) : 2 ^ a < 2 ^ b := by
  induction b with
  | zero => omega
  | succ k ih =>
      have hsucc : 2 ^ (k + 1) = 2 ^ k * 2 := Nat.pow_succ 2 k
      have hpos : 1 ≤ 2 ^ k := pow_two_pos k
      by_cases heq : a = k
      · subst heq
        omega
      · have hlt : a < k := by omega
        have hrec := ih hlt
        omega

/-- **Headline Theorem 17 (Discrete Information-Latency and Channel-Compression Wall):**
(a) If local environment regime shifts occur every `shiftInterval` steps while a
rigid central deliberation cycle takes `deliberationLatency > shiftInterval` steps,
every central directive arrives at least `deliberationLatency - shiftInterval >= 1`
steps late.
(b) By discrete pigeonhole counting, any upward report channel carrying `k` bits
cannot injectively encode `m > k` local state bits (`2^k < 2^m`), precluding
lossless full-state recovery at the center. -/
theorem hayek_information_latency_wall
    (shiftInterval deliberationLatency kBits mBits : Nat)
    (hSlow : deliberationLatency > shiftInterval)
    (hCompress : kBits < mBits) :
    deliberationLatency - shiftInterval ≥ 1 ∧
    2 ^ kBits < 2 ^ mBits := by
  constructor
  · omega
  · exact pow_two_lt_of_lt hCompress

/-- Exact integer bribery and capture model spanning BOTH concentrated authority
and concentrated private wealth budget feasibility. -/
structure CaptureArena where
  discretionarySurplus : Int
  gatekeeperCount : Nat
  corruptionCostPerOfficial : Int
  topPrivateWealth : Int
  regulatoryBoardSize : Nat
  deriving DecidableEq, Repr

/-- Net profit of bribing `gatekeeperCount` officials to capture `discretionarySurplus`. -/
def authorityBribeNetProfit (c : CaptureArena) : Int :=
  c.discretionarySurplus - (c.gatekeeperCount : Int) * c.corruptionCostPerOfficial

/-- Budget-feasibility margin of a dominant private faction attempting to buy a
`regulatoryBoardSize` regulatory committee (`topPrivateWealth - boardSize * corruptionCost`). -/
def oligarchicCaptureMargin (c : CaptureArena) : Int :=
  c.topPrivateWealth - (c.regulatoryBoardSize : Int) * c.corruptionCostPerOfficial

/-- **Headline Theorem 18 (Dual Capture Symmetry and Anti-Capture Dispersion Bound):**
1. *Central Authority Capture:* Concentrating discretion into `1` official
   (`gatekeeperCount = 1`) with `corruptionCostPerOfficial < discretionarySurplus`
   makes direct bribery strictly profitable (`authorityBribeNetProfit > 0`).
2. *Oligarchic Regulatory Capture Feasibility:* Allowing private wealth concentration
   `topPrivateWealth > regulatoryBoardSize * corruptionCostPerOfficial` leaves a
   strictly positive budget margin to buy the regulatory board (`oligarchicCaptureMargin > 0`).
3. *Anti-Capture Dispersion Bound (Closing Both Branches):* Removing discretionary
   windfalls (`discretionarySurplus = 0`) OR dispersing authority across `jurySize`
   officials with `jurySize * corruptionCost > discretionarySurplus` makes central
   authority bribery strictly unprofitable (`< 0`), AND dispersing top private wealth
   below `regulatoryBoardSize * corruptionCost` makes unilateral oligarchic board
   capture strictly budget-infeasible (`oligarchicCaptureMargin < 0`). -/
theorem dual_capture_symmetry_authority_and_wealth
    (c : CaptureArena)
    (hSingleGate : c.gatekeeperCount = 1)
    (hAuthTarget : c.discretionarySurplus > c.corruptionCostPerOfficial)
    (hWealthCapture : c.topPrivateWealth > (c.regulatoryBoardSize : Int) * c.corruptionCostPerOfficial)
    (jurySize : Nat)
    (dispersedWealth : Int)
    (hJuryCostPos : c.corruptionCostPerOfficial > 0)
    (hDispersedAuth : (jurySize : Int) * c.corruptionCostPerOfficial > c.discretionarySurplus)
    (hDispersedWealth : dispersedWealth < (c.regulatoryBoardSize : Int) * c.corruptionCostPerOfficial) :
    authorityBribeNetProfit c > 0 ∧
    oligarchicCaptureMargin c > 0 ∧
    authorityBribeNetProfit { c with gatekeeperCount := jurySize } < 0 ∧
    authorityBribeNetProfit { c with discretionarySurplus := 0, gatekeeperCount := 1 } < 0 ∧
    oligarchicCaptureMargin { c with topPrivateWealth := dispersedWealth } < 0 := by
  unfold authorityBribeNetProfit oligarchicCaptureMargin
  rw [hSingleGate]
  dsimp only
  refine ⟨?_, ?_, ?_, ?_, ?_⟩ <;> omega

/-- **Headline Theorem 19 (Open-Border External Preemption Wall):**
Even when all internal members abide by an escrow-enforced pause protocol, an
external rival unbound by the internal escrow achieves strictly positive
preemption advantage whenever `externalPrize - defenseShield > peaceValue`.
Raising `defenseShield >= externalPrize - peaceValue` closes the external
preemption incentive. -/
theorem open_border_external_preemption_wall
    (externalPrize defenseShield peaceValue : Int)
    (hVulnerable : externalPrize - defenseShield > peaceValue) :
    (externalPrize - defenseShield) - peaceValue > 0 ∧
    ∀ strongerShield : Int,
      strongerShield ≥ externalPrize - peaceValue →
      externalPrize - strongerShield ≤ peaceValue := by
  constructor
  · omega
  · intro strongerShield hStrong
    omega

/-- **Headline Theorem 20 (Non-Unanimous Holon Surrogate Drift):**
In a two-member composite institution with integer actions `a1` and `a2` where
member 1 prefers `a1` and member 2 prefers `a2` (`a1 ≠ a2`), any single scalar
surrogate action `s` chosen to represent the whole composite incurs strictly
positive aggregate L1 discrepancy `|s - a1| + |s - a2| >= 1` relative to the
expanded member trajectory. Conversely, when members are unanimous (`a1 = a2`),
setting `s = a1` achieves zero error. -/
theorem non_unanimous_holon_surrogate_drift
    (a1 a2 s : Int) :
    (a1 ≠ a2 → Int.natAbs (s - a1) + Int.natAbs (s - a2) ≥ 1) ∧
    (a1 = a2 → Int.natAbs (a1 - a1) + Int.natAbs (a1 - a2) = 0) := by
  constructor
  · intro hne
    omega
  · intro heq
    rw [heq]
    omega

end Loom
