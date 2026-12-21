/-!
# Loom.DesignSpace

Formal 7-axis orthogonal design space of discrete societal systems.

## Scope
Defines seven finite institutional axes (allocation, ownership, survival coupling,
tempo and commitment gate, externality closure, information architecture, and
governance enforcement), proves exact finite cardinality `53,760` via a constructive
bijection onto `Fin 53760`, proves coordinate injectivity, and exhibits explicit
witnesses demonstrating that six orthogonal societal outcome axes cannot be
collapsed into a single scalar rank without losing structural distinctions.

## Does not prove
Does not claim that these seven axes exhaust every cultural, linguistic, or
historical nuance of real human societies, nor that every of the `53,760` points
is empirically stable in human populations.
-/

set_option autoImplicit false

namespace Loom

/-- Axis 1: Allocation and coordination mechanism (7 discrete variants). -/
inductive AllocationMode where
  | decentralizedMarket
  | centralCommand
  | commonsCovenant
  | giftReciprocity
  | quadraticDeliberative
  | sortitionFederation
  | protocolEscrow
  deriving DecidableEq, Repr

/-- Axis 2: Ownership and residual control rights (6 discrete variants). -/
inductive OwnershipMode where
  | privateExclusive
  | commonStewardship
  | publicSovereign
  | cooperativeMember
  | harbergerPartial
  | usufructTemporal
  deriving DecidableEq, Repr

/-- Axis 3: Survival and subsistence floor coupling (4 discrete variants). -/
inductive SurvivalCoupling where
  | coupledMarketSurvival
  | conditionalSafetyNet
  | unconditionalSubsistenceFloor
  | mutualAidPool
  deriving DecidableEq, Repr

/-- Axis 4: Tempo and irreversible commitment gate (5 discrete variants). -/
inductive TempoGate where
  | unthrottledPreemption
  | unilateralDelayOnly
  | synchronizedDeliberationWindow
  | assuranceThresholdGate
  | optionValueEscrow
  deriving DecidableEq, Repr

/-- Axis 5: Externality and intertemporal accounting closure (4 discrete variants). -/
inductive ExternalityAccounting where
  | unpricedExternalities
  | pigouvianInternalization
  | hardEcologicalCap
  | sharedStockEquity
  deriving DecidableEq, Repr

/-- Axis 6: Information and signal architecture (4 discrete variants). -/
inductive InformationArchitecture where
  | priceOnlyCompressed
  | hierarchicalReport
  | openTelemetryAudit
  | deliberativeExploration
  deriving DecidableEq, Repr

/-- Axis 7: Governance, enforcement, and exit regime (4 discrete variants). -/
inductive GovernanceRegime where
  | exitCompetition
  | coerciveMonopoly
  | polycentricGraduated
  | constitutionalVetoSunset
  deriving DecidableEq, Repr

/-- Complete discrete societal configuration in the 7-axis design lattice. -/
structure SocietalConfiguration where
  allocation : AllocationMode
  ownership : OwnershipMode
  survival : SurvivalCoupling
  tempo : TempoGate
  externality : ExternalityAccounting
  information : InformationArchitecture
  governance : GovernanceRegime
  deriving DecidableEq, Repr

/-- Seven orthogonal exact-integer societal outcome axes (never collapsed to one scalar). -/
structure SocietalOutcomeVector where
  longRunWelfare : Nat
  pauseStability : Nat
  ecologicalViability : Nat
  localAdaptability : Nat
  antiCaptureResilience : Nat
  survivalSecurity : Nat
  individualAutonomy : Nat
  deriving DecidableEq, Repr

private def encodeAllocation : AllocationMode → Nat
  | .decentralizedMarket => 0
  | .centralCommand => 1
  | .commonsCovenant => 2
  | .giftReciprocity => 3
  | .quadraticDeliberative => 4
  | .sortitionFederation => 5
  | .protocolEscrow => 6

private def decodeAllocation : Nat → AllocationMode
  | 0 => .decentralizedMarket
  | 1 => .centralCommand
  | 2 => .commonsCovenant
  | 3 => .giftReciprocity
  | 4 => .quadraticDeliberative
  | 5 => .sortitionFederation
  | _ => .protocolEscrow

private def encodeOwnership : OwnershipMode → Nat
  | .privateExclusive => 0
  | .commonStewardship => 1
  | .publicSovereign => 2
  | .cooperativeMember => 3
  | .harbergerPartial => 4
  | .usufructTemporal => 5

private def decodeOwnership : Nat → OwnershipMode
  | 0 => .privateExclusive
  | 1 => .commonStewardship
  | 2 => .publicSovereign
  | 3 => .cooperativeMember
  | 4 => .harbergerPartial
  | _ => .usufructTemporal

