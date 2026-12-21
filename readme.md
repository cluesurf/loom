<br/>
<br/>

<h3 align='center'>Loom Theory</h3>
<p align='center'>
  A general formal model of societal systems
</p>
<p align='center'>
  <b>A strictly discrete, 100% deterministic model of how societies coordinate, why competitive systems race blindly instead of pausing, why top-down control triggers bribery and blindness, and what institutional mechanisms support safe collective deliberation.</b>
</p>
<p align='center'>
  <a href='#the-idea-in-plain-terms'>How It Works</a> ·
  <a href='#five-stage-mental-ladder'>Mental Ladder</a> ·
  <a href='#why-societies-do-not-just-pause'>Why Pausing Fails</a> ·
  <a href='#the-complete-societal-design-space'>All Societal Models</a> ·
  <a href='#decentralized-topologies-vs-centralized-nodes'>Decentralized vs. States</a> ·
  <a href='#population-scale-and-neighboring-societies'>Scale and Neighbors</a> ·
  <a href='#models-that-support-coordinated-pausing'>Pause Mechanisms</a> ·
  <a href='#foundation-theorems'>Theorems</a> ·
  <a href='#empirical-evidence-and-real-world-trade-offs'>Evidence</a> ·
  <a href='#scope-and-hard-walls'>Hard Walls</a> ·
  <a href='#verification-and-reproduction'>Verify</a>
</p>

<br/>

## The Idea in Plain Terms

Look at how modern economies actually behave. In many high-stakes domains, competitive capitalism acts like a crowd hacking through thick weeds as fast as possible just to reach the other side first. Anyone watching from above can see it would be far better for everyone to pause, map the terrain, check for cliffs and dead ends, and carefully figure out where to go next.

Yet societies almost never do that. And whenever someone proposes fixing it by putting a central committee or leader in charge to make everyone stop and plan carefully, a different set of failures appears immediately: who gets to be in charge, who bribes them, how they suppress dissent to force compliance, and how they go blind when local reality moves faster than reports travel upward.

Meanwhile, decentralized market capitalism avoids having one single boss over daily trade, yet it brings its own structural failures: short-sighted preemption races, survival pressure on households and small firms, unpriced ecological damage, and wealth concentration large enough to bribe politicians and capture regulators anyway.

Loom Theory turns this entire puzzle into a formal mathematical and computational system without picking a political ideology up front. Instead of debating vague slogans, Loom models **every possible societal system** as an exact point in a seven-axis discrete institutional lattice (`53,760` total configurations, `45,000` structurally coherent), maps `17` major historical and theoretical societal archetypes onto exact coordinates, proves why both unthrottled markets and central command hit concrete failure walls, and tests every design on **seven separate orthogonal outcome axes**:

1. **Long-Run Welfare** (realized option value, substrate survival, low capture drag, adaptability)
2. **Pause Stability** (whether coordinated deliberation survives defection pressure)
3. **Ecological Viability** (whether shared physical substrates stay above irreversible collapse thresholds)
4. **Local Adaptability** (speed and signal fidelity when local conditions shift rapidly)
5. **Anti-Capture Resilience** (exact resistance against both central-official bribery and wealthy-oligarch lobbying)
6. **Survival Security** (whether cash-constrained households and firms survive a pause or shock without bankruptcy)
7. **Individual Autonomy** (freedom of speech, dissent, and reversible personal choice without top-down permission)

Every proof and simulation in `@cluesurf/loom` uses exact integers, zero randomness, zero floating-point rounding, and paired negative-control ablations so every claim can be audited and reproduced identically on any machine.

## Five-Stage Mental Ladder

You can build the complete picture of Loom Theory in five stages, climbing from a simple two-move race up to a full multi-axis comparison of every societal architecture.

