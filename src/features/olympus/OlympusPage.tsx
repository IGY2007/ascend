import { useState } from 'react'
import { PageHeader } from '@/components/ui/page-header'
import { useGameState } from '@/features/profile/hooks'
import { ARENAS, arenaIndex } from '@/domain/arenas'
import { cn } from '@/lib/utils'
import { t } from '@/i18n'
import { ArenaCard } from './ArenaCard'
import { ArenaList } from './ArenaList'
import { LeaguePreview } from './LeaguePreview'

const o = t.olympus
const TABS = ['path', 'league'] as const
type Tab = (typeof TABS)[number]
const KEY = 'ascend-olympus-tab'

/** El Olimpo: el camino por las 10 arenas (con sus campamentos) y la liga semanal. */
export function OlympusPage() {
  const game = useGameState()
  const [tab, setTab] = useState<Tab>(() => {
    try {
      return localStorage.getItem(KEY) === 'league' ? 'league' : 'path'
    } catch {
      return 'path'
    }
  })
  const pick = (v: Tab) => {
    setTab(v)
    localStorage.setItem(KEY, v)
  }
  const i = game ? arenaIndex(game.level.level) : 0

  return (
    <>
      <PageHeader
        title={o.title}
        subtitle={
          game ? `${o.arenaOf(i + 1, ARENAS.length)} · ${o.arenas[ARENAS[i]!.id]}` : undefined
        }
      />
      <div className="mb-4 grid grid-cols-2 gap-1 rounded-2xl bg-card p-1" role="tablist">
        {TABS.map((v) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={tab === v}
            onClick={() => pick(v)}
            className={cn(
              'h-11 rounded-xl text-sm font-semibold transition-colors',
              tab === v ? 'bg-accent text-accent-fg' : 'text-muted',
            )}
          >
            {o.tabs[v]}
          </button>
        ))}
      </div>
      {tab === 'path' ? (
        <>
          <ArenaCard />
          <h2 className="mt-6 px-1 text-lg font-bold">{o.roadTitle}</h2>
          <p className="mb-4 px-1 text-sm text-muted">{o.roadHint}</p>
          <ArenaList />
        </>
      ) : (
        <LeaguePreview />
      )}
    </>
  )
}
