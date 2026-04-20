'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, BookOpen, Library } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SeriesStatusBadge, AudienceBadge, OwnershipBadge, ReleaseStatusBadge } from '@/components/ui/Badge'
import type { LibrarySeriesCard, LibraryVolume } from '@/types'

function VolumeTile({ volume }: { volume: LibraryVolume }) {
  const owned = volume.ownershipStatus === 'Possédé'
  const upcoming = volume.releaseStatus === 'À paraître'

  return (
    <div
      title={volume.title ?? `Tome ${volume.volumeNumber}${volume.idsk ? ` · ${volume.idsk}` : ''}`}
      className={cn(
        'relative flex flex-col items-center justify-center w-10 h-14 rounded border text-xs font-bold transition-all duration-150 cursor-default select-none',
        owned
          ? 'bg-accent/20 border-accent/30 text-accent hover:bg-accent/30'
          : upcoming
            ? 'bg-bg-elevated border-bg-border text-text-disabled border-dashed'
            : 'bg-bg-elevated border-bg-border text-text-muted hover:border-accent/20',
      )}
    >
      <span className="tabular-nums">{volume.volumeNumber}</span>
      {volume.ownershipStatus === 'Prêté' && (
        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-violet-400 border border-bg-card" />
      )}
      {volume.ownershipStatus === 'Vendu' && (
        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-orange-400 border border-bg-card" />
      )}
    </div>
  )
}

interface ExpandableSectionProps {
  volumes: LibraryVolume[]
}

function ExpandableSection({ volumes }: ExpandableSectionProps) {
  return (
    <div className="mt-4 pt-4 border-t border-bg-border animate-fade-in">
      <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">Volumes</p>
      <div className="flex flex-wrap gap-1.5">
        {volumes.map(v => (
          <VolumeTile key={v.id} volume={v} />
        ))}
      </div>
      <div className="flex items-center gap-4 mt-3 text-xs text-text-muted">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-accent/20 border border-accent/30 inline-block" />
          Possédé
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-bg-elevated border border-bg-border inline-block" />
          Non possédé
        </span>
      </div>
    </div>
  )
}

interface SeriesLibraryCardProps {
  series: LibrarySeriesCard
  volumes?: LibraryVolume[]
}

export function SeriesLibraryCard({ series, volumes }: SeriesLibraryCardProps) {
  const [expanded, setExpanded] = useState(false)

  const progressPct = series.volumeCount > 0
    ? Math.round((series.ownedCount / series.volumeCount) * 100)
    : 0

  return (
    <div
      className={cn(
        'rounded-xl bg-bg-card border border-bg-border shadow-card transition-all duration-200',
        expanded ? 'border-accent/20 shadow-glow/10' : 'hover:border-bg-elevated hover:shadow-card-hover',
      )}
    >
      {/* Cover placeholder */}
      <div className="relative h-32 rounded-t-xl bg-gradient-to-br from-bg-elevated to-bg-border overflow-hidden flex items-center justify-center">
        <Library size={32} className="text-text-disabled" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-card/80 to-transparent" />
        {/* Badges overlay */}
        <div className="absolute bottom-2 left-2 flex gap-1">
          <AudienceBadge audience={series.audience} />
        </div>
        <div className="absolute top-2 right-2">
          <SeriesStatusBadge status={series.status} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2">
          <p className="font-semibold text-sm text-text-primary leading-tight line-clamp-2">{series.name}</p>
          <p className="text-xs text-text-muted mt-0.5">{series.publisher.name}</p>
        </div>

        {/* Progress bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-text-muted">
              {series.ownedCount} / {series.volumeCount} vol.
            </span>
            <span className="text-xs font-medium text-accent">{progressPct}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-bg-elevated overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-hover transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Authors */}
        <p className="text-xs text-text-muted truncate mb-3">
          {series.authors.map(a => a.name).join(', ')}
        </p>

        {/* Expand button */}
        {volumes && (
          <button
            onClick={() => setExpanded(prev => !prev)}
            className={cn(
              'flex items-center gap-1.5 w-full justify-center py-1.5 rounded-lg text-xs font-medium transition-all',
              expanded
                ? 'bg-accent/10 text-accent border border-accent/20'
                : 'text-text-muted hover:text-text-secondary hover:bg-bg-elevated border border-bg-border',
            )}
          >
            <BookOpen size={12} />
            {expanded ? 'Masquer les volumes' : 'Voir les volumes'}
            {expanded ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
          </button>
        )}

        {/* Expanded volumes */}
        {expanded && volumes && <ExpandableSection volumes={volumes} />}
      </div>
    </div>
  )
}
