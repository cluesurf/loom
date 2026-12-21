# Human Outcomes, Failure Points, and Regime Transitions

Formal specification of `Loom.Transitions`, `code/base/human-outcomes.ts`, and `code/base/transitions.ts`.

## 1. Real-Output Budget-Closed Human Outcomes Simulation

A societal system should be judged not only by abstract stability or speed, but by whether it solves basic human problems (poverty, hunger, preventable disease) and avoids exporting ecological or economic harm onto neighboring societies instead of funneling output into a narrow elite luxury sink.

`code/base/human-outcomes.ts` simulates a 100-citizen population split into four cohorts (poorest `40`, middle `40`, upper `15`, top `5`) under a **strict real-output fiscal budget constraint**: every unit of public-health funding, essentials transfer, and top-5% capture sums identically to realized real output (zero unbacked transfers).

> **Model Grade (`L1/L2` Parameterized Scenario):** These numbers are deterministic comparative scenario outputs from explicit axis-to-incidence rules (`code/base/human-outcomes.ts`), not empirical national accounts or parameter-free Lean theorems.

Live verbatim output (`pnpm demo:human`):

| Archetype | Real Output | Poverty | Hunger | Disease Burden | Top-5% Capture | Essentials + Health | External Spillover |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Spot Competitive Capitalism | `6960` | `72%` | `40%` | `95` | `41%` | `38%` | `98` |
| Financialized Rentier Capitalism | `6960` | `72%` | `40%` | `95` | `41%` | `38%` | `98` |
| Regulated Welfare Capitalism | `7100` | `57%` | `15%` | `71` | `23%` | `59%` | `66` |
| Central Command Planning | `4524` | `86%` | `62%` | `95` | `25%` | `57%` | `98` |
| Feudal Tributary Hierarchy | `4524` | `90%` | `80%` | `95` | `51%` | `33%` | `98` |
| Cooperative Market Socialism | `6708` | `19%` | `0%` | `52` | `5%` | `75%` | `76` |
| Ostrom Polycentric Commons | `5872` | `54%` | `0%` | `70` | `5%` | `74%` | `5` |
| Georgist and Harberger Partial-Commons Market | `9008` | `0%` | `0%` | `33` | `5%` | `75%` | `5` |
| Gift and Reciprocity Economy | `6316` | `28%` | `0%` | `62` | `5%` | `73%` | `76` |
| Cybernetic Open-Telemetry Planning | `6824` | `36%` | `0%` | `56` | `10%` | `72%` | `5` |
| Sortition Deliberative Federation | `6824` | `20%` | `0%` | `43` | `5%` | `76%` | `12` |
| Assurance-Contract Escrow Commonwealth | `8616` | `0%` | `0%` | `23` | `5%` | `76%` | `5` |
| Steady-State Ecological Stewardship | `7272` | `16%` | `0%` | `41` | `5%` | `76%` | `5` |
| Quadratic Plurality Hybrid | `7944` | `0%` | `0%` | `28` | `5%` | `76%` | `5` |
| Guild and Craft Federation | `7944` | `16%` | `0%` | `36` | `5%` | `74%` | `12` |
| State-Directed Developmental Hybrid | `5896` | `72%` | `30%` | `95` | `25%` | `58%` | `98` |
| Paused-Exploration Deliberative Commonwealth | `8616` | `0%` | `0%` | `23` | `5%` | `76%` | `5` |

## 2. Inflection Points and Directed Regime Transitions

Societies do not stay static. `Loom.inflection_point_triggers_regime_transition` proves that crossing any single structural stress threshold (ecological collapse, liquidity crunch, capture breach, or information latency stall) exits the incumbent regime's stability basin and triggers a transition edge. `Loom.reform_transition_requires_bridge_viability` proves that when a direct cold jump exceeds reserves, non-coercive reform succeeds only through viable intermediate bridge stages.

Live verbatim shortest non-coercive staged reform paths (`pnpm demo:transitions`):

- `spot-competitive-capitalism -> regulated-social-democracy -> georgist-harberger-market -> paused-exploration-commonwealth` (`3` hops, cost `55`)
- `financialized-rentier-capitalism -> regulated-social-democracy -> georgist-harberger-market -> paused-exploration-commonwealth` (`3` hops, cost `60`)
- `regulated-social-democracy -> georgist-harberger-market -> paused-exploration-commonwealth` (`2` hops, cost `35`)
- `state-directed-developmental-hybrid -> regulated-social-democracy -> georgist-harberger-market -> paused-exploration-commonwealth` (`3` hops, cost `65`)
- `ostrom-polycentric-commons -> paused-exploration-commonwealth` (`1` hop, cost `20`)

Equally important are honest regression transitions: even a `Paused-Exploration Deliberative Commonwealth` regresses back to `Regulated Welfare Capitalism` if classification/telemetry juries are captured (`capture_erosion`), or hardens toward a `State-Directed Developmental Hybrid` if hit by an unshielded aggressive external rival (`external_rival_race`).
