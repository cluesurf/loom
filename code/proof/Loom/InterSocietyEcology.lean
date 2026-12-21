/-!
# Loom.InterSocietyEcology

Formal cross-society ecology and geopolitical survival theorems studying why a
lone `Paused-Exploration Deliberative Commonwealth` erodes when surrounded by
unpriced-externality, lower-tax, or faster-compounding societies, and the exact
algebraic conditions under which border shields and a reciprocal Treaty Club
restore survival.

## Scope
Proves four constructive exact-integer theorems (zero `Classical.choice`,
zero `sorry`, strictly subset of `{propext, Quot.sound}`), with non-vacuity
witnesses checked by the kernel:
1. `tax_base_flight_and_unpriced_dumping_erosion`:
   Derives from initial solvency (`reserve + immobile + mobile >= pauseDuration * burn`)
   and post-flight insolvency (`reserve + immobile < pauseDuration * burn`) that
   mobile capital flight was strictly positive (`mobile >= 1`) and strictly exceeded
   the pre-flight solvency surplus, and proves exact volume-scaled undercutting
   `quantity * baseCost + quantity * focalFee = quantity * (baseCost + focalFee)`
   for unpriced rival imports.
2. `foreign_capture_bypass_and_garrison_conversion`:
   Derives by transitivity that an uncapped foreign actor breaching the oversight
   threshold strictly outspends every compliant domestic wealth cap
   (`foreignWealth > domesticTopWealth`), and derives from an external military
   gap (`rivalOffense > baselineDefense + (floorBudget - floorNeed)`) that
   unilateral military matching (`rivalOffense - baselineDefense`) forces the
   domestic survival floor strictly below `floorNeed`.
