import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { t } from '@/i18n'
import { Guide } from './Guide'
import { GuideEmblem } from './GuideEmblem'
import { GUIDE_INTRO_KEY, GUIDE_NAMES, useGuide } from './guide-data'

const gi = t.guide

/**
 * La llegada de tu guía, una sola vez al terminar el cuestionario: se oscurece el cielo, cae un
 * rayo y tu guía aterriza rebotando para presentarse.
 */
export function GuideIntro() {
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(GUIDE_INTRO_KEY) === 'pending'
    } catch {
      return false
    }
  })
  const reduced = useReducedMotion()
  const { id, illustrated } = useGuide()
  const [phase, setPhase] = useState<'sky' | 'bolt' | 'landed'>(reduced ? 'landed' : 'sky')

  useEffect(() => {
    if (!open || reduced) return
    const a = window.setTimeout(() => setPhase('bolt'), 500)
    const b = window.setTimeout(() => setPhase('landed'), 900)
    return () => {
      window.clearTimeout(a)
      window.clearTimeout(b)
    }
  }, [open, reduced])

  const close = () => {
    localStorage.setItem(GUIDE_INTRO_KEY, 'done')
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="guide-intro"
          role="dialog"
          aria-modal="true"
          aria-label={gi.title(GUIDE_NAMES[id])}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden px-6 pb-safe"
          style={{
            background:
              'radial-gradient(70% 45% at 50% 40%, color-mix(in oklab, var(--color-glow) 45%, transparent), transparent 70%), linear-gradient(to bottom, #0b0814, #160f2a)',
          }}
        >
          {/* El rayo y el destello */}
          <AnimatePresence>
            {phase === 'bolt' && (
              <>
                <motion.div
                  key="flash"
                  className="absolute inset-0 bg-white"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.85, 0] }}
                  transition={{ duration: 0.35, times: [0, 0.2, 1] }}
                />
                <motion.svg
                  key="bolt"
                  viewBox="0 0 60 200"
                  className="absolute top-0 left-1/2 h-[46%] -translate-x-1/2"
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: [0, 1, 1, 0], scaleY: 1 }}
                  transition={{ duration: 0.45 }}
                  style={{ transformOrigin: 'top' }}
                >
                  <path
                    d="M34 0 L14 92 L30 92 L18 200 L50 76 L32 76 L46 0 Z"
                    fill="#facc15"
                    stroke="#fff7cc"
                    strokeWidth="2"
                  />
                </motion.svg>
              </>
            )}
          </AnimatePresence>

          {/* Tu guía aterriza */}
          {phase === 'landed' && (
            <>
              <motion.div
                initial={reduced ? false : { y: -420, scale: 0.9 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 380, damping: 17 }}
                className="relative"
              >
                {illustrated ? (
                  <Guide pose="wave" mood="happy" size={190} />
                ) : (
                  <GuideEmblem id={id} size={190} />
                )}
              </motion.div>
              <motion.span
                aria-hidden
                initial={reduced ? false : { opacity: 0.8, scale: 0.4 }}
                animate={{ opacity: 0, scale: 2.2 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="-mt-6 h-6 w-40 rounded-[50%] bg-gold/40 blur-sm"
              />
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-4 w-full max-w-sm text-center"
              >
                <h2 className="text-[1.9rem] leading-tight font-bold text-white">
                  {gi.title(GUIDE_NAMES[id])}
                </h2>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-white/80">{gi.body[id]}</p>
                <Button size="lg" block className="mt-7" onClick={close}>
                  {gi.go}
                </Button>
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
