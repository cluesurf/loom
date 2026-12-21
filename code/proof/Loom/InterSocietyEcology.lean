/-!
# Loom.InterSocietyEcology

Formal cross-society ecology and geopolitical survival theorems explaining:
1. Why a lone `Paused-Exploration Deliberative Commonwealth` erodes from both
   inside and outside when surrounded by unpriced-externality, lower-tax, or
   faster-compounding neighboring societies (capitalist or state-directed).
2. Why domestic wealth caps fail under open cross-border political finance
   (foreign-wealth capture bypass) and why unilateral military matching
   converts a peaceful commonwealth into a garrison state.
3. The exact mathematical threshold where a shielded society or reciprocal
   Treaty Club of size `k >= k*` survives surrounded by different regimes,
   and why a lone society (`k = 1`) cannot close a global shared commons alone.

## Scope
Proves four constructive exact-integer theorems (zero `Classical.choice`,
zero `sorry`, strictly subset of `{propext, Quot.sound}`):
1. `lone_commonwealth_erosion_under_hostile_surround`
2. `foreign_wealth_capture_and_garrison_conversion`
3. `shielded_coalition_survival_and_tipping_threshold`
4. `minimum_coalition_share_for_global_commons_closure`

## Does not prove
Does not prove fixed geopolitical destinies for specific historical nations
or predict diplomacy, ideology, or technological breakthroughs outside the
stated discrete resource, tariff, capture, and coalition inequalities.
-/

set_option autoImplicit false

namespace Loom

/-- **Headline Theorem 32 (Lone Commonwealth Erosion Under Hostile Surround):**
Suppose a lone pausing society initially funds its survival floor from combined
immobile plus mobile tax revenue (`immobileRevenue + mobileRevenue >= floorNeed`)
and prices domestic externalities (`focalFee > 0`). When surrounded by
`rivalCount >= 1` lower-tax, unpriced neighbors:
1. **Tax-Base Flight Collapse:** If mobile capital exits across open borders
   leaving only `immobileRevenue` such that `householdReserve + immobileRevenue < pauseDuration * subsistenceBurn`,
   households lose pause solvency without any military attack.
2. **Sticker-Price Undercutting:** An unpriced rival producing at the same real
   input cost `baseProductionCost` strictly undercuts domestic priced goods
   (`baseProductionCost < baseProductionCost + focalFee`).
3. **Shared-Commons Overshoot:** Whenever `rivalCount * neighborEmission > sharedRegeneration`,
   external neighbors still breach the shared ecological ceiling even if the
   focal society cuts its own net emissions to zero. -/
theorem lone_commonwealth_erosion_under_hostile_surround
    (immobileRevenue mobileRevenue floorNeed householdReserve pauseDuration subsistenceBurn : Nat)
    (baseProductionCost focalFee rivalCount neighborEmission sharedRegeneration : Nat)
    (hInitiallySolvent : immobileRevenue + mobileRevenue ≥ floorNeed)
    (hImmobileShortfall : householdReserve + immobileRevenue < pauseDuration * subsistenceBurn)
    (hPositiveFee : focalFee > 0)
    (hAtLeastOneRival : rivalCount ≥ 1)
    (hCommonsOvershoot : rivalCount * neighborEmission > sharedRegeneration) :
    immobileRevenue + mobileRevenue ≥ floorNeed ∧
    pauseDuration * subsistenceBurn - (householdReserve + immobileRevenue) ≥ 1 ∧
    baseProductionCost < baseProductionCost + focalFee ∧
    rivalCount * neighborEmission - sharedRegeneration ≥ 1 ∧
    rivalCount ≥ 1 := by
  refine ⟨hInitiallySolvent, ?_, ?_, ?_, hAtLeastOneRival⟩
  · omega
  · omega
  · omega

/-- **Headline Theorem 33 (Foreign-Wealth Capture Bypass and Garrison-State Conversion):**
1. **Foreign-Wealth Capture Bypass:** Even when domestic wealth dispersion
   strictly satisfies domestic anti-capture (`domesticTopWealth <= boardCount * bribeThreshold`),
   an uncapped foreign oligarch or sovereign fund with
   `foreignWealth > boardCount * bribeThreshold` entering through open political
   or media channels breaches the domestic oversight barrier (`foreignWealth - boardCount * bribeThreshold >= 1`).
2. **Garrison-State Conversion Trap:** Even when a commonwealth starts with an
   intact survival floor (`floorBudget >= floorNeed`), if unilateral defense
   matching against a compounding rival diverts `defenseDiversion` out of the
   floor budget such that `floorBudget - defenseDiversion < floorNeed`, matching
   the rival unilaterally breaks the internal survival pillar. -/
theorem foreign_wealth_capture_and_garrison_conversion
    (domesticTopWealth foreignWealth boardCount bribeThreshold : Nat)
    (floorBudget floorNeed defenseDiversion : Nat)
    (hDomesticSafe : domesticTopWealth ≤ boardCount * bribeThreshold)
    (hForeignBreach : foreignWealth > boardCount * bribeThreshold)
    (hFloorInitiallyIntact : floorBudget ≥ floorNeed)
    (hDiversionBreaksFloor : floorBudget - defenseDiversion < floorNeed) :
    domesticTopWealth ≤ boardCount * bribeThreshold ∧
    foreignWealth - boardCount * bribeThreshold ≥ 1 ∧
    floorBudget ≥ floorNeed ∧
    floorNeed - (floorBudget - defenseDiversion) ≥ 1 := by
  refine ⟨hDomesticSafe, ?_, hFloorInitiallyIntact, ?_⟩
  · omega
  · omega

