import { useState } from 'react'
import { PHASES, DEFAULT_DURATIONS } from '../../utils/phases'
import { secondsToMinutes, parseMinutesToSeconds } from '../../utils/timeFormat'

export function SettingsPanel({ settings, onChange, currentPhase }) {
  const [localSettings, setLocalSettings] = useState(settings)

  const handleChange = (phaseKey, value) => {
    const minutes = Math.max(1, Math.min(120, Number(value) || 1))
    setLocalSettings(prev => ({ ...prev, [phaseKey]: minutes }))
  }

  const handleApply = () => {
    onChange({
      [PHASES.WORK]: parseMinutesToSeconds(localSettings[PHASES.WORK]),
      [PHASES.SHORT_BREAK]: parseMinutesToSeconds(localSettings[PHASES.SHORT_BREAK]),
      [PHASES.LONG_BREAK]: parseMinutesToSeconds(localSettings[PHASES.LONG_BREAK])
    })
  }

  const handleReset = () => {
    setLocalSettings({
      [PHASES.WORK]: secondsToMinutes(DEFAULT_DURATIONS[PHASES.WORK]),
      [PHASES.SHORT_BREAK]: secondsToMinutes(DEFAULT_DURATIONS[PHASES.SHORT_BREAK]),
      [PHASES.LONG_BREAK]: secondsToMinutes(DEFAULT_DURATIONS[PHASES.LONG_BREAK])
    })
  }

  return (
    <div
      className="fade-in-up"
      style={{
        background: 'var(--color-white)',
        border: 'var(--border-thicker)',
        boxShadow: 'var(--shadow-stamp-lg)',
        padding: '1.5rem',
        width: 'min(100%, 520px)',
        transform: 'rotate(-1deg)',
        marginTop: '1.5rem'
      }}
    >
      <div
        className="display"
        style={{
          fontSize: '1.6rem',
          background: 'var(--color-black)',
          color: 'var(--color-white)',
          padding: '0.4rem 0.8rem',
          display: 'inline-block',
          border: '4px solid var(--color-black)',
          marginBottom: '1rem',
          transform: 'rotate(-1deg)'
        }}
      >
        ⚙ CONFIGURACIÓN
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <SettingRow
          label="TRABAJO"
          color="var(--color-work)"
          value={localSettings[PHASES.WORK]}
          onChange={v => handleChange(PHASES.WORK, v)}
        />
        <SettingRow
          label="DESCANSO CORTO"
          color="var(--color-short-break)"
          value={localSettings[PHASES.SHORT_BREAK]}
          onChange={v => handleChange(PHASES.SHORT_BREAK, v)}
        />
        <SettingRow
          label="DESCANSO LARGO"
          color="var(--color-long-break)"
          value={localSettings[PHASES.LONG_BREAK]}
          onChange={v => handleChange(PHASES.LONG_BREAK, v)}
        />

        <div
          style={{
            borderTop: '4px dashed var(--color-black)',
            paddingTop: '1rem',
            marginTop: '0.5rem'
          }}
        >
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              textTransform: 'uppercase',
              cursor: 'pointer'
            }}
          >
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={e => onChange({ ...settings, soundEnabled: e.target.checked })}
              style={{ width: 24, height: 24, accentColor: 'var(--color-work)' }}
            />
            SONIDO ACTIVADO
          </label>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              textTransform: 'uppercase',
              cursor: 'pointer',
              marginTop: '0.5rem'
            }}
          >
            <input
              type="checkbox"
              checked={settings.notificationsEnabled}
              onChange={e =>
                onChange({ ...settings, notificationsEnabled: e.target.checked })
              }
              style={{ width: 24, height: 24, accentColor: 'var(--color-work)' }}
            />
            NOTIFICACIONES
          </label>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.5rem' }}>
          <button className="btn btn--primary" onClick={handleApply}>
            APLICAR
          </button>
          <button className="btn" onClick={handleReset}>
            POR DEFECTO
          </button>
        </div>
      </div>
    </div>
  )
}

function SettingRow({ label, color, value, onChange }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gap: '0.6rem',
        alignItems: 'center'
      }}
    >
      <div
        className="display"
        style={{
          fontSize: '0.9rem',
          background: color,
          padding: '0.3rem 0.5rem',
          border: '4px solid var(--color-black)',
          minWidth: 90,
          textAlign: 'center'
        }}
      >
        {label}
      </div>
      <input
        type="range"
        min={1}
        max={60}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          accentColor: 'var(--color-black)',
          height: 8
        }}
      />
      <div
        className="mono"
        style={{
          fontSize: '1.1rem',
          background: 'var(--color-white)',
          padding: '0.2rem 0.5rem',
          border: '4px solid var(--color-black)',
          minWidth: 70,
          textAlign: 'center',
          boxShadow: '2px 2px 0 var(--color-black)'
        }}
      >
        {value} min
      </div>
    </div>
  )
}
