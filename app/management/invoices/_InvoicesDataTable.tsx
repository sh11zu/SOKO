'use client'

import { Plus } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataTable, type ColumnDef, type FilterDef } from '@/components/data-table/DataTable'
import { PrimaryCell, DateCell, CountCell, PriceCell } from '@/components/data-table/cells'
import { InvoiceStatusBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { InvoiceRow } from '@/types'

const columns: ColumnDef<InvoiceRow>[] = [
  {
    key: 'number',
    header: 'N° Facture',
    sortable: true,
    width: 'w-32',
    cell: row => (
      <span className="font-mono text-xs font-semibold text-accent/90 bg-accent/10 px-2 py-0.5 rounded border border-accent/15">
        {row.number}
      </span>
    ),
  },
  {
    key: 'monthLabel',
    header: 'Mensualité',
    sortable: true,
    width: 'w-32',
    cell: row => (
      <span className="text-sm text-text-secondary font-medium">{row.monthLabel}</span>
    ),
  },
  {
    key: 'buyer',
    header: 'Acheteur',
    sortable: true,
    width: 'w-28',
    cell: row => <span className="text-sm text-text-secondary">{row.buyer.name}</span>,
  },
  {
    key: 'vendor',
    header: 'Vendeur',
    width: 'w-40',
    cell: row => (
      <PrimaryCell main={row.vendor.name} sub={row.vendor.location} />
    ),
  },
  {
    key: 'purchaseDate',
    header: "Date d'achat",
    sortable: true,
    width: 'w-32',
    cell: row => <DateCell value={row.purchaseDate} />,
  },
  {
    key: 'receptionDate',
    header: 'Date de réception',
    width: 'w-36',
    cell: row => <DateCell value={row.receptionDate} />,
  },
  {
    key: 'totalAmount',
    header: 'Total',
    align: 'right',
    width: 'w-24',
    cell: row => <PriceCell value={row.totalAmount} />,
  },
  {
    key: 'status',
    header: 'Statut',
    sortable: true,
    width: 'w-36',
    cell: row => <InvoiceStatusBadge status={row.status} />,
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
    key: 'status',
    placeholder: 'Statut',
    options: [
      { value: 'Clôturée', label: 'Clôturée' },
      { value: 'En transit', label: 'En transit' },
      { value: 'Incomplète', label: 'Incomplète' },
    ],
  },
]

export function InvoicesDataTable({ data }: { data: InvoiceRow[] }) {
  return (
    <AppShell
      topbarAction={
        <Button variant="primary" size="sm">
          <Plus size={13} />
          Nouvelle facture
        </Button>
      }
    >
      <PageHeader
        title="Factures"
        description={`${data.length} factures enregistrées`}
      />
      <DataTable
        data={data}
        columns={columns}
        keyExtractor={row => row.id}
        searchKeys={['number', 'monthLabel']}
        filters={filters}
        addLabel="Nouvelle facture"
        emptyTitle="Aucune facture trouvée"
      />
    </AppShell>
  )
}
