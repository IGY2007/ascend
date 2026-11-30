import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'

interface PageHeaderProps {
  title: string
  subtitle?: string
  action?: ReactNode
  className?: string
  /** Muestra la flecha para volver (pantallas que no están en la barra de abajo). */
  back?: boolean
}

export function PageHeader({ title, subtitle, action, className, back }: PageHeaderProps) {
  const navigate = useNavigate()
  return (
    <header className={cn('mb-6 flex items-end justify-between gap-4', className)}>
      <div className="flex min-w-0 items-center gap-2">
        {back && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label={t.common.back}
            className="-ml-2 grid size-11 shrink-0 place-items-center self-start rounded-xl text-muted hover:text-fg"
          >
            <ChevronLeft className="size-6" />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1 text-[0.95rem] text-muted">{subtitle}</p>}
        </div>
      </div>
      {action}
    </header>
  )
}
