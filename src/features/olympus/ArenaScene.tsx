import { useId } from 'react'
import type { ArenaId } from '@/domain/arenas'
import { cn } from '@/lib/utils'

/**
 * La escena de cada arena, dibujada con código (liviana y sin descargas). `fog`: nubes encima
 * (0 = despejada, 1 = tapada del todo) para las arenas que todavía no desbloqueaste.
 */
export function ArenaScene({
  id,
  fog = 0,
  className,
}: {
  id: ArenaId
  fog?: number
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const s = SCENES[id]
  return (
    <svg
      viewBox="0 0 360 160"
      preserveAspectRatio="xMidYMid slice"
      className={cn('block size-full', className)}
      aria-hidden
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.sky[0]} />
          <stop offset="1" stopColor={s.sky[1]} />
        </linearGradient>
        <filter id={`${uid}-blur`}>
          <feGaussianBlur stdDeviation={fog * 3} />
        </filter>
        <filter id={`${uid}-soft`}>
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <g filter={fog > 0 ? `url(#${uid}-blur)` : undefined}>
        <rect width="360" height="160" fill={`url(#${uid}-sky)`} />
        {s.draw()}
      </g>
      {fog > 0 && (
        <g opacity={fog} filter={`url(#${uid}-soft)`}>
          <rect width="360" height="160" fill="#f3f0fb" opacity={0.35 + fog * 0.4} />
          {CLOUDS.map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.45} fill="#ffffff" />
          ))}
        </g>
      )}
    </svg>
  )
}

const CLOUDS = [
  [40, 120, 70],
  [140, 135, 80],
  [260, 125, 85],
  [340, 100, 60],
  [90, 60, 55],
  [220, 55, 65],
  [320, 30, 50],
  [10, 25, 45],
] as const

const columns = (x0: number, y: number, n: number, gap: number, w: number, h: number, c: string) =>
  Array.from({ length: n }, (_, i) => (
    <rect key={i} x={x0 + i * gap} y={y} width={w} height={h} fill={c} />
  ))

