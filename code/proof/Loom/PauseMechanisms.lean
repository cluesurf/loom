/-!
# Loom.PauseMechanisms

Formal proof of the four-pillar Pause-and-Steer Closure Theorem plus three
paired negative-control ablation theorems covering all four pillars and proving
that dropping any single pillar restores a specific institutional failure mode.

## Scope
Combines four discrete institutional mechanisms on top of the `n`-agent
Weeds-vs-Survey game:
1. Decoupled Survival Floor (`floorAmount`)
2. Escrow Bond against premature defection (`escrowBond`)
3. Symmetric Externality Closure fee (`pigouvianFee`)
4. Bounded Deliberation Sunset (`deliberationRounds <= maxSunsetRounds`)

Proves that jointly satisfying all four thresholds makes `all-pause` a viable,
time-bounded strict Nash equilibrium with negative private externality return on
harmful hacking, AND proves that when `escrowBond > racePayoff - displacedPausePayoff`
as well, `pause` strictly dominates `hack` (eliminating the Stag-Hunt `all-hack`
equilibrium). Also proves three ablation theorems across all four pillars.

## Does not prove
Does not prove that these four mechanisms are uniquely necessary across every
conceivable societal protocol, does not model voluntary opt-in participation
defection before escrow enrollment, and does not prove that monitoring covert
off-ledger defection is cost-free.
-/

set_option autoImplicit false

namespace Loom

/-- Full four-pillar institutional pause protocol parameters. -/
structure PauseProtocol where
  agentCount : Nat
  firstMoverPrize : Int
  coordinatedMapValue : Int
  racePayoff : Int
  displacedPausePayoff : Int
  initialBuffer : Nat
  fixedCostPerRound : Nat
  deliberationRounds : Nat
  maxSunsetRounds : Nat
  floorAmount : Nat
  escrowBond : Int
  privateHackGain : Int
  externalityDamage : Int
  pigouvianFee : Int
  deriving DecidableEq, Repr

/-- Payoff to a focal agent in the preemption/escrow stage (cleanly decoupled from
symmetric externality accounting `governedScaledExternalityGain`): a defector
choosing `hack` forfeits `escrowBond`. -/
def governedPayoff (p : PauseProtocol) (own : Bool) (otherHackers : Nat) : Int :=
  match own with
  | false => -- pause
      if otherHackers = 0 then p.coordinatedMapValue
      else p.displacedPausePayoff
  | true => -- hack
      if otherHackers = 0 then p.firstMoverPrize - p.escrowBond
      else p.racePayoff - p.escrowBond

/-- Scaled private externality-adjusted hack gain (`n * g - E - n * fee`). -/
def governedScaledExternalityGain (p : PauseProtocol) : Int :=
  (p.agentCount : Int) * p.privateHackGain - p.externalityDamage -
    (p.agentCount : Int) * p.pigouvianFee

/-- Viability predicate for pausing through the full deliberation window. -/
def protocolPauseViable (p : PauseProtocol) : Prop :=
  p.initialBuffer + p.floorAmount ≥ p.deliberationRounds * p.fixedCostPerRound

/-- Bounded-sunset predicate preventing indefinite bureaucratic paralysis. -/
def protocolSunsetBounded (p : PauseProtocol) : Prop :=
  p.deliberationRounds ≤ p.maxSunsetRounds

/-- Joint sufficiency condition for the four-pillar Pause-and-Steer protocol. -/
def satisfiesFourPillars (p : PauseProtocol) : Prop :=
  p.agentCount ≥ 2 ∧
  p.firstMoverPrize > p.coordinatedMapValue ∧
  p.coordinatedMapValue > p.racePayoff ∧
  p.externalityDamage > p.privateHackGain ∧
  -- Pillar 1: Decoupled survival floor
  p.initialBuffer + p.floorAmount ≥ p.deliberationRounds * p.fixedCostPerRound ∧
  -- Pillar 2: Escrow bond exceeds preemption windfall
  p.escrowBond > p.firstMoverPrize - p.coordinatedMapValue ∧
  -- Pillar 3: Externality closure fee eliminates private profit of harmful hacking
  (p.agentCount : Int) * p.pigouvianFee ≥ ((p.agentCount : Int) - 1) * p.externalityDamage ∧
  -- Pillar 4: Time-bounded sunset window
  p.deliberationRounds ≤ p.maxSunsetRounds

