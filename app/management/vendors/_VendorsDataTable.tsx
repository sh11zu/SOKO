'use client'

import { Plus, MapPin } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataTable, type ColumnDef } from '@/components/data-table/DataTable'
import { PrimaryCell, CountCell } from '@/components/data-table/cells'
import { Button } from '@/components/ui/Button'
import type { Vendor } from '@/types'

const columns: ColumnDef<Vendor>[] = [
  {
    key: 'name',
    header: 'Vendeur',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} />,
  },
  {
    key: 'location',
    header: 'Localisation',
    sortable: true,
    width: 'w-40',
    cell: row => (
      <span className="flex items-center gap-1.5 text-sm text-text-secondary">
        <MapPin size={12} className="text-text-muted shrink-0" />
        {row.location}
      </span>
    ),
  },
  {
    key: 'invoiceCount',
    header: 'Fact.',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.invoiceCount} />,
  },
]

export function VendorsDataTable({ data }: { data: Vendor[] }) {
  return (
    <AppShell
      topbarAction={
        <Button variant="primary" size="sm">
          <Plus size={13} />
          Nouveau vendeur
        </Button>
      }
    >
      <PageHeader
        title="Vendeurs"
        description={`${data.length} couples vendeur / localisation`}
      />
      <DataTable
        data={data}
        columns={columns}
        keyExtractor={row => row.id}
        searchKeys={['name', 'location']}
        addLabel="Nouveau vendeur"
        emptyTitle="Aucun vendeur trouvé"
      />
    </AppShell>
  )
}
