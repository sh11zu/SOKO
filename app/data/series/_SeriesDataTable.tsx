'use client'

import { Plus } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataTable, type ColumnDef, type FilterDef } from '@/components/data-table/DataTable'
import {
  PrimaryCell, RefCell, CountCell,
  AudienceCell, AuthorsCellCompact,
} from '@/components/data-table/cells'
import { SeriesStatusBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { SeriesRow } from '@/types'

const columns: ColumnDef<SeriesRow>[] = [
  {
    key: 'reference',
    header: 'Référence',
    sortable: true,
    width: 'w-28',
    cell: row => <RefCell value={row.reference} />,
  },
  {
    key: 'ids',
    header: 'ID',
    sortable: true,
    width: 'w-16',
    align: 'center',
    cell: row => (
      <span className="font-mono text-xs text-text-muted tabular-nums">{row.ids}</span>
    ),
  },
  {
    key: 'name',
    header: 'Série',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} />,
  },
  {
    key: 'audience',
    header: 'Public',
    sortable: true,
    width: 'w-28',
    cell: row => <AudienceCell audience={row.audience} />,
  },
  {
    key: 'publisher',
    header: 'Éditeur',
    sortable: true,
    width: 'w-36',
    cell: row => (
      <span className="text-sm text-text-secondary">{row.publisher.name}</span>
    ),
  },
  {
    key: 'authors',
    header: 'Auteurs',
    width: 'w-48',
    cell: row => <AuthorsCellCompact authors={row.authors} />,
  },
  {
    key: 'status',
    header: 'Statut',
    sortable: true,
    width: 'w-32',
    cell: row => <SeriesStatusBadge status={row.status} />,
  },
  {
    key: 'volumeCount',
    header: 'Vol.',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.volumeCount} />,
  },
]

const filters: FilterDef[] = [
  {
    key: 'audience',
    placeholder: 'Public',
    options: [
      { value: 'Shonen', label: 'Shonen' },
      { value: 'Seinen', label: 'Seinen' },
      { value: 'Shojo', label: 'Shojo' },
      { value: 'Josei', label: 'Josei' },
      { value: 'Kodomo', label: 'Kodomo' },
      { value: 'Yaoi', label: 'Yaoi' },
      { value: 'Yuri', label: 'Yuri' },
    ],
  },
  {
    key: 'status',
    placeholder: 'Statut',
    options: [
      { value: 'En cours', label: 'En cours' },
      { value: 'Terminée', label: 'Terminée' },
      { value: 'Abandonnée', label: 'Abandonnée' },
      { value: 'En pause', label: 'En pause' },
    ],
  },
]

export function SeriesDataTable({ data }: { data: SeriesRow[] }) {
  return (
    <AppShell
      topbarAction={
        <Button variant="primary" size="sm">
          <Plus size={13} />
          Nouvelle série
        </Button>
      }
    >
      <PageHeader
        title="Séries"
        description={`${data.length} séries dans la base`}
      />
      <DataTable
        data={data}
        columns={columns}
        keyExtractor={row => row.id}
        searchKeys={['name', 'reference']}
        filters={filters}
        addLabel="Nouvelle série"
        emptyTitle="Aucune série trouvée"
        emptyDescription="Modifiez votre recherche ou ajoutez une nouvelle série."
      />
    </AppShell>
  )
}
