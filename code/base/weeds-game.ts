/**
 * Exact-Integer Multi-Agent Weeds-vs-Survey Dynamic Simulator.
 *
 * Strictly discrete, zero floating-point rounding, zero Math.random(), zero silent clamps.
 * Directly mirrors `Loom.PreemptionDilemma`, `Loom.SurvivalAndExternalities`, and
 * `Loom.OptionValueAndLockIn`.
 */

export type WeedsAction = 'pause' | 'hack'

export interface WeedsWorldParameters {
  readonly agentCount: number
  readonly firstMoverPrize: number
  readonly coordinatedMapValue: number
  readonly racePayoff: number
  readonly displacedPausePayoff: number
  readonly initialBuffers: readonly number[]
  readonly fixedCostPerRound: number
  readonly deliberationRounds: number
  readonly subsistenceFloorTotal: number
  readonly escrowBond: number
  readonly privateHackGain: number
  readonly externalityDamagePerHack: number
  readonly pigouvianFee: number
  readonly initialSubstrateStock: number
  readonly minimumViableStock: number
  readonly localBasinValue: number
  readonly globalOptimumValue: number
  readonly surveyCost: number
  readonly switchingCost: number
  readonly simulationRounds: number
}

export interface AgentRoundOutcome {
  readonly agentIdentifier: number
  readonly action: WeedsAction
  readonly pauseSolvent: boolean
  readonly payoff: number
  readonly endingBuffer: number
  readonly solvent: boolean
}

export interface WeedsRoundSnapshot {
  readonly roundIndex: number
  readonly hackerCount: number
  readonly pauserCount: number
  readonly insolventCount: number
  readonly substrateStock: number
  readonly substrateViable: boolean
  readonly lockedIntoLocalBasin: boolean
  readonly realizedTerrainValue: number
  readonly aggregatePayoff: number
  readonly agentOutcomes: readonly AgentRoundOutcome[]
}

export interface WeedsSimulationResult {
  readonly allPauseEquilibrium: boolean
  readonly allHackEquilibrium: boolean
  readonly hackStrictlyDominates: boolean
  readonly totalAggregatePayoff: number
  readonly finalSubstrateStock: number
  readonly substrateBreached: boolean
  readonly lockedIntoLocalBasin: boolean
  readonly bankruptAgentCount: number
  readonly realOptionValuePreserved: number
  readonly rounds: readonly WeedsRoundSnapshot[]
}

function assertSafeInteger(value: number, label: string): void {
  if (!Number.isSafeInteger(value)) {
    throw new Error(`OUT_OF_DOMAIN: ${label} must be a safe integer (received ${value})`)
  }
}

export function validateWeedsParameters(parameters: WeedsWorldParameters): void {
  assertSafeInteger(parameters.agentCount, 'agentCount')
  if (parameters.agentCount < 2) {
    throw new Error(`OUT_OF_DOMAIN: agentCount must be >= 2 (received ${parameters.agentCount})`)
  }
  if (parameters.initialBuffers.length !== parameters.agentCount) {
    throw new Error(
      `OUT_OF_DOMAIN: initialBuffers length (${parameters.initialBuffers.length}) must equal agentCount (${parameters.agentCount})`,
    )
  }
  for (let index = 0; index < parameters.initialBuffers.length; index += 1) {
    assertSafeInteger(parameters.initialBuffers[index]!, `initialBuffers[${index}]`)
  }
  assertSafeInteger(parameters.firstMoverPrize, 'firstMoverPrize')
  assertSafeInteger(parameters.coordinatedMapValue, 'coordinatedMapValue')
  assertSafeInteger(parameters.racePayoff, 'racePayoff')
  assertSafeInteger(parameters.displacedPausePayoff, 'displacedPausePayoff')
  assertSafeInteger(parameters.fixedCostPerRound, 'fixedCostPerRound')
  assertSafeInteger(parameters.deliberationRounds, 'deliberationRounds')
  assertSafeInteger(parameters.subsistenceFloorTotal, 'subsistenceFloorTotal')
  assertSafeInteger(parameters.escrowBond, 'escrowBond')
  assertSafeInteger(parameters.privateHackGain, 'privateHackGain')
  assertSafeInteger(parameters.externalityDamagePerHack, 'externalityDamagePerHack')
  assertSafeInteger(parameters.pigouvianFee, 'pigouvianFee')
  assertSafeInteger(parameters.initialSubstrateStock, 'initialSubstrateStock')
  assertSafeInteger(parameters.minimumViableStock, 'minimumViableStock')
  assertSafeInteger(parameters.localBasinValue, 'localBasinValue')
  assertSafeInteger(parameters.globalOptimumValue, 'globalOptimumValue')
  assertSafeInteger(parameters.surveyCost, 'surveyCost')
  assertSafeInteger(parameters.switchingCost, 'switchingCost')
  assertSafeInteger(parameters.simulationRounds, 'simulationRounds')
  if (parameters.simulationRounds < 1) {
    throw new Error('OUT_OF_DOMAIN: simulationRounds must be >= 1')
  }
}

