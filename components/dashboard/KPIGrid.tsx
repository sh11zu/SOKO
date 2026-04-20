import {
  BookMarked, Layers, Heart, BookOpen,
  Receipt, Package, TrendingUp, Wallet,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { TrendBadge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils'
import type { DashboardStats } from '@/types'

interface KPIStatCardProps {
  label: string
  value: string | number
  unit?: string
  trend?: number
  icon: React.ReactNode
  accent?: boolean
}

function KPIStatCard({ label, value, unit, trend, icon, accent }: KPIStatCardProps) {
  return (
    <Card hover className="flex flex-col gap-[10px]">
      <div className="flex items-start justify-between">
        <span className="text-[12px] text-[#5e5e72]">{label}</span>
        <div
          className="w-[30px] h-[30px] rounded-[8px] flex items-center justify-center shrink-0 text-[#7c6af7] transition-colors text-[15px]"
          style={{ background: 'rgba(124,106,247,0.1)', border: '1px solid rgba(124,106,247,0.2)' }}
        >
          {icon}
        </div>
      </div>
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-[26px] font-bold text-[#f0f0f4] tabular-nums leading-none" style={{ letterSpacing: '-0.03em' }}>
            {value}
          </p>
          {unit && <p className="text-[12px] text-[#5e5e72] mt-1">{unit}</p>}
        </div>
        {trend !== undefined && <TrendBadge trend={trend} />}
      </div>
    </Card>
  )
}

export function KPIGrid({ stats }: { stats: DashboardStats }) {
  const ownRatio = Math.round((stats.ownedVolumes / stats.totalVolumes) * 100)

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <KPIStatCard
        label="Séries"
        value={stats.totalSeries}
        icon={<BookMarked size={16} />}
        accent
        trend={8}
      />
      <KPIStatCard
        label="Volumes totaux"
        value={stats.totalVolumes}
        icon={<Layers size={16} />}
        accent
        trend={12}
      />
      <KPIStatCard
        label="Volumes possédés"
        value={stats.ownedVolumes}
        unit={`${ownRatio}% de la collection`}
        icon={<Package size={16} />}
        trend={5}
      />
      <KPIStatCard
        label="Dépenses totales"
        value={formatPrice(stats.totalSpent)}
        icon={<Wallet size={16} />}
        trend={18}
      />
      <KPIStatCard
        label="Wishlist"
        value={stats.wishlistCount}
        unit="volumes souhaités"
        icon={<Heart size={16} />}
      />
      <KPIStatCard
        label="Pile à lire"
        value={stats.readingListCount}
        unit="séries en cours"
        icon={<BookOpen size={16} />}
      />
      <KPIStatCard
        label="Factures en attente"
        value={stats.pendingInvoices}
        icon={<Receipt size={16} />}
      />
      <KPIStatCard
        label="En transit"
        value={stats.volumesInTransit}
        unit="volumes"
        icon={<TrendingUp size={16} />}
      />
    </div>
  )
}
