'use client'

import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, ChevronsUpDown, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState } from '@/components/ui/Card'
import type { SortConfig } from '@/types'

// ---- Column definition ----

export interface ColumnDef<T> {
  key: string
  header: string
  cell: (row: T) => React.ReactNode
  sortable?: boolean
  width?: string
  align?: 'left' | 'center' | 'right'
  headerClassName?: string
  cellClassName?: string
}

// ---- Filter definition ----

export interface FilterDef {
  key: string
  placeholder: string
  options: { value: string; label: string }[]
}

// ---- Toolbar ----

interface DataTableToolbarProps {
  search: string
  onSearch: (v: string) => void
  filters?: FilterDef[]
  filterValues?: Record<string, string>
  onFilter?: (key: string, value: string) => void
  onAdd?: () => void
  addLabel?: string
  extra?: React.ReactNode
}

export function DataTableToolbar({
  search, onSearch,
  filters, filterValues, onFilter,
  onAdd, addLabel = 'Ajouter',
  extra,
}: DataTableToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 p-3 border-b border-bg-border bg-bg-secondary rounded-t-xl">
      <SearchInput
        value={search}
        onChange={onSearch}
        placeholder="Rechercher…"
        className="w-56"
      />
      {filters?.map(f => (
        <Select
          key={f.key}
          value={filterValues?.[f.key] ?? ''}
          onChange={v => onFilter?.(f.key, v)}
          options={f.options}
          placeholder={f.placeholder}
          className="w-40"
        />
      ))}
      {extra}
      <div className="flex-1" />
      {onAdd && (
        <Button variant="primary" size="sm" onClick={onAdd}>
          <Plus size={13} />
          {addLabel}
        </Button>
      )}
    </div>
  )
}

// ---- Header cell ----

function HeaderCell<T>({
  col,
  sort,
  onSort,
}: {
  col: ColumnDef<T>
  sort: SortConfig | null
  onSort: (key: string) => void
}) {
  const active = sort?.key === col.key
  const dir = sort?.direction

  return (
    <th
      className={cn(
        'px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-text-muted border-b border-bg-border bg-bg-secondary',
        col.align === 'center' && 'text-center',
        col.align === 'right' && 'text-right',
        col.sortable && 'cursor-pointer select-none hover:text-text-secondary group',
        col.width,
        col.headerClassName,
      )}
      onClick={() => col.sortable && onSort(col.key)}
    >
      <span className="inline-flex items-center gap-1">
        {col.header}
        {col.sortable && (
          <span className={cn('transition-colors', active ? 'text-accent' : 'text-text-disabled group-hover:text-text-muted')}>
            {active && dir === 'asc' ? (
              <ChevronUp size={12} />
            ) : active && dir === 'desc' ? (
              <ChevronDown size={12} />
            ) : (
              <ChevronsUpDown size={12} />
            )}
          </span>
        )}
      </span>
    </th>
  )
}

// ---- Main DataTable ----

interface DataTableProps<T> {
  data: T[]
  columns: ColumnDef<T>[]
  keyExtractor: (row: T) => string | number
  searchKeys?: (keyof T)[]
  filters?: FilterDef[]
  onAdd?: () => void
  addLabel?: string
  pageSize?: number
  toolbarExtra?: React.ReactNode
  emptyTitle?: string
  emptyDescription?: string
  className?: string
  rowClassName?: (row: T) => string
}

export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  searchKeys = [],
  filters = [],
  onAdd,
  addLabel,
  pageSize = 20,
  toolbarExtra,
  emptyTitle = 'Aucun résultat',
  emptyDescription = 'Aucune donnée ne correspond à votre recherche.',
  className,
  rowClassName,
}: DataTableProps<T>) {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortConfig | null>(null)
  const [filterValues, setFilterValues] = useState<Record<string, string>>({})
  const [page, setPage] = useState(1)

  function handleSort(key: string) {
    setSort(prev =>
      prev?.key === key
        ? prev.direction === 'asc'
          ? { key, direction: 'desc' }
          : null
        : { key, direction: 'asc' }
    )
    setPage(1)
  }

  function handleFilter(key: string, value: string) {
    setFilterValues(prev => ({ ...prev, [key]: value }))
    setPage(1)
  }

  function handleSearch(v: string) {
    setSearch(v)
    setPage(1)
  }

  const filtered = useMemo(() => {
    let rows = data

    // Search
    if (search && searchKeys.length > 0) {
      const q = search.toLowerCase()
      rows = rows.filter(row =>
        searchKeys.some(key => {
          const val = row[key]
          return typeof val === 'string' && val.toLowerCase().includes(q)
        })
      )
    }

    // Filters
    Object.entries(filterValues).forEach(([key, val]) => {
      if (!val) return
      rows = rows.filter(row => {
        const cell = row[key as keyof T]
        if (typeof cell === 'string') return cell === val
        if (typeof cell === 'object' && cell !== null) {
          const obj = cell as Record<string, unknown>
          return Object.values(obj).some(v => String(v) === val)
        }
        return String(cell) === val
      })
    })

    // Sort
    if (sort) {
      rows = [...rows].sort((a, b) => {
        const av = a[sort.key as keyof T]
        const bv = b[sort.key as keyof T]
        const aStr = typeof av === 'string' ? av : String(av ?? '')
        const bStr = typeof bv === 'string' ? bv : String(bv ?? '')
        return sort.direction === 'asc'
          ? aStr.localeCompare(bStr)
          : bStr.localeCompare(aStr)
      })
    }

    return rows
  }, [data, search, searchKeys, filterValues, sort])

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page, pageSize])

  return (
    <div className={cn('rounded-xl border border-bg-border overflow-hidden', className)}>
      <DataTableToolbar
        search={search}
        onSearch={handleSearch}
        filters={filters}
        filterValues={filterValues}
        onFilter={handleFilter}
        onAdd={onAdd}
        addLabel={addLabel}
        extra={toolbarExtra}
      />

      {/* Scroll wrapper */}
      <div className="overflow-x-auto scrollbar-thin">
        <table className="min-w-full">
          <thead>
            <tr>
              {columns.map(col => (
                <HeaderCell key={col.key} col={col} sort={sort} onSort={handleSort} />
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-bg-border">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <EmptyState title={emptyTitle} description={emptyDescription} />
                </td>
              </tr>
            ) : (
              paginated.map(row => (
                <tr
                  key={keyExtractor(row)}
                  className={cn(
                    'hover:bg-bg-hover transition-colors group',
                    rowClassName?.(row),
                  )}
                >
                  {columns.map(col => (
                    <td
                      key={col.key}
                      className={cn(
                        'px-3 py-2.5 text-sm text-text-secondary',
                        col.align === 'center' && 'text-center',
                        col.align === 'right' && 'text-right',
                        col.cellClassName,
                      )}
                    >
                      {col.cell(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {filtered.length > pageSize && (
        <div className="px-4 py-3 border-t border-bg-border bg-bg-secondary">
          <Pagination
            page={page}
            pageSize={pageSize}
            total={filtered.length}
            onChange={setPage}
          />
        </div>
      )}
    </div>
  )
}
