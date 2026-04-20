'use client'

import { useState, useMemo } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { SearchInput } from '@/components/ui/SearchInput'
import { ReadingProgressCard } from '@/components/collection/ReadingProgressCard'
import { EmptyState } from '@/components/ui/Card'
import { BookOpen } from 'lucide-react'
import { READING_LIST } from '@/lib/mock-data'

export default function ReadingListPage() {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return READING_LIST.filter(item =>
      !search || item.seriesName.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const finished = filtered.filter(i => i.readVolumes >= i.ownedVolumes && i.ownedVolumes > 0)
  const inProgress = filtered.filter(i => !(i.readVolumes >= i.ownedVolumes && i.ownedVolumes > 0))

  return (
    <AppShell>
      <div className="page-enter">
      <PageHeader
        title="Pile à lire"
        description={`${READING_LIST.length} séries dans la pile de lecture`}
      />

      <div className="flex items-center gap-2 mb-6">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Rechercher une série…"
          className="w-60"
        />
        <span className="ml-auto text-xs text-text-muted">{filtered.length} résultats</span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Pile vide"
          description="Aucune série dans votre pile à lire."
          icon={<BookOpen size={20} />}
        />
      ) : (
        <div className="space-y-6 animate-fade-in">
          {inProgress.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
                En cours ({inProgress.length})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {inProgress.map(item => (
                  <ReadingProgressCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
          {finished.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/70 mb-3">
                Terminées ({finished.length})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {finished.map(item => (
                  <ReadingProgressCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      </div>
    </AppShell>
  )
}
