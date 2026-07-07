import { useCallback, useEffect, useState } from 'react'
import { audioGenerator } from '../utils/audioGenerator'

export function useAudio({ enabled }) {
  const [isAlarmPlaying, setIsAlarmPlaying] = useState(false)

  useEffect(() => {
    const init = () => audioGenerator.init()
    window.addEventListener('pointerdown', init, { once: true })
    window.addEventListener('keydown', init, { once: true })
    return () => {
      window.removeEventListener('pointerdown', init)
      window.removeEventListener('keydown', init)
    }
  }, [])

  useEffect(() => {
    audioGenerator.onAlarmChange(playing => {
      setIsAlarmPlaying(playing)
    })
  }, [])

  const play = useCallback(
    name => {
      if (!enabled) return
      const fn = audioGenerator[name]
      if (fn) fn()
    },
    [enabled]
  )

  const stopAlarm = useCallback(() => {
    audioGenerator.stopAlarm()
    setIsAlarmPlaying(false)
  }, [])

  return { play, stopAlarm, isAlarmPlaying }
}
