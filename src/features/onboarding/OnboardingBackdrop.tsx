import { AnimatePresence, motion } from 'motion/react'

export type Scene = 'temple' | 'colosseum' | 'olympus'

/**
 * Fondo del cuestionario: escenas griegas fundidas con el fondo mientras contestás (templo,
 * coliseo, la subida al Olimpo). Son siluetas livianas en SVG; cuando estén las ilustraciones,
 * se reemplazan acá sin tocar el cuestionario.
 */
export function OnboardingBackdrop({ scene }: { scene: Scene }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to top, black 35%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to top, black 35%, transparent 100%)',
      }}
    >
      <AnimatePresence initial={false}>
        <motion.svg
          key={scene}
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 size-full"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <defs>
            <linearGradient id="ob-stone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--color-gold)" stopOpacity="0.30" />
              <stop offset="1" stopColor="var(--color-glow)" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient id="ob-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--color-glow)" stopOpacity="0.10" />
              <stop offset="1" stopColor="var(--color-glow)" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          {scene === 'temple' && <Temple />}
          {scene === 'colosseum' && <Colosseum />}
          {scene === 'olympus' && <Olympus />}
        </motion.svg>
      </AnimatePresence>
    </div>
  )
}

function Temple() {
  const cols = [0, 1, 2, 3, 4, 5]
  return (
    <g>
      <path d="M0,300 L0,250 Q80,215 160,235 T400,225 L400,300 Z" fill="url(#ob-far)" />
      <g transform="translate(110 120)">
        <path d="M-10,40 L90,0 L190,40 Z" fill="url(#ob-stone)" />
        <rect x="-14" y="40" width="208" height="12" fill="url(#ob-stone)" />
        {cols.map((i) => (
          <g key={i}>
            <rect x={4 + i * 33} y="56" width="16" height="104" fill="url(#ob-stone)" />
            <rect x={1 + i * 33} y="52" width="22" height="6" fill="url(#ob-stone)" />
          </g>
        ))}
        <rect x="-20" y="160" width="220" height="10" fill="url(#ob-stone)" />
        <rect x="-30" y="170" width="240" height="10" fill="url(#ob-stone)" />
      </g>
    </g>
  )
}

function Colosseum() {
  const arches = (y: number, n: number, w: number, h: number, x0: number) =>
    Array.from({ length: n }, (_, i) => {
      const x = x0 + i * w
      return (
        <path
          key={`${y}-${i}`}
          d={`M${x + 4},${y + h} L${x + 4},${y + h * 0.45} A${w / 2 - 4},${w / 2 - 4} 0 0 1 ${x + w - 4},${y + h * 0.45} L${x + w - 4},${y + h} Z`}
          fill="var(--color-bg)"
          opacity="0.75"
        />
      )
    })
  return (
    <g>
      <path d="M0,300 L0,255 Q120,230 200,240 T400,235 L400,300 Z" fill="url(#ob-far)" />
      <path d="M30,300 L30,130 Q200,95 370,130 L370,300 Z" fill="url(#ob-stone)" />
      {arches(150, 9, 37.7, 44, 31)}
      {arches(200, 9, 37.7, 44, 31)}
      {arches(250, 9, 37.7, 44, 31)}
      <path d="M30,130 Q200,95 370,130 L370,140 Q200,106 30,140 Z" fill="url(#ob-stone)" />
    </g>
  )
}

function Olympus() {
  return (
    <g>
      <path
        d="M0,300 L70,190 L120,230 L200,90 L280,220 L330,175 L400,260 L400,300 Z"
        fill="url(#ob-far)"
      />
      <path d="M60,300 L200,110 L340,300 Z" fill="url(#ob-stone)" />
      <g transform="translate(176 72)">
        <path d="M-4,14 L24,0 L52,14 Z" fill="url(#ob-stone)" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={2 + i * 12} y="16" width="6" height="22" fill="url(#ob-stone)" />
        ))}
        <rect x="-6" y="38" width="60" height="5" fill="url(#ob-stone)" />
      </g>
      {[
        [70, 150, 46],
        [330, 130, 52],
        [200, 175, 70],
      ].map(([x, y, r], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={r}
          ry={(r ?? 0) * 0.3}
          fill="var(--color-bg)"
          opacity="0.6"
        />
      ))}
    </g>
  )
}
