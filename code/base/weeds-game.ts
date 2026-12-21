/**
 * Exact-Integer Multi-Agent Weeds-vs-Survey Dynamic Simulator.
 *
 * Strictly discrete, zero Math.random(), explicit domain validation.
 * Directly mirrors `Loom.PreemptionDilemma`, `Loom.SurvivalAndExternalities`,
 * `Loom.OptionValueAndLockIn`, and `Loom.PauseMechanisms`.
 *
 * Note: `computeWeedsFocalPayoff` matches `Loom.PauseMechanisms.governedPayoff`
 * identically (escrow forfeiture only, while symmetric externality accounting stays
 * cleanly decoupled in `computeScaledExternalityNet`).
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
  readonly converged: boolean
  readonly substrateStock: number
  readonly substrateViable: boolean
  readonly lockedIntoLocalBasin: boolean
  readonly realizedTerrainValue: number
  readonly aggregatePayoff: number
  readonly agentOutcomes: readonly AgentRoundOutcome[]
}

export interface WeedsSimulationResult {
  /** Independent dynamic trace starting from cooperative `all-pause` fixed point. */
  readonly allPauseEquilibrium: boolean
  /** Independent dynamic trace starting from incumbent `all-hack` fixed point. */
  readonly allHackEquilibrium: boolean
  /** True when both `all-pause` and `all-hack` are fixed points (Stag Hunt coordination trap). */
  readonly stagHuntCoexistence: boolean
  /** True when `all-hack` holds from both initializations (strict dominance of `hack`). */
  readonly hackStrictlyDominates: boolean
  /** True when `all-pause` holds from both initializations (strict dominance of `pause`). */
  readonly pauseStrictlyDominates: boolean
  readonly totalAggregatePayoff: number
  readonly finalSubstrateStock: number
  readonly substrateBreached: boolean
  readonly lockedIntoLocalBasin: boolean
  readonly bankruptAgentCount: number
  readonly deterministicSurveyGainPreserved: number
  readonly rounds: readonly WeedsRoundSnapshot[]
}

function assertSafeInteger(value: number, label: string): void {
  if (!Number.isSafeInteger(value)) {
    throw new Error(`OUT_OF_DOMAIN: ${label} must be a safe integer (received ${value})`)
  }
}

