/**
 * Verification Suite 9: Why Paused-Exploration Commonwealth Does Not Win Automatically —
 * Olson Incumbent Veto Blockade, Electoral J-Curve Valley, Evolutionary Compound-Growth
 * and Capital-Flight Selection, and Anti-Bias Real-World Selection Landscape.
 */

import assert from 'node:assert/strict'
import {
  evaluateCompoundSelection,
  evaluateRealWorldSelectionLandscape,
  evaluateVetoAndJCurve,
} from '@/code/base/adoption-blockers'

function run(): void {
  // 1. Olson Incumbent Veto Blockade & Electoral J-Curve Valley
  const vetoCase = evaluateVetoAndJCurve({
    label: 'harberger_and_escrow_reform_blocked',
    totalCitizenGain: 5000,
    eliteLoss: 1200,
    eliteOrganizingCost: 150,
    citizenCount: 1000,
    citizenMobilizationCost: 10,
    transitionCost: 400,
    longRunGain: 2400,
  })
  assert.equal(vetoCase.sociallyBeneficial, true)
  assert.equal(vetoCase.eliteVetoMobilizes, true)
  assert.equal(vetoCase.citizensStayDiffuse, true)
  assert.equal(vetoCase.vetoBlocksReform, true)
  assert.equal(vetoCase.withinTermNetReturn, -400)
  assert.equal(vetoCase.fullHorizonNetReturn, 2000)
  assert.equal(vetoCase.jCurveBlocksElectoralAdoption, true)

  // Negative control: when citizen collective action beats mobilization cost, veto no longer blocks
  const mobilizedCase = evaluateVetoAndJCurve({
    label: 'crisis_lowers_citizen_mobilization_cost',
    totalCitizenGain: 5000,
    eliteLoss: 1200,
    eliteOrganizingCost: 150,
    citizenCount: 1000,
    citizenMobilizationCost: 3,
    transitionCost: 400,
    longRunGain: 2400,
  })
  assert.equal(mobilizedCase.citizensStayDiffuse, false)
  assert.equal(mobilizedCase.vetoBlocksReform, false)

  // 2. Evolutionary Compound-Growth & Capital-Flight Selection (exact BigInt powers)
  const compound = evaluateCompoundSelection({
    label: 'fast_racer_out_compounds_careful_pauser',
    pauseWelfare: 91,
    raceWelfare: 25,
    pausePrivateReturn: 5,
    racePrivateReturn: 14,
    pauseGrowthFactor: 2,
    raceGrowthFactor: 3,
    horizonRounds: 10,
  })
  assert.equal(compound.pauseHigherWelfare, true)
  assert.equal(compound.capitalFleesToRacer, true)
  assert.equal(compound.pauseCompoundedPower, 1024n)
  assert.equal(compound.raceCompoundedPower, 59049n)
  assert.equal(compound.racerOutCompoundsPauser, true)

  // 3. Anti-Bias Selection Landscape: Paused-Exploration Commonwealth wins Conditional Welfare
  //    YET loses decisively on Raw Real-World Political/Evolutionary Selection Fitness to
  //    Spot Competitive Capitalism, State-Directed Developmental Hybrid, and Regulated Welfare!
  const landscape = evaluateRealWorldSelectionLandscape()
  assert.equal(landscape.bySelectionFitness.length, 18)

  const byId = new Map(landscape.bySelectionFitness.map((r) => [r.identifier, r]))
  const spot = byId.get('spot-competitive-capitalism')!
  const developmental = byId.get('state-directed-developmental-hybrid')!
  const regulated = byId.get('regulated-social-democracy')!
  const paused = byId.get('paused-exploration-commonwealth')!

  assert.ok(paused.conditionalLongRunWelfare > spot.conditionalLongRunWelfare)
  assert.ok(paused.conditionalLongRunWelfare > developmental.conditionalLongRunWelfare)
  assert.ok(
    spot.realWorldSelectionFitness > paused.realWorldSelectionFitness,
    `Expected Spot Capitalism (${spot.realWorldSelectionFitness}) > Paused Commonwealth (${paused.realWorldSelectionFitness}) on raw selection fitness`,
  )
  assert.ok(
    developmental.realWorldSelectionFitness > paused.realWorldSelectionFitness,
    `Expected Developmental Hybrid (${developmental.realWorldSelectionFitness}) > Paused Commonwealth (${paused.realWorldSelectionFitness}) on raw selection fitness`,
  )
  assert.ok(
    regulated.realWorldSelectionFitness > paused.realWorldSelectionFitness,
    `Expected Regulated Welfare (${regulated.realWorldSelectionFitness}) > Paused Commonwealth (${paused.realWorldSelectionFitness}) on raw selection fitness`,
  )
  assert.ok(paused.primaryBlockers.length >= 4)

  console.log(
    `PASS adoption-blockers | selection_top=${landscape.bySelectionFitness[0]!.identifier}(${landscape.bySelectionFitness[0]!.realWorldSelectionFitness}) | paused_selection=${paused.realWorldSelectionFitness} vs paused_cond_welf=${paused.conditionalLongRunWelfare} | blockers=${paused.primaryBlockers.length}`,
  )
}

run()
