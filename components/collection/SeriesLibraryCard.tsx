'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { SeriesStatusBadge, AudienceBadge } from '@/components/ui/Badge'
import type { LibrarySeriesCard, LibraryVolume } from '@/types'

function coverHue(name: string) {
  return ((name.charCodeAt(0) * 47) + (name.charCodeAt(1) || 0) * 13) % 360
}

function VolumeTile({ volume }: { volume: LibraryVolume }) {
  const owned   = volume.ownershipStatus === 'Possédé'
  const upcoming = volume.releaseStatus  === 'À paraître'

  return (
    <div
      title={volume.title ?? `Tome ${volume.volumeNumber}`}
      className="relative flex items-center justify-center text-[9px] font-bold select-none transition-all duration-150 cursor-default"
      style={{
        width: 26,
        height: 36,
        borderRadius: 5,
        background: owned
          ? 'rgba(124,106,247,0.2)'
          : upcoming
            ? 'transparent'
            : 'rgba(24,24,36,0.7)',
        border: owned
          ? '1px solid rgba(124,106,247,0.35)'
          : upcoming
            ? '1px dashed rgba(42,42,58,0.4)'
            : '1px solid rgba(42,42,58,0.5)',
        color: owned ? '#7c6af7' : '#3a3a4a',
      }}
      onMouseEnter={e => {
        if (owned) {
          (e.currentTarget as HTMLElement).style.background = 'rgba(124,106,247,0.32)'
          ;(e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'
        }
      }}
      onMouseLeave={e => {
        if (owned) {
          (e.currentTarget as HTMLElement).style.background = 'rgba(124,106,247,0.2)'
          ;(e.currentTarget as HTMLElement).style.transform = 'scale(1)'
        }
      }}
    >
      {volume.volumeNumber}
      {volume.ownershipStatus === 'Prêté' && (
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-violet-400 border border-[#0d0d15]" />
      )}
      {volume.ownershipStatus === 'Vendu' && (
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-orange-400 border border-[#0d0d15]" />
      )}
    </div>
  )
}

interface SeriesLibraryCardProps {
  series: LibrarySeriesCard
  volumes?: LibraryVolume[]
}

export function SeriesLibraryCard({ series, volumes }: SeriesLibraryCardProps) {
  const [expanded, setExpanded] = useState(false)
  const hue = coverHue(series.name)

  const progressPct = series.volumeCount > 0
    ? Math.round((series.ownedCount / series.volumeCount) * 100)
    : 0

  const titleFontSize = Math.min(20, (110 / series.name.length) * 2.2)

  return (
    <div
      className="card-lift overflow-hidden transition-all duration-200"
      style={{
        background: 'rgba(14,14,22,0.72)',
        backdropFilter: 'blur(20px)',
        border: expanded
          ? '1px solid rgba(124,106,247,0.32)'
          : '1px solid rgba(42,42,58,0.7)',
        borderRadius: 14,
        boxShadow: expanded
          ? '0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(124,106,247,0.1)'
          : '0 2px 8px rgba(0,0,0,0.3)',
      }}
    >
      {/* Cover */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{
          height: 118,
          background: `linear-gradient(135deg, hsl(${hue},28%,9%) 0%, hsl(${hue+35},22%,13%) 55%, hsl(${hue+70},18%,7%) 100%)`,
        }}
      >
        {/* Subtle diagonal texture */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.12,
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.04) 10px, rgba(255,255,255,0.04) 11px)',
          }}
        />
        {/* Title watermark */}
        <div
          className="relative z-10 text-center px-3 leading-[1.2] italic max-w-full overflow-hidden"
          style={{
            fontFamily: "'Metamorphous', serif",
            fontSize: titleFontSize,
            color: `hsla(${hue},55%,75%,0.22)`,
          }}
        >
          {series.name}
        </div>
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(14,14,22,0.9), transparent 55%)' }}
        />
        {/* Status badge top-right */}
        <div className="absolute top-2 right-2">
          <SeriesStatusBadge status={series.status} />
        </div>
        {/* Audience badge bottom-left */}
        <div className="absolute bottom-2 left-2">
          <AudienceBadge audience={series.audience} />
        </div>
      </div>

      {/* Body */}
      <div className="p-[11px_13px]">
        <p className="text-[13px] font-semibold text-[#f0f0f4] truncate mb-0.5">{series.name}</p>
        <p className="text-[11px] text-[#5e5e72] mb-[9px]">{series.publisher.name}</p>

        {/* Progress */}
        <div className="mb-2.5">
          <div className="flex justify-between mb-1">
            <span className="text-[11px] text-[#5e5e72]">{series.ownedCount}/{series.volumeCount} vol.</span>
            <span className="text-[11px] font-semibold text-[#7c6af7]">{progressPct}%</span>
          </div>
          <div className="h-[3px] rounded-full overflow-hidden" style={{ background: 'rgba(42,42,58,0.55)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${progressPct}%`,
                background: 'linear-gradient(90deg, #7c6af7, #9585f8)',
                boxShadow: '0 0 8px rgba(124,106,247,0.45)',
              }}
            />
          </div>
        </div>

        {/* Expand button */}
        {volumes && (
          <button
            onClick={() => setExpanded(e => !e)}
            className="w-full py-[5px] rounded-[8px] text-[11px] font-medium cursor-pointer flex items-center justify-center gap-1 transition-all"
            style={{
              background: expanded ? 'rgba(124,106,247,0.1)' : 'transparent',
              border: expanded ? '1px solid rgba(124,106,247,0.25)' : '1px solid rgba(42,42,58,0.55)',
              color: expanded ? '#7c6af7' : '#5e5e72',
            }}
          >
            {expanded ? '▲ Masquer' : '▼ Volumes'}
          </button>
        )}

        {/* Volume tiles */}
        <div
          className="overflow-hidden transition-all duration-[380ms]"
          style={{ maxHeight: expanded ? 180 : 0 }}
        >
          <div className="pt-2.5 flex flex-wrap gap-[3px]">
            {volumes?.map(v => (
              <VolumeTile key={v.id} volume={v} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
