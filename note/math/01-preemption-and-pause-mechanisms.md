# Why Societies Fail to Pause and How Pause Mechanisms Work

Formal specification of `Loom.PreemptionDilemma`, `Loom.SurvivalAndExternalities`, `Loom.OptionValueAndLockIn`, and `Loom.PauseMechanisms`.

## 1. The Weeds-vs-Survey Game

Consider $n \ge 2$ agents facing an unknown environment where each agent chooses either `pause` (hold irreversible commitment for $\tau$ deliberation rounds to map the terrain) or `hack` (move immediately at maximum speed without surveying).

Let $R_{\text{first}}$ denote the private windfall of hacking first while everyone else pauses, $V_{\text{map}}$ the shared payoff when everyone pauses and finds the best route, $R_{\text{race}}$ the crowded payoff when everyone hacks together, and $V_{\text{sucker}}$ the displaced payoff when you pause alone while rivals hack.

An unthrottled one-shot competitive preemption regime satisfies

$$R_{\text{first}} > V_{\text{map}} > R_{\text{race}} > V_{\text{sucker}}.$$

Three Lean theorems in `Loom.PreemptionDilemma` establish why good intentions alone fail inside one-shot or irreversible winner-take-all preemption races:

1. **Strict Dominance of Hacking (`unthrottled_preemption_hack_strictly_dominates_pause`):** For every count of rival hackers $k \ge 0$, `hack` yields strictly higher private payoff than `pause`.
2. **Pareto Inferiority of the Race (`preemption_equilibrium_strictly_pareto_dominated`):** Every agent ends up worse off under the unique equilibrium `all-hack` than under `all-pause`, losing exact aggregate welfare $n \cdot (V_{\text{map}} - R_{\text{race}}) > 0$.
3. **Penalty on Unilateral Virtue (`unilateral_virtuous_pauser_penalized`):** Any lone ethical actor who pauses while rivals hack loses $R_{\text{race}} - V_{\text{sucker}} > 0$, while any single defector breaking an informal truce captures $R_{\text{first}} - V_{\text{map}} > 0$.

> **Repeated-Game Folk-Theorem Scope.** In infinitely repeated, reversible interactions with small groups and transparent monitoring, reputation and trigger strategies can sustain `all-pause` whenever patience exceeds $\delta^{\ast} = (R_{\text{first}} - V_{\text{map}}) / (R_{\text{first}} - R_{\text{race}})$. Preemption breaks repeated-game cooperation specifically when stakes are irreversible winner-take-all commitments (collapsing continuation value) or when large-$N$ anonymity blurs monitoring.

## 2. Survival-Coupling Debt Ratchet and Fiscal Funding Constraint

Even when every participant prefers long-horizon outcomes over short-run windfalls, fixed obligations (rent, debt service, payroll, food) continue draining liquid reserves $w_0$ at rate $C_{\text{fixed}}$ per round during a pause of length $\tau$.

`Loom.survival_coupling_forces_hack_despite_long_horizon_preference` proves that whenever $F_{\text{floor}} = 0$ and $w_0 < \tau \cdot C_{\text{fixed}}$, pausing is strictly insolvent even if immediate hacking keeps round 1 solvent ($w_0 + c_{\text{hack}} \ge C_{\text{fixed}}$) and $V_{\text{map}} > c_{\text{hack}}$. Supplying a decoupled floor $F_{\text{floor}} \ge \tau \cdot C_{\text{fixed}} - w_0$ restores solvency.

> **Fiscal and Real-Resource Funding Wall.** Monetary transfers alone cannot conjure food, shelter, or energy if every producer pauses simultaneously. Sustaining a survival floor during a pause requires either pre-accumulated real reserves or strict two-speed selectivity keeping essential production and real commons/rent revenue balanced (`code/base/human-outcomes.ts` enforces an exact output-partition accounting identity summing all cohort consumption, public health, and top-5% capture strictly to realized production, rather than independently modeling dynamic tax-revenue collection $R_{\text{fiscal}} \ge \sum_i F_i$).

## 3. Symmetric Externality Drift and Pigouvian Scope

Suppose each hacking move yields private gain $g$ while inflicting shared substrate damage $E$ distributed symmetrically ($1/n$ each) across $n \ge 2$ agents with $E > g$ and $n \cdot g > E$. In exact scaled integer arithmetic,

$$\text{scaledPrivateNet} = n \cdot g - E - n \cdot f.$$

When $f = 0$, `Loom.unpriced_externality_private_gain_destroys_aggregate_welfare` proves `scaledPrivateNet > 0` while aggregate net change $g - E < 0$. `Loom.cumulative_externality_breaches_viability_floor` proves that starting from an initially viable stock $S_0 \ge V_{\min} \ge 1$, positive net depletion breaches $V_{\min}$ within $S_0 + 1$ rounds, whereas setting a fee satisfying $n \cdot f \ge (n - 1) \cdot E$ makes socially harmful hacking (`E > g`) strictly unprofitable privately.