1. **Preemption Races in the Weeds.** Start with agents facing unknown terrain where everyone can either `hack` blindly right now or `pause` to map the best route. Even when every single participant agrees that `all-pause` beats `all-hack`, any individual who pauses while a rival hacks loses the territory, market share, or standard. Blind speed strictly dominates patience.
2. **Survival Ratchets and Unpriced Damage.** Now add fixed living costs, rent, debt service, and shared ecological stocks. Even deeply patient actors cannot pause if their cash runs out before deliberation finishes. At the same time, each fast move gives its private gain to one actor while spreading its damage across everyone else, draining the shared commons below recovery.
3. **Who Is in Charge and Dual Capture.** Now try the obvious fix: put an authority in charge to stop the race. Concentrating discretionary power into one gatekeeper immediately creates a high-value bribery target. Yet leaving everything to unthrottled markets fails by mirror symmetry: winners concentrate private wealth until they can profitably buy politicians and regulators to waive safety rules.
4. **Coercion vs. Freedom and the Slow Center.** Now compare top-down developmental states (such as modern China) against liberal market democracies. Strong sovereign command can indeed freeze sectors and steer decades-long infrastructure or clean-energy buildouts faster than fragmented spot markets, yet it buys that coordination by restricting individual autonomy, compressing upward information reports, and concentrating leadership risk.
5. **Two-Speed Pause-and-Steer Protocols.** Finally, separate **irreversible shared-substrate moves** from **reversible local experiments**. Keep reversible local trade fast and decentralized so society never hits the slow-center knowledge wall. Gate only high-externality irreversible commitments using four coupled mechanisms: an unconditional survival floor, protocol-locked assurance escrows (removing single human bosses to bribe), full externality pricing, and automatic time-bounded sunsets paired with wealth dispersion.

## Why Societies Do Not Just Pause

Loom Theory isolates **seven exact structural mechanisms** that explain why societies do not simply pause and do things right, formalized in [`note/math/01-preemption-and-pause-mechanisms.md`](note/math/01-preemption-and-pause-mechanisms.md) and [`note/math/02-societal-hard-walls.md`](note/math/02-societal-hard-walls.md):

| Structural Trap | Exact Mechanism | Primary Proof / Module |
| --- | --- | --- |
| **1. First-Mover Preemption** | When first-mover capture beats coordinated surveying ($R_{\text{first}} > V_{\text{map}}$) and crowded racing beats pausing alone ($R_{\text{race}} > V_{\text{sucker}}$), `hack` strictly dominates `pause` for every individual despite $V_{\text{map}} > R_{\text{race}}$. | `Loom.PreemptionDilemma` |
| **2. Survival-Coupling Debt Ratchet** | Rent, debt service, and basic subsistence drain reserves every round. Whenever liquid buffer $w_0 < \tau \cdot C_{\text{fixed}}$, pausing hits bankruptcy before deliberation finishes regardless of how large the long-term payoff is. | `Loom.SurvivalAndExternalities` |
| **3. Unpriced Externality Drift** | A move giving private gain $g$ while imposing shared damage $E$ across $n$ actors yields positive private return whenever $n \cdot g > E$ even while destroying aggregate welfare ($g < E$), driving finite stocks below viability. | `Loom.SurvivalAndExternalities` |
| **4. Irreversible Path Lock-In** | Fast blind action commits society to a local basin $U_{\text{local}}$ with switching barrier $K_{\text{switch}} > U_{\text{global}} - U_{\text{local}}$. Once locked in, even discovering the better route later cannot justify switching. | `Loom.OptionValueAndLockIn` |
| **5. Dual Capture and Bribery** | Putting one central boss in charge enables direct authority bribery ($W_{\text{disc}} > C_{\text{corrupt}}$). Leaving wealth unthrottled enables oligarchic regulatory capture ($W_{\text{top}} > k_{\text{reg}} \cdot C_{\text{corrupt}}$). Both extremes get bought. | `Loom.SocietalHardWalls` |
| **6. Hayekian Latency and Compression** | Forcing every local choice through slow central deliberation ($\tau_{\text{delib}} > \tau_{\text{shift}}$) or narrow upward reports ($2^k < 2^m$) guarantees stale directives and blind central planning. | `Loom.SocietalHardWalls` |
| **7. Open-Border External Rivalry** | Even if one society solves all six traps domestically, an outside rival unbound by internal escrow gates re-introduces preemption whenever $R_{\text{ext}} - D_{\text{shield}} > V_{\text{peace}}$. | `Loom.SocietalHardWalls` |

## The Complete Societal Design Space

Rather than treating political labels as black boxes, Loom builds all possible societal systems from **seven orthogonal discrete axes** ([`code/base/design-space.ts`](code/base/design-space.ts), [`code/proof/Loom/DesignSpace.lean`](code/proof/Loom/DesignSpace.lean)):

