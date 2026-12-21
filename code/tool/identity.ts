// Identifiers. A plain string, so a world is readable in a dump and a run is
// reproducible without a counter. Ordering by id is the deterministic
// tie-break used everywhere a choice would otherwise be arbitrary.

export type Id = string

// Stable ordering, so any iteration over a set of agents is reproducible.
export function byId(left: { id: Id }, right: { id: Id }): number {
  return left.id < right.id ? -1 : left.id > right.id ? 1 : 0
}