/**
 * Exact integer focal payoff matching `Loom.PreemptionDilemma.weedsPayoff` and
 * `Loom.PauseMechanisms.governedPayoff`.
 */
export function computeWeedsFocalPayoff(
  parameters: WeedsWorldParameters,
  action: WeedsAction,
  otherHackers: number,
): number {
  if (action === 'pause') {
    return otherHackers === 0
      ? parameters.coordinatedMapValue
      : parameters.displacedPausePayoff
  }
  const basePayoff =
    otherHackers === 0 ? parameters.firstMoverPrize : parameters.racePayoff
  return basePayoff - parameters.escrowBond - parameters.pigouvianFee
}

/**
 * Scaled exact-integer externality net gain:
 * `n * privateHackGain - externalityDamagePerHack - n * pigouvianFee`.
 */
export function computeScaledExternalityNet(parameters: WeedsWorldParameters): number {
  return (
    parameters.agentCount * parameters.privateHackGain -
    parameters.externalityDamagePerHack -
    parameters.agentCount * parameters.pigouvianFee
  )
}

/**
 * Analytical closed-form equilibrium classifier (Method 1 for dual-method cross-check).
 */
export function analyzeWeedsEquilibriumClosedForm(parameters: WeedsWorldParameters): {
  readonly allPauseViableForAll: boolean
  readonly allPauseStrictEquilibrium: boolean
  readonly allHackStrictEquilibrium: boolean
  readonly hackStrictlyDominatesPause: boolean
  readonly externalityInternallyClosed: boolean
  readonly lockInTrapExists: boolean
  readonly positiveRealOptionValue: number
} {
  validateWeedsParameters(parameters)

  const requiredBuffer = parameters.deliberationRounds * parameters.fixedCostPerRound
  const allPauseViableForAll = parameters.initialBuffers.every(
    (buffer) => buffer + parameters.subsistenceFloorTotal >= requiredBuffer,
  )

  const pauseAgainstZeroHackers = computeWeedsFocalPayoff(parameters, 'pause', 0)
  const hackAgainstZeroHackers = computeWeedsFocalPayoff(parameters, 'hack', 0)
  const pauseAgainstRivals = computeWeedsFocalPayoff(
    parameters,
    'pause',
    parameters.agentCount - 1,
  )
  const hackAgainstRivals = computeWeedsFocalPayoff(
    parameters,
    'hack',
    parameters.agentCount - 1,
  )

  const allPauseStrictEquilibrium =
    allPauseViableForAll && pauseAgainstZeroHackers > hackAgainstZeroHackers
  const allHackStrictEquilibrium = hackAgainstRivals > pauseAgainstRivals
  const hackStrictlyDominatesPause =
    hackAgainstZeroHackers > pauseAgainstZeroHackers &&
    hackAgainstRivals > pauseAgainstRivals

  const externalityInternallyClosed = computeScaledExternalityNet(parameters) < 0
  const lockInTrapExists =
    parameters.switchingCost > parameters.globalOptimumValue - parameters.localBasinValue
  const positiveRealOptionValue =
    parameters.globalOptimumValue - parameters.surveyCost - parameters.localBasinValue

  return {
    allPauseViableForAll,
    allPauseStrictEquilibrium,
    allHackStrictEquilibrium,
    hackStrictlyDominatesPause,
    externalityInternallyClosed,
    lockInTrapExists,
    positiveRealOptionValue,
  }
}

/**
 * Dynamic multi-round best-response simulator (Method 2 for dual-method cross-check).
 * Agents start with full visibility of institutional rules and play their exact
 * deterministic best response given liquidity solvency and anticipated rival actions
 * (starting from the cooperative probe profile `otherHackers = 0`, iterating best
 * responses synchronously until a deterministic fixed point is reached each round).
 */
