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
    <div
      className="transition-all duration-200"
      style={{
        background: 'rgba(14,14,22,0.72)',
        backdropFilter: 'blur(20px)',
        border: isFinished
          ? '1px solid rgba(52,211,153,0.22)'
          : '1px solid rgba(42,42,58,0.7)',
        borderRadius: 14,
        padding: 16,
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
      }}
    >
      <div className="flex gap-[13px]">
        {/* Icon */}
        <div
          className="w-[38px] h-[38px] rounded-[11px] shrink-0 flex items-center justify-center text-base"
          style={isFinished ? {
            background: 'rgba(52,211,153,0.1)',
            border: '1px solid rgba(52,211,153,0.25)',
          } : {
            background: 'rgba(124,106,247,0.1)',
            border: '1px solid rgba(124,106,247,0.25)',
          }}
        >
          {isFinished ? '✓' : '📖'}
        </div>

        <div className="flex-1 min-w-0">
          {/* Title + badges */}
          <div className="flex flex-wrap items-center gap-[5px] mb-[5px]">
            <span className="text-[13px] font-semibold text-[#f0f0f4]">{item.seriesName}</span>
            <AudienceBadge audience={item.audience} />
            <SeriesStatusBadge status={item.status} />
          </div>

          {/* Status pill */}
          {isFinished ? (
            <div
              className="text-[11px] mb-2 inline-block px-2 py-0.5 rounded-[6px]"
              style={{
                color: '#34d399',
                background: 'rgba(52,211,153,0.08)',
                border: '1px solid rgba(52,211,153,0.2)',
              }}
            >
              Série complète lue !
            </div>
          ) : (
            <div className="mb-2">
              <span
                className="text-[11px] px-2 py-0.5 rounded-[6px]"
                style={{
                  background: 'rgba(124,106,247,0.1)',
                  border: '1px solid rgba(124,106,247,0.2)',
                  color: '#7c6af7',
                }}
              >
                En cours · Tome {item.currentVolume ?? item.readVolumes}
              </span>
            </div>
          )}

          {/* Progress bar */}
          <div className="flex items-center gap-2.5">
            <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(42,42,58,0.5)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${readPct}%`,
                  background: isFinished
                    ? 'linear-gradient(90deg, #34d399, #6ee7b7)'
                    : 'linear-gradient(90deg, #7c6af7, #9585f8)',
                  boxShadow: isFinished
                    ? '0 0 8px rgba(52,211,153,0.45)'
                    : '0 0 8px rgba(124,106,247,0.45)',
                }}
              />
            </div>
            <span className="text-[11px] text-[#5e5e72] whitespace-nowrap">
              {item.readVolumes}/{item.ownedVolumes} · {readPct}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
