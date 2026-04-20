'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { Tabs } from '@/components/ui/Tabs'
import { Button } from '@/components/ui/Button'
import { DataTable, type ColumnDef } from '@/components/data-table/DataTable'
import { PrimaryCell, CountCell } from '@/components/data-table/cells'
import { Badge } from '@/components/ui/Badge'
import type { Location, Edition, Genre, AudienceData } from '@/types'

// ---- Emplacements ----
const locationColumns: ColumnDef<Location>[] = [
  {
    key: 'name',
    header: 'Emplacement',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} sub={row.description ?? undefined} />,
  },
  {
    key: 'volumeCount',
    header: 'Vol.',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.volumeCount} />,
  },
]

// ---- Éditions ----
const editionColumns: ColumnDef<Edition>[] = [
  {
    key: 'name',
    header: 'Édition',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} />,
  },
  {
    key: 'type',
    header: 'Type',
    sortable: true,
    width: 'w-24',
    cell: row => (
      <Badge className={row.type === 'SPE'
        ? 'text-violet-400 bg-violet-400/10 border-violet-400/20'
        : 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20'
      }>
        {row.type}
      </Badge>
    ),
  },
  {
    key: 'volumeCount',
    header: 'Vol.',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.volumeCount} />,
  },
]

// ---- Genres ----
const genreColumns: ColumnDef<Genre>[] = [
  {
    key: 'name',
    header: 'Genre',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} />,
  },
  {
    key: 'seriesCount',
    header: 'Séries',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.seriesCount} />,
  },
]

// ---- Publics ----
const audienceColumns: ColumnDef<AudienceData>[] = [
  {
    key: 'name',
    header: 'Public',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} />,
  },
  {
    key: 'seriesCount',
    header: 'Séries',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.seriesCount} />,
  },
]

type TabValue = 'locations' | 'editions' | 'genres' | 'audiences'

interface Props {
  locations: Location[]
  editions: Edition[]
  genres: Genre[]
  audiences: AudienceData[]
}

export function OtherDataPage({ locations, editions, genres, audiences }: Props) {
  const [tab, setTab] = useState<TabValue>('locations')

  const tabs = [
    { value: 'locations', label: 'Emplacements', count: locations.length },
    { value: 'editions',  label: 'Éditions',     count: editions.length },
    { value: 'genres',    label: 'Genres',        count: genres.length },
    { value: 'audiences', label: 'Publics',       count: audiences.length },
  ]

  const addLabels: Record<TabValue, string> = {
    locations: 'Emplacement',
    editions:  'Édition',
    genres:    'Genre',
    audiences: 'Public',
  }

  return (
    <AppShell
      topbarAction={
        <Button variant="primary" size="sm">
          <Plus size={13} />
          {addLabels[tab]}
        </Button>
      }
    >
      <PageHeader
        title="Autres données"
        description="Emplacements, éditions et genres"
      />

      <Tabs
        tabs={tabs}
        value={tab}
        onChange={v => setTab(v as TabValue)}
        className="mb-5"
      />

      {tab === 'locations' && (
        <DataTable
          data={locations}
          columns={locationColumns}
          keyExtractor={row => row.id}
          searchKeys={['name', 'description']}
          emptyTitle="Aucun emplacement"
        />
      )}
      {tab === 'editions' && (
        <DataTable
          data={editions}
          columns={editionColumns}
          keyExtractor={row => row.id}
          searchKeys={['name']}
          emptyTitle="Aucune édition"
        />
      )}
      {tab === 'genres' && (
        <DataTable
          data={genres}
          columns={genreColumns}
          keyExtractor={row => row.id}
          searchKeys={['name']}
          emptyTitle="Aucun genre"
        />
      )}
      {tab === 'audiences' && (
        <DataTable
          data={audiences}
          columns={audienceColumns}
          keyExtractor={row => row.id}
          searchKeys={['name']}
          emptyTitle="Aucun public"
        />
      )}
    </AppShell>
  )
}
