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
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-text-muted">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${accent ? 'bg-accent/15 text-accent border border-accent/20' : 'bg-bg-elevated text-text-muted border border-bg-border'}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-3xl font-bold text-text-primary tabular-nums leading-none">
            {value}
          </p>
          {unit && <p className="text-xs text-text-muted mt-1">{unit}</p>}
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