function assertNonNegativeSafeInteger(value: number, label: string): void {
  assertSafeInteger(value, label)
  if (value < 0) {
    throw new Error(`OUT_OF_DOMAIN: ${label} must be >= 0 (received ${value})`)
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
  assertNonNegativeSafeInteger(parameters.fixedCostPerRound, 'fixedCostPerRound')
  assertNonNegativeSafeInteger(parameters.deliberationRounds, 'deliberationRounds')
  assertNonNegativeSafeInteger(parameters.subsistenceFloorTotal, 'subsistenceFloorTotal')
  assertNonNegativeSafeInteger(parameters.escrowBond, 'escrowBond')
  assertSafeInteger(parameters.privateHackGain, 'privateHackGain')
  assertNonNegativeSafeInteger(parameters.externalityDamagePerHack, 'externalityDamagePerHack')
  assertNonNegativeSafeInteger(parameters.pigouvianFee, 'pigouvianFee')
  assertNonNegativeSafeInteger(parameters.initialSubstrateStock, 'initialSubstrateStock')
  assertNonNegativeSafeInteger(parameters.minimumViableStock, 'minimumViableStock')
  assertSafeInteger(parameters.localBasinValue, 'localBasinValue')
  assertSafeInteger(parameters.globalOptimumValue, 'globalOptimumValue')
  assertNonNegativeSafeInteger(parameters.surveyCost, 'surveyCost')
  assertNonNegativeSafeInteger(parameters.switchingCost, 'switchingCost')
  assertSafeInteger(parameters.simulationRounds, 'simulationRounds')
  if (parameters.simulationRounds < 1) {
    throw new Error('OUT_OF_DOMAIN: simulationRounds must be >= 1')
  }
}

/**
 * Exact integer focal payoff matching `Loom.PreemptionDilemma.weedsPayoff` and
 * `Loom.PauseMechanisms.governedPayoff` identically (escrow bond forfeiture only).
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
  return basePayoff - parameters.escrowBond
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
 * Analytical closed-form equilibrium classifier (Method 1 for independent dual-method cross-check).
 */
export function analyzeWeedsEquilibriumClosedForm(parameters: WeedsWorldParameters): {
  readonly allPauseViableForAll: boolean
  readonly allPauseStrictEquilibrium: boolean
  readonly allHackStrictEquilibrium: boolean
  readonly stagHuntCoexistence: boolean
  readonly hackStrictlyDominatesPause: boolean
  readonly pauseStrictlyDominatesHack: boolean
  readonly externalityInternallyClosed: boolean
  readonly lockInTrapExists: boolean
  readonly deterministicSurveyGain: number
} {
  validateWeedsParameters(parameters)

  const requiredBuffer = parameters.deliberationRounds * parameters.fixedCostPerRound
  const allPauseViableForAll = parameters.initialBuffers.every(
    (buffer) => buffer + parameters.subsistenceFloorTotal >= requiredBuffer,
  )
  const allAgentsInsolvent = parameters.initialBuffers.every(
    (buffer) => buffer + parameters.subsistenceFloorTotal < requiredBuffer,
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
  const allHackStrictEquilibrium =
    allAgentsInsolvent || hackAgainstRivals > pauseAgainstRivals
  const stagHuntCoexistence = allPauseStrictEquilibrium && allHackStrictEquilibrium
  const hackStrictlyDominatesPause =
    allAgentsInsolvent ||
    (hackAgainstZeroHackers > pauseAgainstZeroHackers &&
      hackAgainstRivals > pauseAgainstRivals)
  const pauseStrictlyDominatesHack =
    allPauseViableForAll &&
    pauseAgainstZeroHackers > hackAgainstZeroHackers &&
    pauseAgainstRivals > hackAgainstRivals

  const externalityInternallyClosed = computeScaledExternalityNet(parameters) < 0
  const lockInTrapExists =
    parameters.switchingCost > parameters.globalOptimumValue - parameters.localBasinValue
  const deterministicSurveyGain =
    parameters.globalOptimumValue - parameters.surveyCost - parameters.localBasinValue

  return {
    allPauseViableForAll,
    allPauseStrictEquilibrium,
    allHackStrictEquilibrium,
    stagHuntCoexistence,
    hackStrictlyDominatesPause,
    pauseStrictlyDominatesHack,
    externalityInternallyClosed,
    lockInTrapExists,
    deterministicSurveyGain,
  }
}

/**
 * Runs deterministic best-response dynamics from a chosen initial action profile
 * (`'pause'` or `'hack'`) without calling `analyzeWeedsEquilibriumClosedForm`.
 */
function convergeBestResponse(
  parameters: WeedsWorldParameters,
  buffers: readonly number[],
  initialAction: WeedsAction,
): { readonly actions: WeedsAction[]; readonly converged: boolean } {
  const requiredDeliberationLiquidity =
    parameters.deliberationRounds * parameters.fixedCostPerRound
  let currentActions: WeedsAction[] = new Array<WeedsAction>(parameters.agentCount).fill(
    initialAction,
  )
  let converged = false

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
        // Strict-equilibrium best response: exact ties do NOT stabilize as strict equilibria
        // (matching `analyzeWeedsEquilibriumClosedForm` across all boundary points).
        if (currentActions[agentIdentifier] === 'pause') {
          chosen = pausePayoff > hackPayoff ? 'pause' : 'hack'
        } else {
          chosen = hackPayoff > pausePayoff ? 'hack' : 'pause'
        }
      }

      nextActions[agentIdentifier] = chosen
      if (chosen !== currentActions[agentIdentifier]) {
        changed = true
      }
    }

    currentActions = nextActions
    if (!changed) {
      converged = true
      break
    }
  }

  return { actions: currentActions, converged }
}

/**
 * Independent multi-round dynamic best-response simulator (Method 2 for dual-method cross-check).
 * Probes BOTH `all-pause` and `all-hack` starting states independently to detect
 * Stag-Hunt multiple equilibria without borrowing booleans from closed-form analysis.
 */
