/**
 * Live Deterministic Comparison of All 18 Canonical Societal Archetypes
 * across 6 Primitive Domestic Outcome Axes (plus Derived Composite Welfare)
 * and 7 Canonical Stress Environments.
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

  console.log(
    `=== LOOM THEORY: 7-AXIS SOCIETAL DESIGN LATTICE & ${records.length}-ARCHETYPE SCENARIO RUBRIC ===`,
  )
  console.log(
    `Design Lattice: total=${lattice.total} | coherent=${lattice.coherent} | contradictory=${lattice.contradictory}`,
  )
  console.log(
    `Parameter Disclosure: arithmetic=exact_integer | randomness=none | model_grade=L1_L2_parameterized_rubric | primitive_domestic_axes=6 | derived_composite=Welf | pareto_scope=6_primitive_domestic_axes_within_${records.length}_archetypes\n`,
  )

  const header =
    padRight('Archetype', 47) +
    padLeft('Code', 7) +
    padLeft('Welf*', 6) +
    padLeft('Paus', 6) +
    padLeft('Ecol', 6) +
    padLeft('Adap', 6) +
    padLeft('Anti', 6) +
    padLeft('Surv', 6) +
    padLeft('Auto', 6) +
    '  Capture(A/R)  Border  Pareto(6D)'
  console.log(header)
  console.log('-'.repeat(header.length))

  for (const record of records) {
    const captureTag = `${record.stress.authorityCaptured ? 'YES' : 'no '}/${record.stress.regulatorCaptured ? 'YES' : 'no '}`
    const borderTag = record.stress.openBorderVulnerable ? 'OPEN  ' : 'SHIELD'
    const paretoTag = record.paretoUndominated ? 'FRONTIER' : 'dominated'
    console.log(
      padRight(record.title, 47) +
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
  console.log(`\n6-Axis Primitive Domestic Pareto Frontier (${frontier.length}/${records.length}):`)
  for (const record of frontier) {
    console.log(`  - ${record.title} (${record.identifier})`)
  }
}

main()
