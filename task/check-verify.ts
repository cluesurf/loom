/**
 * Deterministic Fail-Closed Verification Gate for @cluesurf/loom.
 *
 * Enforces:
 * 1. 100% of test/verify/*.ts files on disk MUST be registered in SUITE_REGISTRY (fail-closed).
 * 2. Runs every registered verification suite sequentially in isolated child processes
 *    with exact pass/fail verdicts and bounded timeout.
 */

import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

type SuiteGroup =
  | 'design-space'
  | 'preemption-and-survival'
  | 'option-value'
  | 'pause-mechanisms'
  | 'societal-archetypes'
  | 'scale-and-neighbors'
  | 'human-outcomes'
  | 'transitions'
  | 'adoption-blockers'
  | 'inter-society-ecology'

interface SuiteSpecification {
  readonly group: SuiteGroup
  readonly relativePath: string
}

interface SuiteResult {
  readonly specification: SuiteSpecification
  readonly passed: boolean
  readonly exitCode: number | null
  readonly wallMilliseconds: number
  readonly residentMegabytes: number
  readonly output: string
}

export const SUITE_REGISTRY: readonly SuiteSpecification[] = [
  { group: 'design-space', relativePath: 'test/verify/design-space.ts' },
  { group: 'preemption-and-survival', relativePath: 'test/verify/preemption-and-survival.ts' },
  { group: 'option-value', relativePath: 'test/verify/option-value-and-lock-in.ts' },
  { group: 'pause-mechanisms', relativePath: 'test/verify/pause-mechanisms-and-ablations.ts' },
  { group: 'societal-archetypes', relativePath: 'test/verify/societal-archetypes-and-walls.ts' },
  { group: 'scale-and-neighbors', relativePath: 'test/verify/scale-and-neighbors.ts' },
  { group: 'human-outcomes', relativePath: 'test/verify/human-outcomes.ts' },
  { group: 'transitions', relativePath: 'test/verify/transitions.ts' },
  { group: 'adoption-blockers', relativePath: 'test/verify/adoption-blockers.ts' },
  { group: 'inter-society-ecology', relativePath: 'test/verify/inter-society-ecology.ts' },
]

function findTsxBinary(packageRoot: string): string {
  const candidates = [
    join(packageRoot, 'node_modules', '.bin', 'tsx'),
    join(packageRoot, '..', '..', 'node_modules', '.bin', 'tsx'),
  ]
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate
    }
  }
  return 'tsx'
}

function main(): void {
  const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const tsxBinary = findTsxBinary(packageRoot)
  const filterArgument = process.argv.find((argument) => argument.startsWith('--suite='))
  const suiteFilter = filterArgument ? filterArgument.slice('--suite='.length) : null
  const timeoutMilliseconds = 60_000

  const verifyDirectory = join(packageRoot, 'test', 'verify')
  const diskSuites = readdirSync(verifyDirectory)
    .filter((file) => file.endsWith('.ts'))
    .map((file) => `test/verify/${file}`)
    .sort()
  const registeredSet = new Set(SUITE_REGISTRY.map((entry) => entry.relativePath))
  const unregistered = diskSuites.filter((entry) => !registeredSet.has(entry))
  if (unregistered.length > 0) {
    console.error('FAIL check:verify - Unregistered verification suites found on disk:')
    for (const entry of unregistered) {
      console.error(`  - ${entry}`)
    }
    process.exit(1)
  }

  const selected = SUITE_REGISTRY.filter((entry) =>
    suiteFilter ? entry.relativePath.includes(suiteFilter) : true,
  )
  if (selected.length === 0) {
    console.error(`No verification suites matched filter: ${suiteFilter ?? 'none'}`)
    process.exit(1)
  }

  const results: SuiteResult[] = []
  let peakResidentMegabytes = 0

  for (const specification of selected) {
    const absolutePath = join(packageRoot, specification.relativePath)
    if (!existsSync(absolutePath)) {
      console.error(`Missing verification suite: ${specification.relativePath}`)
      process.exit(1)
    }

    const startTime = performance.now()
    const childProcess = spawnSync(
      tsxBinary,
      ['--no-warnings=ExperimentalWarning', absolutePath],
      {
        cwd: packageRoot,
        encoding: 'utf8',
        timeout: timeoutMilliseconds,
        maxBuffer: 4 * 1024 * 1024,
      },
    )
    const wallMilliseconds = performance.now() - startTime
    const residentMegabytes = process.memoryUsage().rss / (1024 * 1024)
    if (residentMegabytes > peakResidentMegabytes) {
      peakResidentMegabytes = residentMegabytes
    }

    const combinedOutput = `${childProcess.stdout ?? ''}${childProcess.stderr ?? ''}`.trim()
    const passed = childProcess.status === 0 && childProcess.signal === null
    results.push({
      specification,
      passed,
      exitCode: childProcess.status,
      wallMilliseconds,
      residentMegabytes,
      output: combinedOutput,
    })

    if (passed) {
      console.log(combinedOutput)
    } else {
      console.error(
        `FAIL ${specification.relativePath} (exit=${childProcess.status}, signal=${childProcess.signal ?? 'none'})`,
      )
      if (combinedOutput.length > 0) {
        console.error(combinedOutput)
      }
    }
  }

  const passedCount = results.filter((entry) => entry.passed).length
  const totalWallMilliseconds = results.reduce(
    (accumulator, entry) => accumulator + entry.wallMilliseconds,
    0,
  )

  console.log(
    `\nLoom Verification Summary: ${passedCount}/${results.length} suites passed` +
      ` (registered=${SUITE_REGISTRY.length}/${diskSuites.length} on disk)` +
      ` | total=${totalWallMilliseconds.toFixed(1)}ms | runner_peak_rss=${peakResidentMegabytes.toFixed(1)}MB`,
  )

  if (passedCount !== results.length) {
    process.exit(1)
  }
}

main()
