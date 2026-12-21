# Why Societies Fail to Pause and How Pause Mechanisms Work

Formal specification of `Loom.PreemptionDilemma`, `Loom.SurvivalAndExternalities`, `Loom.OptionValueAndLockIn`, and `Loom.PauseMechanisms`.

## 1. The Weeds-vs-Survey Game

Consider $n \ge 2$ agents facing an unknown environment where each agent chooses either `pause` (hold irreversible commitment for $\tau$ deliberation rounds to map the terrain) or `hack` (move immediately at maximum speed without surveying).

Let $R_{\text{first}}$ denote the private windfall of hacking first while everyone else pauses, $V_{\text{map}}$ the shared payoff when everyone pauses and finds the best route, $R_{\text{race}}$ the crowded payoff when everyone hacks together, and $V_{\text{sucker}}$ the displaced payoff when you pause alone while rivals hack.

An unthrottled competitive preemption regime satisfies

$$R_{\text{first}} > V_{\text{map}} > R_{\text{race}} > V_{\text{sucker}}.$$

Three Lean theorems in `Loom.PreemptionDilemma` establish why good intentions alone cannot pause a competitive market:

1. **Strict Dominance of Hacking (`unthrottled_preemption_hack_strictly_dominates_pause`):** For every count of rival hackers $k \ge 0$, `hack` yields strictly higher private payoff than `pause`.
2. **Pareto Inferiority of the Race (`preemption_equilibrium_strictly_pareto_dominated`):** Every agent ends up worse off under the unique equilibrium `all-hack` than under `all-pause`, losing exact aggregate welfare $n \cdot (V_{\text{map}} - R_{\text{race}}) > 0$.
3. **Penalty on Unilateral Virtue (`unilateral_virtuous_pauser_penalized`):** Any lone ethical actor who pauses while rivals hack loses $R_{\text{race}} - V_{\text{sucker}} > 0$, while any single defector breaking an informal truce captures $R_{\text{first}} - V_{\text{map}} > 0$.

## 2. Survival-Coupling Debt Ratchet

Even when every participant prefers long-horizon outcomes over short-run windfalls, fixed obligations (rent, debt service, payroll, food) continue draining liquid reserves $w_0$ at rate $C_{\text{fixed}}$ per round during a pause of length $\tau$.

`Loom.survival_coupling_forces_hack_despite_long_horizon_preference` proves that whenever $F_{\text{floor}} = 0$ and

$$w_0 < \tau \cdot C_{\text{fixed}},$$

pausing is strictly insolvent regardless of how large $V_{\text{map}}$ is. Supplying an unconditional floor $F_{\text{floor}} \ge \tau \cdot C_{\text{fixed}} - w_0$ restores solvency viability for every agent.

## 3. Unpriced Externality Drift

Suppose each hacking move yields private gain $g$ while inflicting shared substrate damage $E$ across $n \ge 2$ agents with $E > g$ and $n \cdot g > E$. In exact scaled integer arithmetic (multiplying by $n$ to avoid rounding),

$$\text{scaledPrivateNet} = n \cdot g - E - n \cdot f.$$

When $f = 0$, `Loom.unpriced_externality_private_gain_destroys_aggregate_welfare` proves `scaledPrivateNet > 0` while aggregate societal change $g - E < 0$. `Loom.cumulative_externality_breaches_viability_floor` proves repeated positive net depletion drives any finite substrate stock $S_0$ strictly below the viability floor $V_{\min}$ within $S_0 + 1$ rounds, whereas setting a closure fee satisfying

$$n \cdot f \ge (n - 1) \cdot E$$

makes destructive hacking strictly unprofitable privately (`scaledPrivateNet < 0`).

## 4. Irreversible Lock-In and the Reversibility Split

Suppose blind fast action commits society immediately to local basin $U_{\text{local}}$, whereas surveying at cost $C_{\text{survey}}$ discovers global optimum $U_{\text{global}}$, and switching later incurs switching barrier $K_{\text{switch}}$.

- `Loom.premature_hack_lock_in_blocks_global_optimum` proves that when $K_{\text{switch}} > U_{\text{global}} - U_{\text{local}}$ and $C_{\text{survey}} \ge 0$, switching after lock-in yields strictly less than staying stuck in the suboptimal basin.
- `Loom.coordinated_pause_positive_real_option_value` proves pausing before irreversible commitment strictly dominates both staying stuck and hacking-then-switching, preserving exact real option value $U_{\text{global}} - C_{\text{survey}} - U_{\text{local}} > 0$.
- `Loom.reversibility_split_preserves_local_speed` proves the sharp converse: when a move is fully reversible ($K_{\text{switch}} = 0$) and free of externalities, forcing it through a costly pre-action survey strictly destroys $C_{\text{survey}} > 0$. Therefore a healthy society must operate at **two speeds**: fast decentralized experimentation for reversible moves, gated deliberation for irreversible high-externality moves.

## 5. The Four-Pillar Pause-and-Steer Closure Theorem and Ablations

`Loom.four_pillar_pause_protocol_makes_all_pause_strict_equilibrium` proves that four coupled mechanisms are jointly sufficient to make `all-pause` a viable, substrate-conserving, time-bounded strict Nash equilibrium:

1. **Decoupled Survival Floor:** $w_0 + F_{\text{floor}} \ge \tau \cdot C_{\text{fixed}}$.
2. **Assurance and Escrow Commitment Gate:** $B_{\text{escrow}} > R_{\text{first}} - V_{\text{map}}$.
3. **Selective Externality Closure:** $n \cdot f \ge (n - 1) \cdot E$.
4. **Time-Bounded Sunset:** $\tau \le \tau_{\max}$.

Removing any single mechanism breaks the equilibrium or a core invariant, proved in Lean (`Loom.PauseMechanisms`) and confirmed verbatim in `task/demo-pause-gate.ts`:

| Variant | Pause Eq | Viable | Ext Closed | Sunset | OptVal | Auth Cap | Reg Cap | Border | Internal Gate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `full_four_pillar_protocol` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `ok` | `ok` | `PASS` |
| `ablation_drop_survival_floor` | `NO` | `NO` | `YES` | `YES` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_escrow_gate` | `NO` | `YES` | `YES` | `YES` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_externality_closure` | `YES` | `YES` | `NO` | `YES` | `60` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_sunset_bound` | `NO` | `NO` | `YES` | `NO` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_concentrate_central_gatekeeper` | `YES` | `YES` | `YES` | `YES` | `60` | `FAIL` | `ok` | `ok` | `BLOCK` |
| `ablation_concentrate_private_wealth` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `FAIL` | `ok` | `BLOCK` |
| `ablation_weak_external_border_shield` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `ok` | `FAIL` | `PASS` (external wall exposed) |
