/**
 * Verification Suite 8: Societal Inflection Points, Failure/Success Basins,
 * Non-Coercive Staged Reform Pathfinding, and Honest Regression Transitions.
 */

import assert from 'node:assert/strict'
import {
  REGIME_STABILITY_PROFILES,
  SOCIETAL_TRANSITION_EDGES,
  findNonCoerciveReformPath,
  simulateSocietalTrajectory,
} from '@/code/base/transitions'
import { CANONICAL_SOCIETAL_ARCHETYPES } from '@/code/base/design-space'

function run(): void {
  const validIdentifiers = new Set(
    CANONICAL_SOCIETAL_ARCHETYPES.map((archetype) => archetype.identifier),
  )

  // 1. Every transition endpoint and stability profile references a valid canonical archetype
  for (const edge of SOCIETAL_TRANSITION_EDGES) {
    assert.ok(validIdentifiers.has(edge.from), `Unknown from archetype: ${edge.from}`)
    assert.ok(validIdentifiers.has(edge.to), `Unknown to archetype: ${edge.to}`)
  }
  for (const profile of REGIME_STABILITY_PROFILES) {
    assert.ok(validIdentifiers.has(profile.identifier), `Unknown profile: ${profile.identifier}`)
    assert.ok(profile.successPoints.length >= 1)
    assert.ok(profile.failurePoints.length >= 1)
  }

  // 2. Classic historical collapse/capture sequence from Spot Capitalism
  const captureSequence = simulateSocietalTrajectory('spot-competitive-capitalism', [
    'wealth_concentration',
    'debt_liquidity_crunch',
  ])
  assert.equal(captureSequence[0]!.toRegime, 'financialized-rentier-capitalism')
  assert.equal(captureSequence[1]!.toRegime, 'state-directed-developmental-hybrid')

  // 3. Central Command Hayekian shortage -> Developmental Hybrid -> Democratic Reform
  const commandReform = simulateSocietalTrajectory('central-command-planning', [
    'hayekian_info_shortage',
    'democratic_reform_wave',
  ])
  assert.equal(commandReform[0]!.toRegime, 'state-directed-developmental-hybrid')
  assert.equal(commandReform[1]!.toRegime, 'regulated-social-democracy')

  // 4. Staged non-coercive reform pathfinder from Spot Capitalism -> Paused-Exploration Commonwealth
  const reformPath = findNonCoerciveReformPath(
    'spot-competitive-capitalism',
    'paused-exploration-commonwealth',
  )
  assert.ok(reformPath !== null)
  assert.equal(reformPath.length, 3)
  assert.equal(reformPath.every((edge) => !edge.coerciveJump), true)
  assert.equal(reformPath[0]!.to, 'regulated-social-democracy')
  assert.equal(reformPath[reformPath.length - 1]!.to, 'paused-exploration-commonwealth')

  // 5. Honest regression controls: Paused-Exploration Commonwealth CAN regress under
  //    oracle/capture erosion or unshielded external rival race!
  const regressionCapture = simulateSocietalTrajectory('paused-exploration-commonwealth', [
    'capture_erosion',
  ])
  assert.equal(regressionCapture[0]!.toRegime, 'regulated-social-democracy')

  const regressionBorder = simulateSocietalTrajectory('paused-exploration-commonwealth', [
    'external_rival_race',
  ])
  assert.equal(regressionBorder[0]!.toRegime, 'state-directed-developmental-hybrid')

  // 5b. Isolated Hunter-Gatherer Band transitions: scale expansion -> Ostrom Commons,
  //     dense rival raiding -> Feudal Tributary Hierarchy, and 2-hop federation to Paused Commonwealth
  const bandScale = simulateSocietalTrajectory('isolated-hunter-gatherer-band', ['scale_expansion'])
  assert.equal(bandScale[0]!.toRegime, 'ostrom-polycentric-commons')
  const bandRaid = simulateSocietalTrajectory('isolated-hunter-gatherer-band', [
    'external_rival_race',
  ])
  assert.equal(bandRaid[0]!.toRegime, 'feudal-tributary-hierarchy')
  const bandToPaused = findNonCoerciveReformPath(
    'isolated-hunter-gatherer-band',
    'paused-exploration-commonwealth',
  )
  assert.ok(bandToPaused !== null && bandToPaused.length === 2)

  // 6. Unreachable negative control: feudal-tributary-hierarchy has no direct non-coercive path
  assert.equal(
    findNonCoerciveReformPath('feudal-tributary-hierarchy', 'paused-exploration-commonwealth'),
    null,
  )

  // 7. Determinism check
  assert.deepEqual(
    findNonCoerciveReformPath('central-command-planning', 'paused-exploration-commonwealth'),
    findNonCoerciveReformPath('central-command-planning', 'paused-exploration-commonwealth'),
  )

  console.log(
    `PASS transitions | edges=${SOCIETAL_TRANSITION_EDGES.length} | spot_to_paused_hops=${reformPath.length} | honest_regressions_verified=true`,
  )
}

run()
