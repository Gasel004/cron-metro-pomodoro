import { TIMER_STATUS } from '../../hooks/useTimer'

export function TimerControls({ status, onStart, onPause, onReset, onSkip }) {
  const isRunning = status === TIMER_STATUS.RUNNING
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'center',
        marginTop: '2rem'
      }}
    >
      {!isRunning ? (
        <button
          className="btn btn--primary"
          onClick={onStart}
          style={{ minWidth: 180, fontSize: '1.5rem' }}
        >
          ▶ INICIAR
        </button>
      ) : (
        <button
          className="btn btn--primary"
          onClick={onPause}
          style={{ minWidth: 180, fontSize: '1.5rem' }}
        >
          ❚❚ PAUSAR
        </button>
      )}
      <button className="btn" onClick={onReset}>
        ↺ REINICIAR
      </button>
      <button className="btn btn--danger" onClick={onSkip}>
        ⏭ SALTAR
      </button>
    </div>
  )
}
