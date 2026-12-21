// The structured result an experiment returns. Status, the measured numbers,
// the control comparison, and the one-sentence claim are data, so every
// experiment can be read the same way by a suite or a report.

export type Verdict = {
  status: 'pass' | 'fail' | 'partial' | 'open'
  // one sentence, what was shown.
  claim: string
  // the measured numbers.
  metrics: Record<string, number>
  // the null or comparison numbers. Required for a deep (L3) claim.
  control?: Record<string, number>
  // caveats, the audit flag.
  notes?: string
}

export function verdict(value: Verdict): Verdict {
  return value
}
