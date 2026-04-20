'use client'

import { Plus } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataTable, type ColumnDef, type FilterDef } from '@/components/data-table/DataTable'
import {
  RefCell, PrimaryCell, PriceCell,
  AuthorsCell, AudienceCell, VolumeNumberCell,
} from '@/components/data-table/cells'
import {
  SeriesStatusBadge, OwnershipBadge, ReleaseStatusBadge,
} from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { VolumeRow } from '@/types'

const columns: ColumnDef<VolumeRow>[] = [
  {
    key: 'idsk',
    header: 'IDSK',
    sortable: true,
    width: 'w-32',
    cell: row => <RefCell value={row.idsk} />,
  },
  {
    key: 'isbn',
    header: 'ISBN',
    width: 'w-36',
    cell: row => (
      <span className="font-mono text-xs text-text-muted">
        {row.isbn ?? '—'}
      </span>
    ),
  },
  {
    key: 'seriesName',
    header: 'Série',
    sortable: true,
    cell: row => (
      <PrimaryCell
        main={row.seriesName}
        sub={row.title ?? undefined}
      />
    ),
  },
  {
    key: 'volumeNumber',
    header: 'Vol.',
    align: 'center',
    sortable: true,
    width: 'w-16',
    cell: row => <VolumeNumberCell n={row.volumeNumber} />,
  },
  {
    key: 'edition',
    header: 'Édition',
    width: 'w-28',
    cell: row => (
      <span className="text-xs text-text-secondary">{row.edition.name}</span>
    ),
  },
  {
    key: 'publisher',
    header: 'Éditeur',
    sortable: true,
    width: 'w-28',
    cell: row => (
      <span className="text-xs text-text-secondary truncate">{row.publisher.name}</span>
    ),
  },
  {
    key: 'audience',
    header: 'Public',
    width: 'w-24',
    cell: row => <AudienceCell audience={row.audience} />,
  },
  {
    key: 'seriesStatus',
    header: 'Parution',
    width: 'w-28',
    cell: row => <SeriesStatusBadge status={row.seriesStatus} />,
  },
  {
    key: 'authors',
    header: 'Auteurs',
    width: 'w-44',
    cell: row => <AuthorsCell authors={row.authors} />,
  },
  {
    key: 'invoiceNumber',
    header: 'Facture',
    width: 'w-28',
    cell: row => row.invoiceNumber ? (
      <span className="font-mono text-xs text-text-muted">{row.invoiceNumber}</span>
    ) : (
      <span className="text-text-muted">—</span>
    ),
  },
  {
    key: 'publisherPrice',
    header: 'Prix éd.',
    align: 'right',
    width: 'w-24',
    cell: row => <PriceCell value={row.publisherPrice} />,
  },
  {
    key: 'purchasePrice',
    header: "Prix d'achat",
    align: 'right',
    width: 'w-28',
    cell: row => <PriceCell value={row.purchasePrice} />,
  },
  {
    key: 'location',
    header: 'Emplacement',
    width: 'w-36',
    cell: row => (
      <span className="text-xs text-text-secondary">
        {row.location?.name ?? '—'}
      </span>
    ),
  },
  {
    key: 'ownershipStatus',
    header: 'Statut',
    sortable: true,
    width: 'w-32',
    cell: row => (
      <div className="flex flex-col gap-1">
        <OwnershipBadge status={row.ownershipStatus} />
        {row.releaseStatus === 'À paraître' && (
          <ReleaseStatusBadge status={row.releaseStatus} />
        )}
      </div>
    ),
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
    key: 'ownershipStatus',
    placeholder: 'Possession',
    options: [
      { value: 'Possédé', label: 'Possédé' },
      { value: 'Non possédé', label: 'Non possédé' },
      { value: 'Prêté', label: 'Prêté' },
      { value: 'Vendu', label: 'Vendu' },
      { value: 'Perdu', label: 'Perdu' },
    ],
  },
  {
    key: 'seriesStatus',
    placeholder: 'Parution',
    options: [
      { value: 'En cours', label: 'En cours' },
      { value: 'Terminée', label: 'Terminée' },
      { value: 'Abandonnée', label: 'Abandonnée' },
    ],
  },
]

export function VolumesDataTable({ data }: { data: VolumeRow[] }) {
  return (
    <AppShell
      topbarAction={
        <Button variant="primary" size="sm">
          <Plus size={13} />
          Nouveau volume
        </Button>
      }
    >
      <PageHeader
        title="Volumes"
        description={`${data.length} volumes référencés`}
      />
      <DataTable
        data={data}
        columns={columns}
        keyExtractor={row => row.id}
        searchKeys={['seriesName', 'idsk', 'isbn']}
        filters={filters}
        addLabel="Nouveau volume"
        emptyTitle="Aucun volume trouvé"
        emptyDescription="Modifiez votre recherche ou vos filtres."
        rowClassName={row => row.ownershipStatus === 'Non possédé' ? 'opacity-60' : ''}
      />
    </AppShell>
  )
}
