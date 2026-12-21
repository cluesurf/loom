# Experimental Methodology and Standards

How experiments here are written and judged. The commitment is that an honest
negative beats a dressed-up positive. Four failures with one diagnosed cause is
worth more than four green checkmarks that were tuned into existence.

## The problem specific to this package

A physics testbed asks whether a fixed rule produces a phenomenon. Nobody gets
to choose the answer.

This package is different and the difference is dangerous. The incentives are an
INPUT. Almost any institutional behavior can be produced by choosing the
preference weights that produce it, and then reported as a finding. That is
circular, it is easy, and it is the failure mode to guard against above all
others.

So the standing question for every experiment here is:

> **Could this have come out otherwise, given what I put in?**

If setting a weight makes an agent stall and the result is that the agent
stalls, nothing was learned. The experiment is L0 and is relabeled or deleted.

## The depth rubric

| level | what it establishes |
|:--- |:--- |
| `L0` | circular. The outcome was put in by hand. Proves nothing. |
| `L1` | known result. Correctly reproduces an established result from game theory or institutional economics on this substrate. |
| `L2` | mechanism. A documented institutional mechanism follows from the kernel plus stated preferences, without being scripted. |
| `L3` | emergent and novel. A measured consequence that could have come out otherwise, with a control that could have failed. |

Most comparative societal tables here (`societal-evaluator.ts`, `human-outcomes.ts`,
`scale-and-neighbors.ts`) are parameterized comparative scenario rubrics (`L1/L2`
stylized models driven by explicit axis-to-parameter assumptions, distinct from
emergent `L3` derivations or empirical measurements), while the Lean `4.35.0` suite
under `code/proof/Loom/` provides exact-integer specification checks and boundary
inequalities inside the discrete formal models. Always read the grade and parameter
disclosure first.

L3 is mostly reachable on **compression** questions (`test/run.ts`). Whether collapsing a level
reproduces expanding it is a property of the kernel, not of whoever chose the
weights, so it can come out either way and the answer is not up to us. That is
why the compression arena carries the weight of the holon testbed program.

## The rules

- **Determinism.** No `Math.random` anywhere in `code/`. Tie-breaks are by name,
  agents are visited in id order. A run is a pure function of its starting
  world. Robustness comes from varying SIZE, never from averaging over seeds.
- **A control or it is not a claim.** Every positive result needs a case where
  the answer should be no. The runner downgrades a controlless L3 to partial.
  The baselines live in `code/control/null`: flatten the drives, strip the
  rules, flatten the hierarchy, scramble the payoff.
- **The control must be able to separate.** This is the rule this package learned
  the hard way. A control that returns the same number as the measurement
  because NOTHING in the scenario varies is not a passing control, it is a blind
  measure. An experiment that cannot distinguish its two arms fails, even when
  its headline number looks perfect.
- **Never tune until green.** A structural correction is allowed: fixing a term
  that made the model static, or a measure that could not discriminate, is
  fixing a mistake. Adjusting a constant because the test would then pass is
  fabricating a result. The difference is whether you would make the same change
  if you did not know which way it moved the answer.
- **Report the negative.** A fail is a recorded result, not a build break. The
  runner gates only on crashes and conformance failures.
- **Reusable logic lives in `code/`.** An experiment keeps only its own identity,
  its `run()` wiring, its thresholds, and its verdict. If a function could have a
  standalone name and docstring, it belongs in the library even if one
  experiment uses it today. An experiment never imports another experiment.

## What to watch for in your own work

- **Circularity.** The conclusion is the input restated.
- **Unanimity.** Every agent picks the same move, so every arrangement looks
  identical and the measure reports a clean number that means nothing. This is
  the failure the first scenario hit, and it is easy to mistake for success,
  because a commuting error of zero reads like a triumph until you notice the
  control also reports zero.
- **Knife-edge threshold.** The result clears a bound by a hair, or holds at one
  size only.
- **One-axis scoring.** An institution that suppresses every problem scores
  perfectly on survival. Persistence and mission are separate functions of the
  same state and are always reported separately.
- **Overclaim.** L2 reported as though it were L3.

## Adding an experiment

One file under `test/experiment/<category>/` that calls `experiment` and returns
a `Verdict`. Add its side-effect import to `test/experiment/all.ts`, add its row
to `test/registry.csv`, and regenerate with `pnpm catalog`.

Arena codes are in `test/codes.csv`. A code is `E-<arena>-<4 digits>` and the
next number in an arena is that arena's own maximum plus one.