> **Pigouvian Precision.** Exact welfare-maximizing internalization occurs at equality $f^{\ast} = \frac{n - 1}{n} E$ under symmetric $1/n$ damage sharing (setting $f > f^{\ast}$ over-taxes socially beneficial moves where $g > E$). For directional or intergenerational externalities where the actor bears zero share of the harm, full internalization requires $f^{\ast} = E$.

## 4. Irreversible Lock-In, Deterministic Survey Gain, and the Reversibility Split

Suppose blind fast action commits society immediately to local basin $U_{\text{local}}$, whereas surveying at cost $C_{\text{survey}}$ discovers global optimum $U_{\text{global}}$, and switching later incurs switching barrier $K_{\text{switch}}$.

- `Loom.premature_hack_lock_in_blocks_global_optimum` proves that when $K_{\text{switch}} > U_{\text{global}} - U_{\text{local}}$ and $C_{\text{survey}} \ge 0$, switching after lock-in yields strictly less than staying trapped.
- `Loom.coordinated_pause_positive_real_option_value` proves pausing before irreversible commitment strictly dominates both staying stuck and hacking-then-switching, yielding exact **deterministic pre-commitment survey gain** $U_{\text{global}} - C_{\text{survey}} - U_{\text{local}} > 0$ (deterministic lock-in avoidance rather than stochastic Arrow-Fisher quasi-option value under state uncertainty).
- `Loom.reversibility_split_preserves_local_speed` proves that within the zero-externality, zero-switching-cost terrain model ($K_{\text{switch}} = 0$), whenever local trial-and-revert discovers the superior route at cost $C_{\text{trial}} < C_{\text{survey}}$, mandatory pre-action surveying strictly destroys $C_{\text{survey}} - C_{\text{trial}} > 0$.

## 5. The Four-Pillar Closure Theorem, Stag-Hunt Bound, and Isolated Ablations

`Loom.four_pillar_pause_protocol_makes_all_pause_strict_equilibrium` proves that four coupled mechanisms are jointly sufficient inside the discrete Weeds-vs-Survey game to make `all-pause` a viable, time-bounded strict Nash equilibrium with negative private externality return on harmful hacking:

1. **Decoupled Survival Floor:** $w_0 + F_{\text{floor}} \ge \tau \cdot C_{\text{fixed}}$.
2. **Escrow Bond (with Stag-Hunt Elimination Bound):** $B_{\text{escrow}} > R_{\text{first}} - V_{\text{map}}$ makes `all-pause` a strict Nash equilibrium. Because `all-hack` can still coexist as a Stag-Hunt second equilibrium whenever $R_{\text{race}} - V_{\text{sucker}} > B_{\text{escrow}}$, the theorem additionally proves that raising $B_{\text{escrow}} > \max(R_{\text{first}} - V_{\text{map}}, R_{\text{race}} - V_{\text{sucker}})$ makes `pause` strictly dominant for every rival count, eliminating `all-hack`. (Note: mandatory escrow bonds require binding enrollment jurisdiction, unlike voluntary opt-in assurance contracts, and face a **Limited-Liability and Bond-Collateral Wall** whenever cash-constrained or judgment-proof actors hold liquid wealth $w_0 < B_{\text{escrow}}$, requiring mutual insurance pools, third-party underwriting, or pre-clearance.)
3. **Symmetric Externality Closure:** $n \cdot f \ge (n - 1) \cdot E$.
4. **Time-Bounded Sunset:** $\tau \le \tau_{\max}$.

Removing any single pillar under its active regime precondition breaks a core invariant (`Loom.PauseMechanisms` and `pnpm demo:pause-gate`, with Pillar 4 isolated from solvency via `maximumSunsetRounds = localShiftInterval = 2` while keeping `deliberationRounds = 3` solvent):

| Variant | Pause Eq | Viable | Ext Closed | Sunset | Gain | Auth Cap | Reg Cap | Border | Internal Gate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `full_four_pillar_protocol` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `ok` | `ok` | `PASS` |
| `ablation_drop_survival_floor` | `NO` | `NO` | `YES` | `YES` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_escrow_gate` | `NO` | `YES` | `YES` | `YES` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_externality_closure` | `YES` | `YES` | `NO` | `YES` | `60` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_breach_sunset_latency` | `YES` | `YES` | `YES` | `NO` | `60` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_concentrate_central_gatekeeper` | `YES` | `YES` | `YES` | `YES` | `60` | `FAIL` | `ok` | `ok` | `BLOCK` |
| `ablation_concentrate_private_wealth` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `FAIL` | `ok` | `BLOCK` |
| `ablation_weak_external_border_shield` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `ok` | `FAIL` | `PASS` (external wall exposed) |
