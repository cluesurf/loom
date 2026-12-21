import { Verdict } from '@/test/scaffold/verdict'

// The test unit. Every experiment registers through `experiment`, so the
// catalog lives in the code rather than in a separate spreadsheet.

export type Category =
  | 'foundations'
  | 'hierarchy'
  | 'incentive'
  | 'compression'
  | 'institution'
  | 'trust'
  | 'design'
  | 'method'

// The depth rubric, adapted for a model where the incentives are an INPUT.
//
// This distinction matters more here than in a physics testbed. In a world you
// built out of stated preferences, almost anything can be produced by choosing
// the preferences that produce it, so most results are L0 unless something
// stops them being. Read the grade before the status.
//
//   L0  circular. The outcome was put in by hand. Setting a weight that makes
//       an agent stall and then reporting that it stalled proves nothing.
//   L1  known result. Correctly reproduces an established result from game
//       theory or institutional economics on this substrate.
//   L2  mechanism. A documented institutional mechanism follows from the
//       kernel plus stated preferences, without being scripted.
//   L3  emergent and novel. A measured consequence that could have come out
//       otherwise, with a control that could have failed. The genuine target,
//       and in this package it is mostly reachable on COMPRESSION questions,
//       where the answer is not up to whoever set the weights.
export type Depth = 'L0' | 'L1' | 'L2' | 'L3'

export type Context = {
  seed: number
}

export type Experiment = {
  id: string
  // Stable code, E-<3-consonant-arena>-<4-digit>. Arenas in test/codes.csv,
  // the code to file map in test/registry.csv.
  code?: string
  title: string
  category: Category
  depth: Depth
  paper: boolean
  run(context: Context): Verdict
}

const registry = new Map<string, Experiment>()

export function experiment(definition: Experiment): Experiment {
  if (registry.has(definition.id)) {
    throw new Error(`duplicate experiment id: ${definition.id}`)
  }

  registry.set(definition.id, definition)

  return definition
}

export function allExperiments(): Experiment[] {
  return [...registry.values()]
}

export type SuiteResult = {
  id: string
  verdict: Verdict
}

// The integrity rule. An experiment that declares a deep (L3) result must
// return a control, otherwise it is downgraded to partial. A deep claim with
// nothing that could have said no is not a claim.
export function runSuite(
  experiments: Experiment[],
  context: Context,
): SuiteResult[] {
  return experiments.map(entry => {
    const result = entry.run(context)
    const hasControl =
      result.control !== undefined &&
      Object.keys(result.control).length > 0

    if (entry.depth === 'L3' && !hasControl) {
      return {
        id: entry.id,
        verdict: {
          ...result,
          status: 'partial',
          notes:
            `${result.notes ?? ''} [downgraded: an L3 claim must carry a control]`.trim(),
        },
      }
    }

    return { id: entry.id, verdict: result }
  })
}
