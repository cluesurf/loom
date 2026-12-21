/**
 * Live Deterministic Demo: Human Outcomes Across All 17 Societal Archetypes
 * (Real Output, Poverty, Hunger, Disease Burden, Top-5% Elite Capture,
 * Essentials+Health Share, and Cross-Border Spillover Harm).
 */

import { evaluateAllArchetypeHumanOutcomes } from '../code/base/human-outcomes'

function padRight(text: string, width: number): string {
  return text.length >= width ? text.slice(0, width) : text + ' '.repeat(width - text.length)
}

function padLeft(value: number | string, width: number): string {
  const text = String(value)
  return text.length >= width ? text : ' '.repeat(width - text.length) + text
}

function main(): void {
  const reports = evaluateAllArchetypeHumanOutcomes()

  console.log('=== LOOM THEORY: HUMAN OUTCOMES — POVERTY, HUNGER, DISEASE, ELITE CAPTURE & SPILLOVER ===')
  console.log(
    'Parameter Disclosure: arithmetic=exact_integer | randomness=none | population=100_citizens_4_cohorts | real_output_budget_closed=true | model_grade=L1_L2_parameterized_scenario\n',
  )

  const header =
    padRight('Archetype', 47) +
    padLeft('Output', 8) +
    padLeft('Pov%', 6) +
    padLeft('Hung%', 7) +
    padLeft('Dis', 6) +
    padLeft('Top5%', 7) +
    padLeft('Ess+H%', 8) +
    padLeft('Spill', 7)
  console.log(header)
  console.log('-'.repeat(header.length))

  for (const report of reports) {
    console.log(
      padRight(report.title, 47) +
        padLeft(report.totalRealOutput, 8) +
        padLeft(`${report.povertyRatePercent}%`, 6) +
        padLeft(`${report.hungerRatePercent}%`, 7) +
        padLeft(report.diseaseBurdenIndex, 6) +
        padLeft(`${report.eliteCaptureSharePercent}%`, 7) +
        padLeft(`${report.essentialsAndHealthSharePercent}%`, 8) +
        padLeft(report.externalSpilloverHarmIndex, 7),
    )
  }
}

main()
