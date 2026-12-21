import Lean
import Loom
import Statements

/-!
# Loom: Committed Kernel Axiom Audit (`Axioms.lean`)

Prints `#print axioms` for every single one of the 35 public headline theorems
in `Loom.*` plus `manifest_total_count`, and executes a fail-closed `MetaM`
kernel check asserting that every headline theorem depends strictly on a subset
of `{propext, Quot.sound}` (zero `Classical.choice`, zero `sorryAx`,
zero `Lean.ofReduceBool`, zero custom axioms).
-/

set_option autoImplicit false

-- Loom.DesignSpace (3)
#print axioms Loom.design_space_exact_cardinality
#print axioms Loom.design_space_coordinate_injectivity
#print axioms Loom.institutional_profile_axis_independence

-- Loom.PreemptionDilemma (3)
#print axioms Loom.unthrottled_preemption_hack_strictly_dominates_pause
#print axioms Loom.preemption_equilibrium_strictly_pareto_dominated
#print axioms Loom.unilateral_virtuous_pauser_penalized

-- Loom.SurvivalAndExternalities (3)
#print axioms Loom.survival_coupling_forces_hack_despite_long_horizon_preference
#print axioms Loom.unpriced_externality_private_gain_destroys_aggregate_welfare
#print axioms Loom.cumulative_externality_breaches_viability_floor

-- Loom.OptionValueAndLockIn (3)
#print axioms Loom.premature_hack_lock_in_blocks_global_optimum
#print axioms Loom.coordinated_pause_positive_real_option_value
#print axioms Loom.reversibility_split_preserves_local_speed

-- Loom.PauseMechanisms (4)
#print axioms Loom.four_pillar_pause_protocol_makes_all_pause_strict_equilibrium
#print axioms Loom.ablation_without_escrow_restores_preemption_defection
#print axioms Loom.ablation_without_survival_floor_breaks_viability
#print axioms Loom.ablation_without_externality_closure_or_sunset_fails

-- Loom.SocietalHardWalls (4)
#print axioms Loom.hayek_information_latency_wall
#print axioms Loom.dual_capture_symmetry_authority_and_wealth
#print axioms Loom.open_border_external_preemption_wall
#print axioms Loom.non_unanimous_holon_surrogate_drift

-- Loom.ScaleAndNeighbors (7)
#print axioms Loom.scale_communication_wall_and_federated_escape
#print axioms Loom.decentralized_sybil_and_plutocracy_capture_wall
#print axioms Loom.inter_society_asymmetric_interaction_equilibrium
#print axioms Loom.multi_scale_blast_radius_vs_mobilization_tradeoff
#print axioms Loom.isolated_small_band_pause_and_solitary_ceiling
#print axioms Loom.minimum_efficient_scale_threshold_wall
#print axioms Loom.macro_scale_lightcone_and_hierarchy_latency_wall

-- Loom.Transitions (2)
#print axioms Loom.inflection_point_triggers_regime_transition
#print axioms Loom.reform_transition_requires_bridge_viability

-- Loom.AdoptionBlockers (2)
#print axioms Loom.incumbent_veto_and_jcurve_adoption_wall
#print axioms Loom.evolutionary_compound_selection_and_complexity_fragility

-- Loom.InterSocietyEcology (4)
#print axioms Loom.lone_commonwealth_erosion_under_hostile_surround
#print axioms Loom.foreign_wealth_capture_and_garrison_conversion
#print axioms Loom.shielded_coalition_survival_and_tipping_threshold
#print axioms Loom.minimum_coalition_share_for_global_commons_closure

-- Manifest (1)
#print axioms manifest_total_count

open Lean in
#eval show MetaM Unit from do
  let allowed : List Name := [`propext, `Quot.sound]
  let targets : List Name := [
    `Loom.design_space_exact_cardinality,
    `Loom.design_space_coordinate_injectivity,
    `Loom.institutional_profile_axis_independence,
    `Loom.unthrottled_preemption_hack_strictly_dominates_pause,
    `Loom.preemption_equilibrium_strictly_pareto_dominated,
    `Loom.unilateral_virtuous_pauser_penalized,
    `Loom.survival_coupling_forces_hack_despite_long_horizon_preference,
    `Loom.unpriced_externality_private_gain_destroys_aggregate_welfare,
    `Loom.cumulative_externality_breaches_viability_floor,
    `Loom.premature_hack_lock_in_blocks_global_optimum,
    `Loom.coordinated_pause_positive_real_option_value,
    `Loom.reversibility_split_preserves_local_speed,
    `Loom.four_pillar_pause_protocol_makes_all_pause_strict_equilibrium,
    `Loom.ablation_without_escrow_restores_preemption_defection,
    `Loom.ablation_without_survival_floor_breaks_viability,
    `Loom.ablation_without_externality_closure_or_sunset_fails,
    `Loom.hayek_information_latency_wall,
    `Loom.dual_capture_symmetry_authority_and_wealth,
    `Loom.open_border_external_preemption_wall,
    `Loom.non_unanimous_holon_surrogate_drift,
    `Loom.scale_communication_wall_and_federated_escape,
    `Loom.decentralized_sybil_and_plutocracy_capture_wall,
    `Loom.inter_society_asymmetric_interaction_equilibrium,
    `Loom.multi_scale_blast_radius_vs_mobilization_tradeoff,
    `Loom.isolated_small_band_pause_and_solitary_ceiling,
    `Loom.minimum_efficient_scale_threshold_wall,
    `Loom.macro_scale_lightcone_and_hierarchy_latency_wall,
    `Loom.inflection_point_triggers_regime_transition,
    `Loom.reform_transition_requires_bridge_viability,
    `Loom.incumbent_veto_and_jcurve_adoption_wall,
    `Loom.evolutionary_compound_selection_and_complexity_fragility,
    `Loom.lone_commonwealth_erosion_under_hostile_surround,
    `Loom.foreign_wealth_capture_and_garrison_conversion,
    `Loom.shielded_coalition_survival_and_tipping_threshold,
    `Loom.minimum_coalition_share_for_global_commons_closure,
    `manifest_total_count
  ]
  for decl in targets do
    let axioms ← Lean.collectAxioms decl
    for ax in axioms do
      if !allowed.contains ax then
        throwError "FORBIDDEN AXIOM {ax} used by {decl}"
  IO.println s!"PASS Loom Axiom Audit: {targets.length} theorems checked, strictly subset of [propext, Quot.sound]"
