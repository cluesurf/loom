# Loom Workspace Rules

Loom (`@cluesurf/loom`) is dedicated strictly to a general formal model of societal systems, coordination mechanisms, institutional incentives, and the conditions under which collectives can pause, deliberate, and steer safely.

## Scope Boundary

- Keep Loom completely independent of physical spacetime substrates (`@cluesurf/vibe`) and single-agent problem-solving architectures (`@cluesurf/link`).
- Treat aggregate welfare, survival security, ecological viability, local adaptability, pause stability, and anti-capture resilience as formally orthogonal evaluation axes. Never collapse societal evaluation into a single scalar score.
- Do not hardcode political ideologies as ground truth. Every societal system is represented as a point in a discrete orthogonal design space and evaluated under identical deterministic stress environments and negative controls.

## Directory Rules

- Every top-level directory name must be a four-letter word from the repository vocabulary (`code`, `note`, `task`, `test`, `view`, `tmp`).
- Never introduce temporary project, phase, frontier, or work-package prefixes in filenames, modules, or symbols. Every name must stay permanent and timeless.

## Engineering Rules

- All simulations and verification suites must be strictly deterministic with zero calls to `Math.random()`.
- All base formal models and verifiers under `code/base/` use exact integer arithmetic (`number` safe integers or `bigint`) with zero floating-point rounding drift and zero silent clamp sentinels.
- Every verification suite must include paired negative-control ablation mutants that fail closed when an essential institutional mechanism is disabled.
- All Lean 4 proofs under `code/proof/` must compile with zero `sorry`, zero custom axioms, zero `Classical.choice`, zero `native_decide`, and zero linter warnings.
- Use `camelCase` for TypeScript identifiers, `kebab-case` for file names, `snake_case` for JSON data fields, and omit `.js` extensions and `/index` suffixes in TypeScript imports.
- Write prose in concise American English with zero em-dashes, zero semicolons in prose, and relative links only.
