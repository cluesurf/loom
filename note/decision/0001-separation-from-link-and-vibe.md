# Decision 0001: Separation From Link and Vibe

## Status

Accepted (`2026-12-20`).

## Context

ClueSurf maintains three formally distinct research models:

- `@cluesurf/vibe`: discrete spacetime physics and experiential base dynamics.
- `@cluesurf/link`: general formal model of intelligence defined as resource-bounded problem-solving capability.
- `@cluesurf/loom`: general formal model of societal systems, institutional incentives, preemption dilemmas, coordinated pause mechanisms, and capture boundaries.

## Decision

Keep `@cluesurf/loom` strictly independent of both `@cluesurf/vibe` and `@cluesurf/link`:

1. Loom modules under `code/base/` and `code/proof/` never import physical cellular automata from Vibe or single-agent search engines from Link.
2. Multi-agent institutional coordination, preemption races, bribery/capture symmetry, survival coupling, and multi-axis societal trade-offs are proved directly over exact discrete integers and finite institutional lattices.
3. Cross-package bridges (for instance, modeling how bounded intelligent agents from Link behave inside institutional protocols from Loom) belong strictly in external bridge studies outside `code/base/` and `code/proof/`.