$$\Sigma = (\mathcal{C}, \mathcal{O}, \mathcal{S}, \mathcal{T}, \mathcal{E}, \mathcal{I}, \mathcal{G}), \qquad \lvert \mathcal{L} \rvert = 7 \cdot 6 \cdot 4 \cdot 5 \cdot 4 \cdot 4 \cdot 4 = 53{,}760.$$

- **Allocation ($\mathcal{C}$, 7):** `decentralized_market`, `central_command`, `commons_covenant`, `gift_reciprocity`, `quadratic_deliberative`, `sortition_federation`, `protocol_escrow`.
- **Ownership ($\mathcal{O}$, 6):** `private_exclusive`, `common_stewardship`, `public_sovereign`, `cooperative_member`, `harberger_partial`, `usufruct_temporal`.
- **Survival Coupling ($\mathcal{S}$, 4):** `coupled_market_survival`, `conditional_safety_net`, `unconditional_subsistence_floor`, `mutual_aid_pool`.
- **Tempo and Commitment Gate ($\mathcal{T}$, 5):** `unthrottled_preemption`, `unilateral_delay_only`, `synchronized_deliberation_window`, `assurance_threshold_gate`, `option_value_escrow`.
- **Externality Accounting ($\mathcal{E}$, 4):** `unpriced_externalities`, `pigouvian_internalization`, `hard_ecological_cap`, `shared_stock_equity`.
- **Information Architecture ($\mathcal{I}$, 4):** `price_only_compressed`, `hierarchical_report`, `open_telemetry_audit`, `deliberative_exploration`.
- **Governance and Enforcement ($\mathcal{G}$, 4):** `exit_competition`, `coercive_monopoly`, `polycentric_graduated`, `constitutional_veto_sunset`.

Exhaustive enumeration partitions all `53,760` points into `45,000` structurally coherent designs and `8,760` contradictory combinations (such as central command without enforcement or hard ecological caps without monitoring).

### Mechanistic Evaluation of Seventeen Canonical Societal Archetypes

Every archetype below is evaluated through the exact same deterministic integer simulator (`code/base/societal-evaluator.ts`, live output from `pnpm demo:societies`) across seven stress environments: preemption race, standardized 3-round survival squeeze, commons depletion, irreversible lock-in, fast local shocks, dual bribery capture (Authority `A` and Regulatory `R`), and open-border rivalry.

| Societal Archetype | Code | Welf | Paus | Ecol | Adap | Anti | Surv | Auto | Capture (A/R) | Border | Pareto |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Spot Competitive Capitalism** | `0` | `22` | `10` | `5` | `95` | `16` | `67` | `78` | `YES/YES` | `OPEN` | dominated |
| **Financialized Rentier Capitalism** | `1` | `21` | `10` | `5` | `95` | `11` | `67` | `18` | `YES/YES` | `SHIELD` | dominated |
| **Regulated Welfare Capitalism** | `411` | `32` | `25` | `22` | `100` | `50` | `65` | `92` | `no/YES` | `OPEN` | dominated |
| **State-Directed Developmental Hybrid** | `3045` | `39` | `74` | `82` | `57` | `18` | `59` | `18` | `YES/YES` | `SHIELD` | dominated |
| **Cooperative Market Socialism** | `4602` | `35` | `25` | `22` | `100` | `66` | `100` | `100` | `no/no` | `OPEN` | **FRONTIER** |
| **Georgist and Harberger Partial-Commons Market** | `6043` | `91` | `96` | `94` | `86` | `77` | `100` | `94` | `no/no` | `OPEN` | **FRONTIER** |
| **Feudal Tributary Hierarchy** | `7749` | `5` | `25` | `5` | `8` | `5` | `67` | `5` | `YES/YES` | `SHIELD` | dominated |
| **Central Command Planning** | `10725` | `29` | `74` | `82` | `8` | `18` | `59` | `5` | `YES/YES` | `SHIELD` | dominated |
| **Cybernetic Open-Telemetry Planning** | `11051` | `73` | `96` | `100` | `8` | `69` | `100` | `70` | `no/no` | `OPEN` | dominated |
| **Steady-State Ecological Stewardship** | `17454` | `78` | `96` | `100` | `24` | `79` | `100` | `84` | `no/no` | `OPEN` | **FRONTIER** |
| **Ostrom Polycentric Commons** | `17770` | `46` | `62` | `100` | `24` | `75` | `88` | `74` | `no/no` | `OPEN` | dominated |
| **Guild and Craft Federation** | `20474` | `87` | `96` | `88` | `72` | `71` | `100` | `86` | `no/no` | `OPEN` | dominated |
| **Gift and Reciprocity Economy** | `30526` | `33` | `25` | `22` | `72` | `81` | `100` | `84` | `no/no` | `OPEN` | dominated |
| **Quadratic Plurality Hybrid** | `36702` | `88` | `96` | `94` | `72` | `79` | `100` | `86` | `no/no` | `OPEN` | dominated |
| **Sortition Deliberative Federation** | `40511` | `80` | `96` | `88` | `8` | `98` | `100` | `86` | `no/no` | `OPEN` | **FRONTIER** |
| **Assurance-Contract Escrow Commonwealth** | `50779` | `90` | `96` | `94` | `72` | `85` | `100` | `98` | `no/no` | `OPEN` | **FRONTIER** |
| **Paused-Exploration Deliberative Commonwealth** | `52127` | `91` | `96` | `94` | `72` | `90` | `100` | `88` | `no/no` | `OPEN` | **FRONTIER** |

