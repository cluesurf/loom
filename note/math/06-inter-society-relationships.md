# Cross-Society Ecology and Geopolitical Survival Thresholds

Why cannot a lone `Paused-Exploration Deliberative Commonwealth` simply survive peacefully if every surrounding society runs Spot Competitive Capitalism, Financialized Rentier Capitalism, or a State-Directed Developmental Hybrid?

This note documents the six formal cross-society transmission channels proved in `Loom.InterSocietyEcology` (Headline Theorems 32 to 35) and computed deterministically by `code/base/inter-society-ecology.ts`.

## 1. Six Cross-Border Transmission Channels

Even if a single society satisfies all four domestic Pause-and-Steer pillars internally (unconditional survival floor, protocol-locked escrow gate, Pigouvian externality closure, and sunset-bounded anti-capture governance), open contact with surrounding regimes that do not pause creates six simultaneous asymmetric drains:

1. **Mobile Capital, Talent, and Tax-Base Flight (`Theorem 32`):**
   Surrounding unpriced capitalist regimes offer higher short-run private returns to mobile capital and impatient frontier founders (`mobileCapitalPull` up to `97` vs `18` under Harberger partial commons plus escrow bonds). When mobile capital exits across open borders, any commonwealth whose survival floor relies on mobile income or capital taxes loses revenue until household pause solvency fails (`reserve + immobileRevenue < pauseDuration * subsistenceBurn`). The pause collapses internally without any outside military attack.

2. **Trade Dumping and Unpriced Import Undercutting (`Theorem 32`):**
   When the focal commonwealth prices pollution via Pigouvian fees (`focalFee > 0`) while surrounding societies leave externalities unpriced (`neighborFee = 0`), foreign goods arrive at lower sticker price (`baseCost < baseCost + focalFee`). Domestic producers lose market share to dirtier outside competitors.

3. **Frontier Standard-Setting and Network Lock-In:**
   While the commonwealth pauses for a survey window on an irreversible frontier technology (compute, biotech, finance rails, energy standards), faster-sprinting capitalist or developmental neighbors deploy immediately and lock in global technical standards and supply-chain chokepoints.

4. **Military Compounding and the Garrison-State Conversion Trap (`Theorem 33`):**
   External coercion scales with mobilizable industrial surplus, not average citizen well-being. If surrounding State-Directed Developmental or imperial powers compound raw military mobilization above the commonwealth's peaceful baseline defense, unilateral matching forces the commonwealth to divert funds out of its survival floor (`floorBudget - defenseDiversion < floorNeed`) and centralize executive command. It survives territorially only by converting internally into a garrison state.

5. **Foreign-Wealth Capture Bypass (`Theorem 33`):**
   Domestic Harberger wealth dispersion caps domestic oligarchs below the oversight bribery threshold (`domesticTopWealth <= boardCount * bribeThreshold`). However, surrounding Financialized Capitalist oligarchs and sovereign wealth funds face no such cap (`foreignWealth > boardCount * bribeThreshold`). Through open political finance, shell ownership, think tanks, and foreign media spend, outside elites can subvert domestic elections and dismantle pause rules from within.

6. **Global Physical Commons Impossibility for a Lone Society (`Theorem 35`):**
   Even if a single society builds perfect domestic shields (immobile land/spectrum revenue base, Border Carbon Adjustment Tariff, foreign-lobbying firewall, open interoperability standards, and asymmetric Swiss-style territorial defense), it still shares the atmosphere, oceans, and climate with its neighbors. Theorem 35 proves constructively that whenever `totalSocieties >= 2` and each unpriced neighbor emits above shared regeneration (`neighborEmission > sharedRegeneration`), a lone pausing society (`k = 1`) cannot stop global ecological overshoot alone.

## 2. Anti-Fatalism: Exact Conditions for Niche Survival and Coalition Tipping

Loom does not claim that peaceful or careful societies are universally doomed. History includes durable pockets such as Switzerland among European monarchies and Nordic welfare states inside global capitalism. `Theorem 34` proves the exact institutional shields separating collapse from survivable coexistence and coalition spread:

| Defense Layer | Channel Closed | Residual Limit When Lone (`k = 1 / 8`) |
| --- | --- | --- |
| Immobile land, spectrum, and extraction revenue base | Mobile capital and tax-base flight | Keeps survival floor solvent even if mobile capital leaves |
| Border Externality Adjustment Tariff (CBAM) | Trade dumping and price undercutting | Protects domestic producers, cannot stop foreign global emissions |
| Foreign beneficial-ownership and lobbying firewall | Foreign-wealth political subversion | Blocks dark-money capture without censoring domestic speech |
| Asymmetric territorial defense (citizen militia) | Coercive annexation and garrison-state trap | Raises conquest cost steeply without central dictatorship |
| Open-protocol interoperability mandate | Proprietary frontier standard lock-in | Mitigates software/data lock-in, still constrained on physical scale |
| Reciprocal Treaty Club (`k >= k*`) | Shared global physical commons and network mass | Full 6-channel `SURVIVES_STABLE` requires `k >= 6 / 8` vs Spot Capitalism |

## 3. Deterministic Verification Summary

Running `pnpm --dir /Users/lancepollard/base/crew/cluesurf/deck/loom verify --suite=inter-society-ecology` confirms:

- Lone unshielded `Paused-Exploration Deliberative Commonwealth` surrounded by `7` `Spot Competitive Capitalism` neighbors: `ERODES_TO_MARKET_CONVERGENCE` (`18 / 100`, `4+` channels breached).
- Lone unshielded `Paused-Exploration Deliberative Commonwealth` surrounded by `7` `State-Directed Developmental Hybrid` neighbors: `CONVERTS_TO_GARRISON_STATE`.
- Lone **fully shielded** `Paused-Exploration Deliberative Commonwealth` surrounded by `7` `Spot Competitive Capitalism` neighbors: `NICHE_SURVIVAL_UNDER_STRAIN` (all 5 domestic border channels hold; only the shared global physical commons remains breached).
- Reciprocal **Treaty Club** reaching critical mass (`k >= 6 / 8` with domestic shields): `SURVIVES_STABLE` (`100 / 100`, `6 / 6` channels holding).
- **Negative control:** `Spot Competitive Capitalism` surrounded by `7` `Paused-Exploration Deliberative Commonwealth` neighbors experiences `0` capital-flight pressure because its private return pull strictly exceeds its neighbors.