/-- **Headline Theorem 13 (Four-Pillar Pause-and-Steer Closure Theorem):**
Under all four pillars, `all-pause` is viable, time-bounded, removes private
externality profit from harmful hacking (`governedScaledExternalityGain < 0`),
and is a strict Nash equilibrium (`pause` strictly beats unilateral defection to
`hack`). Moreover, whenever `escrowBond > racePayoff - displacedPausePayoff` as
well, `pause` strictly dominates `hack` for every rival count `otherHackers`,
eliminating any coexisting Stag-Hunt `all-hack` equilibrium. -/
theorem four_pillar_pause_protocol_makes_all_pause_strict_equilibrium
    (p : PauseProtocol) (h : satisfiesFourPillars p) :
    protocolPauseViable p ∧
    protocolSunsetBounded p ∧
    governedPayoff p false 0 > governedPayoff p true 0 ∧
    governedScaledExternalityGain p < 0 ∧
    (p.escrowBond > p.racePayoff - p.displacedPausePayoff →
      ∀ otherHackers : Nat, governedPayoff p false otherHackers > governedPayoff p true otherHackers) := by
  rcases h with ⟨hn, _, _, hHarm, hP1, hP2, hP3, hP4⟩
  refine ⟨hP1, hP4, ?_, ?_, ?_⟩
  · unfold governedPayoff
    simp only [↓reduceIte]
    omega
  · unfold governedScaledExternalityGain
    have hExpanded : ((p.agentCount : Int) - 1) * p.externalityDamage =
        (p.agentCount : Int) * p.externalityDamage - p.externalityDamage := by
      have : (p.agentCount : Int) * p.externalityDamage =
          ((p.agentCount : Int) - 1) * p.externalityDamage + 1 * p.externalityDamage := by
        rw [← Int.add_mul]
        have hSub : ((p.agentCount : Int) - 1) + 1 = (p.agentCount : Int) := by omega
        rw [hSub]
      omega
    have hDiff : (p.agentCount : Int) * p.privateHackGain < (p.agentCount : Int) * p.externalityDamage := by
      have hPos : (0 : Int) < (p.agentCount : Int) := by omega
      have hSub : (0 : Int) < p.externalityDamage - p.privateHackGain := by omega
      have hProd : (0 : Int) < (p.agentCount : Int) * (p.externalityDamage - p.privateHackGain) :=
        Int.mul_pos hPos hSub
      rw [Int.mul_sub] at hProd
      omega
    omega
  · intro hDom otherHackers
    unfold governedPayoff
    by_cases hz : otherHackers = 0
    · simp only [hz, ↓reduceIte]
      omega
    · simp only [hz, ↓reduceIte]
      omega

/-- **Headline Theorem 14 (Negative-Control Ablation 1: Drop Escrow Gate):**
Removing Pillar 2 (`escrowBond = 0`) immediately destroys the `all-pause`
equilibrium: unilateral defection to `hack` strictly beats `pause`. -/
theorem ablation_without_escrow_restores_preemption_defection
    (p : PauseProtocol) (h : satisfiesFourPillars p) :
    let pNoEscrow := { p with escrowBond := 0 }
    governedPayoff pNoEscrow true 0 > governedPayoff pNoEscrow false 0 := by
  rcases h with ⟨_, hFirst, _, _, _, _, _, _⟩
  dsimp only
  unfold governedPayoff
  simp only [↓reduceIte]
  omega

/-- **Headline Theorem 15 (Negative-Control Ablation 2: Drop Survival Floor):**
Removing Pillar 1 (`floorAmount = 0`) breaks solvency viability for every
cash-constrained agent (`initialBuffer < deliberationRounds * fixedCostPerRound`),
even if the escrow gate, externality fee, and sunset remain intact. -/
theorem ablation_without_survival_floor_breaks_viability
    (p : PauseProtocol)
    (hCashConstrained : p.initialBuffer < p.deliberationRounds * p.fixedCostPerRound) :
    let pNoFloor := { p with floorAmount := 0 }
    ¬ protocolPauseViable pNoFloor := by
  dsimp only
  unfold protocolPauseViable
  dsimp only
  omega

/-- **Headline Theorem 16 (Negative-Control Ablation 3 and 4: Drop Externality Closure or Sunset):**
Removing Pillar 3 (`pigouvianFee = 0`) when `n * privateHackGain > externalityDamage`
restores privately profitable commons destruction, and exceeding Pillar 4
(`deliberationRounds > maxSunsetRounds`) violates bounded crisis responsiveness. -/
theorem ablation_without_externality_closure_or_sunset_fails
    (p : PauseProtocol)
    (hPrivProfit : (p.agentCount : Int) * p.privateHackGain > p.externalityDamage)
    (hUnbounded : p.deliberationRounds > p.maxSunsetRounds) :
    let pNoFee := { p with pigouvianFee := 0 }
    governedScaledExternalityGain pNoFee > 0 ∧ ¬ protocolSunsetBounded p := by
  dsimp only
  unfold governedScaledExternalityGain protocolSunsetBounded
  dsimp only
  constructor <;> omega

end Loom