export function simulateWeedsWorld(parameters: WeedsWorldParameters): WeedsSimulationResult {
  validateWeedsParameters(parameters)

  // Independent probe from both initial profiles at round 0
  const pauseProbe = convergeBestResponse(parameters, parameters.initialBuffers, 'pause')
  const hackProbe = convergeBestResponse(parameters, parameters.initialBuffers, 'hack')

  const allPauseEquilibrium =
    pauseProbe.converged && pauseProbe.actions.every((action) => action === 'pause')
  const allHackEquilibrium =
    hackProbe.converged && hackProbe.actions.every((action) => action === 'hack')
  const stagHuntCoexistence = allPauseEquilibrium && allHackEquilibrium
  const hackStrictlyDominates =
    !allPauseEquilibrium &&
    allHackEquilibrium &&
    pauseProbe.actions.every((action) => action === 'hack')
  const pauseStrictlyDominates =
    allPauseEquilibrium &&
    !allHackEquilibrium &&
    hackProbe.actions.every((action) => action === 'pause')

  const buffers = [...parameters.initialBuffers]
  let substrateStock = parameters.initialSubstrateStock
  let substrateBreached = substrateStock < parameters.minimumViableStock
  let lockedIntoLocalBasin = false
  let totalAggregatePayoff = 0
  let deterministicSurveyGainPreserved = 0
  const rounds: WeedsRoundSnapshot[] = []
  const requiredDeliberationLiquidity =
    parameters.deliberationRounds * parameters.fixedCostPerRound
  // Distribute multi-round floor evenly per round so per-round accounting does not double-count.
  const floorPerRound = Math.floor(
    parameters.subsistenceFloorTotal / Math.max(1, parameters.deliberationRounds),
  )
  const lockInBarrierActive =
    parameters.switchingCost > parameters.globalOptimumValue - parameters.localBasinValue

  for (let roundIndex = 0; roundIndex < parameters.simulationRounds; roundIndex += 1) {
    const stepResult = convergeBestResponse(parameters, buffers, 'pause')
    const currentActions = stepResult.actions
    const hackerCount = currentActions.filter((action) => action === 'hack').length
    const pauserCount = parameters.agentCount - hackerCount

    // Terrain commitment: irreversible lock-in only occurs when switchingCost exceeds gain
    if (roundIndex === 0) {
      if (hackerCount > 0 && lockInBarrierActive) {
        lockedIntoLocalBasin = true
        deterministicSurveyGainPreserved = 0
      } else if (hackerCount === 0) {
        lockedIntoLocalBasin = false
        deterministicSurveyGainPreserved = Math.max(
          0,
          parameters.globalOptimumValue - parameters.surveyCost - parameters.localBasinValue,
        )
      } else {
        // Reversible regime (`switchingCost <= global - local`): no permanent lock-in
        lockedIntoLocalBasin = false
        deterministicSurveyGainPreserved = Math.max(
          0,
          parameters.globalOptimumValue - parameters.localBasinValue - parameters.switchingCost,
        )
      }
    }

    const realizedTerrainValue = lockedIntoLocalBasin
      ? parameters.localBasinValue
      : hackerCount === 0
        ? parameters.globalOptimumValue - parameters.surveyCost
        : parameters.globalOptimumValue - parameters.switchingCost

    const damageThisRound = hackerCount * parameters.externalityDamagePerHack
    substrateStock = Math.max(0, substrateStock - damageThisRound)
    if (substrateStock < parameters.minimumViableStock) {
      substrateBreached = true
    }

    // Pigouvian fee collected from hackers is rebated equally across agents (revenue-neutral dividend)
    const totalFeeCollected = hackerCount * parameters.pigouvianFee
    const feeDividendPerAgent = Math.floor(totalFeeCollected / parameters.agentCount)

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
      const netFeeTransfer =
        (action === 'hack' ? -parameters.pigouvianFee : 0) + feeDividendPerAgent
      const netPayoff =
        rawPayoff +
        netFeeTransfer +
        (substrateBreached ? -parameters.externalityDamagePerHack : 0)
      const endingBuffer =
        buffers[agentIdentifier]! + floorPerRound + netPayoff - parameters.fixedCostPerRound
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
      converged: stepResult.converged,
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
    allPauseEquilibrium,
    allHackEquilibrium,
    stagHuntCoexistence,
    hackStrictlyDominates,
    pauseStrictlyDominates,
    totalAggregatePayoff,
    finalSubstrateStock: substrateStock,
    substrateBreached,
    lockedIntoLocalBasin,
    bankruptAgentCount,
    deterministicSurveyGainPreserved,
    rounds,
  }
}