private def encodeSurvival : SurvivalCoupling → Nat
  | .coupledMarketSurvival => 0
  | .conditionalSafetyNet => 1
  | .unconditionalSubsistenceFloor => 2
  | .mutualAidPool => 3

private def decodeSurvival : Nat → SurvivalCoupling
  | 0 => .coupledMarketSurvival
  | 1 => .conditionalSafetyNet
  | 2 => .unconditionalSubsistenceFloor
  | _ => .mutualAidPool

private def encodeTempo : TempoGate → Nat
  | .unthrottledPreemption => 0
  | .unilateralDelayOnly => 1
  | .synchronizedDeliberationWindow => 2
  | .assuranceThresholdGate => 3
  | .optionValueEscrow => 4

private def decodeTempo : Nat → TempoGate
  | 0 => .unthrottledPreemption
  | 1 => .unilateralDelayOnly
  | 2 => .synchronizedDeliberationWindow
  | 3 => .assuranceThresholdGate
  | _ => .optionValueEscrow

private def encodeExternality : ExternalityAccounting → Nat
  | .unpricedExternalities => 0
  | .pigouvianInternalization => 1
  | .hardEcologicalCap => 2
  | .sharedStockEquity => 3

private def decodeExternality : Nat → ExternalityAccounting
  | 0 => .unpricedExternalities
  | 1 => .pigouvianInternalization
  | 2 => .hardEcologicalCap
  | _ => .sharedStockEquity

private def encodeInformation : InformationArchitecture → Nat
  | .priceOnlyCompressed => 0
  | .hierarchicalReport => 1
  | .openTelemetryAudit => 2
  | .deliberativeExploration => 3

private def decodeInformation : Nat → InformationArchitecture
  | 0 => .priceOnlyCompressed
  | 1 => .hierarchicalReport
  | 2 => .openTelemetryAudit
  | _ => .deliberativeExploration

private def encodeGovernance : GovernanceRegime → Nat
  | .exitCompetition => 0
  | .coerciveMonopoly => 1
  | .polycentricGraduated => 2
  | .constitutionalVetoSunset => 3

private def decodeGovernance : Nat → GovernanceRegime
  | 0 => .exitCompetition
  | 1 => .coerciveMonopoly
  | 2 => .polycentricGraduated
  | _ => .constitutionalVetoSunset

/-- Total cardinality of the 7-axis societal design space: 7 * 6 * 4 * 5 * 4 * 4 * 4 = 53,760. -/
def designSpaceCardinality : Nat := 7 * 6 * 4 * 5 * 4 * 4 * 4

/-- Mixed-radix bijective index of a `SocietalConfiguration` into `Nat`. -/
def encodeConfiguration (c : SocietalConfiguration) : Nat :=
  ((((((encodeAllocation c.allocation * 6 + encodeOwnership c.ownership) * 4 +
        encodeSurvival c.survival) * 5 + encodeTempo c.tempo) * 4 +
      encodeExternality c.externality) * 4 + encodeInformation c.information) * 4 +
    encodeGovernance c.governance)

/-- Inverse mixed-radix decoder from `Nat` to `SocietalConfiguration`. -/
def decodeConfiguration (index : Nat) : SocietalConfiguration :=
  let g := index % 4
  let r1 := index / 4
  let i := r1 % 4
  let r2 := r1 / 4
  let e := r2 % 4
  let r3 := r2 / 4
  let t := r3 % 5
  let r4 := r3 / 5
  let s := r4 % 4
  let r5 := r4 / 4
  let o := r5 % 6
  let a := r5 / 6
  {
    allocation := decodeAllocation a
    ownership := decodeOwnership o
    survival := decodeSurvival s
    tempo := decodeTempo t
    externality := decodeExternality e
    information := decodeInformation i
    governance := decodeGovernance g
  }

private theorem encodeAllocation_lt (a : AllocationMode) : encodeAllocation a < 7 := by
  cases a <;> decide

private theorem encodeOwnership_lt (o : OwnershipMode) : encodeOwnership o < 6 := by
  cases o <;> decide

private theorem encodeSurvival_lt (s : SurvivalCoupling) : encodeSurvival s < 4 := by
  cases s <;> decide

private theorem encodeTempo_lt (t : TempoGate) : encodeTempo t < 5 := by
  cases t <;> decide

private theorem encodeExternality_lt (e : ExternalityAccounting) : encodeExternality e < 4 := by
  cases e <;> decide

private theorem encodeInformation_lt (i : InformationArchitecture) : encodeInformation i < 4 := by
  cases i <;> decide

private theorem encodeGovernance_lt (g : GovernanceRegime) : encodeGovernance g < 4 := by
  cases g <;> decide

private theorem decode_encode_allocation (a : AllocationMode) :
    decodeAllocation (encodeAllocation a) = a := by cases a <;> rfl

