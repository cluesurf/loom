# Why High-Welfare Pause Systems Get Blocked in Real History

Formal specification of `Loom.AdoptionBlockers` and `code/base/adoption-blockers.ts`.

## 1. The Anti-Bias Question

If complex pause-capable commonwealths (such as `Georgist and Harberger Partial-Commons Market`, `Assurance-Contract Escrow Commonwealth`, and `Paused-Exploration Deliberative Commonwealth`) score near the top on **conditional long-run domestic welfare** (`Welf* = 89..91`), why have zero continental nations in human history adopted them, and why do market capitalism, state-directed hybrids, and hierarchical regimes dominate real history instead?

Loom formalizes this explicitly so the framework never mistakes a conditional long-run optimum for an evolutionary winner. Four structural mechanisms block adoption and survival:

1. **Olson Incumbent Veto-Player Blockade (`Loom.incumbent_veto_and_jcurve_adoption_wall`):** Introducing Harberger wealth dispersion, escrow bonds, or rotating sortition juries imposes concentrated immediate losses $L_{\text{inc}}$ on incumbent asset owners and political gatekeepers while delivering diffuse gains $G_{\text{cit}} / N$ per citizen. Whenever $L_{\text{inc}} > C_{\text{veto}}$ and $G_{\text{cit}} < N \cdot C_{\text{mob}}$, the incumbent coalition mobilizes to block reform even when aggregate net welfare gain $G_{\text{cit}} - L_{\text{inc}} > 0$ is large.
2. **Electoral J-Curve Transition Valley (`Loom.incumbent_veto_and_jcurve_adoption_wall`):** Upfront disruption ($-K_{\text{transition}} < 0$) hits inside the current election or succession horizon while long-run ecological and survey gains ($G_{\text{long}} - K_{\text{transition}} > 0$) arrive after it, punishing reformers before benefits materialize.
3. **Evolutionary Compound-Growth and Capital-Flight Selection (`Loom.evolutionary_compound_selection_and_complexity_fragility`):** Before ecological cliffs bind, fast-racing rivals that externalize costs offer higher short-run private capital returns ($r_{\text{race}} > r_{\text{pause}}$, pulling mobile capital away) and faster compound expansion ($g_{\text{race}}^t > g_{\text{pause}}^t$ for every $t \ge 1$), out-growing and out-arming careful pausers despite lower per-capita human welfare.
4. **Coupled-Pillar Complexity Fragility (`Loom.evolutionary_compound_selection_and_complexity_fragility`):** A six-mechanism commonwealth fails whenever any one coupled pillar erodes (`requiredPillars - brokenPillars < requiredPillars`), whereas crude single-mechanism attractors (spot property enforcement or coercive police monopoly) self-stabilize robustly at low welfare.

## 2. Real-World Selection Fitness vs. Conditional Long-Run Welfare (`L1/L2` Rubric)

> **Model Grade Disclosure.** The table below (`pnpm demo:blockers`, `code/base/adoption-blockers.ts`) is a parameterized `L1/L2` comparative selection rubric, NOT empirical historical econometrics or Lean theorems. It contrasts **Real-World Selection Fitness** (`Select`, combining Adoption Ease, Short-Run Growth/Capital Retention, Institutional Simplicity, and Unilateral Border Survival) against **Conditional Long-Run Welfare** (`CondWelf`, assuming the regime already exists and is shielded).

| Archetype (Ranked by Real-World Selection) | Select | Adopt | Grow | Simp | Bord | CondWelf |
| --- | --- | --- | --- | --- | --- | --- |
| State-Directed Developmental Hybrid | `88` | `94` | `81` | `87` | `92` | `15` |
| Feudal Tributary Hierarchy | `83` | `94` | `57` | `98` | `92` | `5` |
| Financialized Rentier Capitalism | `82` | `82` | `100` | `87` | `52` | `25` |
| Spot Competitive Capitalism | `82` | `82` | `100` | `98` | `38` | `25` |
| Regulated Welfare Capitalism | `77` | `82` | `95` | `65` | `52` | `32` |
| Central Command Planning | `70` | `94` | `19` | `87` | `92` | `7` |
| Cooperative Market Socialism | `61` | `52` | `81` | `65` | `38` | `32` |
| Gift and Reciprocity Economy | `56` | `82` | `41` | `76` | `20` | `33` |
| Isolated Hunter-Gatherer Band | `45` | `46` | `41` | `76` | `20` | `28` |
| Ostrom Polycentric Commons | `45` | `46` | `27` | `76` | `38` | `46` |
| Cybernetic Open-Telemetry Planning | `44` | `56` | `19` | `54` | `52` | `75` |
| Sortition Deliberative Federation | `44` | `20` | `55` | `54` | `52` | `80` |
| Steady-State Ecological Stewardship | `40` | `36` | `27` | `65` | `38` | `78` |
| Assurance-Contract Escrow Commonwealth | `38` | `30` | `39` | `32` | `52` | `89` |
| Guild and Craft Federation | `38` | `40` | `25` | `54` | `38` | `82` |
| Georgist and Harberger Partial-Commons Market | `34` | `16` | `49` | `21` | `52` | `91` |
| Paused-Exploration Deliberative Commonwealth | `26` | `16` | `23` | `21` | `52` | `91` |
| Quadratic Plurality Hybrid | `22` | `5` | `23` | `32` | `38` | `83` |

The inversion is stark: the six regimes that historically dominated large-scale societies (`State-Directed Developmental`, `Feudal Tributary`, `Financialized/Spot Capitalism`, `Regulated Welfare`, `Central Command`) occupy the **top six slots on raw real-world selection (`70..88`)**, while `Paused-Exploration Deliberative Commonwealth` ranks **#17 of 18 (`26`)** on real-world selection despite scoring `91` on conditional long-run welfare. Overcoming these blockers requires exogenous crisis shocks that break incumbent vetoes, staged low-cost bridge reforms (`Loom.Transitions`), and reciprocal cross-border treaty clubs (`Loom.ScaleAndNeighbors`).
