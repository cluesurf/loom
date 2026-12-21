# Societal Hard Walls and Capture Symmetry

Formal specification of `Loom.SocietalHardWalls` plus unformalized mechanism-design boundaries.

## 1. Discrete Information-Latency and Channel-Compression Wall

Inspired by Hayek's (1945) critique of dispersed tacit local knowledge, `Loom.hayek_information_latency_wall` formalizes two discrete threshold inequalities for centralized steering:

1. **Latency Barrier:** When local conditions shift every $\tau_{\text{shift}}$ steps and central deliberation takes $\tau_{\text{delib}} > \tau_{\text{shift}}$ steps, every central directive arrives at least $\tau_{\text{delib}} - \tau_{\text{shift}} \ge 1$ steps late.
2. **Lossless Channel-Compression Barrier:** When local states span $m$ discrete bits and upward administrative reports carry $k < m$ bits, pigeonhole counting ($2^k < 2^m$) precludes injective lossless recovery of full local state at the center (unless a coarse sufficient statistic happens to govern the specific decision).

## 2. Dual Capture Symmetry: Authority Bribery vs. Oligarchic Wealth Capture

Giving a single ruler or committee discretionary authority to pause society creates an immediate bribery target. Leaving wealth unconstrained inside markets creates a mirror target: concentrated winners acquire enough capital to buy politicians and regulators.

`Loom.dual_capture_symmetry_authority_and_wealth` proves both capture exposures and both dispersion closures inside one unified theorem:

- **Central Authority Capture:** Concentrating discretionary surplus $W_{\text{disc}}$ into $1$ gatekeeper with corruption cost $C_{\text{corrupt}} < W_{\text{disc}}$ yields strictly positive bribery profit $W_{\text{disc}} - C_{\text{corrupt}} > 0$.
- **Oligarchic Budget Feasibility:** Allowing private wealth concentration $W_{\text{top}} > k_{\text{reg}} \cdot C_{\text{corrupt}}$ gives a dominant faction strictly positive budget margin to buy a $k_{\text{reg}}$-member regulatory board.
- **Anti-Capture Dispersion Bound (Both Single-Actor Full-Board Branches Closed):** Shrinking discretionary windfalls ($W_{\text{disc}} = 0$) or dispersing authority across $k_{\text{jury}}$ audited jurors ($k_{\text{jury}} \cdot C_{\text{corrupt}} > W_{\text{disc}}$) makes central authority bribery strictly unprofitable (`< 0`), AND dispersing single-actor top private wealth below $k_{\text{reg}} \cdot C_{\text{corrupt}}$ makes unilateral oligarchic full-board capture strictly budget-infeasible (`< 0`).

> **Political-Economy Boundaries Beyond the Base Inequality.** Real-world regulatory capture also depends on policy rent flows $\Delta R_{\text{reg}}$ (Stigler 1971), pooled industry trade-association lobbying even when individual firms are moderate in size (Olson 1965), majority-vote vs. unanimity-veto thresholds (capturing a majority takes $\lfloor k/2 \rfloor + 1$ officials, while blocking a unanimity rule takes only $1$), and the **residual oracle/classification surface** (even with protocol-locked escrows, whichever rotating jury classifies moves as "irreversible" or adjudicates covert off-ledger defection holds residual discretion that must stay open and auditable).

## 3. Open-Border External Preemption Wall

Even when a domestic commonwealth satisfies all internal pause pillars, an outside non-member rival unbound by domestic escrow captures positive preemption advantage whenever $R_{\text{ext}} - D_{\text{shield}} > V_{\text{peace}}$ (`Loom.open_border_external_preemption_wall`). Closing this external wall requires raising the defensive shield or linking reciprocal treaties so $D_{\text{shield}} \ge R_{\text{ext}} - V_{\text{peace}}$, noting that real border shields carry ongoing economic and defense maintenance costs.

## 4. Non-Unanimous Holon Surrogate Drift

Institutions are nested hierarchies (holons: individuals inside teams, firms inside industries, regions inside nations). `Loom.non_unanimous_holon_surrogate_drift` proves that whenever two members prefer distinct integer actions $a_1 \neq a_2$, any single scalar institutional surrogate action $s$ incurs strictly positive aggregate L1 discrepancy $\lvert s - a_1 \rvert + \lvert s - a_2 \rvert \ge 1$, whereas unanimity ($a_1 = a_2$) yields zero error.

## 5. Additional Classical Mechanism-Design Walls

Even after pausing cleanly, every collective still faces four classical boundaries documented across social choice and mechanism design:

- **Social-Choice Cycling and Agenda Control (Arrow 1951, Condorcet, McKelvey-Schofield):** Across $\ge 3$ competing societal priorities, no rank-order aggregation rule simultaneously satisfies unrestricted domain, weak Pareto, non-dictatorship, and independence of irrelevant alternatives, leaving collective choice exposed to Condorcet cycling or agenda-setter leverage.
- **Strategic Voting and Private-Value Misreporting (Gibbard-Satterthwaite 1973/1975, Hurwicz 1972, Myerson-Satterthwaite 1983):** Non-dictatorial voting rules over $\ge 3$ outcomes admit strategic manipulation (Gibbard-Satterthwaite), and bilateral exchange under private valuations cannot simultaneously achieve Bayesian incentive compatibility, individual rationality, budget balance, and ex-post efficiency (Myerson-Satterthwaite). Actors therefore retain private incentives to misreport subjective damages $E$, valuations, or whether a move is reversible unless backed by independent physical telemetry.
- **Limited-Liability and Bond-Collateral Wall:** Escrow bonds deter preemption only when actors can post liquid collateral covering the forfeiture bound ($w_0 \ge B_{\text{escrow}}$). Judgment-proof or cash-poor actors with $w_0 < B_{\text{escrow}}$ require mutual underwriting, liability insurance pools, or pre-clearance.
- **Fiscal and Real-Resource Funding Constraint:** Decoupled survival floors during pauses must be backed by real inventory reserves or ongoing essential production (`code/base/human-outcomes.ts` enforces an exact output-partition accounting identity), never unbacked monetary transfers.
