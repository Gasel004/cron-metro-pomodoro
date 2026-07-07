import { useState } from 'react'
import { TimerDisplay } from './TimerDisplay'
import { TimerControls } from './TimerControls'
import { SettingsPanel } from '../Settings/SettingsPanel'
import { PhaseIndicator } from '../PhaseIndicator/PhaseIndicator'
import { GlitchText } from '../effects/GlitchText'
import { TypewriterText } from '../effects/TypewriterText'
import { PHASE_MOTIVATION } from '../../utils/phases'

export function Timer({ timer, onSettingsChange, settings, onPhaseChange }) {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [isShaking, setIsShaking] = useState(false)

  const isPulsing = timer.status === 'running' && timer.remaining <= 3 && timer.remaining > 0

  const motivationalTexts = PHASE_MOTIVATION[timer.phase] || []

  const handlePhaseEnd = (oldPhase, newPhase) => {
    onPhaseChange?.(oldPhase, newPhase)
    setIsShaking(true)
    setTimeout(() => setIsShaking(false), 700)
  }

  return (
    <div
      className={isShaking ? 'shake' : ''}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '2rem 1rem',
        width: '100%'
      }}
    >
      <PhaseIndicator
        phase={timer.phase}
        pomodorosInCycle={timer.pomodorosInCycle}
        completedToday={timer.completedPomodoros}
      />

      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.4rem, 3.5vw, 2.4rem)',
          fontWeight: 900,
          textTransform: 'uppercase',
          padding: '0.4rem 1rem',
          background: 'var(--color-black)',
          color: 'var(--color-white)',
          border: '6px solid var(--color-black)',
          boxShadow: 'var(--shadow-stamp-cyan)',
          transform: 'rotate(-1deg)'
        }}
      >
        <TypewriterText texts={motivationalTexts} />
      </div>

      <TimerDisplay
        remaining={timer.remaining}
        progress={timer.progress}
        phase={timer.phase}
        isPulsing={isPulsing}
      />

      <TimerControls
        status={timer.status}
        onStart={timer.start}
        onPause={timer.pause}
        onReset={timer.reset}
        onSkip={timer.skip}
      />

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          className="btn btn--accent"
          onClick={() => setSettingsOpen(s => !s)}
        >
          ⚙ {settingsOpen ? 'CERRAR' : 'AJUSTES'}
        </button>
      </div>

      {settingsOpen && (
        <SettingsPanel
          settings={settings}
          onChange={onSettingsChange}
          currentPhase={timer.phase}
        />
      )}

      <div
        style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginTop: '1rem'
        }}
      >
        <PhaseButton
          active={timer.phase === 'work'}
          onClick={() => timer.switchPhase('work')}
          color="var(--color-work)"
        >
          TRABAJO
        </PhaseButton>
        <PhaseButton
          active={timer.phase === 'short-break'}
          onClick={() => timer.switchPhase('short-break')}
          color="var(--color-short-break)"
        >
          CORTO
        </PhaseButton>
        <PhaseButton
          active={timer.phase === 'long-break'}
          onClick={() => timer.switchPhase('long-break')}
          color="var(--color-long-break)"
        >
          LARGO
        </PhaseButton>
      </div>
    </div>
  )
}

function PhaseButton({ children, onClick, color, active }) {
  return (
    <button
      onClick={onClick}
      className="btn"
      style={{
        background: active ? color : 'var(--color-white)',
        fontSize: '1rem',
        padding: '0.6rem 1.2rem',
        transform: active ? 'translate(-2px, -2px)' : 'none',
        boxShadow: active ? '6px 6px 0 var(--color-black)' : 'var(--shadow-stamp-sm)'
      }}
    >
      {children}
    </button>
  )
}
