/-!
# Loom.PreemptionDilemma

Formal proof of why unthrottled competitive preemption forces agents to hack
through the weeds as fast as possible even when every participant knows
coordinated pausing would yield strictly higher welfare.

## Scope
Models an `n`-agent (`n >= 2`) discrete symmetric Weeds-vs-Survey game with
exact integer payoffs (`firstMoverPrize`, `coordinatedMapValue`, `racePayoff`,
`displacedPausePayoff`) and proves strict dominance of `hack`, strict Pareto
inferiority of the resulting all-`hack` equilibrium, exact aggregate welfare
loss, and unilateral penalty for a lone virtuous pauser.

## Does not prove
Does not claim that every real-world market interaction has preemption payoffs
(`firstMoverPrize > coordinatedMapValue` and `racePayoff > displacedPausePayoff`).
In reversible, non-preemptive niche exchange without first-mover lock-in, those
inequalities fail and the dilemma does not arise.
-/

set_option autoImplicit false

namespace Loom

/-- Binary strategy in the base Weeds-vs-Survey game. -/
inductive WeedsAction where
  | pause
  | hack
  deriving DecidableEq, Repr

/-- Exact integer payoff structure for an `n`-agent preemption game. -/
structure PreemptionGame where
  agentCount : Nat
  firstMoverPrize : Int
  coordinatedMapValue : Int
  racePayoff : Int
  displacedPausePayoff : Int
  deriving DecidableEq, Repr

/-- Payoff to one focal agent given their own action and the number of other
agents (`otherHackers`) who choose `hack`. -/
def weedsPayoff (g : PreemptionGame) (own : WeedsAction) (otherHackers : Nat) : Int :=
  match own with
  | .pause =>
      if otherHackers = 0 then g.coordinatedMapValue
      else g.displacedPausePayoff
  | .hack =>
      if otherHackers = 0 then g.firstMoverPrize
      else g.racePayoff

/-- Predicate characterizing an unthrottled competitive preemption regime:
first-mover capture beats coordinated surveying, crowded racing beats being
displaced while pausing alone, yet coordinated surveying strictly beats racing. -/
def isPreemptionRegime (g : PreemptionGame) : Prop :=
  g.agentCount ≥ 2 ∧
  g.firstMoverPrize > g.coordinatedMapValue ∧
  g.coordinatedMapValue > g.racePayoff ∧
  g.racePayoff > g.displacedPausePayoff

/-- **Headline Theorem 4:** In every unthrottled competitive preemption regime,
`hack` strictly dominates `pause` regardless of how many other agents pause or hack. -/
theorem unthrottled_preemption_hack_strictly_dominates_pause
    (g : PreemptionGame) (h : isPreemptionRegime g) (otherHackers : Nat) :
    weedsPayoff g .hack otherHackers > weedsPayoff g .pause otherHackers := by
  rcases h with ⟨_, hFirst, _, hRace⟩
  unfold weedsPayoff
  by_cases hz : otherHackers = 0
  · simp only [hz, ↓reduceIte]
    exact hFirst
  · simp only [hz, ↓reduceIte]
    exact hRace

/-- **Headline Theorem 5:** Although `all-hack` is the unique strict dominant-strategy
equilibrium, `all-pause` strictly Pareto-dominates `all-hack` for every agent, and
the exact aggregate societal welfare loss equals `n * (coordinatedMapValue - racePayoff) > 0`. -/
theorem preemption_equilibrium_strictly_pareto_dominated
    (g : PreemptionGame) (h : isPreemptionRegime g) :
    weedsPayoff g .pause 0 > weedsPayoff g .hack (g.agentCount - 1) ∧
    (g.agentCount : Int) * (weedsPayoff g .pause 0 - weedsPayoff g .hack (g.agentCount - 1)) =
      (g.agentCount : Int) * (g.coordinatedMapValue - g.racePayoff) ∧
    (g.agentCount : Int) * (g.coordinatedMapValue - g.racePayoff) > 0 := by
  rcases h with ⟨hn, _, hMap, _⟩
  have hne : g.agentCount - 1 ≠ 0 := by omega
  unfold weedsPayoff
  simp only [↓reduceIte, hne]
  refine ⟨hMap, trivial, ?_⟩
  have hnpos : (0 : Int) < (g.agentCount : Int) := by omega
  have hdiff : (0 : Int) < g.coordinatedMapValue - g.racePayoff := by omega
  exact Int.mul_pos hnpos hdiff

/-- **Headline Theorem 6:** A lone virtuous pauser against hacking rivals suffers
strict displacement loss `racePayoff - displacedPausePayoff > 0`, while a single
defector breaking an `all-pause` agreement captures strict windfall
`firstMoverPrize - coordinatedMapValue > 0`. -/
theorem unilateral_virtuous_pauser_penalized
    (g : PreemptionGame) (h : isPreemptionRegime g) :
    weedsPayoff g .hack (g.agentCount - 1) - weedsPayoff g .pause (g.agentCount - 1) =
      g.racePayoff - g.displacedPausePayoff ∧
    g.racePayoff - g.displacedPausePayoff > 0 ∧
    weedsPayoff g .hack 0 - weedsPayoff g .pause 0 =
      g.firstMoverPrize - g.coordinatedMapValue ∧
    g.firstMoverPrize - g.coordinatedMapValue > 0 := by
  rcases h with ⟨hn, hFirst, _, hRace⟩
  have hne : g.agentCount - 1 ≠ 0 := by omega
  unfold weedsPayoff
  simp only [↓reduceIte, hne]
  refine ⟨trivial, ?_, trivial, ?_⟩ <;> omega

end Loom
