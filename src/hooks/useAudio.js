import { useCallback, useEffect } from 'react'
import { audioGenerator } from '../utils/audioGenerator'

export function useAudio({ enabled }) {
  useEffect(() => {
    const init = () => audioGenerator.init()
    window.addEventListener('pointerdown', init, { once: true })
    window.addEventListener('keydown', init, { once: true })
    return () => {
      window.removeEventListener('pointerdown', init)
      window.removeEventListener('keydown', init)
    }
  }, [])

  const play = useCallback(
    name => {
      if (!enabled) return
      const fn = audioGenerator[name]
      if (fn) fn()
    },
    [enabled]
  )

  return { play }
}
