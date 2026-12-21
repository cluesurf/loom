# Empirical Societal Casebook

Comparative real-world evidence mapping documented societal systems onto Loom Theory's 7-axis institutional lattice and 7 orthogonal outcome axes.

> **Epistemic Boundary.** The Lean `4.35.0` theorems and TypeScript simulations in this repository prove mathematical properties of formal institutional models. This casebook summarizes widely documented comparative empirical patterns from public institutional economics, governance, and energy-environment research (including World Bank, International Energy Agency, Our World in Data, V-Dem Institute, Transparency International, Elinor Ostrom's *Governing the Commons*, Friedrich Hayek, and Daron Acemoglu and James Robinson). Real-world societies are noisy, mixed hybrids and never match a pure theoretical archetype one-to-one.

## 1. Why Real-World Evidence Matters for the "Pause and Do It Right" Question

A purely abstract model can make pausing look easy, or make markets look frictionless. Real countries show the exact structural trade-offs proved in `Loom.SocietalHardWalls` playing out in physical infrastructure, ecological footprint, corruption patterns, and daily human freedom.

## 2. Eight Comparative Societal Cases

### Case A: China (State-Directed Developmental Hybrid)

- **Closest Loom Archetype:** `state-directed-developmental-hybrid` (Code `3045`), combining competitive market production inside top-down sovereign industrial directives, state-owned strategic infrastructure, hierarchical reporting, and single-party coercive enforcement.
- **Documented Strengths (Macro Pause and Long-Horizon Steering):**
  - Rapidly executes multi-decade physical coordination that fragmented veto-heavy democracies struggle to build: the world's largest high-speed rail network and the largest annual global additions of solar, wind, battery, and electric-vehicle manufacturing capacity (IEA renewable energy and transport reports).
  - Can impose abrupt macro pauses or industrial pivots (such as sudden sector-wide regulatory freezes, strict regional air-quality shutdowns, or industrial reallocation) without waiting for market consensus.
- **Documented Costs and Structural Failure Modes:**
  - **Civic Autonomy Trade-off:** Achieving top-down compliance relies on tight restrictions on political speech, independent unions, press, and civic organization (consistently low electoral and liberal democracy scores in V-Dem).
  - **Environmental Complexity (Nuance Required):** While leading global clean-tech deployment and achieving steep reductions in urban PM2.5 particulate pollution in major coastal cities after 2013, China also remains the world's largest total annual emitter of carbon dioxide due to its massive coal-backed industrial base (Our World in Data / Global Carbon Project). Top-down capacity can both accelerate green buildout and accelerate heavy industrial buildout depending on leadership priorities.
  - **Upward Information Distortion and Centralization Risk:** Local officials evaluated on GDP or compliance targets face recurring Goodhart incentives to over-report output, under-report local pollution or debt, or delay escalating bad news (matching `Loom.hayek_information_latency_wall` and `Loom.dual_capture_symmetry_authority_and_wealth`).

### Case B: United States (Spot and Financialized Market Democracy Hybrid)

- **Closest Loom Archetype:** Hybrid between `spot-competitive-capitalism` (Code `0`), `financialized-rentier-capitalism` (Code `1`), and `regulated-social-democracy` (Code `411`).
- **Documented Strengths:**
  - High decentralized commercial experimentation, deep venture capital mobilization, strong legal protections for speech and reversible personal autonomy, and rapid local price discovery.
- **Documented Costs and Structural Failure Modes:**
  - **Preemption Races:** Competitive frontier sectors (social media attention capture, financial leverage cycles, frontier AI deployment) exhibit classic Weeds-vs-Survey preemption dynamics where no firm can pause unilaterally without losing market share or capital access.
  - **Oligarchic Regulatory Capture:** Concentrated corporate and private wealth funds large lobbying, campaign-finance, and revolving-door influence over tax, zoning, healthcare, and environmental rules (matching the oligarchic branch of `Loom.dual_capture_symmetry_authority_and_wealth`).
  - **Coupled Survival Pressure:** Employer-tied healthcare, high housing costs, and household debt create tight solvency pressure that penalizes individuals and small firms who try to pause, retrain, or reject short-term extraction.
  - **High Per-Capita Ecological Footprint:** Weak carbon pricing and unpriced externalities leave US per-capita emissions and resource throughput among the highest of large economies (Our World in Data / World Bank).

### Case C: Nordic Social Democracies (Denmark, Norway, Sweden, Finland)

- **Closest Loom Archetype:** `regulated-social-democracy` (Code `411`) with partial sovereign-wealth commons (`Norway Government Pension Fund Global`).
- **Documented Strengths:**
  - Strong safety nets, universal healthcare/education, high social trust, low everyday administrative corruption (top decile on Transparency International Corruption Perceptions Index), strong civic freedoms (top tier V-Dem), and early adoption of carbon taxes and grid decarbonization.
  - Demonstrates empirically that decoupling basic survival from single-job loss does not destroy market adaptability or innovation.
- **Documented Costs and Structural Failure Modes:**
  - Still embedded inside global competitive markets without binding international pause escrows, so globally mobile capital and cross-border competition constrain unilateral pauses (matching `Loom.open_border_external_preemption_wall`).
  - High fiscal taxation and smaller, high-trust populations make direct transfer to larger heterogeneous federations non-trivial.

### Case D: Singapore (Developmental City-State Hybrid)

- **Closest Loom Archetype:** Compact high-telemetry variant of `state-directed-developmental-hybrid` + Georgist public land-lease capture.
- **Documented Strengths:**
  - Public land stewardship (Housing and Development Board long-term leases capturing land value for public housing), congestion pricing (Pigouvian externality internalization), long-horizon urban/water planning, and very low petty corruption backed by high civil-service pay and strict audits.
- **Documented Costs and Structural Failure Modes:**
  - Tight constraints on political opposition, press, and public assembly. City-state scale (a single metropolitan basin) avoids multi-province hierarchical reporting distortion.

### Case E: Switzerland (Polycentric Direct-Democracy Federation)

- **Closest Loom Archetype:** Partial bridge between `regulated-social-democracy` and `ostrom-polycentric-commons` / `constitutional_veto_sunset`.
- **Documented Strengths:**
  - Strong municipal and cantonal subsidiarity, binding citizen referendums, multi-party executive consensus (no single-winner president), and centuries-old alpine grazing commons documented by Elinor Ostrom.
  - High civic autonomy, low corruption, and strong long-horizon infrastructure maintenance (rail, flood control, alpine watersheds).
- **Documented Costs and Structural Failure Modes:**
  - Slow consensus timelines can delay urgent federal reforms. Global financial secrecy historically externalized regulatory costs onto other jurisdictions (an open-border arbitrage effect).

### Case F: Ostrom Polycentric Commons (Japanese Iriaichi Forests, Spanish Huerta Irrigation, Swiss Alpine Pastures)

- **Closest Loom Archetype:** `ostrom-polycentric-commons` (Code `17770`).
- **Documented Strengths:**
  - Elinor Ostrom documented commons institutions that preserved forests, fisheries, and irrigation systems without depletion for 300 to 1,000+ years using clear boundaries, local telemetry, graduated sanctions, low-cost conflict resolution, and nested governance. These cases refute the claim that only privatization or central state control can avoid the tragedy of the commons.
- **Documented Costs and Structural Failure Modes:**
  - Relies on high mutual visibility and bounded membership. Scaling directly to anonymous global supply chains or atmospheric carbon requires federated escrow and open telemetry layers.

### Case G: Mondragon Cooperative Corporation (Basque Country, Spain)

- **Closest Loom Archetype:** Micro-scale institutional realization of `cooperative-market-socialism` (Code `4602`).
- **Documented Strengths:**
  - Large industrial federation of worker-owned cooperatives with capped internal pay ratios, cross-cooperative solidarity reallocation during downturns (preventing mass layoffs), and democratic member governance.
- **Documented Costs and Structural Failure Modes:**
  - Competes inside wider global spot markets where non-cooperative rivals lack pay-ratio and job-preservation constraints. Overseas subsidiaries have struggled to extend full cooperative membership equally.

### Case H: Soviet Central Command Planning (Historical 1928 to 1991)

- **Closest Loom Archetype:** `central-command-planning` (Code `10725`).
- **Documented Strengths:**
  - Achieved rapid initial heavy industrialization and wartime mobilization by forcing capital accumulation and overriding market dispersion.
- **Documented Costs and Structural Failure Modes:**
  - Severe Hayekian information and pricing collapse as economic complexity grew (chronic shortages alongside useless surpluses, falsified upward production reports).
  - Severe ecological disasters (Aral Sea desiccation, industrial contamination, Chernobyl secrecy) demonstrating that removing markets does NOT automatically protect the environment when upward telemetry is censored and local accountability is crushed.
  - Severe authoritarian suppression of civic autonomy and political freedom.

## 3. Core Empirical Takeaway

Real-world evidence confirms the central formal result of Loom Theory:

1. **Coercive top-down control can pause or steer big physical systems faster than fragmented spot markets**, which is why developmental states can build rail and solar grids rapidly, **but it achieves that coordination by sacrificing civic autonomy and concentrating bribery and distortion risk at the top**, and when top priorities favor heavy extraction over conservation, citizens cannot stop ecological damage either.
2. **Unthrottled markets protect decentralized speed and local initiative**, **but they cannot pause on preemption races or price long-horizon externalities** because anyone who slows down loses to rivals and concentrated winners capture regulators.
3. **The real design challenge is separating *binding protection of shared irreversible boundaries* from *coercive control over people's daily lives*.** That requires protocol-locked escrow gates, decoupled survival floors, open public telemetry, wealth dispersion, and automatic sunsets, limiting *irreversible shared harm* rather than limiting speech, dissent, or reversible personal freedom.