Every major societal family shows sharp, unavoidable trade-offs:

- **Spot and Regulated Market Capitalism** achieve peak raw local adaptability (`95` to `100`) and high reversible autonomy (`78` to `92`), yet fail preemption stability (`10` to `25`), deplete unpriced ecological stocks, and leave regulatory boards vulnerable to oligarchic wealth capture (`RegCap = YES`).
- **State-Directed Developmental Hybrids and Central Command** achieve strong unilateral macro pause capacity (`74`), hard ecological cap enforcement (`82`), and strong external border shields (`SHIELD`), yet pay a steep cost in individual civic autonomy (`5` to `18`), upward reporting distortion, and concentrated central-authority capture (`AuthCap = YES`).
- **Six distinct models sit on the multi-objective Pareto frontier** (`Cooperative Market Socialism` peaks on local adaptability and autonomy `100/100`, `Sortition Deliberative Federation` peaks on anti-capture resilience `98`, `Steady-State Ecological Stewardship` peaks on ecological cap `100`, `Georgist/Harberger` and `Assurance-Contract Escrow` and `Paused-Exploration Commonwealth` balance high pause stability `96`, survival security `100`, and high autonomy `88` to `98` while trading raw local speed and external border unilateralism).

## Decentralized Topologies vs. Centralized Nodes

People often speak of decentralization as a single alternative to nation-states. In practice, at least six distinct distributed and federated topologies exist, each with sharp strengths and structural failure modes compared directly against centralized sovereign states ([`code/base/scale-and-neighbors.ts`](code/base/scale-and-neighbors.ts), [`note/math/03-decentralized-scale-and-neighbors.md`](note/math/03-decentralized-scale-and-neighbors.md)):

| Topology | Class | Crisis Trigger | Single-Node Blast Radius | Core Strengths | Core Failure Modes |
| --- | --- | --- | --- | --- | --- |
| **Direct Horizontal Assembly** | decentralized | `5` steps | `10%` | Zero intermediaries, equal face-to-face voice | Pairwise channels scale as $N(N - 1)/2$ and collapse past Dunbar attention limits |
| **Polycentric Ostrom Federation** | federated | `4` steps | `5%` | Matches nested physical resource basins, isolates local failures | Multi-tier ratification lags sudden continental crises |
| **Decentralized Price Market** | decentralized | `1` step | `15%` | Scales to hundreds of millions via $O(1)$ local price signals | Wealth silently re-centralizes into oligarchic hubs, cannot enforce pauses or defense alone |
| **Cryptographic Protocol Mesh** | decentralized | `2` steps | `25%` | Zero discretionary officials inside settlement logic | Oracle and physical-enforcement wall, Sybil attacks, stake plutocracy, crisis rigidity |
| **Federated Guild Cooperatives** | federated | `4` steps | `8%` | Dispersed productive ownership and solidarity buffers | Insider gatekeeping risk without open entry and sunsets |
| **Sortition Rotating Federation** | federated | `4` steps | `10%` | Rotating random assemblies remove career-politician bribery targets | Slow operational cadence, expert agenda-setting risk |
| **Centralized Sovereign State** | centralized | `1` step | `100%` | Fastest unified crisis mobilization, last-mile physical enforcement, legible treaty counterparty | `100%` leadership blast radius, severe Hayekian compression, single high-value bribery target |
| **Two-Speed Federated Commonwealth** | hybrid | `2` steps | `12%` | Local polycentric autonomy plus pre-agreed protocol emergency compacts | Highest design complexity and continuous tier-boundary audit overhead |

