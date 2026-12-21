/**
 * Live Deterministic Demo: Societal Inflection Points, Shock Trajectories,
 * and Shortest Non-Coercive Staged Reform Pathways.
 */

import {
  findNonCoerciveReformPath,
  simulateSocietalTrajectory,
  type TransitionShock,
} from '../code/base/transitions'

function printTrajectory(label: string, start: string, shocks: readonly TransitionShock[]): void {
  const steps = simulateSocietalTrajectory(start, shocks)
  console.log(`\nTrajectory: ${label}`)
  console.log(`  Start: ${start}`)
  for (const step of steps) {
    console.log(
      `  [${step.stepIndex + 1}] shock=${step.shockApplied} -> ${step.toRegime} (${step.kind}): ${step.explanation}`,
    )
  }
}

function main(): void {
  console.log('=== LOOM THEORY: SOCIETAL INFLECTION POINTS & REGIME TRANSITIONS ===')

  printTrajectory('Unthrottled Capitalism Capture & Hardening Spiral', 'spot-competitive-capitalism', [
    'wealth_concentration',
    'debt_liquidity_crunch',
  ])

  printTrajectory('Soviet Central Command -> Developmental Hybrid -> Constitutional Reform', 'central-command-planning', [
    'hayekian_info_shortage',
    'democratic_reform_wave',
    'democratic_reform_wave',
  ])

  printTrajectory('Paused-Exploration Commonwealth Honest Regression Under Unshielded Rival', 'paused-exploration-commonwealth', [
    'external_rival_race',
  ])

  const origins = [
    'isolated-hunter-gatherer-band',
    'spot-competitive-capitalism',
    'financialized-rentier-capitalism',
    'regulated-social-democracy',
    'state-directed-developmental-hybrid',
    'ostrom-polycentric-commons',
  ]
  console.log('\nShortest Non-Coercive Staged Reform Paths to paused-exploration-commonwealth:')
  for (const origin of origins) {
    const path = findNonCoerciveReformPath(origin, 'paused-exploration-commonwealth')
    if (!path) {
      console.log(`  - ${origin}: NO non-coercive path`)
    } else {
      const chain = [origin, ...path.map((edge) => edge.to)].join(' -> ')
      const totalCost = path.reduce((sum, edge) => sum + edge.transitionCost, 0)
      console.log(`  - (${path.length} hops, cost=${totalCost}) ${chain}`)
    }
  }
}

main()
