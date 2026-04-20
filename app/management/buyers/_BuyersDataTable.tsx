'use client'

import { Plus } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataTable, type ColumnDef } from '@/components/data-table/DataTable'
import { PrimaryCell, CountCell } from '@/components/data-table/cells'
import { Button } from '@/components/ui/Button'
import type { Buyer } from '@/types'

const columns: ColumnDef<Buyer>[] = [
  {
    key: 'name',
    header: 'Acheteur',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} />,
  },
  {
    key: 'volumeCount',
    header: 'Vol.',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.volumeCount} />,
  },
]

export function BuyersDataTable({ data }: { data: Buyer[] }) {
  return (
    <AppShell
      topbarAction={
        <Button variant="primary" size="sm">
          <Plus size={13} />
          Nouvel acheteur
        </Button>
      }
    >
      <PageHeader
        title="Acheteurs"
        description={`${data.length} acheteurs référencés`}
      />
      <DataTable
        data={data}
        columns={columns}
        keyExtractor={row => row.id}
        searchKeys={['name']}
        addLabel="Nouvel acheteur"
        emptyTitle="Aucun acheteur trouvé"
      />
    </AppShell>
  )
}