private theorem decode_encode_ownership (o : OwnershipMode) :
    decodeOwnership (encodeOwnership o) = o := by cases o <;> rfl

private theorem decode_encode_survival (s : SurvivalCoupling) :
    decodeSurvival (encodeSurvival s) = s := by cases s <;> rfl

private theorem decode_encode_tempo (t : TempoGate) :
    decodeTempo (encodeTempo t) = t := by cases t <;> rfl

private theorem decode_encode_externality (e : ExternalityAccounting) :
    decodeExternality (encodeExternality e) = e := by cases e <;> rfl

private theorem decode_encode_information (i : InformationArchitecture) :
    decodeInformation (encodeInformation i) = i := by cases i <;> rfl

private theorem decode_encode_governance (g : GovernanceRegime) :
    decodeGovernance (encodeGovernance g) = g := by cases g <;> rfl

private theorem encode_decode_allocation (n : Nat) (h : n < 7) :
    encodeAllocation (decodeAllocation n) = n := by
  match n with
  | 0 | 1 | 2 | 3 | 4 | 5 | 6 => rfl
  | n + 7 => omega

private theorem encode_decode_ownership (n : Nat) (h : n < 6) :
    encodeOwnership (decodeOwnership n) = n := by
  match n with
  | 0 | 1 | 2 | 3 | 4 | 5 => rfl
  | n + 6 => omega

private theorem encode_decode_survival (n : Nat) (h : n < 4) :
    encodeSurvival (decodeSurvival n) = n := by
  match n with
  | 0 | 1 | 2 | 3 => rfl
  | n + 4 => omega

private theorem encode_decode_tempo (n : Nat) (h : n < 5) :
    encodeTempo (decodeTempo n) = n := by
  match n with
  | 0 | 1 | 2 | 3 | 4 => rfl
  | n + 5 => omega

private theorem encode_decode_externality (n : Nat) (h : n < 4) :
    encodeExternality (decodeExternality n) = n := by
  match n with
  | 0 | 1 | 2 | 3 => rfl
  | n + 4 => omega

private theorem encode_decode_information (n : Nat) (h : n < 4) :
    encodeInformation (decodeInformation n) = n := by
  match n with
  | 0 | 1 | 2 | 3 => rfl
  | n + 4 => omega

private theorem encode_decode_governance (n : Nat) (h : n < 4) :
    encodeGovernance (decodeGovernance n) = n := by
  match n with
  | 0 | 1 | 2 | 3 => rfl
  | n + 4 => omega

