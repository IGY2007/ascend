import type { GuideId } from './guide-data'

/**
 * Emblema dorado del guía (laurel con el rayo de Zeus o la lanza de Atenea). Se usa en la llegada
 * del guía mientras no estén sus ilustraciones.
 */
export function GuideEmblem({ id, size = 180 }: { id: GuideId; size?: number }) {
  const leaves = Array.from({ length: 7 }, (_, i) => i)
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id="ge-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#d4a017" />
        </linearGradient>
        <radialGradient id="ge-glow">
          <stop offset="0" stopColor="#facc15" stopOpacity="0.45" />
          <stop offset="1" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="url(#ge-glow)" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(100 100) scale(${side} 1)`}>
          <path
            d="M-8,70 Q-70,40 -62,-40"
            fill="none"
            stroke="url(#ge-gold)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {leaves.map((i) => {
            const t = i / (leaves.length - 1)
            const x = -8 - 58 * Math.sin(t * 1.25) - 6
            const y = 66 - t * 108
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx="7"
                ry="15"
                fill="url(#ge-gold)"
                transform={`rotate(${-35 - t * 25} ${x} ${y})`}
              />
            )
          })}
        </g>
      ))}
      {id === 'zeus' ? (
        <path
          d="M108 40 L80 108 L100 108 L88 162 L124 88 L104 88 L118 40 Z"
          fill="url(#ge-gold)"
          stroke="#fff7cc"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : (
        <g>
          <rect x="97" y="62" width="6" height="104" rx="3" fill="url(#ge-gold)" />
          <path
            d="M100 30 L114 64 L100 58 L86 64 Z"
            fill="url(#ge-gold)"
            stroke="#fff7cc"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  )
}
