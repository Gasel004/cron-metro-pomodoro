import { useState, useEffect, useCallback } from 'react'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { Timer } from './components/Timer/Timer'
import { ParticleBackground } from './components/Particles/ParticleBackground'
import { GlitchText } from './components/effects/GlitchText'
import { useTimer } from './hooks/useTimer'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useAudio } from './hooks/useAudio'
import { PHASES, DEFAULT_DURATIONS, PHASE_LABELS } from './utils/phases'

function fireConfetti() {
  const colors = ['#ff1744', '#ffea00', '#2962ff', '#00e676', '#ff00ff', '#00e5ff']
  const end = Date.now() + 1000
  ;(function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 80,
      origin: { x: 0, y: 0.7 },
      colors,
      shapes: ['square'],
      scalar: 1.2
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 80,
      origin: { x: 1, y: 0.7 },
      colors,
      shapes: ['circle'],
      scalar: 1.2
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
}

export default function App() {
  const [durations, setDurations] = useLocalStorage('pomodoro-durations', {
    [PHASES.WORK]: DEFAULT_DURATIONS[PHASES.WORK],
    [PHASES.SHORT_BREAK]: DEFAULT_DURATIONS[PHASES.SHORT_BREAK],
    [PHASES.LONG_BREAK]: DEFAULT_DURATIONS[PHASES.LONG_BREAK]
  })

  const [prefs, setPrefs] = useLocalStorage('pomodoro-prefs', {
    soundEnabled: true,
    notificationsEnabled: false
  })

  const [stats, setStats] = useLocalStorage('pomodoro-stats', {
    completed: 0,
    lastResetDate: new Date().toDateString()
  })

  useEffect(() => {
    const today = new Date().toDateString()
    if (stats.lastResetDate !== today) {
      setStats({ completed: 0, lastResetDate: today })
    }
  }, [stats.lastResetDate, setStats])

  const audio = useAudio({ enabled: prefs.soundEnabled })
  const { isAlarmPlaying, stopAlarm } = audio

  const onPhaseComplete = useCallback(
    (oldPhase, newPhase) => {
      audio.play('beepEnd')
      audio.play('alarm')
      try {
        if (prefs.notificationsEnabled && 'Notification' in window) {
          if (Notification.permission === 'granted') {
            new Notification('POMODORO', {
              body:
                oldPhase === PHASES.WORK
                  ? `¡Tomá un descanso! (${PHASE_LABELS[newPhase]})`
                  : `¡Volvé al trabajo!`,
              icon: '/favicon.svg',
              tag: 'pomodoro-alert'
            })
          }
        }
      } catch (e) {
        /* ignore */
      }
    },
    [audio, prefs.notificationsEnabled]
  )

  const onWorkComplete = useCallback(
    total => {
      fireConfetti()
      audio.play('success')
      setStats(s => ({ ...s, completed: s.completed + 1 }))
    },
    [audio, setStats]
  )

  const timer = useTimer({
    durations,
    onPhaseComplete,
    onWorkComplete
  })

  useEffect(() => {
    if (prefs.notificationsEnabled && 'Notification' in window) {
      if (
        Notification.permission === 'default' ||
        Notification.permission === 'denied'
      ) {
        Notification.requestPermission().catch(() => {})
      }
    }
  }, [prefs.notificationsEnabled])

  useEffect(() => {
    if (timer.remaining > 0 && timer.remaining <= 3 && timer.status === 'running') {
      audio.play('tick')
    }
  }, [timer.remaining, timer.status, audio])

  return (
    <div data-phase={timer.phase} style={{ minHeight: '100vh', position: 'relative' }}>
      <ParticleBackground phase={timer.phase} />
      <div className="app">
        <header className="app__header">
          <motion.div
            initial={{ x: -100, rotate: -10, opacity: 0 }}
            animate={{ x: 0, rotate: -2, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 10 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
              fontWeight: 900,
              textTransform: 'uppercase',
              background: 'var(--color-black)',
              color: 'var(--color-white)',
              padding: '0.5rem 1rem',
              border: '6px solid var(--color-black)',
              boxShadow: 'var(--shadow-stamp-cyan)',
              transform: 'rotate(-2deg)'
            }}
          >
            <GlitchText active={timer.status === 'running'}>
              ⏱ POMODORO
            </GlitchText>
          </motion.div>
          <div
            className="mono"
            style={{
              fontSize: '1rem',
              background: 'var(--color-white)',
              border: '4px solid var(--color-black)',
              padding: '0.4rem 0.8rem',
              boxShadow: 'var(--shadow-stamp-sm)',
              transform: 'rotate(2deg)'
            }}
          >
            <span className="display" style={{ fontSize: '1rem' }}>
              ★
            </span>{' '}
            <span style={{ fontWeight: 700 }}>
              {stats.completed} POMODOROS HOY
            </span>
          </div>
        </header>

        <main className="app__main">
          <AnimatePresence mode="wait">
            <motion.div
              key={timer.phase}
              initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.5, rotate: 10, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 12 }}
              style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
            >
              <Timer
                timer={timer}
                settings={{ ...prefs, ...durations }}
                onSettingsChange={payload => {
                  if (payload[PHASES.WORK] !== undefined) {
                    setDurations(payload)
                  } else {
                    setPrefs(p => ({ ...p, ...payload }))
                  }
                }}
                onPhaseChange={() => {}}
              />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="app__footer">
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap'
            }}
          >
            <span className="flicker">█</span>
            <span>BRUTAL POMODORO v1.0</span>
            <span className="flicker">█</span>
            <span>·</span>
            <span>¡ROMPELA!</span>
            <span className="flicker">█</span>
          </div>
        </footer>
      </div>

      <AnimatePresence>
        {isAlarmPlaying && (
          <motion.div
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              display: 'grid',
              placeItems: 'center',
              background: 'rgba(0,0,0,0.6)',
              pointerEvents: isAlarmPlaying ? 'auto' : 'none'
            }}
          >
            <button
              className="btn"
              onClick={stopAlarm}
              style={{
                background: 'var(--color-work)',
                color: 'var(--color-white)',
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                padding: '1.5rem 3rem',
                border: 'var(--border-thickest)',
                boxShadow: 'var(--shadow-stamp-xl)',
                transform: 'rotate(-3deg)',
                minWidth: 320
              }}
            >
              🔇 SILENCIAR
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
