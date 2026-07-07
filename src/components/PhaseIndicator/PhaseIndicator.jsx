import { PHASES, POMODOROS_BEFORE_LONG_BREAK } from '../../utils/phases'

export function PhaseIndicator({ phase, pomodorosInCycle, completedToday }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
        background: 'var(--color-white)',
        border: 'var(--border-thick)',
        boxShadow: 'var(--shadow-stamp-sm)',
        padding: '0.6rem 1.2rem',
        transform: 'rotate(1deg)'
      }}
    >
      <div
        className="display"
        style={{
          fontSize: '0.9rem',
          background: 'var(--color-black)',
          color: 'var(--color-white)',
          padding: '0.3rem 0.6rem',
          border: '4px solid var(--color-black)'
        }}
      >
        CICLO
      </div>
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        {Array.from({ length: POMODOROS_BEFORE_LONG_BREAK }).map((_, i) => {
          const filled = i < pomodorosInCycle
          return (
            <div
              key={i}
              style={{
                width: 28,
                height: 28,
                border: '4px solid var(--color-black)',
                background: filled ? 'var(--phase-color)' : 'var(--color-white)',
                transform: filled ? 'rotate(-5deg)' : 'rotate(0deg)',
                boxShadow: filled ? '2px 2px 0 var(--color-black)' : 'none',
                transition: 'all 200ms var(--t-bounce)'
              }}
            />
          )
        })}
      </div>
      <div
        className="mono"
        style={{
          fontSize: '1rem',
          background: 'var(--color-acid-green)',
          padding: '0.2rem 0.5rem',
          border: '4px solid var(--color-black)',
          boxShadow: '2px 2px 0 var(--color-black)'
        }}
      >
        HOY: {completedToday}
      </div>
    </div>
  )
}
