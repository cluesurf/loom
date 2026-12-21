/**
 * Deterministic Verification Suite 10: Cross-Society Ecology & Survival Thresholds.
 *
 * Verifies exact discrete behavior across all 6 cross-society channels (on one unified
 * [-100, +100] net-margin scale), negative controls across all channels, military breach
 * precedence, self-overshooting null sentinels, and exact coalition tipping thresholds.
 */

import assert from 'node:assert/strict'
import { CANONICAL_SOCIETAL_ARCHETYPES } from '../../code/base/design-space'
import {
  SHIELDED_LONE_BORDER,
  UNSHIELDED_LONE_BORDER,
  evaluateFlagshipInterSocietyMatrix,
  evaluateSurroundingEcology,
} from '../../code/base/inter-society-ecology'

function getArchetype(identifier: string) {
  const found = CANONICAL_SOCIETAL_ARCHETYPES.find((item) => item.identifier === identifier)
  assert.ok(found, `Missing archetype ${identifier}`)
  return found
}

function main(): void {
  const commonwealth = getArchetype('paused-exploration-commonwealth')
  const spotCapitalism = getArchetype('spot-competitive-capitalism')
  const rentierCapitalism = getArchetype('financialized-rentier-capitalism')
  const developmental = getArchetype('state-directed-developmental-hybrid')
  const regulated = getArchetype('regulated-social-democracy')

  // 1. Lone unshielded Paused Commonwealth surrounded by 7 Spot Capitalist societies erodes
  const loneVsSpot = evaluateSurroundingEcology(commonwealth, spotCapitalism, UNSHIELDED_LONE_BORDER)
  assert.ok(loneVsSpot.breachedChannels >= 4)
  assert.equal(loneVsSpot.verdict, 'ERODES_TO_MARKET_CONVERGENCE')

  // 2. Unified scale invariant: every channel MUST satisfy netMargin === defenseScore - pressureScore
  for (const ch of loneVsSpot.channels) {
    assert.equal(
      ch.netMargin,
      ch.defenseScore - ch.pressureScore,
      `Channel ${ch.channel} violates unified netMargin = defenseScore - pressureScore`,
    )
  }

  // 3. Military breach precedence: even with 4 other shields on, military breach vs Developmental Hybrid -> CONVERTS_TO_GARRISON_STATE
  const noMilitaryShield = evaluateSurroundingEcology(commonwealth, developmental, {
    ...SHIELDED_LONE_BORDER,
    asymmetricDefensePosture: false,
  })
  assert.equal(noMilitaryShield.verdict, 'CONVERTS_TO_GARRISON_STATE')

  // 4. Lone fully shielded Commonwealth vs Spot Capitalism achieves niche survival under strain (global commons breached)
  const shieldedVsSpot = evaluateSurroundingEcology(
    commonwealth,
    spotCapitalism,
    SHIELDED_LONE_BORDER,
  )
  assert.ok(shieldedVsSpot.survivalScore > loneVsSpot.survivalScore + 30)
  const globalCommonsLone = shieldedVsSpot.channels.find(
    (entry) => entry.channel === 'shared_global_commons',
  )!
  assert.equal(globalCommonsLone.status, 'BREACHED')
  assert.equal(shieldedVsSpot.verdict, 'NICHE_SURVIVAL_UNDER_STRAIN')

  // 5. Reciprocal Treaty Club reaching critical mass k* achieves full 6/6 SURVIVES_STABLE
  const kStar = shieldedVsSpot.minimumCoalitionForFullSurvival
  assert.ok(kStar !== null && kStar >= 5 && kStar <= 8)
  const coalitionStable = evaluateSurroundingEcology(commonwealth, spotCapitalism, {
    ...SHIELDED_LONE_BORDER,
    treatyCoalitionSize: kStar,
  })
  assert.equal(coalitionStable.verdict, 'SURVIVES_STABLE')
  assert.equal(coalitionStable.breachedChannels, 0)
  assert.equal(coalitionStable.survivingChannels, 6)

  // 6. Monotonicity check for clean focal society: increasing coalition size k never worsens survival score
  let previousScore = -1
  for (let k = 1; k <= 8; k += 1) {
    const report = evaluateSurroundingEcology(commonwealth, spotCapitalism, {
      ...SHIELDED_LONE_BORDER,
      treatyCoalitionSize: k,
    })
    assert.ok(report.survivalScore >= previousScore)
    previousScore = report.survivalScore
  }

  // 7. Negative controls: Spot Capitalism surrounded by 7 Paused Commonwealths faces 0 pressure on capital, trade, AND standards
  const spotVsCommonwealth = evaluateSurroundingEcology(
    spotCapitalism,
    commonwealth,
    UNSHIELDED_LONE_BORDER,
  )
  for (const chId of [
    'capital_flight',
    'trade_and_commons_leakage',
    'standard_preemption',
  ] as const) {
    const ch = spotVsCommonwealth.channels.find((entry) => entry.channel === chId)!
    assert.equal(ch.pressureScore, 0, `Expected 0 pressure on ${chId} for Spot vs Commonwealth`)
    assert.equal(ch.status, 'HOLDING')
  }

  // 8. Self-overshooting null sentinels: even vs clean Ostrom Commons, dirty focal Spot Capitalism returns null (no upward-closed k*)
  const spotVsRentier = evaluateSurroundingEcology(
    spotCapitalism,
    rentierCapitalism,
    SHIELDED_LONE_BORDER,
  )
  assert.equal(spotVsRentier.focalSelfOvershootsCommons, true)
  assert.equal(spotVsRentier.minimumCoalitionForCommonsClosure, null)
  assert.equal(spotVsRentier.minimumCoalitionForFullSurvival, null)
  assert.ok(!spotVsRentier.summary.includes('9/8'))

  const ostrom = getArchetype('ostrom-polycentric-commons')
  const spotVsOstrom = evaluateSurroundingEcology(spotCapitalism, ostrom, SHIELDED_LONE_BORDER)
  assert.equal(spotVsOstrom.focalSelfOvershootsCommons, true)
  assert.equal(spotVsOstrom.minimumCoalitionForCommonsClosure, null)
  assert.equal(spotVsOstrom.minimumCoalitionForFullSurvival, null)

  // 9. Foreign-wealth capture bypass & firewall recovery
  const loneVsRentier = evaluateSurroundingEcology(
    commonwealth,
    rentierCapitalism,
    UNSHIELDED_LONE_BORDER,
  )
  assert.equal(
    loneVsRentier.channels.find((entry) => entry.channel === 'foreign_capture_subversion')!.status,
    'BREACHED',
  )
  const firewallOnly = evaluateSurroundingEcology(commonwealth, rentierCapitalism, {
    ...UNSHIELDED_LONE_BORDER,
    foreignInfluenceFirewall: true,
  })
  const subversionShielded = firewallOnly.channels.find(
    (entry) => entry.channel === 'foreign_capture_subversion',
  )!
  assert.notEqual(subversionShielded.status, 'BREACHED')
  assert.ok(subversionShielded.netMargin >= 0)

  // 10. Regulated Welfare surround applies gentler pressure than Spot Capitalism
  const loneVsRegulated = evaluateSurroundingEcology(
    commonwealth,
    regulated,
    UNSHIELDED_LONE_BORDER,
  )
  assert.ok(loneVsRegulated.survivalScore >= loneVsSpot.survivalScore)

  // 11. Flagship pairwise matrix covers 30 ordered society pairs cleanly
  const matrix = evaluateFlagshipInterSocietyMatrix()
  assert.equal(matrix.length, 30)

  console.log(
    `PASS inter-society-ecology | lone_vs_spot=${loneVsSpot.survivalScore}(${loneVsSpot.verdict})` +
      ` | military_breach=${noMilitaryShield.verdict}` +
      ` | shielded_lone=${shieldedVsSpot.survivalScore}(${shieldedVsSpot.verdict})` +
      ` | club_k*=${kStar}/8(${coalitionStable.survivalScore},${coalitionStable.verdict})` +
      ` | self_overshoot_null=true | matrix_pairs=${matrix.length}`,
  )
}

main()
