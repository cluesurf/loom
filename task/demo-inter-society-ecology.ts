/**
 * Interactive CLI Demo: Cross-Society Ecology & Geopolitical Survival Thresholds.
 *
 * Prints how a lone Paused-Exploration Deliberative Commonwealth fares when
 * surrounded by 7 Capitalist, Financialized, Developmental, or Regulated neighbors
 * under Unshielded Open Borders, Full Domestic Shields, and Coalition Tipping.
 */

import { CANONICAL_SOCIETAL_ARCHETYPES } from '../code/base/design-space'
import {
  SHIELDED_LONE_BORDER,
  UNSHIELDED_LONE_BORDER,
  evaluateFlagshipInterSocietyMatrix,
  evaluateSurroundingEcology,
} from '../code/base/inter-society-ecology'

function byId(identifier: string) {
  const found = CANONICAL_SOCIETAL_ARCHETYPES.find((item) => item.identifier === identifier)
  if (!found) throw new Error(`Missing archetype: ${identifier}`)
  return found
}

function main(): void {
  const commonwealth = byId('paused-exploration-commonwealth')
  const surrounds = [
    byId('spot-competitive-capitalism'),
    byId('financialized-rentier-capitalism'),
    byId('state-directed-developmental-hybrid'),
    byId('regulated-social-democracy'),
  ]

  console.log('=== LOOM INTER-SOCIETY ECOLOGY: LONE PAUSED COMMONWEALTH SURROUNDED BY 7 NEIGHBORS ===\n')
  for (const neighbor of surrounds) {
    const open = evaluateSurroundingEcology(commonwealth, neighbor, UNSHIELDED_LONE_BORDER)
    const shielded = evaluateSurroundingEcology(commonwealth, neighbor, SHIELDED_LONE_BORDER)
    const club = evaluateSurroundingEcology(commonwealth, neighbor, {
      ...SHIELDED_LONE_BORDER,
      treatyCoalitionSize: Math.min(8, shielded.minimumCoalitionForFullSurvival ?? 8),
    })
    console.log(`Surrounding Regime: ${neighbor.title}`)
    console.log(`  1. Open Borders (1/8):     score=${open.survivalScore}/100  verdict=${open.verdict}`)
    for (const ch of open.channels) {
      console.log(
        `     - ${ch.label.padEnd(36)} pressure=${String(ch.pressureScore).padStart(3)} defense=${String(ch.defenseScore).padStart(3)} margin=${String(ch.netMargin).padStart(4)} [${ch.status}]`,
      )
    }
    console.log(
      `  2. Full Shields (1/8):     score=${shielded.survivalScore}/100  verdict=${shielded.verdict}`,
    )
    console.log(
      `  3. Treaty Club (k*=${shielded.minimumCoalitionForFullSurvival}/8):   score=${club.survivalScore}/100  verdict=${club.verdict}\n`,
    )
  }

  console.log('=== FLAGSHIP PAIRWISE INTERACTION MATRIX (30 ORDERED PAIRS) ===')
  const matrix = evaluateFlagshipInterSocietyMatrix()
  for (const cell of matrix.slice(0, 12)) {
    console.log(
      `${cell.focalIdentifier.padEnd(36)} surrounded by ${cell.neighborIdentifier.padEnd(36)} | open=${String(cell.unshieldedSurvivalScore).padStart(3)} | shielded=${String(cell.shieldedLoneSurvivalScore).padStart(3)} | club5=${String(cell.treatyClubHalfSurvivalScore).padStart(3)} | threat=${cell.dominantThreatChannel}`,
    )
  }
}

main()
