/**
 * Live Deterministic Comparison of All 16 Canonical Societal Archetypes
 * across 6 Orthogonal Outcome Axes and 7 Canonical Stress Environments.
 */

import { countCoherentConfigurations } from '../code/base/design-space'
import { evaluateAllCanonicalArchetypes } from '../code/base/societal-evaluator'

function padRight(text: string, width: number): string {
  return text.length >= width ? text.slice(0, width) : text + ' '.repeat(width - text.length)
}

function padLeft(value: number | string, width: number): string {
  const text = String(value)
  return text.length >= width ? text : ' '.repeat(width - text.length) + text
}

function main(): void {
  const lattice = countCoherentConfigurations()
  const records = evaluateAllCanonicalArchetypes()

  console.log('=== LOOM THEORY: 7-AXIS SOCIETAL DESIGN SPACE & 17-ARCHETYPE EVALUATION ===')
  console.log(
    `Design Space: total=${lattice.total} | coherent=${lattice.coherent} | contradictory=${lattice.contradictory}`,
  )
  console.log(
    'Parameter Disclosure: arithmetic=exact_integer | randomness=none | k_continuous=0 | k_discrete=7_axes | independent_observables=7_outcome_axes_x_7_stress_environments\n',
  )

  const header =
    padRight('Archetype', 44) +
    padLeft('Code', 7) +
    padLeft('Welf', 6) +
    padLeft('Paus', 6) +
    padLeft('Ecol', 6) +
    padLeft('Adap', 6) +
    padLeft('Anti', 6) +
    padLeft('Surv', 6) +
    padLeft('Auto', 6) +
    '  Capture(A/R)  Border  Pareto'
  console.log(header)
  console.log('-'.repeat(header.length))

  for (const record of records) {
    const captureTag = `${record.stress.authorityCaptured ? 'YES' : 'no '}/${record.stress.regulatorCaptured ? 'YES' : 'no '}`
    const borderTag = record.stress.openBorderVulnerable ? 'OPEN  ' : 'SHIELD'
    const paretoTag = record.paretoUndominated ? 'FRONTIER' : 'dominated'
    console.log(
      padRight(record.title, 44) +
        padLeft(record.configurationCode, 7) +
        padLeft(record.outcomes.longRunWelfare, 6) +
        padLeft(record.outcomes.pauseStability, 6) +
        padLeft(record.outcomes.ecologicalViability, 6) +
        padLeft(record.outcomes.localAdaptability, 6) +
        padLeft(record.outcomes.antiCaptureResilience, 6) +
        padLeft(record.outcomes.survivalSecurity, 6) +
        padLeft(record.outcomes.individualAutonomy, 6) +
        `  ${captureTag}       ${borderTag}  ${paretoTag}`,
    )
  }

  const frontier = records.filter((record) => record.paretoUndominated)
  console.log(`\nPareto-Undominated Frontier (${frontier.length}/17):`)
  for (const record of frontier) {
    console.log(`  - ${record.title} (${record.identifier})`)
  }
}

main()