Two formal results explain why pure decentralization does not automatically beat sovereign states:

1. **Decentralized Capture Wall (`Loom.decentralized_sybil_and_plutocracy_capture_wall`):** Removing a central government leaves anonymous peer networks open to Sybil identity splitting ($S > M$) and stake-weighted networks open to whale takeover ($2 \cdot W_{\text{whale}} > W_{\text{total}}$), while software protocols still cannot physically stop kinetic or off-ledger defection without physical enforcement nodes.
2. **Blast-Radius vs. Mobilization Trade-Off (`Loom.multi_scale_blast_radius_vs_mobilization_tradeoff`):** Splitting $N = m \cdot s$ people into $m \ge 2$ autonomous federated nodes shrinks a catastrophic single-node leadership failure from $m \cdot s$ victims down to $s$, while a centralized sovereign hub activates in `1` step versus $k \ge 2$ multi-tier consensus steps during a sudden continental emergency.

## Population Scale and Neighboring Societies

Institutional designs do not scale linearly. Once population $N$ crosses human attention capacity $2 D + 1$, flat all-to-all coordination exceeds total human bandwidth (`Loom.scale_communication_wall_and_federated_escape`), forcing societies to adopt nested tiers, price signals, or centralized hubs. Live deterministic evaluation across five population scales (`pnpm demo:scale`):

| Topology | `50` | `500` | `50,000` | `5,000,000` | `500,000,000` |
| --- | --- | --- | --- | --- | --- |
| Direct Horizontal Assembly | `85` | `FAIL` | `FAIL` | `FAIL` | `FAIL` |
| Polycentric Ostrom Federation | `85` | `85` | `85` | `73` | `67` |
| Decentralized Price Market | `85` | `85` | `51` | `51` | `51` |
| Cryptographic Protocol and Escrow Mesh | `85` | `67` | `33` | `33` | `33` |
| Federated Guild and Cooperative Network | `85` | `85` | `85` | `73` | `FAIL` |
| Sortition and Rotating-Jury Federation | `85` | `85` | `85` | `73` | `67` |
| Centralized Sovereign Nation-State | `85` | `85` | `43` | `15` | `5` |
| Two-Speed Federated Commonwealth | `85` | `85` | `85` | `73` | `67` |

Societies also interact with neighboring societies whose rules differ (`Loom.inter_society_asymmetric_interaction_equilibrium`):

- **Unshielded Border Contact:** If a pausing society ($V_{\text{map}} = 100$) shares an unshielded border (`shield = 0`) with an aggressive racing neighbor (`raid = 35`, `spillover = 20`), cross-border extraction drags the pausing society down to `45` (strictly below defensive mobilization `70`) while giving the racing neighbor `+35` net gain. In the 8-society border ring (`4` pausing vs. `4` racing over `6` rounds), racing converts every unshielded pausing society (`final_pausing = 0/8`, `final_racing = 8/8`).
- **Reciprocal Border Adjustment and Treaty Clubs:** Pairing domestic pause protocols with a shared border adjustment and defensive shield (`shield = 55`, or `15` per treaty member on the ring) makes raiding unprofitable (`-20`) and restores full pause welfare (`100`). Across `6` rounds on the same 8-society ring, the reciprocal treaty club survives intact and pulls neighboring societies into mutual pause (`final_pausing = 8/8`, `final_racing = 0/8`).

## Models That Support Coordinated Pausing

Loom proves constructively (`Loom.PauseMechanisms`) that making coordinated pausing stable without turning into a bribable or paralyzed dictatorship requires **four coupled mechanisms** plus **dual-speed selectivity**:

