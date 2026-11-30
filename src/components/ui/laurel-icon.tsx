import { cn } from '@/lib/utils'

/** Ramita de laurel (los "trofeos" de las ligas). Usa el color del texto. */
export function LaurelIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('size-4', className)} fill="currentColor" aria-hidden>
      <path
        d="M12 21c-3.6-1.2-6.5-4.6-6.9-9.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 21c3.6-1.2 6.5-4.6 6.9-9.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <ellipse cx="5.2" cy="9.6" rx="1.4" ry="2.6" transform="rotate(-18 5.2 9.6)" />
      <ellipse cx="6" cy="14.4" rx="1.4" ry="2.6" transform="rotate(-50 6 14.4)" />
      <ellipse cx="8.6" cy="18.2" rx="1.3" ry="2.4" transform="rotate(-72 8.6 18.2)" />
      <ellipse cx="18.8" cy="9.6" rx="1.4" ry="2.6" transform="rotate(18 18.8 9.6)" />
      <ellipse cx="18" cy="14.4" rx="1.4" ry="2.6" transform="rotate(50 18 14.4)" />
      <ellipse cx="15.4" cy="18.2" rx="1.3" ry="2.4" transform="rotate(72 15.4 18.2)" />
    </svg>
  )
}
