import { BookOpen, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SeriesStatusBadge, AudienceBadge } from '@/components/ui/Badge'
import type { ReadingProgressItem } from '@/types'

interface ReadingProgressCardProps {
  item: ReadingProgressItem
}

export function ReadingProgressCard({ item }: ReadingProgressCardProps) {
  const readPct = item.ownedVolumes > 0
    ? Math.round((item.readVolumes / item.ownedVolumes) * 100)
    : 0
  const isFinished = item.readVolumes >= item.ownedVolumes && item.ownedVolumes > 0

  return (
    <div className={cn(
      'rounded-xl bg-bg-card border shadow-card p-4 hover:shadow-card-hover transition-all duration-200',
      isFinished ? 'border-emerald-400/20' : 'border-bg-border hover:border-bg-elevated',
    )}>
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-text-primary leading-tight truncate">{item.seriesName}</p>
          <p className="text-xs text-text-muted mt-0.5">{item.publisher.name}</p>
        </div>
        {isFinished ? (
          <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
        ) : (
          <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
            <BookOpen size={14} className="text-accent" />
          </div>
        )}
      </div>

      {/* Badges */}
      <div className="flex items-center gap-1.5 mb-3">
        <AudienceBadge audience={item.audience} />
        <SeriesStatusBadge status={item.status} />
      </div>

      {/* Current volume */}
      {item.currentVolume && !isFinished && (
        <div className="flex items-center gap-2 mb-3 px-2 py-1.5 rounded-lg bg-accent/10 border border-accent/20">
          <BookOpen size={12} className="text-accent" />
          <span className="text-xs text-accent font-medium">
            En cours : Tome {item.currentVolume}
          </span>
        </div>
      )}
      {isFinished && (
        <div className="flex items-center gap-2 mb-3 px-2 py-1.5 rounded-lg bg-emerald-400/10 border border-emerald-400/20">
          <CheckCircle2 size={12} className="text-emerald-400" />
          <span className="text-xs text-emerald-400 font-medium">
            Série possédée terminée !
          </span>
        </div>
      )}

      {/* Progress */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-text-muted">
            {item.readVolumes} lu{item.readVolumes > 1 ? 's' : ''} / {item.ownedVolumes} possédé{item.ownedVolumes > 1 ? 's' : ''}
          </span>
          <span className={cn(
            'text-xs font-semibold',
            isFinished ? 'text-emerald-400' : 'text-accent',
          )}>
            {readPct}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-bg-elevated overflow-hidden">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-500',
              isFinished
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                : 'bg-gradient-to-r from-accent to-accent-hover',
            )}
            style={{ width: `${readPct}%` }}
          />
        </div>
        <p className="text-xs text-text-muted mt-1.5">
          {item.totalVolumes} volumes au total
        </p>
      </div>
    </div>
  )
}