1. **Decoupled Survival Floor:** Guarantee baseline subsistence through the deliberation window ($w_0 + F_{\text{floor}} \ge \tau \cdot C_{\text{fixed}}$) so cash-constrained households and small firms are never forced into myopic moves by solvency panic.
2. **Protocol-Locked Assurance and Escrow Gate:** Replace informal truces and single human gatekeepers with verifiable conditional commitment or risk bonds ($B_{\text{escrow}} > R_{\text{first}} - V_{\text{map}}$) that automatically forfeit on premature defection. Nobody has to pause unilaterally, and zero discretionary windfall sits in one official's hands to bribe.
3. **Selective Reversibility Split and Externality Closure:** Apply pause gates and full externality fees ($n \cdot f \ge (n - 1) \cdot E$) strictly to **irreversible or high-externality commitments**, while keeping reversible zero-externality local trade fast and decentralized so society avoids the Hayekian latency wall (`Loom.reversibility_split_preserves_local_speed`).
4. **Wealth Dispersion, Rotating Audits, and Automatic Sunsets:** Cap deliberation duration ($\tau \le \tau_{\max}$) so pauses cannot become permanent paralysis, disperse extreme wealth concentrations (via cooperative equity, commons dividends, or Harberger partial common ownership), and rotate independent audited oversight juries so bribery stays strictly unprofitable from both top-down and wealthy-lobbying directions.

Every single mechanism is load-bearing. Removing any one pillar causes a concrete failure caught by the paired negative-control ablation suite (`pnpm demo:pause-gate`):

