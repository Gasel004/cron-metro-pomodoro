export function ProgressRing({ progress, color = 'var(--phase-color)', size = 380, stroke = 22, children }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - progress)

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'grid',
        placeItems: 'center'
      }}
    >
      <svg
        width={size}
        height={size}
        style={{ transform: 'rotate(-90deg)', position: 'absolute', inset: 0 }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-black)"
          strokeWidth={stroke + 8}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-white)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="butt"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 250ms linear' }}
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i / 24) * 2 * Math.PI
          const x1 = size / 2 + Math.cos(angle) * (radius - stroke / 2 - 12)
          const y1 = size / 2 + Math.sin(angle) * (radius - stroke / 2 - 12)
          const x2 = size / 2 + Math.cos(angle) * (radius - stroke / 2 - 4)
          const y2 = size / 2 + Math.sin(angle) * (radius - stroke / 2 - 4)
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--color-black)"
              strokeWidth={3}
            />
          )
        })}
      </svg>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          placeItems: 'center',
          gap: '0.5rem'
        }}
      >
        {children}
      </div>
    </div>
  )
}
