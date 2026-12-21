# Architecture and Conventions

Where things go. Read this before adding a file. One obvious home per concept,
so the code and the tests never drift apart.

## The two trees

```
code/   the library. No test harness, no assertions.
test/   everything test-related. Imports code/, never the reverse.
```

`code/` never imports `test/`. Any potentially reusable logic MUST live in
`code/`, even if one experiment uses it today and even if it has tuned
constants (parameterize them). The test is whether the function could have a
standalone name and docstring another file might call. An experiment keeps only
its own identity, its `run()` wiring, its thresholds, and its verdict.

## The path alias

Every import is absolute through `@/`, which points at the package root. No
relative imports across folders, no `.js` extensions, no `/index` suffix. A file
ends at the directory.

```ts
import { buildAgency } from '@/code/scenario/agency'
import { verdict } from '@/test/scaffold/verdict'
```

## The model in one page

Four kinds of thing.

```text
Agents         nodes at every level. The only place choice happens.
Ties           edges. Many parallel ones per pair, crossing levels.
Stocks         quantities. On a node, or on a tie.
Constraints    rules. Data, issued downward from parent to child.
```

An **agent is a holon**. It acts as a whole from outside while containing agents
inside, so one type spans person to government. A person is the case with no
children.

Three things that look like their own layer are patterns instead. An
**institution** is an agent whose state is derived from the agents it contains.
A **process** is a path that recurs. A **role** is a position that outlives its
occupant.

The stock split is load-bearing. **Node stocks** (money, time, authority) belong
to an agent and appear in a budget. **Tie stocks** (trust, reliance, strain)
belong to a directional pair and do not. Two bodies with matching budgets behave
differently because most of the operative state is on the ties.

## code/ taxonomy

| folder        | what lives here                                        |
|:--- |:--- |
| `tool/`       | primitives: `rng`, `identity`, `statistics`            |
| `agent/`      | `agent` (the holon), `world` (the flat store)          |
| `tie/`        | `tie`, the relational stocks                           |
| `rule/`       | `constraint`, the rulebook, what a rule permits        |
| `move/`       | `move`, the action space and each move's effect        |
| `incentive/`  | `payoff`, preference turning into a ranking            |
| `policy/`     | `policy`, leaf choice and composite folding            |
| `aggregate/`  | `aggregate`, deriving a composite from its members     |
| `resolve/`    | `resolve`, settling disagreement between levels        |
| `compress/`   | `tower`, surrogate fidelity and the commuting square   |
| `engine/`     | `tick`, the step and the run loop                      |
| `measure/`    | `outcome`, numbers read off a finished run             |
| `control/`    | `null`, the baselines a claim must beat                |
| `scenario/`   | world builders, one file per scenario                  |

Deciding where something goes: a number read off a state is a `measure/`. A
baseline is a `control/`. A way of choosing is a `policy/`. A way of scoring a
choice is an `incentive/`. A substrate-agnostic helper is a `tool/`.

## The world is flat

`World` holds `Map<Id, Agent>` and indexes, not nested objects. This is
deliberate. An agent has one parent and any number of cross-cutting
memberships, and nested objects would force a person who belongs to both an
agency and a union to exist twice and drift apart. One copy in a map, and the
tree is a view.

## The resolution switch

The point of the package.

```ts
resolution: 'expand' | 'surrogate'
```

`expand` recurses into members and costs the subtree. `surrogate` runs the
agent's own policy and costs one call. Both return the same shape. Whether they
agree is measured in `code/compress/tower`, never assumed.

## test/

```
test/
  run.ts          the runner: registry plus conformance
  catalog.ts      generates catalog.csv from the registry
  codes.csv       the arena codes
  registry.csv    the code to file map
  scaffold/       suite.ts (experiment, Category, Depth), verdict.ts
  suite/          conformance.ts, unit tests of the code/ primitives
  experiment/
    all.ts        the barrel, side-effect imports for registration
    <category>/   the experiments
```

An experiment file:

```ts
export default experiment({
  id: 'compression/surrogate-commuting-square',
  code: 'E-CMP-0001',
  title: 'one sentence, the headline',
  category: 'compression',
  depth: 'L3',
  paper: true,
  run() {
    return verdict({
      status: ok ? 'pass' : 'fail',
      claim: 'one plain sentence of what was shown',
      metrics: { measured },
      control: { baseline },
    })
  },
})
```

An L3 claim must carry a control or the runner downgrades it to partial. The
full standard is in `experimental-methodology.md`.

## Conventions

- **Full English words** in files and identifiers. Only `id` and `url` style
  acronyms.
- **kebab-case** for files and folders.
- **Object params** for any function with two or more arguments.
- **`form` is the discriminant** for every tagged union, never `type` or `kind`.
- **Hoist constant tables** to module scope.
- **No semicolons or em-dashes in prose**, in comments or docs. Short sentences.
- **These docs are self-contained.** Never reference a path outside this
  package.
