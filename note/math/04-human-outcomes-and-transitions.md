# Human Outcomes, Failure Points, and Regime Transitions

Formal specification of `Loom.Transitions`, `code/base/human-outcomes.ts`, and `code/base/transitions.ts`.

## 1. Real-Output Budget-Closed Human Outcomes Simulation

A societal system should be judged not only by abstract stability or speed, but by whether it solves basic human problems (poverty, hunger, preventable disease) and avoids exporting ecological or economic harm onto neighboring societies instead of funneling output into a narrow elite luxury sink.

`code/base/human-outcomes.ts` simulates a 100-citizen population split into four cohorts (poorest `40`, middle `40`, upper `15`, top `5`) under an exact **output-partition accounting identity**: every unit of cohort consumption, public-health funding, and top-5% capture sums identically to realized real output (zero unbacked transfers), with a `900`-bps (`9%`) minimum floor on top-5% capture preserving strict cohort per-capita income monotonicity (`poorest_40 <= middle_40 <= upper_15 <= top_5`).

> **Model Grade (`L1/L2` Parameterized Scenario Rubric).** These numbers are deterministic comparative scenario outputs from explicit axis-to-incidence rules (`code/base/human-outcomes.ts`), NOT empirical national accounts or parameter-free Lean theorems. `Real Output` includes a stylized `+1400` lock-in-avoidance bonus for pause-gated regimes and does not subtract asset-tenure or committee-deliberation output drags (such as Harberger under-investment). `Poverty` and `Hunger` are synthetic `0..100%` cohort-adequacy indices.

Live verbatim output (`pnpm demo:human`):

| Archetype | Real Output | Poverty | Hunger | Disease Burden | Top-5% Capture | Essentials + Health | External Spillover |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Isolated Hunter-Gatherer Band | `4972` | `68%` | `20%` | `92` | `9%` | `71%` | `76` |
| Spot Competitive Capitalism | `6960` | `72%` | `40%` | `95` | `42%` | `38%` | `98` |
| Financialized Rentier Capitalism | `6680` | `73%` | `40%` | `95` | `42%` | `38%` | `98` |
| Regulated Welfare Capitalism | `7100` | `57%` | `15%` | `71` | `23%` | `60%` | `66` |
| Central Command Planning | `4524` | `79%` | `52%` | `95` | `17%` | `64%` | `98` |
| Feudal Tributary Hierarchy | `4524` | `90%` | `80%` | `95` | `52%` | `34%` | `98` |
| Cooperative Market Socialism | `6708` | `21%` | `0%` | `53` | `9%` | `73%` | `76` |
| Ostrom Polycentric Commons | `5872` | `58%` | `11%` | `72` | `9%` | `72%` | `5` |
| Georgist and Harberger Partial-Commons Market | `9008` | `0%` | `0%` | `33` | `9%` | `73%` | `5` |
| Gift and Reciprocity Economy | `6316` | `30%` | `0%` | `63` | `9%` | `71%` | `76` |
| Cybernetic Open-Telemetry Planning | `6824` | `36%` | `0%` | `56` | `11%` | `72%` | `5` |
| Sortition Deliberative Federation | `6824` | `23%` | `0%` | `44` | `9%` | `74%` | `12` |
| Assurance-Contract Escrow Commonwealth | `8616` | `0%` | `0%` | `23` | `9%` | `74%` | `5` |
| Steady-State Ecological Stewardship | `7272` | `19%` | `0%` | `42` | `9%` | `74%` | `5` |
| Quadratic Plurality Hybrid | `7944` | `0%` | `0%` | `28` | `9%` | `74%` | `5` |
| Guild and Craft Federation | `7944` | `19%` | `0%` | `37` | `9%` | `72%` | `12` |
| State-Directed Developmental Hybrid | `5896` | `72%` | `30%` | `95` | `25%` | `58%` | `98` |
| Paused-Exploration Deliberative Commonwealth | `8616` | `0%` | `0%` | `23` | `9%` | `74%` | `5` |

## 2. Inflection Points and Directed Regime Transitions

Societies do not stay static. `Loom.inflection_point_triggers_regime_transition` proves the exact Boolean equivalence between `inflectionTriggered h = true` and exiting the four-threshold stability basin (`¬ inStabilityBasin h`), while directed regime-transition edges are modeled in `code/base/transitions.ts`. Under cost conservation (`stage1Cost + stage2Cost >= directJumpCost`) when a direct cold jump exceeds reserves (`reserves < directJumpCost`), `Loom.reform_transition_requires_bridge_viability` proves that every zero-gain split fails solvency and any viable two-stage split strictly requires intermediate bridge gain `bridgeGain >= directJumpCost - reserves >= 1`.

Live verbatim shortest non-coercive staged reform paths (`pnpm demo:transitions`):

- `isolated-hunter-gatherer-band -> ostrom-polycentric-commons -> paused-exploration-commonwealth` (`2` hops, cost `35`, triggered by Dunbar-scale growth `N > 151` without coercive conquest; conversely, dense storable-surplus raiding pushes `isolated-hunter-gatherer-band -> feudal-tributary-hierarchy`)
- `spot-competitive-capitalism -> regulated-social-democracy -> georgist-harberger-market -> paused-exploration-commonwealth` (`3` hops, cost `55`)
- `financialized-rentier-capitalism -> regulated-social-democracy -> georgist-harberger-market -> paused-exploration-commonwealth` (`3` hops, cost `60`)
- `regulated-social-democracy -> georgist-harberger-market -> paused-exploration-commonwealth` (`2` hops, cost `35`)
- `state-directed-developmental-hybrid -> regulated-social-democracy -> georgist-harberger-market -> paused-exploration-commonwealth` (`3` hops, cost `65`)
- `ostrom-polycentric-commons -> paused-exploration-commonwealth` (`1` hop, cost `20`)

Equally important are honest regression transitions: even a `Paused-Exploration Deliberative Commonwealth` regresses back to `Regulated Welfare Capitalism` if classification/telemetry juries are captured (`capture_erosion`), or hardens toward a `State-Directed Developmental Hybrid` if hit by an unshielded aggressive external rival (`external_rival_race`).