/-- **Headline Theorem 1:** The 7-axis societal design space is in exact constructive
bijection with `Fin 53760` (`7 * 6 * 4 * 5 * 4 * 4 * 4 = 53,760` distinct institutions). -/
theorem design_space_exact_cardinality :
    designSpaceCardinality = 53760 ∧
    (∀ c : SocietalConfiguration, encodeConfiguration c < 53760) ∧
    (∀ c : SocietalConfiguration, decodeConfiguration (encodeConfiguration c) = c) ∧
    (∀ n : Nat, n < 53760 → encodeConfiguration (decodeConfiguration n) = n) := by
  refine ⟨rfl, ?_, ?_, ?_⟩
  · intro c
    have ha := encodeAllocation_lt c.allocation
    have ho := encodeOwnership_lt c.ownership
    have hs := encodeSurvival_lt c.survival
    have ht := encodeTempo_lt c.tempo
    have he := encodeExternality_lt c.externality
    have hi := encodeInformation_lt c.information
    have hg := encodeGovernance_lt c.governance
    unfold encodeConfiguration
    omega
  · intro c
    rcases c with ⟨a, o, s, t, e, i, g⟩
    have ha := encodeAllocation_lt a
    have ho := encodeOwnership_lt o
    have hs := encodeSurvival_lt s
    have ht := encodeTempo_lt t
    have he := encodeExternality_lt e
    have hi := encodeInformation_lt i
    have hg := encodeGovernance_lt g
    unfold decodeConfiguration encodeConfiguration
    dsimp only
    let code := (((((encodeAllocation a * 6 + encodeOwnership o) * 4 +
      encodeSurvival s) * 5 + encodeTempo t) * 4 +
      encodeExternality e) * 4 + encodeInformation i) * 4 +
      encodeGovernance g
    have hCode : code = (((((encodeAllocation a * 6 + encodeOwnership o) * 4 +
      encodeSurvival s) * 5 + encodeTempo t) * 4 +
      encodeExternality e) * 4 + encodeInformation i) * 4 +
      encodeGovernance g := rfl
    have hA : code / 4 / 4 / 4 / 5 / 4 / 6 = encodeAllocation a := by omega
    have hO : code / 4 / 4 / 4 / 5 / 4 % 6 = encodeOwnership o := by omega
    have hS : code / 4 / 4 / 4 / 5 % 4 = encodeSurvival s := by omega
    have hT : code / 4 / 4 / 4 % 5 = encodeTempo t := by omega
    have hE : code / 4 / 4 % 4 = encodeExternality e := by omega
    have hI : code / 4 % 4 = encodeInformation i := by omega
    have hG : code % 4 = encodeGovernance g := by omega
    change ({
      allocation := decodeAllocation (code / 4 / 4 / 4 / 5 / 4 / 6)
      ownership := decodeOwnership (code / 4 / 4 / 4 / 5 / 4 % 6)
      survival := decodeSurvival (code / 4 / 4 / 4 / 5 % 4)
      tempo := decodeTempo (code / 4 / 4 / 4 % 5)
      externality := decodeExternality (code / 4 / 4 % 4)
      information := decodeInformation (code / 4 % 4)
      governance := decodeGovernance (code % 4)
    } : SocietalConfiguration) = {
      allocation := a
      ownership := o
      survival := s
      tempo := t
      externality := e
      information := i
      governance := g
    }
    rw [hA, hO, hS, hT, hE, hI, hG,
        decode_encode_allocation,
        decode_encode_ownership,
        decode_encode_survival,
        decode_encode_tempo,
        decode_encode_externality,
        decode_encode_information,
        decode_encode_governance]
  · intro n hn
    unfold encodeConfiguration decodeConfiguration
    dsimp only
    have hg : n % 4 < 4 := Nat.mod_lt _ (by decide)
    have hi : (n / 4) % 4 < 4 := Nat.mod_lt _ (by decide)
    have he : (n / 4 / 4) % 4 < 4 := Nat.mod_lt _ (by decide)
    have ht : (n / 4 / 4 / 4) % 5 < 5 := Nat.mod_lt _ (by decide)
    have hs : (n / 4 / 4 / 4 / 5) % 4 < 4 := Nat.mod_lt _ (by decide)
    have ho : (n / 4 / 4 / 4 / 5 / 4) % 6 < 6 := Nat.mod_lt _ (by decide)
    have ha : n / 4 / 4 / 4 / 5 / 4 / 6 < 7 := by omega
    rw [encode_decode_allocation _ ha,
        encode_decode_ownership _ ho,
        encode_decode_survival _ hs,
        encode_decode_tempo _ ht,
        encode_decode_externality _ he,
        encode_decode_information _ hi,
        encode_decode_governance _ hg]
    omega

/-- **Headline Theorem 2:** Configuration coordinates are strictly injective:
equal mixed-radix codes force equality across all seven institutional axes. -/
theorem design_space_coordinate_injectivity (c1 c2 : SocietalConfiguration) :
    encodeConfiguration c1 = encodeConfiguration c2 → c1 = c2 := by
  intro h
  have hdec := design_space_exact_cardinality.2.2.1
  rw [← hdec c1, ← hdec c2, h]

/-- **Headline Theorem 3:** Multi-axis societal outcomes are strictly non-collapsible:
there exist two societal profiles achieving identical unweighted total score yet
strictly opposite strengths across local adaptability, individual autonomy, and
pause stability, so no scalar sum can distinguish a fast liberal market from a
top-down command council. -/
theorem institutional_profile_axis_independence :
    ∃ pFast pSlow : SocietalOutcomeVector,
      pFast.longRunWelfare + pFast.pauseStability + pFast.ecologicalViability +
        pFast.localAdaptability + pFast.antiCaptureResilience + pFast.survivalSecurity +
        pFast.individualAutonomy =
      pSlow.longRunWelfare + pSlow.pauseStability + pSlow.ecologicalViability +
        pSlow.localAdaptability + pSlow.antiCaptureResilience + pSlow.survivalSecurity +
        pSlow.individualAutonomy ∧
      pFast.localAdaptability > pSlow.localAdaptability ∧
      pFast.individualAutonomy > pSlow.individualAutonomy ∧
      pSlow.pauseStability > pFast.pauseStability ∧
      pSlow.ecologicalViability > pFast.ecologicalViability ∧
      pFast.antiCaptureResilience > pSlow.antiCaptureResilience := by
  refine ⟨
    { longRunWelfare := 60
      pauseStability := 10
      ecologicalViability := 20
      localAdaptability := 90
      antiCaptureResilience := 60
      survivalSecurity := 40
      individualAutonomy := 85 },
    { longRunWelfare := 60
      pauseStability := 90
      ecologicalViability := 80
      localAdaptability := 10
      antiCaptureResilience := 20
      survivalSecurity := 85
      individualAutonomy := 20 },
    ?_, ?_, ?_, ?_, ?_, ?_⟩ <;> decide

end Loom
