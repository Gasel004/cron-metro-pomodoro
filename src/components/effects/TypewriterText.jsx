import { useEffect, useState } from 'react'

export function TypewriterText({ texts, typingSpeed = 70, pause = 1800, className = '' }) {
  const [textIndex, setTextIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!texts || texts.length === 0) return
    const current = texts[textIndex]
    let delay = isDeleting ? typingSpeed / 2 : typingSpeed

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, displayed.length + 1)
        setDisplayed(next)
        if (next === current) {
          setTimeout(() => setIsDeleting(true), pause)
        }
      } else {
        const next = current.slice(0, Math.max(0, displayed.length - 1))
        setDisplayed(next)
        if (next === '') {
          setIsDeleting(false)
          setTextIndex((textIndex + 1) % texts.length)
        }
      }
    }, delay)

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, textIndex, texts, typingSpeed, pause])

  return (
    <span className={className}>
      {displayed}
      <span className="blink" style={{ marginLeft: 4 }}>|</span>
    </span>
  )
}
