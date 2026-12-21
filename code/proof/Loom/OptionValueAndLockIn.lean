/-!
# Loom.OptionValueAndLockIn

Formal proofs of irreversible path-dependence lock-in, deterministic pre-commitment
survey gain (lock-in avoidance value), and the sharp converse showing when reversible
zero-externality local trial beats mandatory pre-action surveying.

## Scope
Models an exact-integer deterministic terrain choice between an immediately reachable
local basin `localBasinValue` and a superior global basin `globalOptimumValue`
reachable via pre-commitment survey cost `surveyCost`, with post-commitment switching
barrier `switchingCost` and reversible local trial cost `localTrialCost`.

## Does not prove
Does not model stochastic state uncertainty, Bayesian learning, or continuous-time
real-options (Arrow-Fisher / Dixit-Pindyck quasi-option value under uncertainty).
All values here are exact deterministic integer differences.
-/

set_option autoImplicit false

namespace Loom

/-- Exact-integer deterministic terrain and commitment structure. -/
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
both staying in the local basin and hacking-then-switching, yielding exact
deterministic pre-commitment survey gain `globalOptimumValue - surveyCost - localBasinValue > 0`. -/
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

/-- **Headline Theorem 12 (Reversibility Split):** When a local experiment is fully
reversible (`switchingCost = 0`) and local trial-and-revert discovers the superior
route at cost `localTrialCost < surveyCost`, forcing it through a mandatory pre-action
survey strictly reduces net payoff by `surveyCost - localTrialCost > 0`. -/
theorem reversibility_split_preserves_local_speed
    (t : TerrainCommitment)
    (localTrialCost : Int)
    (hReversible : t.switchingCost = 0)
    (hCheaperLocalTrial : localTrialCost < t.surveyCost) :
    t.globalOptimumValue - localTrialCost - t.switchingCost > pauseThenCommitValue t := by
  unfold pauseThenCommitValue
  rw [hReversible]
  omega

end Loom
