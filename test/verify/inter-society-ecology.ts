/**
 * Deterministic Verification Suite 10: Cross-Society Ecology & Survival Thresholds.
 *
 * Verifies exact discrete behavior across all 6 cross-society channels, negative controls,
 * lone-commonwealth erosion under capitalist and developmental surrounds, foreign-wealth
 * capture bypass, niche survival with full shields, and exact coalition tipping thresholds.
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

  // 1. Lone unshielded Paused Commonwealth surrounded by 7 Spot Capitalist societies MUST erode/breach
  const loneVsSpot = evaluateSurroundingEcology(commonwealth, spotCapitalism, UNSHIELDED_LONE_BORDER)
  assert.ok(
    loneVsSpot.breachedChannels >= 4,
    `Expected >=4 breached channels for unshielded lone Commonwealth vs Spot Capitalism, got ${loneVsSpot.breachedChannels}`,
  )
  assert.equal(loneVsSpot.verdict, 'ERODES_TO_MARKET_CONVERGENCE')

  // 2. Lone unshielded Paused Commonwealth surrounded by 7 State-Directed Developmental Hybrids faces garrison trap
  const loneVsDev = evaluateSurroundingEcology(commonwealth, developmental, UNSHIELDED_LONE_BORDER)
  assert.equal(loneVsDev.verdict, 'CONVERTS_TO_GARRISON_STATE')
  const coerciveChannel = loneVsDev.channels.find(
    (entry) => entry.channel === 'coercive_and_garrison_pressure',
  )!
  assert.equal(coerciveChannel.status, 'BREACHED')

  // 3. Lone fully shielded Commonwealth survives domestically against Spot Capitalism EXCEPT global physical commons
  const shieldedVsSpot = evaluateSurroundingEcology(
    commonwealth,
    spotCapitalism,
    SHIELDED_LONE_BORDER,
  )
  assert.ok(
    shieldedVsSpot.survivalScore > loneVsSpot.survivalScore + 30,
    'Domestic shields (immobile base, CBAM, foreign firewall, asymmetric defense, open standards) must raise survival sharply',
  )
  const globalCommonsLone = shieldedVsSpot.channels.find(
    (entry) => entry.channel === 'shared_global_commons',
  )!
  assert.equal(
    globalCommonsLone.status,
    'BREACHED',
    'Hard wall: even a perfectly shielded lone Commonwealth cannot stop 7 dirty neighbors from breaching global commons',
  )
  assert.equal(shieldedVsSpot.verdict, 'NICHE_SURVIVAL_UNDER_STRAIN')

  // 4. Reciprocal Treaty Club reaching critical mass k* achieves full 6/6 SURVIVES_STABLE
  const kStar = shieldedVsSpot.minimumCoalitionForFullSurvival
  assert.ok(kStar >= 5 && kStar <= 8, `Expected critical coalition threshold in [5, 8], got ${kStar}`)
  const coalitionStable = evaluateSurroundingEcology(commonwealth, spotCapitalism, {
    ...SHIELDED_LONE_BORDER,
    treatyCoalitionSize: kStar,
  })
  assert.equal(coalitionStable.verdict, 'SURVIVES_STABLE')
  assert.equal(coalitionStable.breachedChannels, 0)
  assert.equal(coalitionStable.survivingChannels, 6)

  // 5. Monotonicity check: increasing treaty coalition size k never worsens survival score
  let previousScore = -1
  for (let k = 1; k <= 8; k += 1) {
    const report = evaluateSurroundingEcology(commonwealth, spotCapitalism, {
      ...SHIELDED_LONE_BORDER,
      treatyCoalitionSize: k,
    })
    assert.ok(
      report.survivalScore >= previousScore,
      `Survival score must be monotone non-decreasing in coalition size k=${k}`,
    )
    previousScore = report.survivalScore
  }

  // 6. Negative control: Spot Capitalism surrounded by 7 Paused Commonwealths faces zero capital flight
  const spotVsCommonwealth = evaluateSurroundingEcology(
    spotCapitalism,
    commonwealth,
    UNSHIELDED_LONE_BORDER,
  )
  const spotCapitalChannel = spotVsCommonwealth.channels.find(
    (entry) => entry.channel === 'capital_flight',
  )!
  assert.equal(spotCapitalChannel.pressureScore, 0)
  assert.equal(spotCapitalChannel.status, 'HOLDING')

  // 7. Financialized Rentier surround triggers foreign-wealth capture bypass without firewall
  const loneVsRentier = evaluateSurroundingEcology(
    commonwealth,
    rentierCapitalism,
    UNSHIELDED_LONE_BORDER,
  )
  const subversionUnshielded = loneVsRentier.channels.find(
    (entry) => entry.channel === 'foreign_capture_subversion',
  )!
  assert.equal(subversionUnshielded.status, 'BREACHED')

  const firewallOnly = evaluateSurroundingEcology(commonwealth, rentierCapitalism, {
    ...UNSHIELDED_LONE_BORDER,
    foreignInfluenceFirewall: true,
  })
  const subversionShielded = firewallOnly.channels.find(
    (entry) => entry.channel === 'foreign_capture_subversion',
  )!
  assert.equal(subversionShielded.status, 'HOLDING')

  // 8. Regulated Welfare surround applies gentler pressure than Spot Capitalism
  const loneVsRegulated = evaluateSurroundingEcology(
    commonwealth,
    regulated,
    UNSHIELDED_LONE_BORDER,
  )
  assert.ok(
    loneVsRegulated.survivalScore >= loneVsSpot.survivalScore,
    'Regulated Welfare neighbors must exert lower dumping/commons pressure than unpriced Spot Capitalism',
  )

  // 9. Flagship pairwise matrix covers 6 * 5 = 30 ordered society pairs cleanly
  const matrix = evaluateFlagshipInterSocietyMatrix()
  assert.equal(matrix.length, 30)

  console.log(
    `PASS inter-society-ecology | lone_vs_spot=${loneVsSpot.survivalScore}(${loneVsSpot.verdict})` +
      ` | lone_vs_dev=${loneVsDev.survivalScore}(${loneVsDev.verdict})` +
      ` | shielded_lone=${shieldedVsSpot.survivalScore}(${shieldedVsSpot.verdict})` +
      ` | club_k*=${kStar}/8(${coalitionStable.survivalScore},${coalitionStable.verdict})` +
      ` | matrix_pairs=${matrix.length}`,
  )
}

main()
