import { Heart, StickyNote } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AudienceBadge, PriorityBadge } from '@/components/ui/Badge'
import { formatPrice, formatDate } from '@/lib/utils'
import type { WishlistItem } from '@/types'

interface WishlistCardProps {
  item: WishlistItem
}

export function WishlistCard({ item }: WishlistCardProps) {
  return (
    <div className="rounded-xl bg-bg-card border border-bg-border shadow-card hover:shadow-card-hover hover:border-bg-elevated transition-all duration-200 overflow-hidden group">
      {/* Cover placeholder */}
      <div className="h-28 bg-gradient-to-br from-bg-elevated to-bg-border flex items-center justify-center relative overflow-hidden">
        <Heart size={28} className="text-text-disabled group-hover:text-rose-400/30 transition-colors duration-300" />
        <div className="absolute top-2 right-2">
          <PriorityBadge priority={item.priority} />
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <p className="font-semibold text-sm text-text-primary leading-tight">{item.seriesName}</p>
        {item.volumeNumber ? (
          <p className="text-xs text-text-muted mt-0.5">Tome {item.volumeNumber}</p>
        ) : (
          <p className="text-xs text-accent/70 mt-0.5">Série complète</p>
        )}

        <div className="flex items-center gap-1.5 mt-2">
          <AudienceBadge audience={item.audience} />
          <span className="text-xs text-text-muted">{item.publisher.name}</span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className={cn(
            'text-sm font-semibold',
            item.estimatedPrice ? 'text-text-primary' : 'text-text-muted',
          )}>
            {item.estimatedPrice ? formatPrice(item.estimatedPrice) : '—'}
          </span>
          <span className="text-xs text-text-muted">{formatDate(item.addedAt)}</span>
        </div>

        {item.note && (
          <div className="flex items-start gap-1.5 mt-2 pt-2 border-t border-bg-border">
            <StickyNote size={11} className="text-text-muted shrink-0 mt-0.5" />
            <p className="text-xs text-text-muted italic leading-relaxed">{item.note}</p>
          </div>
        )}
      </div>
    </div>
  )
}
