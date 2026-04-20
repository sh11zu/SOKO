'use client'

import { useState, useMemo } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { WishlistCard } from '@/components/collection/WishlistCard'
import { EmptyState } from '@/components/ui/Card'
import { Heart } from 'lucide-react'
import { WISHLIST } from '@/lib/mock-data'

const PRIORITY_OPTIONS = [
  { value: 'Haute', label: 'Haute priorité' },
  { value: 'Moyenne', label: 'Priorité moyenne' },
  { value: 'Basse', label: 'Basse priorité' },
]

export default function WishlistPage() {
  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('')

  const filtered = useMemo(() => {
    return WISHLIST.filter(item => {
      if (search && !item.seriesName.toLowerCase().includes(search.toLowerCase())) return false
      if (priority && item.priority !== priority) return false
      return true
    }).sort((a, b) => {
      const order = { Haute: 0, Moyenne: 1, Basse: 2 }
      return order[a.priority] - order[b.priority]
    })
  }, [search, priority])

  return (
    <AppShell>
      <div className="page-enter">
      <PageHeader
        title="Wishlist"
        description={`${WISHLIST.length} volumes ou séries souhaités`}
      />

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Rechercher…"
          className="w-56"
        />
        <Select
          value={priority}
          onChange={setPriority}
          options={PRIORITY_OPTIONS}
          placeholder="Priorité"
          className="w-44"
        />
        <span className="ml-auto text-xs text-text-muted">{filtered.length} résultats</span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Wishlist vide"
          description="Aucun volume souhaité pour le moment."
          icon={<Heart size={20} />}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filtered.map(item => (
            <WishlistCard key={item.id} item={item} />
          ))}
        </div>
      )}
      </div>
    </AppShell>
  )
}
