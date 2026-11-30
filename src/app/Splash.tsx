import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { LOGO_PATHS } from '@/components/brand/logo-paths'
import { t } from '@/i18n'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Splash de arranque en frío (~1,1 s). El primer cuadro coincide con la pantalla de inicio estática
 * de iOS (mismo fondo, logo de 72 pt centrado), así no hay salto. No bloquea: se saltea tocando,
 * y la app se monta debajo mientras tanto. Se muestra una sola vez por carga.
 */
export function Splash() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), reduced ? 250 : 1150)
    return () => window.clearTimeout(id)
  }, [reduced])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          role="presentation"
          aria-label={t.app.skipSplash}
          onPointerDown={() => setVisible(false)}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] bg-bg"
        >
          {/* Brillo detrás del logo: degradé radial que solo cambia de opacidad (un blur que se
              agranda es pesado en iPhone y hacía que la animación se trabara) */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--color-glow) 28%, transparent) 0, transparent 42%)',
            }}
          />
          <div className="absolute top-1/2 left-1/2 -mt-[36px] -ml-[36px] size-[72px]">
            <motion.div
              initial={{ y: 0 }}
              animate={reduced ? undefined : { y: -22 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="size-full will-change-transform"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-full overflow-visible"
                fill="none"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points={LOGO_PATHS.peak} className="stroke-fg" />
                <motion.g
                  initial={{ y: 0 }}
                  animate={reduced ? undefined : { y: [0, 3, -1.2, 0] }}
                  transition={{
                    duration: 0.75,
                    delay: 0.12,
                    times: [0, 0.3, 0.7, 1],
                    ease: 'easeInOut',
                  }}
                >
                  <polyline points={LOGO_PATHS.chevron} className="stroke-logo" />
                </motion.g>
              </svg>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
              className="absolute top-full left-1/2 mt-1 -translate-x-1/2 text-sm font-semibold tracking-[0.42em] whitespace-nowrap text-fg"
              style={{ marginLeft: '0.21em' }}
            >
              ASCEND
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
