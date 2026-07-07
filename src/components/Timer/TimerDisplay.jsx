import { formatTime } from '../../utils/timeFormat'
import { GlitchText } from '../effects/GlitchText'
import { ProgressRing } from './ProgressRing'

export function TimerDisplay({ remaining, progress, phase, isPulsing }) {
  return (
    <ProgressRing progress={progress} size={420} stroke={26}>
      <div
        style={{
          background: 'var(--color-white)',
          border: 'var(--border-thicker)',
          boxShadow: 'var(--shadow-stamp-lg)',
          padding: '1.5rem 2.5rem',
          transform: 'rotate(-2deg)',
          textAlign: 'center'
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 'clamp(4rem, 12vw, 8.5rem)',
            fontWeight: 900,
            color: 'var(--color-black)',
            lineHeight: 0.9,
            letterSpacing: '-0.04em',
            animation: isPulsing ? 'pulse-scale 1s var(--t-bounce) infinite' : 'none'
          }}
        >
          {formatTime(remaining)}
        </div>
        <div
          className="display"
          style={{
            fontSize: '1.1rem',
            marginTop: '0.4rem',
            color: 'var(--color-black)',
            background: 'var(--phase-color)',
            padding: '0.2rem 0.6rem',
            border: '4px solid var(--color-black)',
            display: 'inline-block',
            transform: 'rotate(1deg)'
          }}
        >
          {phase === 'work' ? '¡A TRABAJAR!' : phase === 'short-break' ? '¡DESCANSO!' : '¡GRAN DESCANSO!'}
        </div>
      </div>
    </ProgressRing>
  )
}