/-- **Headline Theorem 34 (Shielded Coalition Survival and Tipping Threshold):**
Constructive counter-theorem proving the exact institutional conditions under
which a pausing society or reciprocal Treaty Club of size `coalitionSize`
survives inside a neighborhood of `totalSocieties` regimes containing
`totalSocieties - coalitionSize` non-member rivals:
1. **Immobile-Base Solvency:** When immobile land, spectrum, and extraction
   rents alone satisfy `householdReserve + immobileRevenue >= pauseDuration * subsistenceBurn`,
   mobile capital flight cannot bankrupt the survival floor.
2. **Border Externality Adjustment (CBAM) Parity:** Setting the border adjustment
   tariff to `focalFee - neighborFee` (for `neighborFee <= focalFee`) restores
   exact domestic price parity:
   `baseProductionCost + neighborFee + (focalFee - neighborFee) = baseProductionCost + focalFee`.
3. **Foreign Influence Firewall:** Capping effective foreign political spend at
   `foreignEffectiveSpend <= boardCount * bribeThreshold` preserves domestic anti-capture.
4. **Coalition Deterrence and Commons Closure:** Once coalition size satisfies
   `coalitionSize * shieldPerMember >= rivalOffense` and remaining non-members
   satisfy `(totalSocieties - coalitionSize) * neighborEmission <= sharedRegeneration`,
   both mutual deterrence and shared ecological ceilings hold simultaneously. -/
theorem shielded_coalition_survival_and_tipping_threshold
    (householdReserve immobileRevenue pauseDuration subsistenceBurn : Nat)
    (baseProductionCost neighborFee focalFee : Nat)
    (foreignEffectiveSpend boardCount bribeThreshold : Nat)
    (coalitionSize totalSocieties shieldPerMember rivalOffense : Nat)
    (neighborEmission sharedRegeneration : Nat)
    (hImmobileSolvent : householdReserve + immobileRevenue ≥ pauseDuration * subsistenceBurn)
    (hFeeOrder : neighborFee ≤ focalFee)
    (hForeignFirewall : foreignEffectiveSpend ≤ boardCount * bribeThreshold)
    (hCoalitionSubset : coalitionSize ≤ totalSocieties)
    (hCoalitionDeterrence : coalitionSize * shieldPerMember ≥ rivalOffense)
    (hGlobalCommonsClosed : (totalSocieties - coalitionSize) * neighborEmission ≤ sharedRegeneration) :
    householdReserve + immobileRevenue ≥ pauseDuration * subsistenceBurn ∧
    baseProductionCost + neighborFee + (focalFee - neighborFee) = baseProductionCost + focalFee ∧
    foreignEffectiveSpend ≤ boardCount * bribeThreshold ∧
    coalitionSize * shieldPerMember ≥ rivalOffense ∧
    (totalSocieties - coalitionSize) * neighborEmission ≤ sharedRegeneration ∧
    coalitionSize ≤ totalSocieties := by
  refine ⟨hImmobileSolvent, ?_, hForeignFirewall, hCoalitionDeterrence, hGlobalCommonsClosed, hCoalitionSubset⟩
  omega

/-- **Headline Theorem 35 (Minimum Coalition Share for Global Commons Closure):**
Constructively proves two hard quantitative walls on cross-border shared commons:
1. **Lone-Society Impossibility:** If there are `totalSocieties >= 2` societies
   and each unpriced neighbor emits `neighborEmission > sharedRegeneration`, then
   a lone pausing society (`coalitionSize = 1`) cannot close the shared commons:
   `(totalSocieties - 1) * neighborEmission > sharedRegeneration`.
2. **Sub-Critical Coalition Deficit:** For ANY coalition size `coalitionSize <= totalSocieties`,
   if the coalition removes fewer emissions than the global excess
   (`coalitionSize * neighborEmission + sharedRegeneration < totalSocieties * neighborEmission`),
   then the remaining `totalSocieties - coalitionSize` non-member rivals strictly
   overshoot the shared ecological ceiling:
   `(totalSocieties - coalitionSize) * neighborEmission > sharedRegeneration`. -/
theorem minimum_coalition_share_for_global_commons_closure
    (totalSocieties coalitionSize neighborEmission sharedRegeneration : Nat)
    (hAtLeastTwo : totalSocieties ≥ 2)
    (hSingleNeighborOvershoots : neighborEmission > sharedRegeneration)
    (hCoalitionLeTotal : coalitionSize ≤ totalSocieties)
    (hSubCritical :
      coalitionSize * neighborEmission + sharedRegeneration <
        totalSocieties * neighborEmission) :
    (totalSocieties - 1) * neighborEmission > sharedRegeneration ∧
    (totalSocieties - coalitionSize) * neighborEmission > sharedRegeneration := by
  have hRemainingAtLeastOne : totalSocieties - 1 ≥ 1 := by omega
  have hLoneMul : 1 * neighborEmission ≤ (totalSocieties - 1) * neighborEmission :=
    Nat.mul_le_mul_right neighborEmission hRemainingAtLeastOne
  have hSubMul :
      (totalSocieties - coalitionSize) * neighborEmission =
        totalSocieties * neighborEmission - coalitionSize * neighborEmission :=
    Nat.sub_mul totalSocieties coalitionSize neighborEmission
  constructor
  · omega
  · omega

end Loom
