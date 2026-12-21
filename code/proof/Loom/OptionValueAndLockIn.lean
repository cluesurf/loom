/-!
# Loom.OptionValueAndLockIn

Formal proofs of irreversible path-dependence lock-in, positive real option
value of pausing before commitment, and the sharp converse showing why reversible
zero-externality local moves should stay fast rather than gated.

## Scope
Models an exact-integer terrain choice between an immediately reachable local
basin `localBasinValue` and a superior global basin `globalOptimumValue` reachable
only after paying survey cost `surveyCost` before irreversible commitment, with
post-commitment switching barrier `switchingCost`.

## Does not prove
Does not model continuous stochastic real-options (Black-Scholes or Brownian
stopping times). All option values are exact deterministic integer differences.
-/

set_option autoImplicit false

namespace Loom

/-- Exact-integer terrain and commitment structure. -/
structure TerrainCommitment where
  localBasinValue : Int
  globalOptimumValue : Int
  surveyCost : Int
  switchingCost : Int
  deriving DecidableEq, Repr

/-- Net value if society hacks immediately into the local basin and stays there. -/
def immediateHackStayValue (t : TerrainCommitment) : Int :=
  t.localBasinValue

/-- Net value if society hacks immediately into the local basin and later pays
both survey and switching costs to relocate to the global optimum. -/
def immediateHackThenSwitchValue (t : TerrainCommitment) : Int :=
  t.globalOptimumValue - t.surveyCost - t.switchingCost

/-- Net value if society pauses to survey before committing, then enters the global optimum. -/
def pauseThenCommitValue (t : TerrainCommitment) : Int :=
  t.globalOptimumValue - t.surveyCost

/-- **Headline Theorem 10:** When switching cost exceeds the gain from moving
from the local basin to the global optimum (`switchingCost > globalOptimumValue - localBasinValue`)
and `surveyCost >= 0`, premature hacking permanently traps society in the suboptimal
local basin because switching afterward yields strictly less than staying stuck. -/
theorem premature_hack_lock_in_blocks_global_optimum
    (t : TerrainCommitment)
    (hSurveyNonNeg : t.surveyCost ≥ 0)
    (hBarrier : t.switchingCost > t.globalOptimumValue - t.localBasinValue) :
    immediateHackThenSwitchValue t < immediateHackStayValue t := by
  unfold immediateHackThenSwitchValue immediateHackStayValue
  omega

/-- **Headline Theorem 11:** Whenever `globalOptimumValue > localBasinValue + surveyCost`
and `switchingCost > 0`, pausing before irreversible commitment strictly dominates
both staying in the local basin AND hacking-then-switching, preserving exact
positive real option value `globalOptimumValue - surveyCost - localBasinValue > 0`. -/
theorem coordinated_pause_positive_real_option_value
    (t : TerrainCommitment)
    (hWorthSurvey : t.globalOptimumValue > t.localBasinValue + t.surveyCost)
    (hIrreversible : t.switchingCost > 0) :
    pauseThenCommitValue t > immediateHackStayValue t ∧
    pauseThenCommitValue t > immediateHackThenSwitchValue t ∧
    pauseThenCommitValue t - immediateHackStayValue t =
      t.globalOptimumValue - t.surveyCost - t.localBasinValue := by
  unfold pauseThenCommitValue immediateHackStayValue immediateHackThenSwitchValue
  refine ⟨?_, ?_, ?_⟩ <;> omega

/-- **Headline Theorem 12:** Reversibility split (why not everything should pause).
When a local experiment is fully reversible (`switchingCost = 0`) and testing
locally discovers the better route at zero extra damage, gating it behind a costly
pre-action survey (`surveyCost > 0`) strictly reduces net payoff compared to
immediate trial-and-revert (`globalOptimumValue > globalOptimumValue - surveyCost`). -/
theorem reversibility_split_preserves_local_speed
    (t : TerrainCommitment)
    (hReversible : t.switchingCost = 0)
    (hSurveyCostly : t.surveyCost > 0) :
    t.globalOptimumValue - t.switchingCost > pauseThenCommitValue t := by
  unfold pauseThenCommitValue
  rw [hReversible]
  omega

end Loom
