import { useEffect, useState } from 'react'

export function GlitchText({ children, active = true, className = '', as: Tag = 'span' }) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setTick(t => t + 1), 5000)
    return () => clearInterval(id)
  }, [active])

  return (
    <Tag
      className={`glitch ${active ? 'glitch--active' : ''} ${className}`}
      data-text={children}
      data-tick={tick}
    >
      {children}
    </Tag>
  )
}