3. `cbam_parity_and_coalition_commons_monotonicity`:
   Proves exact volume-scaled CBAM import parity
   `quantity * (baseCost + neighborFee + (focalFee - neighborFee)) = quantity * (baseCost + focalFee)`,
   and proves strict monotonicity of full regional emissions
   `regionalEmissions(k) = k * focalEmission + (total - k) * neighborEmission`
   (including coalition members' own emissions) with exact drop
   `(k2 - k1) * (neighborEmission - focalEmission)`.
4. `exact_critical_coalition_threshold_for_shared_commons`:
   Proves BOTH (a) universal impossibility (`regionalEmissions(k) > sharedRegeneration`
   for EVERY `k <= total`) whenever the focal society itself emits above per-capita
   regeneration (`total * focalEmission > sharedRegeneration`, `neighborEmission >= focalEmission`),
   AND (b) tight ceiling-division critical mass `kStar` when `focalEmission < neighborEmission`
   and `total * focalEmission <= sharedRegeneration < total * neighborEmission`:
   every `k < kStar` strictly overshoots while every `kStar <= k <= total` strictly
   closes the shared physical commons.

## Does not prove
Static discrete comparative-statics inequalities; does not model retaliatory
tariff wars, endogenous migration elasticity, or historical diplomatic contingencies,
and does not account for second-order administrative costs of border shields.
-/

set_option autoImplicit false

namespace Loom

/-- Full regional shared-commons emission for a coalition of size `k` emitting
`focalEmission` each alongside `total - k` non-member neighbors emitting
`neighborEmission` each (aligned 1:1 with `inter-society-ecology.ts`). -/
def regionalEmissions
    (total coalition focalEmission neighborEmission : Nat) : Nat :=
  coalition * focalEmission + (total - coalition) * neighborEmission

/-- Exact ceiling-division critical coalition size `k*` required to bring
`regionalEmissions(total, k, focalEmission, neighborEmission) <= sharedRegeneration`
when `focalEmission < neighborEmission` and `total * neighborEmission > sharedRegeneration`. -/
def criticalCommonsCoalition
    (total focalEmission neighborEmission sharedRegeneration : Nat) : Nat :=
  let excess := total * neighborEmission - sharedRegeneration
  let reductionPerMember := neighborEmission - focalEmission
  (excess + reductionPerMember - 1) / reductionPerMember

/-- **Headline Theorem 32 (Tax-Base Flight Causality and Volume-Scaled Import Undercutting):**
1. If a pausing society is initially solvent with combined immobile plus mobile
   funding (`householdReserve + (immobileRevenue + mobileRevenue) >= pauseDuration * subsistenceBurn`),
   and mobile capital flight leaves it insolvent (`householdReserve + immobileRevenue < pauseDuration * subsistenceBurn`),
   then mobile capital was strictly non-zero (`mobileRevenue >= 1`) AND strictly
   exceeded the society's entire pre-flight solvency buffer
   (`mobileRevenue > (householdReserve + immobileRevenue + mobileRevenue) - pauseDuration * subsistenceBurn`).
2. For any trade volume `quantity >= 1`, unpriced foreign goods (`baseProductionCost`)
   strictly undercut domestic Pigouvian-priced goods (`baseProductionCost + focalFee`,
   `focalFee > 0`) by the exact margin `quantity * focalFee`. -/
theorem tax_base_flight_and_unpriced_dumping_erosion
    (householdReserve immobileRevenue mobileRevenue pauseDuration subsistenceBurn : Nat)
    (quantity baseProductionCost focalFee : Nat)
    (hInitiallySolvent :
      householdReserve + (immobileRevenue + mobileRevenue) ≥
        pauseDuration * subsistenceBurn)
    (hPostFlightInsolvent :
      householdReserve + immobileRevenue < pauseDuration * subsistenceBurn)
    (hVolumePos : quantity ≥ 1)
    (hPositiveFee : focalFee > 0) :
    mobileRevenue ≥ 1 ∧
    mobileRevenue >
      (householdReserve + immobileRevenue + mobileRevenue) - pauseDuration * subsistenceBurn ∧
    quantity * (baseProductionCost + focalFee) =
      quantity * baseProductionCost + quantity * focalFee ∧
    quantity * baseProductionCost < quantity * (baseProductionCost + focalFee) := by
  have hDist :
      quantity * (baseProductionCost + focalFee) =
        quantity * baseProductionCost + quantity * focalFee :=
    Nat.mul_add quantity baseProductionCost focalFee
  have hFeeVolPos : quantity * focalFee ≥ 1 :=
    Nat.mul_pos (by omega) hPositiveFee
  refine ⟨?_, ?_, hDist, ?_⟩
  · omega
  · omega
  · omega

/-- **Headline Theorem 33 (Foreign-Wealth Capture Bypass and Military-Gap Garrison Conversion):**
1. If domestic wealth caps hold (`domesticTopWealth <= boardCount * bribeThreshold`)
   while an uncapped foreign actor exceeds the oversight threshold
   (`foreignWealth > boardCount * bribeThreshold`), then by transitivity the foreign
   actor strictly dominates the largest permissible domestic fortune
   (`foreignWealth > domesticTopWealth`).
2. If a peaceful commonwealth's survival floor starts intact (`floorBudget >= floorNeed`)
   and an aggressive neighbor's offensive mobilization exceeds baseline defense plus
   the entire discretionary floor margin (`rivalOffense > baselineDefense + (floorBudget - floorNeed)`),
   then unilateral military matching (`rivalOffense - baselineDefense`) drives the
   remaining survival floor strictly below `floorNeed`. -/
theorem foreign_capture_bypass_and_garrison_conversion
    (domesticTopWealth foreignWealth boardCount bribeThreshold : Nat)
    (floorBudget floorNeed baselineDefense rivalOffense : Nat)
    (hDomesticCapped : domesticTopWealth ≤ boardCount * bribeThreshold)
    (hForeignBreach : foreignWealth > boardCount * bribeThreshold)
    (hFloorNeedPos : floorNeed ≥ 1)
    (hFloorIntact : floorBudget ≥ floorNeed)
    (hMilitaryGapExceedsSurplus :
      rivalOffense > baselineDefense + (floorBudget - floorNeed)) :
    foreignWealth > domesticTopWealth ∧
    rivalOffense > baselineDefense ∧
    floorBudget - (rivalOffense - baselineDefense) < floorNeed := by
  refine ⟨?_, ?_, ?_⟩
  · omega
  · omega
  · omega

/-- **Headline Theorem 34 (Volume-Scaled CBAM Parity and Strict Coalition Commons Monotonicity):**
1. Setting a Border Externality Adjustment Tariff (CBAM) equal to `focalFee - neighborFee`
   (for `neighborFee <= focalFee`) restores exact volume-scaled import parity:
   `quantity * (baseCost + neighborFee + (focalFee - neighborFee)) = quantity * (baseCost + focalFee)`.
2. Whenever coalition members emit strictly less than non-member neighbors
   (`focalEmission < neighborEmission`), expanding the coalition from `k1` to `k2`
   (`k1 < k2 <= total`) strictly decreases total regional emissions by the exact
   integer reduction `(k2 - k1) * (neighborEmission - focalEmission)`. -/
theorem cbam_parity_and_coalition_commons_monotonicity
    (quantity baseCost neighborFee focalFee : Nat)
    (total k1 k2 focalEmission neighborEmission : Nat)
    (hFeeOrder : neighborFee ≤ focalFee)
    (hCleanerFocal : focalEmission < neighborEmission)
    (hCoalitionGrows : k1 < k2)
    (hWithinTotal : k2 ≤ total) :
    quantity * (baseCost + neighborFee + (focalFee - neighborFee)) =
      quantity * (baseCost + focalFee) ∧
    regionalEmissions total k2 focalEmission neighborEmission +
        (k2 - k1) * (neighborEmission - focalEmission) =
      regionalEmissions total k1 focalEmission neighborEmission ∧
    regionalEmissions total k2 focalEmission neighborEmission <
      regionalEmissions total k1 focalEmission neighborEmission := by
  have hUnitParity : baseCost + neighborFee + (focalFee - neighborFee) = baseCost + focalFee := by
    omega
  have hCbam :
      quantity * (baseCost + neighborFee + (focalFee - neighborFee)) =
        quantity * (baseCost + focalFee) := by
    rw [hUnitParity]
  have hRemSplit : total - k1 = (total - k2) + (k2 - k1) := by omega
  have hK2Split : k2 = k1 + (k2 - k1) := by omega
  have hReduction :
      regionalEmissions total k2 focalEmission neighborEmission +
          (k2 - k1) * (neighborEmission - focalEmission) =
        regionalEmissions total k1 focalEmission neighborEmission := by
    unfold regionalEmissions
    have hDiffMul :
        (k2 - k1) * focalEmission + (k2 - k1) * (neighborEmission - focalEmission) =
          (k2 - k1) * neighborEmission := by
      rw [← Nat.mul_add]
      have hSum : focalEmission + (neighborEmission - focalEmission) = neighborEmission := by omega
      rw [hSum]
    have hK2Mul : k2 * focalEmission = k1 * focalEmission + (k2 - k1) * focalEmission := by
      calc
        k2 * focalEmission = (k1 + (k2 - k1)) * focalEmission := by rw [← hK2Split]
        _ = k1 * focalEmission + (k2 - k1) * focalEmission := Nat.add_mul k1 (k2 - k1) focalEmission
    rw [hRemSplit, Nat.add_mul, hK2Mul]
    omega
  have hDropPos : (k2 - k1) * (neighborEmission - focalEmission) ≥ 1 :=
    Nat.mul_pos (by omega) (by omega)
  refine ⟨hCbam, hReduction, ?_⟩
  omega

/-- **Headline Theorem 35 (Tight Critical Coalition Threshold for Shared Global Commons):**
Establishes both regimes of shared-commons closure over `regionalEmissions`:
1. **Self-Overshooting Impossibility:** If even a 100% focal region overshoots
   (`total * focalEmission > sharedRegeneration`) and neighbors emit at least as
   much (`neighborEmission >= focalEmission`), then NO coalition size `k <= total`
   can close the shared commons (`regionalEmissions total k focalEmission neighborEmission > sharedRegeneration`).
2. **Exact Ceiling-Division Threshold `k*`:** If `focalEmission < neighborEmission`
   and `total * focalEmission <= sharedRegeneration < total * neighborEmission`,
   then `k* = criticalCommonsCoalition total focalEmission neighborEmission sharedRegeneration`
   satisfies `1 <= k* <= total` and is **strictly tight**:
   - Every sub-critical coalition `k < k*` strictly overshoots `sharedRegeneration`.
   - Every critical-or-larger coalition `k* <= k <= total` strictly closes the commons
     (`regionalEmissions total k focalEmission neighborEmission <= sharedRegeneration`). -/
theorem exact_critical_coalition_threshold_for_shared_commons
    (total focalEmission neighborEmission sharedRegeneration : Nat) :
    (total * focalEmission > sharedRegeneration →
      neighborEmission ≥ focalEmission →
      ∀ k : Nat, k ≤ total →
        regionalEmissions total k focalEmission neighborEmission > sharedRegeneration) ∧
    (focalEmission < neighborEmission →
      total * focalEmission ≤ sharedRegeneration →
      sharedRegeneration < total * neighborEmission →
      let kStar := criticalCommonsCoalition total focalEmission neighborEmission sharedRegeneration
      1 ≤ kStar ∧
      kStar ≤ total ∧
      (∀ k : Nat, k < kStar →
        regionalEmissions total k focalEmission neighborEmission > sharedRegeneration) ∧
      (∀ k : Nat, kStar ≤ k → k ≤ total →
        regionalEmissions total k focalEmission neighborEmission ≤ sharedRegeneration)) := by
  constructor
  · intro hSelfOver hNeighGe k hk
    unfold regionalEmissions
    have hGe : (total - k) * focalEmission ≤ (total - k) * neighborEmission :=
      Nat.mul_le_mul_left (total - k) hNeighGe
    have hSum : k * focalEmission + (total - k) * focalEmission = total * focalEmission := by
      rw [← Nat.add_mul]
      have hAdd : k + (total - k) = total := by omega
      rw [hAdd]
    omega
  · intro hCleaner hFocalClean hRivalOver
    dsimp only
    let d : Nat := neighborEmission - focalEmission
    let e : Nat := total * neighborEmission - sharedRegeneration
    have hdPos : d ≥ 1 := by omega
    have hePos : e ≥ 1 := by omega
    let kStar : Nat := (e + d - 1) / d
    change
      1 ≤ kStar ∧
      kStar ≤ total ∧
      (∀ k : Nat, k < kStar →
        regionalEmissions total k focalEmission neighborEmission > sharedRegeneration) ∧
      (∀ k : Nat, kStar ≤ k → k ≤ total →
        regionalEmissions total k focalEmission neighborEmission ≤ sharedRegeneration)
    -- Fundamental ceiling-division bounds:
    -- (1) d * kStar >= e  and  (2) d * (kStar - 1) < e
    have hDivMod : d * kStar + (e + d - 1) % d = e + d - 1 := Nat.div_add_mod (e + d - 1) d
    have hModLt : (e + d - 1) % d < d := Nat.mod_lt (e + d - 1) (by omega)
    have hKStarGeOne : 1 ≤ kStar := by
      exact (Nat.le_div_iff_mul_le (by omega)).2 (by omega)
    have hUpperMul : e ≤ kStar * d := by
      have hComm : kStar * d = d * kStar := Nat.mul_comm kStar d
      omega
    have hLowerMul : (kStar - 1) * d < e := by
      have hSub : (kStar - 1) * d + d = kStar * d := by
        have hEq : (kStar - 1) + 1 = kStar := by omega
        calc
          (kStar - 1) * d + d = (kStar - 1) * d + 1 * d := by rw [Nat.one_mul]
          _ = ((kStar - 1) + 1) * d := by rw [← Nat.add_mul]
          _ = kStar * d := by rw [hEq]
      have hComm : kStar * d = d * kStar := Nat.mul_comm kStar d
      omega
    -- Relate total * d to e: total * d = total * neighborEmission - total * focalEmission >= e
    have hTotalD : total * d = total * neighborEmission - total * focalEmission := by
      exact Nat.mul_sub_left_distrib total neighborEmission focalEmission
    have hE_le_totalD : e ≤ total * d := by omega
    have hKStarLeTotal : kStar ≤ total := by
      have hProd : (e + d - 1) < (total + 1) * d := by
        have hStep : (total + 1) * d = total * d + d := by
          rw [Nat.add_mul, Nat.one_mul]
        omega
      have hLtSucc : kStar < total + 1 := (Nat.div_lt_iff_lt_mul (by omega)).2 hProd
      omega
    -- Exact identity: regionalEmissions total k f n + k * d = total * n (for k <= total)
    have hRegionalId :
        ∀ k : Nat, k ≤ total →
          regionalEmissions total k focalEmission neighborEmission + k * d =
            total * neighborEmission := by
      intro k hk
      unfold regionalEmissions
      have hKD : k * focalEmission + k * d = k * neighborEmission := by
        rw [← Nat.mul_add]
        have hFN : focalEmission + d = neighborEmission := by omega
        rw [hFN]
      have hTot : k * neighborEmission + (total - k) * neighborEmission = total * neighborEmission := by
        rw [← Nat.add_mul]
        have hAdd : k + (total - k) = total := by omega
        rw [hAdd]
      omega
    refine ⟨hKStarGeOne, hKStarLeTotal, ?_, ?_⟩
    · intro k hkLt
      have hkLeTotal : k ≤ total := by omega
      have hId := hRegionalId k hkLeTotal
      have hKLePrev : k ≤ kStar - 1 := by omega
      have hMulLe : k * d ≤ (kStar - 1) * d := Nat.mul_le_mul_right d hKLePrev
      omega
    · intro k hkGe hkLeTotal
      have hId := hRegionalId k hkLeTotal
      have hMulGe : kStar * d ≤ k * d := Nat.mul_le_mul_right d hkGe
      omega

/-- Concrete kernel-decided witness matching `inter-society-ecology.ts` parameters
(`total = 8, focalEmission = 10, neighborEmission = 42, sharedRegeneration = 110 -> k* = 8`,
showing `k = 7` overshoots at `112` while `k = 8` closes at `80`). -/
private theorem witness_inter_society_non_vacuous :
    criticalCommonsCoalition 8 10 42 110 = 8 ∧
    regionalEmissions 8 7 10 42 = 112 ∧
    regionalEmissions 8 8 10 42 = 80 := by
  decide

end Loom
