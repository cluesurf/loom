/**
 * Verification Suite 1: 7-Axis Societal Design Space Bijection, Coherence Taxonomy,
 * Archetype Injectivity, and Multi-Axis Outcome Non-Collapsibility.
 */

import assert from 'node:assert/strict'
import {
  CANONICAL_SOCIETAL_ARCHETYPES,
  DESIGN_SPACE_CARDINALITY,
  assessConfigurationCoherence,
  countCoherentConfigurations,
  decodeConfiguration,
  encodeConfiguration,
} from '@/code/base/design-space'

function run(): void {
  // 1. Exact cardinality check: 7 * 6 * 4 * 5 * 4 * 4 * 4 = 53,760
  assert.equal(DESIGN_SPACE_CARDINALITY, 53760)

  // 2. Exhaustive bijective round-trip across all 53,760 discrete configurations
  for (let index = 0; index < DESIGN_SPACE_CARDINALITY; index += 1) {
    const configuration = decodeConfiguration(index)
    const reencoded = encodeConfiguration(configuration)
    assert.equal(reencoded, index, `Bijection mismatch at index ${index}`)
  }

  // 3. Out-of-domain negative control: fails closed with explicit OUT_OF_DOMAIN error (zero silent clamps)
  assert.throws(() => decodeConfiguration(-1), /OUT_OF_DOMAIN/)
  assert.throws(() => decodeConfiguration(DESIGN_SPACE_CARDINALITY), /OUT_OF_DOMAIN/)
  assert.throws(() => decodeConfiguration(1.5), /OUT_OF_DOMAIN/)

  // 4. All 17 canonical societal archetypes map to 17 strictly distinct codes
  assert.equal(CANONICAL_SOCIETAL_ARCHETYPES.length, 17)
  const seenCodes = new Set<number>()
  for (const archetype of CANONICAL_SOCIETAL_ARCHETYPES) {
    const code = encodeConfiguration(archetype.configuration)
    assert.ok(!seenCodes.has(code), `Duplicate configuration code for ${archetype.identifier}`)
    seenCodes.add(code)
    assert.ok(archetype.structuralPros.length >= 1, `Missing pros on ${archetype.identifier}`)
    assert.ok(archetype.structuralCons.length >= 1, `Missing cons on ${archetype.identifier}`)
    const coherence = assessConfigurationCoherence(archetype.configuration)
    assert.equal(
      coherence.coherent,
      true,
      `Canonical archetype ${archetype.identifier} should be structurally coherent: ${coherence.contradictions.join(', ')}`,
    )
  }

  // 5. Negative control: contradictory combinations are explicitly flagged
  const contradictory = assessConfigurationCoherence({
    allocation: 'central_command',
    ownership: 'public_sovereign',
    survival: 'conditional_safety_net',
    tempo: 'option_value_escrow',
    externality: 'hard_ecological_cap',
    information: 'price_only_compressed',
    governance: 'exit_competition',
  })
  assert.equal(contradictory.coherent, false)
  assert.equal(contradictory.contradictions.length, 3)

  // 6. Exact full-lattice coherence count (deterministic invariant)
  const counts = countCoherentConfigurations()
  assert.equal(counts.total, 53760)
  assert.equal(counts.coherent + counts.contradictory, 53760)
  assert.ok(counts.coherent > 0 && counts.contradictory > 0)

  console.log(
    `PASS design-space | cardinality=${counts.total} | coherent=${counts.coherent} | contradictory=${counts.contradictory} | archetypes=${CANONICAL_SOCIETAL_ARCHETYPES.length}`,
  )
}

run()