const SCENES: Record<ArenaId, { sky: [string, string]; draw: () => React.ReactNode }> = {
  base: {
    sky: ['#fde2c4', '#f7b58b'],
    draw: () => (
      <>
        <circle cx="290" cy="55" r="22" fill="#fff4d6" />
        <path
          d="M0,120 L80,60 L140,100 L210,40 L290,105 L360,70 L360,160 L0,160 Z"
          fill="#9f7aea"
          opacity="0.55"
        />
        <rect y="125" width="360" height="35" fill="#8fbf6a" />
        <path d="M60,130 L85,95 L110,130 Z" fill="#e9c46a" />
        <path d="M120,132 L140,104 L160,132 Z" fill="#f4a261" />
        {[230, 270, 310].map((x) => (
          <g key={x}>
            <rect x={x - 2} y="112" width="4" height="18" fill="#6b4f2a" />
            <circle cx={x} cy="106" r="12" fill="#6a994e" />
          </g>
        ))}
      </>
    ),
  },
  athens: {
    sky: ['#bfe3ff', '#e9f4ff'],
    draw: () => (
      <>
        <rect y="128" width="360" height="32" fill="#f1dcae" />
        <path d="M70,58 L180,22 L290,58 Z" fill="#f8f4ea" />
        <rect x="66" y="58" width="228" height="10" fill="#efe7d5" />
        {columns(76, 70, 7, 32, 14, 56, '#fbf8f1')}
        <rect x="60" y="124" width="240" height="8" fill="#e5dcc8" />
      </>
    ),
  },
  olympia: {
    sky: ['#ffe8b8', '#ffd08a'],
    draw: () => (
      <>
        <path d="M0,95 Q180,70 360,95 L360,160 L0,160 Z" fill="#c9a27a" />
        <path d="M0,108 Q180,86 360,108 L360,160 L0,160 Z" fill="#b08463" />
        <ellipse cx="180" cy="135" rx="160" ry="22" fill="#d9a066" />
        <ellipse cx="180" cy="135" rx="120" ry="13" fill="#93b85a" />
        <ellipse
          cx="180"
          cy="135"
          rx="140"
          ry="17"
          fill="none"
          stroke="#fff3df"
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />
      </>
    ),
  },
  hypnos: {
    sky: ['#1b1740', '#3b2f6e'],
    draw: () => (
      <>
        {[
          [30, 20],
          [80, 40],
          [130, 15],
          [200, 35],
          [250, 18],
          [320, 45],
          [60, 70],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" />
        ))}
        <path d="M290,22 a20,20 0 1,0 18,30 a16,16 0 1,1 -18,-30 z" fill="#fde68a" />
        <rect y="128" width="360" height="32" fill="#2a2152" />
        <path d="M130,70 L180,52 L230,70 Z" fill="#cfc6f0" />
        {columns(138, 72, 4, 26, 10, 52, '#e4defa')}
        {[40, 70, 100, 260, 290, 320].map((x) => (
          <circle key={x} cx={x} cy={138} r="4" fill="#e85d75" />
        ))}
      </>
    ),
  },
  sparta: {
    sky: ['#ffb38a', '#e85d4a'],
    draw: () => (
      <>
        <rect y="122" width="360" height="38" fill="#a0522d" />
        {[60, 130, 200, 270].map((x) => (
          <g key={x}>
            <line x1={x + 20} y1="40" x2={x + 20} y2="122" stroke="#5a3a1a" strokeWidth="3" />
            <path d={`M${x + 15},40 L${x + 20},28 L${x + 25},40 Z`} fill="#d9d9d9" />
            <circle cx={x} cy="100" r="22" fill="#c8932f" stroke="#7a4f12" strokeWidth="3" />
            <path
              d={`M${x - 8},110 L${x},88 L${x + 8},110`}
              fill="none"
              stroke="#7a4f12"
              strokeWidth="3"
            />
          </g>
        ))}
      </>
    ),
  },
  forge: {
    sky: ['#2b0f0f', '#6b1d14'],
    draw: () => (
      <>
        <path d="M60,160 L160,40 L200,40 L300,160 Z" fill="#3a1d16" />
        <path d="M160,40 L200,40 L190,60 L172,60 Z" fill="#ff7a29" />
        <path d="M178,60 Q170,100 186,140" stroke="#ff9a3c" strokeWidth="5" fill="none" />
        <rect y="135" width="360" height="25" fill="#1f0d0a" />
        <path
          d="M250,128 L310,128 L300,116 L262,116 Z M270,128 L290,128 L292,140 L268,140 Z"
          fill="#555"
        />
        {[
          [100, 70],
          [130, 50],
          [230, 60],
          [260, 80],
          [200, 25],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2" fill="#ffc46b" />
        ))}
      </>
    ),
  },
  crete: {
    sky: ['#f6e7c8', '#e8cfa0'],
    draw: () => (
      <>
        <rect y="40" width="360" height="120" fill="#d2b48c" />
        {[
          'M20,150 L20,60 L120,60 L120,120 L60,120',
          'M160,150 L160,90 L240,90 L240,50 L340,50 L340,150',
          'M200,150 L200,120 L300,120 L300,80',
          'M60,90 L90,90',
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#8b6b45"
            strokeWidth="10"
            strokeLinecap="square"
          />
        ))}
        <path
          d="M40,150 Q40,100 80,100 T140,140 T220,105 T280,100"
          fill="none"
          stroke="#facc15"
          strokeWidth="2.5"
        />
      </>
    ),
  },
  poseidon: {
    sky: ['#8fd3ff', '#cdeeff'],
    draw: () => (
      <>
        <path
          d="M0,100 Q45,90 90,100 T180,100 T270,100 T360,100 L360,160 L0,160 Z"
          fill="#2b8cc4"
        />
        <path
          d="M0,118 Q45,108 90,118 T180,118 T270,118 T360,118 L360,160 L0,160 Z"
          fill="#1f6fa3"
        />
        <path d="M250,100 L250,55 L360,40 L360,100 Z" fill="#c9b79c" />
        <path d="M268,55 L300,40 L332,55 Z" fill="#fbf8f1" />
        {columns(272, 57, 4, 16, 6, 30, '#fbf8f1')}
        <path
          d="M60,90 L60,60 M50,62 L50,72 Q60,80 70,72 L70,62"
          stroke="#facc15"
          strokeWidth="3"
          fill="none"
        />
      </>
    ),
  },
  amazons: {
    sky: ['#ffcf8a', '#ff8f6b'],
    draw: () => (
      <>
        <circle cx="180" cy="70" r="26" fill="#ffe7a3" />
        <rect y="118" width="360" height="42" fill="#3f7d4f" />
        <path d="M120,118 L120,80 L240,80 L240,118 Z" fill="#8d6e4a" />
        {[120, 150, 180, 210].map((x) => (
          <rect key={x} x={x} y="72" width="18" height="10" fill="#8d6e4a" />
        ))}
        {[30, 70, 290, 330].map((x) => (
          <g key={x}>
            <path
              d={`M${x},120 Q${x - 4},90 ${x + 2},70`}
              stroke="#5b3a1e"
              strokeWidth="4"
              fill="none"
            />
            <path
              d={`M${x + 2},70 q-26,-6 -34,12 M${x + 2},70 q26,-6 34,12 M${x + 2},70 q-10,-20 -28,-22 M${x + 2},70 q10,-20 28,-22`}
              stroke="#2f6b3a"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        ))}
      </>
    ),
  },
  olympus: {
    sky: ['#6d28d9', '#c4b5fd'],
    draw: () => (
      <>
        <path d="M70,18 L58,46 L72,46 L62,72 L90,38 L76,38 L86,18 Z" fill="#facc15" />
        <path d="M110,160 L180,60 L250,160 Z" fill="#ede9fe" opacity="0.9" />
        <path d="M150,62 L180,48 L210,62 Z" fill="#facc15" />
        {columns(154, 64, 4, 14, 6, 22, '#fde68a')}
        <rect x="148" y="86" width="64" height="5" fill="#facc15" />
        {[
          [40, 130, 60],
          [180, 140, 90],
          [320, 128, 70],
          [110, 110, 40],
          [260, 108, 45],
        ].map(([x, y, r], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={r}
            ry={(r ?? 0) * 0.35}
            fill="#ffffff"
            opacity="0.95"
          />
        ))}
      </>
    ),
  },
}
