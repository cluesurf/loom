/**
 * Live Deterministic Demonstration of Why Societies Fail to Pause
 * and How the Four-Pillar Pause-and-Steer Architecture Works (with 7 Isolated Ablations).
 */

import { runFourPillarAblationSuite } from '../code/base/pause-mechanisms'

function padRight(text: string, width: number): string {
  return text.length >= width ? text.slice(0, width) : text + ' '.repeat(width - text.length)
}

function main(): void {
  const reports = runFourPillarAblationSuite()

  console.log('=== LOOM THEORY: FOUR-PILLAR PAUSE-AND-STEER CLOSURE & ISOLATED ABLATION SUITE ===')
  console.log(
    'Parameter Disclosure: arithmetic=exact_integer | randomness=none | agents=6 | rounds=6 | baseline_sunset_cap=4 | baseline_shield_cost=10\n',
  )

  const header =
    padRight('Variant', 42) +
    'PauseEq  Viable  ExtClsd  Sunset  Gain    AuthCap  RegCap  Border  AllInternal'
  console.log(header)
  console.log('-'.repeat(header.length))

  for (const report of reports) {
    const yesNo = (flag: boolean) => (flag ? 'YES    ' : 'NO     ')
    const failYes = (flag: boolean) => (flag ? 'FAIL   ' : 'ok     ')
    console.log(
      padRight(report.label, 42) +
        yesNo(report.allPauseStrictEquilibrium) +
        yesNo(report.allPauseViableForAll) +
        yesNo(report.externalityInternallyClosed) +
        yesNo(report.sunsetBounded) +
        String(report.deterministicSurveyGainPreserved).padStart(4).padEnd(8) +
        failYes(report.captureAudit.authorityCaptured) +
        failYes(report.captureAudit.regulatorCaptured) +
        failYes(report.externalBorderAudit.borderVulnerable) +
        (report.passesAllInternalPillars ? 'PASS' : 'BLOCK'),
    )
  }
}

main()
