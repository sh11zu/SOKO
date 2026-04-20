'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { AudienceBadge, PriorityBadge } from '@/components/ui/Badge'
import { Heart } from 'lucide-react'
import { formatPrice, formatDate } from '@/lib/utils'
import type { WishlistItem } from '@/types'

function coverHue(name: string) {
  return (name.charCodeAt(0) * 47) % 360
}

interface WishlistCardProps {
  item: WishlistItem
}

export function WishlistCard({ item }: WishlistCardProps) {
  const [hov, setHov] = useState(false)
  const hue = coverHue(item.seriesName)

  return (
    <div
      className="card-lift overflow-hidden transition-all duration-200"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'rgba(14,14,22,0.72)',
        backdropFilter: 'blur(20px)',
        border: hov ? '1px solid rgba(255,255,255,0.09)' : '1px solid rgba(42,42,58,0.7)',
        borderRadius: 14,
        boxShadow: hov ? '0 8px 32px rgba(0,0,0,0.5)' : '0 2px 8px rgba(0,0,0,0.3)',
      }}
    >
      {/* Cover */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{
          height: 96,
          background: `linear-gradient(135deg, hsl(${hue},24%,10%), hsl(${hue+40},18%,14%))`,
        }}
      >
        <div
          className="text-center px-2.5 leading-[1.2] italic"
          style={{
            fontFamily: "'Metamorphous', serif",
            fontSize: 11,
            color: `hsla(${hue},55%,75%,0.18)`,
          }}
        >
          {item.seriesName}
        </div>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(14,14,22,0.92), transparent 55%)' }}
        />
        <div className="absolute top-2 right-2">
          <PriorityBadge priority={item.priority} />
        </div>
        <div
          className="absolute bottom-2 right-2.5 transition-colors duration-200"
          style={{ color: hov ? '#fb7185' : 'rgba(251,113,133,0.35)' }}
        >
          <Heart size={15} />
        </div>
      </div>

      {/* Content */}
      <div className="p-[10px_12px]">
        <p className="text-[13px] font-semibold text-[#f0f0f4] mb-0.5">{item.seriesName}</p>
        {item.volumeNumber ? (
          <p className="text-[11px] text-[#5e5e72] mb-[5px]">Tome {item.volumeNumber}</p>
        ) : (
          <p className="text-[11px] mb-[5px]" style={{ color: 'rgba(124,106,247,0.85)' }}>Série complète</p>
        )}

        <div className="flex items-center gap-[5px] mb-2">
          <AudienceBadge audience={item.audience} />
          <span className="text-[11px] text-[#5e5e72]">{item.publisher.name}</span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className={cn(
            'text-[13px] font-semibold',
            item.estimatedPrice ? 'text-[#f0f0f4]' : 'text-[#5e5e72]',
          )}>
            {item.estimatedPrice ? formatPrice(item.estimatedPrice) : '—'}
          </span>
          <span className="text-[11px] text-[#5e5e72]">{formatDate(item.addedAt)}</span>
        </div>

        {item.note && (
          <div
            className="mt-[7px] text-[11px] italic text-[#5e5e72] leading-relaxed px-2 py-[5px] rounded-[7px]"
            style={{ background: 'rgba(20,20,32,0.6)', border: '1px solid rgba(42,42,58,0.45)' }}
          >
            {item.note}
          </div>
        )}
      </div>
    </div>
  )
}
