# Societal Hard Walls and Capture Symmetry

Formal specification of `Loom.SocietalHardWalls`.

Every societal model hits mathematical walls. A credible theory of societal systems must state its impossibility boundaries just as sharply as its positive mechanisms.

## 1. Hayekian Information-Latency and Channel-Compression Wall

If a rigid central planner attempts to pause and coordinate every local decision from the top down, two exact mathematical barriers trigger (`Loom.hayek_information_latency_wall`):

1. **Latency Barrier:** When local conditions shift every $\tau_{\text{shift}}$ steps and central deliberation takes $\tau_{\text{delib}} > \tau_{\text{shift}}$ steps, every central directive arrives at least $\tau_{\text{delib}} - \tau_{\text{shift}} \ge 1$ regimes behind reality.
2. **Channel-Compression Barrier:** When local reality spans $m$ discrete state bits and upward administrative reports carry only $k < m$ bits, pigeonhole counting ($2^k < 2^m$) guarantees distinct local states collapse onto identical reports, making accurate central correction mathematically impossible.

This proves why replacing unthrottled capitalism with total central command trades preemption races for bureaucratic blindness.

## 2. Dual Capture Symmetry: Authority Bribery vs. Oligarchic Regulatory Capture

Giving a committee or ruler discretionary authority to pause society immediately creates the bribery problem ("who is in charge, and who bribes them?"). Yet leaving everything inside unthrottled private markets does not eliminate bribery either: winners accumulate concentrated private wealth and buy the politicians and regulators who write or waive the rules.

`Loom.dual_capture_symmetry_authority_and_wealth` unifies both failure modes inside one exact integer inequality:

- **Central Authority Capture:** Concentrating discretionary surplus $W_{\text{disc}}$ into $1$ gatekeeper with corruption cost $C_{\text{corrupt}} < W_{\text{disc}}$ yields strictly positive bribery profit $W_{\text{disc}} - C_{\text{corrupt}} > 0$.
- **Oligarchic Regulatory Capture:** Allowing private wealth concentration $W_{\text{top}} > k_{\text{reg}} \cdot C_{\text{corrupt}}$ lets a dominant private faction profitably capture a $k_{\text{reg}}$-member regulatory or legislative committee.
- **Anti-Capture Dispersion Bound:** Bribery becomes strictly unprofitable (`< 0`) under two complementary levers: (a) protocol-locked non-discretionary triggers that shrink discretionary windfalls ($W_{\text{disc}} \to 0$), and (b) rotating independent audited juries plus wealth-concentration ceilings so $k_{\text{jury}} \cdot C_{\text{corrupt}} > W_{\text{top}}$ and $k_{\text{jury}} \cdot C_{\text{corrupt}} > W_{\text{disc}}$.

## 3. Open-Border External Preemption Wall

Even when a domestic commonwealth satisfies all four internal pause pillars and blocks both internal bribery channels, an outside non-member rival unbound by the domestic escrow bond re-introduces preemption whenever cross-border capture $R_{\text{ext}}$ exceeds the domestic defensive shield $D_{\text{shield}}$ plus peaceful return $V_{\text{peace}}$ (`Loom.open_border_external_preemption_wall`):

$$R_{\text{ext}} - D_{\text{shield}} > V_{\text{peace}}.$$

Closing this external boundary requires either a credible treaty linking escrow enforcement across borders or raising the defensive shield to $D_{\text{shield}} \ge R_{\text{ext}} - V_{\text{peace}}$. This explains why real-world sovereign states facing geopolitical rivals frequently revert from deliberate pauses back to high-speed mobilization.

## 4. Non-Unanimous Holon Surrogate Drift

Institutions are nested hierarchies (individuals inside firms, firms inside industries, industries inside states). `Loom.non_unanimous_holon_surrogate_drift` proves that whenever two members prefer distinct actions $a_1 \neq a_2$, any single scalar institutional surrogate action $s$ incurs strictly positive aggregate L1 trajectory discrepancy

$$\lvert s - a_1 \rvert + \lvert s - a_2 \rvert \ge 1.$$

Only when members are unanimous ($a_1 = a_2$) does compression achieve zero drift. This connects the societal framework directly to Loom's nested holon commuting-square engine (`code/compress/`): treating a nation or ministry as a single rational actor hides internal principal-agent conflict, local shirking, and hidden dissent.
