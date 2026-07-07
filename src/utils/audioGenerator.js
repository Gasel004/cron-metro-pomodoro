let audioCtx = null
let alarmAudio = null
let currentAlarm = null
let onAlarmChange = null

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return null
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

function tone({ freq, duration, type = 'sine', volume = 0.25, attack = 0.01, release = 0.05, delay = 0 }) {
  const ctx = getCtx()
  if (!ctx) return
  const t0 = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  gain.gain.setValueAtTime(0, t0)
  gain.gain.linearRampToValueAtTime(volume, t0 + attack)
  gain.gain.linearRampToValueAtTime(0, t0 + duration)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t0)
  osc.stop(t0 + duration + release)
}

function preloadAlarm() {
  try {
    alarmAudio = new Audio('/sounds/alarma.mpeg')
    alarmAudio.load()
  } catch {
    alarmAudio = null
  }
}

function playAlarmFile(volume = 0.22) {
  if (!alarmAudio) return false
  try {
    const clone = alarmAudio.cloneNode()
    clone.volume = volume
    clone.play().catch(() => {})
    currentAlarm = clone
    onAlarmChange?.(true)
    clone.addEventListener('ended', () => {
      currentAlarm = null
      onAlarmChange?.(false)
    })
    return true
  } catch {
    return false
  }
}

function stopAlarmFile() {
  if (currentAlarm) {
    currentAlarm.pause()
    currentAlarm.currentTime = 0
    currentAlarm = null
    onAlarmChange?.(false)
  }
}

export const audioGenerator = {
  init() {
    getCtx()
    preloadAlarm()
  },

  beepStart() {
    tone({ freq: 880, duration: 0.12, type: 'square', volume: 0.18 })
    tone({ freq: 1320, duration: 0.18, type: 'square', volume: 0.18, delay: 0.12 })
  },

  beepEnd() {
    tone({ freq: 660, duration: 0.2, type: 'square', volume: 0.2 })
    tone({ freq: 880, duration: 0.2, type: 'square', volume: 0.2, delay: 0.2 })
    tone({ freq: 1100, duration: 0.35, type: 'square', volume: 0.22, delay: 0.4 })
  },

  click() {
    tone({ freq: 1200, duration: 0.04, type: 'square', volume: 0.08 })
  },

  tick() {
    tone({ freq: 1500, duration: 0.03, type: 'square', volume: 0.05 })
  },

  alarm() {
    if (playAlarmFile(0.22)) return
    for (let i = 0; i < 4; i++) {
      tone({ freq: 1200, duration: 0.18, type: 'sawtooth', volume: 0.22, delay: i * 0.3 })
    }
  },

  success() {
    const notes = [523, 659, 784, 1047]
    notes.forEach((f, i) => {
      tone({ freq: f, duration: 0.18, type: 'square', volume: 0.2, delay: i * 0.12 })
    })
  },

  stopAlarm() {
    stopAlarmFile()
  },

  onAlarmChange(cb) {
    onAlarmChange = cb
  }
}
