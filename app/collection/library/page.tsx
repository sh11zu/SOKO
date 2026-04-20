'use client'

import { useState, useMemo } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { SeriesLibraryCard } from '@/components/collection/SeriesLibraryCard'
import { LIBRARY_SERIES, LIBRARY_VOLUMES } from '@/lib/mock-data'

const STATUS_OPTIONS = [
  { value: 'En cours', label: 'En cours' },
  { value: 'Terminée', label: 'Terminée' },
  { value: 'Abandonnée', label: 'Abandonnée' },
  { value: 'En pause', label: 'En pause' },
]

const AUDIENCE_OPTIONS = [
  { value: 'Shonen', label: 'Shonen' },
  { value: 'Seinen', label: 'Seinen' },
  { value: 'Shojo', label: 'Shojo' },
  { value: 'Josei', label: 'Josei' },
]

export default function LibraryPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [audience, setAudience] = useState('')

  const filtered = useMemo(() => {
    return LIBRARY_SERIES.filter(s => {
      if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false
      if (status && s.status !== status) return false
      if (audience && s.audience !== audience) return false
      return true
    })
  }, [search, status, audience])

  return (
    <AppShell>
      <div className="page-enter">
      <PageHeader
        title="Mangathèque"
        description={`${LIBRARY_SERIES.length} séries dans la collection`}
      />

      {/* Filtres */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Rechercher une série…"
          className="w-60"
        />
        <Select
          value={status}
          onChange={setStatus}
          options={STATUS_OPTIONS}
          placeholder="Statut"
          className="w-36"
        />
        <Select
          value={audience}
          onChange={setAudience}
          options={AUDIENCE_OPTIONS}
          placeholder="Public"
          className="w-36"
        />
        {(search || status || audience) && (
          <button
            onClick={() => { setSearch(''); setStatus(''); setAudience('') }}
            className="text-xs text-text-muted hover:text-text-secondary underline transition-colors"
          >
            Réinitialiser
          </button>
        )}
        <span className="ml-auto text-xs text-[#5e5e72]">{filtered.length} résultats</span>
      </div>

      {filtered.length === 0 ? (
        <div className="flex items-center justify-center py-24 text-[#5e5e72] text-sm">
          Aucune série ne correspond à votre recherche.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {filtered.map(series => (
            <SeriesLibraryCard
              key={series.id}
              series={series}
              volumes={LIBRARY_VOLUMES[series.id]}
            />
          ))}
        </div>
      )}
      </div>
    </AppShell>
  )
}