export function simulateWeedsWorld(parameters: WeedsWorldParameters): WeedsSimulationResult {
  validateWeedsParameters(parameters)

  const analysis = analyzeWeedsEquilibriumClosedForm(parameters)
  const buffers = [...parameters.initialBuffers]
  let substrateStock = parameters.initialSubstrateStock
  let substrateBreached = substrateStock < parameters.minimumViableStock
  let lockedIntoLocalBasin = false
  let totalAggregatePayoff = 0
  let realOptionValuePreserved = 0
  const rounds: WeedsRoundSnapshot[] = []
  const requiredDeliberationLiquidity =
    parameters.deliberationRounds * parameters.fixedCostPerRound

  for (let roundIndex = 0; roundIndex < parameters.simulationRounds; roundIndex += 1) {
    // Determine each agent's synchronous best-response profile via deterministic iteration
    // from cooperative probe (`all pause`) up to at most `agentCount + 2` steps.
    let currentActions: WeedsAction[] = new Array<WeedsAction>(parameters.agentCount).fill('pause')

    for (let iteration = 0; iteration < parameters.agentCount + 2; iteration += 1) {
      const totalHackers = currentActions.filter((action) => action === 'hack').length
      const nextActions: WeedsAction[] = new Array<WeedsAction>(parameters.agentCount)
      let changed = false

      for (let agentIdentifier = 0; agentIdentifier < parameters.agentCount; agentIdentifier += 1) {
        const buffer = buffers[agentIdentifier]!
        const pauseSolvent =
          buffer + parameters.subsistenceFloorTotal >= requiredDeliberationLiquidity
        const otherHackers =
          totalHackers - (currentActions[agentIdentifier] === 'hack' ? 1 : 0)

        let chosen: WeedsAction
        if (!pauseSolvent) {
          chosen = 'hack'
        } else {
          const pausePayoff = computeWeedsFocalPayoff(parameters, 'pause', otherHackers)
          const hackPayoff = computeWeedsFocalPayoff(parameters, 'hack', otherHackers)
          // Deterministic tie-break prefers pause only when strictly >= hack.
          chosen = hackPayoff > pausePayoff ? 'hack' : 'pause'
        }

        nextActions[agentIdentifier] = chosen
        if (chosen !== currentActions[agentIdentifier]) {
          changed = true
        }
      }

      currentActions = nextActions
      if (!changed) {
        break
      }
    }

    const hackerCount = currentActions.filter((action) => action === 'hack').length
    const pauserCount = parameters.agentCount - hackerCount

    // Terrain commitment: first round determines whether society locks into local basin
    // or pauses cleanly to survey the global optimum.
    if (roundIndex === 0) {
      if (hackerCount > 0) {
        lockedIntoLocalBasin = true
        realOptionValuePreserved = 0
      } else {
        lockedIntoLocalBasin = false
        realOptionValuePreserved = Math.max(
          0,
          parameters.globalOptimumValue - parameters.surveyCost - parameters.localBasinValue,
        )
      }
    }

    const realizedTerrainValue = lockedIntoLocalBasin
      ? parameters.localBasinValue
      : parameters.globalOptimumValue - parameters.surveyCost

    const damageThisRound = hackerCount * parameters.externalityDamagePerHack
    substrateStock = Math.max(0, substrateStock - damageThisRound)
    if (substrateStock < parameters.minimumViableStock) {
      substrateBreached = true
    }

    const agentOutcomes: AgentRoundOutcome[] = []
    let aggregatePayoff = 0
    let insolventCount = 0

    for (let agentIdentifier = 0; agentIdentifier < parameters.agentCount; agentIdentifier += 1) {
      const action = currentActions[agentIdentifier]!
      const otherHackers = hackerCount - (action === 'hack' ? 1 : 0)
      const pauseSolvent =
        buffers[agentIdentifier]! + parameters.subsistenceFloorTotal >=
        requiredDeliberationLiquidity
      const rawPayoff = computeWeedsFocalPayoff(parameters, action, otherHackers)
      const netPayoff = rawPayoff + (substrateBreached ? -parameters.externalityDamagePerHack : 0)
      const endingBuffer =
        buffers[agentIdentifier]! +
        parameters.subsistenceFloorTotal +
        netPayoff -
        parameters.fixedCostPerRound
      buffers[agentIdentifier] = endingBuffer
      const solvent = endingBuffer >= 0
      if (!solvent) {
        insolventCount += 1
      }
      aggregatePayoff += netPayoff
      agentOutcomes.push({
        agentIdentifier,
        action,
        pauseSolvent,
        payoff: netPayoff,
        endingBuffer,
        solvent,
      })
    }

    totalAggregatePayoff += aggregatePayoff
    rounds.push({
      roundIndex,
      hackerCount,
      pauserCount,
      insolventCount,
      substrateStock,
      substrateViable: !substrateBreached,
      lockedIntoLocalBasin,
      realizedTerrainValue,
      aggregatePayoff,
      agentOutcomes,
    })
  }

  const bankruptAgentCount = buffers.filter((buffer) => buffer < 0).length

  return {
    allPauseEquilibrium: analysis.allPauseStrictEquilibrium,
    allHackEquilibrium: analysis.allHackStrictEquilibrium,
    hackStrictlyDominates: analysis.hackStrictlyDominatesPause,
    totalAggregatePayoff,
    finalSubstrateStock: substrateStock,
    substrateBreached,
    lockedIntoLocalBasin,
    bankruptAgentCount,
    realOptionValuePreserved,
    rounds,
  }
}
