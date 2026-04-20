'use client'

import { Plus } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataTable, type ColumnDef } from '@/components/data-table/DataTable'
import { PrimaryCell, CountCell, CodeCell, CountryCell } from '@/components/data-table/cells'
import { Button } from '@/components/ui/Button'
import type { Publisher } from '@/types'

const columns: ColumnDef<Publisher>[] = [
  {
    key: 'name',
    header: 'Éditeur',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} />,
  },
  {
    key: 'country',
    header: 'Pays',
    sortable: true,
    width: 'w-36',
    cell: row => <CountryCell country={row.country} />,
  },
  {
    key: 'code',
    header: 'Code',
    sortable: true,
    align: 'center',
    width: 'w-20',
    cell: row => <CodeCell code={row.code} />,
  },
  {
    key: 'seriesCount',
    header: 'Séries',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.seriesCount} />,
  },
]

export function PublishersDataTable({ data }: { data: Publisher[] }) {
  return (
    <AppShell
      topbarAction={
        <Button variant="primary" size="sm">
          <Plus size={13} />
          Nouvel éditeur
        </Button>
      }
    >
      <PageHeader
        title="Éditeurs"
        description={`${data.length} maisons d'édition`}
      />
      <DataTable
        data={data}
        columns={columns}
        keyExtractor={row => row.id}
        searchKeys={['name', 'code']}
        addLabel="Nouvel éditeur"
        emptyTitle="Aucun éditeur trouvé"
      />
    </AppShell>
  )
}
