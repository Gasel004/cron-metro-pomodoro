import { useEffect, useRef, useState, useCallback } from 'react'
import {
  PHASES,
  DEFAULT_DURATIONS,
  POMODOROS_BEFORE_LONG_BREAK,
  getNextPhase,
  getPhaseDuration
} from '../utils/phases'

export const TIMER_STATUS = {
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSED: 'paused'
}

export function useTimer({ durations, onPhaseComplete, onWorkComplete }) {
  const [phase, setPhase] = useState(PHASES.WORK)
  const [status, setStatus] = useState(TIMER_STATUS.IDLE)
  const [remaining, setRemaining] = useState(() =>
    getPhaseDuration(PHASES.WORK, durations)
  )
  const [completedPomodoros, setCompletedPomodoros] = useState(0)
  const [pomodorosInCycle, setPomodorosInCycle] = useState(0)

  const endTimeRef = useRef(null)
  const rafRef = useRef(null)

  const totalForPhase = getPhaseDuration(phase, durations)
  const progress = 1 - remaining / totalForPhase

  const tick = useCallback(() => {
    if (endTimeRef.current === null) return
    const now = Date.now()
    const left = Math.max(
      0,
      Math.round((endTimeRef.current - now) / 1000)
    )
    setRemaining(left)
    if (left <= 0) {
      handlePhaseEnd()
      return
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const handlePhaseEnd = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null

    let nextCompletedPomodoros = completedPomodoros
    let nextPomodorosInCycle = pomodorosInCycle

    if (phase === PHASES.WORK) {
      nextCompletedPomodoros = completedPomodoros + 1
      nextPomodorosInCycle = pomodorosInCycle + 1
      setCompletedPomodoros(nextCompletedPomodoros)
      setPomodorosInCycle(nextPomodorosInCycle)
      onWorkComplete?.(nextCompletedPomodoros)
    }

    const nextPhase = getNextPhase(phase, nextCompletedPomodoros)
    if (nextPhase === PHASES.WORK && phase !== PHASES.WORK) {
      if (
        nextPomodorosInCycle > 0 &&
        nextPomodorosInCycle % POMODOROS_BEFORE_LONG_BREAK === 0
      ) {
        setPomodorosInCycle(0)
      }
    }

    setPhase(nextPhase)
    setStatus(TIMER_STATUS.IDLE)
    setRemaining(getPhaseDuration(nextPhase, durations))
    onPhaseComplete?.(phase, nextPhase)
  }, [
    phase,
    completedPomodoros,
    pomodorosInCycle,
    durations,
    onPhaseComplete,
    onWorkComplete
  ])

  const start = useCallback(() => {
    if (status === TIMER_STATUS.RUNNING) return
    endTimeRef.current = Date.now() + remaining * 1000
    setStatus(TIMER_STATUS.RUNNING)
    rafRef.current = requestAnimationFrame(tick)
  }, [status, remaining, tick])

  const pause = useCallback(() => {
    if (status !== TIMER_STATUS.RUNNING) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    setStatus(TIMER_STATUS.PAUSED)
  }, [status])

  const reset = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    setStatus(TIMER_STATUS.IDLE)
    setRemaining(getPhaseDuration(phase, durations))
  }, [phase, durations])

  const skip = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    handlePhaseEnd()
  }, [handlePhaseEnd])

  const switchPhase = useCallback(
    newPhase => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
      setPhase(newPhase)
      setStatus(TIMER_STATUS.IDLE)
      setRemaining(getPhaseDuration(newPhase, durations))
    },
    [durations]
  )

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    if (status === TIMER_STATUS.IDLE) {
      setRemaining(getPhaseDuration(phase, durations))
    }
  }, [durations, phase, status])

  return {
    phase,
    status,
    remaining,
    totalForPhase,
    progress,
    completedPomodoros,
    pomodorosInCycle,
    start,
    pause,
    reset,
    skip,
    switchPhase
  }
}

export { DEFAULT_DURATIONS }
