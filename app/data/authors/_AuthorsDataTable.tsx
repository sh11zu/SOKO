'use client'

import { Plus } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataTable, type ColumnDef } from '@/components/data-table/DataTable'
import { PrimaryCell, CountCell, RolesCell } from '@/components/data-table/cells'
import { Button } from '@/components/ui/Button'
import type { Author } from '@/types'

const columns: ColumnDef<Author>[] = [
  {
    key: 'name',
    header: 'Auteur',
    sortable: true,
    cell: row => <PrimaryCell main={row.name} />,
  },
  {
    key: 'roles',
    header: 'Rôles',
    cell: row => <RolesCell roles={row.roles} />,
  },
  {
    key: 'seriesCount',
    header: 'Séries',
    align: 'center',
    width: 'w-20',
    cell: row => <CountCell count={row.seriesCount} />,
  },
]

export function AuthorsDataTable({ data }: { data: Author[] }) {
  return (
    <AppShell
      topbarAction={
        <Button variant="primary" size="sm">
          <Plus size={13} />
          Nouvel auteur
        </Button>
      }
    >
      <PageHeader
        title="Auteurs"
        description={`${data.length} auteurs référencés`}
      />
      <DataTable
        data={data}
        columns={columns}
        keyExtractor={row => row.id}
        searchKeys={['name']}
        addLabel="Nouvel auteur"
        emptyTitle="Aucun auteur trouvé"
      />
    </AppShell>
  )
}