| Protocol Variant | Pause Eq | Viable | Ext Closed | Sunset | OptVal | Auth Cap | Reg Cap | Border | Internal Gate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `full_four_pillar_protocol` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `ok` | `ok` | `PASS` |
| `ablation_drop_survival_floor` | `NO` | `NO` | `YES` | `YES` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_escrow_gate` | `NO` | `YES` | `YES` | `YES` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_externality_closure` | `YES` | `YES` | `NO` | `YES` | `60` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_drop_sunset_bound` | `NO` | `NO` | `YES` | `NO` | `0` | `ok` | `ok` | `ok` | `BLOCK` |
| `ablation_concentrate_central_gatekeeper` | `YES` | `YES` | `YES` | `YES` | `60` | `FAIL` | `ok` | `ok` | `BLOCK` |
| `ablation_concentrate_private_wealth` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `FAIL` | `ok` | `BLOCK` |
| `ablation_weak_external_border_shield` | `YES` | `YES` | `YES` | `YES` | `60` | `ok` | `ok` | `FAIL` | `PASS` (external wall exposed) |

## Foundation Theorems

Twenty-four headline theorems across seven modules in [`code/proof/Loom/`](code/proof/Loom/) are machine-checked end-to-end in Lean `4.35.0` with zero `sorry`, zero `Classical.choice`, zero `native_decide`, and zero custom axioms (strictly within `{propext, Quot.sound}`, verified by [`code/proof/Axioms.lean`](code/proof/Axioms.lean)):

| Module and Theorem | What It Proves |
| --- | --- |
| `Loom.design_space_exact_cardinality` | Constructive bijection between the 7-axis institutional lattice and `Fin 53760` (`7 * 6 * 4 * 5 * 4 * 4 * 4`). |
| `Loom.design_space_coordinate_injectivity` | Equal mixed-radix configuration codes force equality across all seven institutional axes. |
| `Loom.institutional_profile_axis_independence` | Two societies with identical unweighted total scores can hold strictly opposite adaptability, autonomy, pause stability, ecological viability, and anti-capture profiles. |
| `Loom.unthrottled_preemption_hack_strictly_dominates_pause` | In every preemption regime ($n \ge 2$), `hack` strictly dominates `pause` for every count of rival hackers. |
| `Loom.preemption_equilibrium_strictly_pareto_dominated` | `all-pause` strictly Pareto-dominates the unique `all-hack` equilibrium with exact aggregate welfare loss $n \cdot (V_{\text{map}} - R_{\text{race}}) > 0$. |
| `Loom.unilateral_virtuous_pauser_penalized` | A lone virtuous pauser suffers strict displacement loss $R_{\text{race}} - V_{\text{sucker}} > 0$ while any lone defector gains $R_{\text{first}} - V_{\text{map}} > 0$. |
| `Loom.survival_coupling_forces_hack_despite_long_horizon_preference` | Coupled survival with buffer $w_0 < \tau \cdot C_{\text{fixed}}$ renders pausing insolvent regardless of long-term value; a decoupled floor restores viability. |
| `Loom.unpriced_externality_private_gain_destroys_aggregate_welfare` | Whenever $n \cdot g > E > g$ with zero fee, hacking is privately profitable (`scaledPrivateNet > 0`) while net societal welfare drops ($g - E < 0$). |
| `Loom.cumulative_externality_breaches_viability_floor` | Positive net depletion drives any finite substrate stock below viability floor $V_{\min}$ within $S_0 + 1$ rounds; fee $n \cdot f \ge (n - 1) \cdot E$ closes private profit. |
| `Loom.premature_hack_lock_in_blocks_global_optimum` | Switching barrier $K_{\text{switch}} > U_{\text{global}} - U_{\text{local}}$ makes switching after lock-in strictly worse than staying trapped. |
| `Loom.coordinated_pause_positive_real_option_value` | Pausing before irreversible commitment strictly dominates both staying stuck and hacking-then-switching, preserving exact real option value $U_{\text{global}} - C_{\text{survey}} - U_{\text{local}}$. |
| `Loom.reversibility_split_preserves_local_speed` | Fully reversible zero-switching moves lose pure survey delay cost $C_{\text{survey}} > 0$ if gated, proving pause gates must stay selective. |
| `Loom.four_pillar_pause_protocol_makes_all_pause_strict_equilibrium` | Floor + escrow + externality closure + sunset jointly make `all-pause` viable, time-bounded, substrate-conserving, and a strict Nash equilibrium. |
| `Loom.ablation_without_escrow_restores_preemption_defection` | Removing the escrow bond (`B = 0`) immediately restores profitable unilateral defection from `all-pause`. |
| `Loom.ablation_without_survival_floor_breaks_viability` | Removing the survival floor (`F = 0`) breaks solvency viability for cash-constrained agents even when escrow remains active. |
| `Loom.ablation_without_externality_closure_or_sunset_fails` | Removing externality pricing restores harmful private profit, and exceeding sunset bounds breaks bounded responsiveness. |
| `Loom.hayek_information_latency_wall` | Central latency exceeding local shift intervals guarantees stale lag $\ge 1$, and $k < m$ upward report bits force $2^k < 2^m$ pigeonhole collisions. |
| `Loom.dual_capture_symmetry_authority_and_wealth` | Single-official discretion and concentrated private wealth both permit profitable bribery; zero-discretion triggers and dispersed audited juries make bribery strictly unprofitable. |
| `Loom.open_border_external_preemption_wall` | An external rival outside domestic escrow captures positive preemption advantage whenever $R_{\text{ext}} - D_{\text{shield}} > V_{\text{peace}}$ until the shield or treaty closes the gap. |
| `Loom.non_unanimous_holon_surrogate_drift` | Collapsing heterogeneous sub-agents ($a_1 \neq a_2$) into one institutional surrogate forces L1 trajectory discrepancy $\ge 1$, whereas unanimity yields zero error. |
| `Loom.scale_communication_wall_and_federated_escape` | Flat all-to-all coordination exceeds human attention capacity once $N > 2 D + 1$, whereas nested federated tiers bound per-person coordination load below $N - 1$. |
| `Loom.decentralized_sybil_and_plutocracy_capture_wall` | Anonymous peer networks fall to Sybil identity splitting and stake-weighted networks fall to whale majorities unless bounded by unique personhood and stake ceilings. |
| `Loom.inter_society_asymmetric_interaction_equilibrium` | An unshielded pausing society bordering an aggressive racing neighbor is forced into defensive mobilization, whereas a reciprocal border shield closes raid profit and restores mutual pause. |
| `Loom.multi_scale_blast_radius_vs_mobilization_tradeoff` | Partitioning $N = m \cdot s$ people into $m \ge 2$ federated nodes shrinks single-node failure blast radius from $m \cdot s$ to $s$, while central command activates faster than $k \ge 2$ federated tiers. |

## Empirical Evidence and Real-World Trade-Offs

Formal theorems tell us which structural pressures exist inside institutional rules. Real-world societies show those exact pressures operating in history and today. The comparative casebook in [`note/evidence/empirical-societal-casebook.md`](note/evidence/empirical-societal-casebook.md) maps eight documented real-world systems onto Loom's seven axes while keeping empirical evidence strictly separated from formal proofs:

- **China (State-Directed Developmental Hybrid):** Demonstrates real top-down capacity to coordinate multi-decade infrastructure (high-speed rail, grid-scale solar, wind, battery, and electric-vehicle deployment) and abrupt macro industrial pivots, paired with tight restrictions on political speech and civic autonomy, high total industrial coal emissions alongside rapid clean-tech buildout, and recurring upward local-reporting distortion.
- **United States (Spot and Financialized Market Hybrid):** Demonstrates rapid commercial experimentation and broad civic speech protections, paired with frontier preemption races, concentrated corporate lobbying and regulatory capture, high per-capita resource footprint, and coupled survival pressure from housing, healthcare, and debt obligations.
- **Nordic Social Democracies and Switzerland:** Demonstrate empirically that strong safety nets, low administrative corruption, high civic autonomy, and polycentric subsidiarity can coexist with dynamic local markets, while still remaining exposed to global capital mobility and cross-border competition.
- **Ostrom Polycentric Commons and Mondragon Cooperatives:** Document centuries-long ecological conservation without central coercion (Japanese forests, Spanish irrigation, Swiss alpine pastures) and large-scale worker-owned industrial resilience, alongside clear scale and global-market boundary limits.
- **Soviet Central Command:** Demonstrates that abolishing markets does not automatically protect the environment or produce wisdom: upward reporting censorship, Hayekian information collapse, severe ecological disasters, and authoritarian coercion compounded simultaneously.

## Scope and Hard Walls

Loom Theory records its own mathematical and modeling limits explicitly:

- **Verification and Classification Cost:** Selective two-speed pause gates depend on classifying which moves are irreversible or high-externality and detecting covert off-ledger defection. That monitoring infrastructure has real operational cost and is not free.
- **Open-Border Geopolitical Wall:** Domestic pause protocols cannot bind sovereign external rivals without credible international treaties or defensive shields (`Loom.open_border_external_preemption_wall`).
- **Value Pluralism and Preference Aggregation:** Even after everyone pauses cleanly to survey the map, distinct human groups still disagree over which outcome axis matters most (ecology vs. speed vs. autonomy vs. equality). No single scalar index resolves value pluralism.
- **Model vs. Empirical Bridge:** The Lean theorems and integer simulations prove exact properties of discrete institutional games. Real human societies layer culture, trust, history, and geography onto these structural incentives, so empirical casework remains permanently distinct from formal proof.
- **Holon Compression Boundary:** Nested institutional simulations under `code/agent/`, `code/compress/`, and `test/run.ts` preserve the commuting-square testbed for measuring when collapsing sub-agents into an institutional surrogate hides internal conflict (`Loom.non_unanimous_holon_surrogate_drift`).

## Interactive Explorer

Open [`view/societal-explorer.html`](view/societal-explorer.html) directly in a browser to compare all `17` societal archetypes across all `7` orthogonal axes, inspect every archetype's structural pros and cons, and toggle each of the four pause pillars, capture dispersion, and border shield interactively.

## Verification and Reproduction

Every formal claim in this repository is tied to `24` machine-checked Lean `4.35.0` headline theorems (plus `1` manifest theorem, `25` total checked with zero `sorry`, zero `Classical.choice`, and zero custom axioms), `6` deterministic exact-integer TypeScript verification suites, and `3` live societal simulation demos. Full ledger: [`note/master-closure-ledger.md`](note/master-closure-ledger.md).

```bash
# Machine-check all Lean 4.35.0 theorems and run the fail-closed axiom audit
pnpm check:lean

# Run TypeScript typecheck, MathJax hygiene gate, and all 6 fail-closed verification suites
pnpm check
pnpm check:math
pnpm verify

# Run the live 17-archetype comparison, 4-pillar ablation, and scale/neighbor demos
pnpm demo:societies
pnpm demo:pause-gate
pnpm demo:scale

# Run the nested holon commuting-square testbed
pnpm test:holon
```

## License

MIT. See [`LICENSE`](LICENSE).
