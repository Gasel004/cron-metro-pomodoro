export const PHASES = {
  WORK: 'work',
  SHORT_BREAK: 'short-break',
  LONG_BREAK: 'long-break'
}

export const PHASE_LABELS = {
  [PHASES.WORK]: 'TRABAJO',
  [PHASES.SHORT_BREAK]: 'DESCANSO',
  [PHASES.LONG_BREAK]: 'DESCANSO LARGO'
}

export const PHASE_MOTIVATION = {
  [PHASES.WORK]: [
    '¡A TRABAJAR!',
    '¡CONCÉNTRATE!',
    '¡DALE QUE VAS!',
    '¡NO PARES!',
    '¡FOCO TOTAL!',
    '¡A POR ELLO!',
    '¡ROMPELA!'
  ],
  [PHASES.SHORT_BREAK]: [
    '¡DESCANSA!',
    '¡RESPIRA!',
    '¡RELÁJATE!',
    '¡PAUSA!',
    '¡TOMA AGUA!',
    '¡ESTIRA!'
  ],
  [PHASES.LONG_BREAK]: [
    '¡GRAN DESCANSO!',
    '¡LO LOGRASTE!',
    '¡MERECIDO!',
    '¡A RECARGAR!',
    '¡VAMOS CON TODO!'
  ]
}

export const DEFAULT_DURATIONS = {
  [PHASES.WORK]: 25 * 60,
  [PHASES.SHORT_BREAK]: 5 * 60,
  [PHASES.LONG_BREAK]: 15 * 60
}

export const POMODOROS_BEFORE_LONG_BREAK = 4

export function getNextPhase(currentPhase, completedPomodoros) {
  if (currentPhase === PHASES.WORK) {
    if ((completedPomodoros + 1) % POMODOROS_BEFORE_LONG_BREAK === 0) {
      return PHASES.LONG_BREAK
    }
    return PHASES.SHORT_BREAK
  }
  return PHASES.WORK
}

export function getPhaseDuration(phase, durations) {
  return durations[phase] ?? DEFAULT_DURATIONS[phase]
}
