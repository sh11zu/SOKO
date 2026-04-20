import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  active?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({ children, className, hover = false, active = false, padding = 'md' }: CardProps) {
  const paddings = {
    none: '',
    sm:   'p-3',
    md:   'p-4',
    lg:   'p-6',
  }
  return (
    <div
      className={cn(
        'rounded-[14px] transition-all duration-200',
        hover && 'card-lift',
        paddings[padding],
        className,
      )}
      style={{
        background: 'rgba(14,14,22,0.72)',
        backdropFilter: 'blur(20px) saturate(150%)',
        border: active
          ? '1px solid rgba(124,106,247,0.32)'
          : '1px solid rgba(42,42,58,0.7)',
        boxShadow: active
          ? '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)'
          : '0 2px 8px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.02)',
      }}
    >
      {children}
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string | number
  unit?: string
  trend?: number
  trendLabel?: string
  icon?: React.ReactNode
  className?: string
}

export function StatCard({ label, value, unit, trend, trendLabel, icon, className }: StatCardProps) {
  const isPositive = trend !== undefined && trend >= 0
  return (
    <Card hover className={cn('flex flex-col gap-4', className)}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wider text-[#5e5e72]">{label}</p>
        {icon && (
          <div className="w-[30px] h-[30px] rounded-lg shrink-0 flex items-center justify-center text-[#7c6af7] transition-colors"
            style={{ background: 'rgba(124,106,247,0.1)', border: '1px solid rgba(124,106,247,0.2)' }}>
            {icon}
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-[#f0f0f4] tabular-nums">
          {value}
          {unit && <span className="text-sm font-normal text-[#5e5e72] ml-1">{unit}</span>}
        </p>
        {trend !== undefined && (
          <p className={cn(
            'text-xs mt-1 font-medium',
            isPositive ? 'text-emerald-400' : 'text-rose-400',
          )}>
            {isPositive ? '↑' : '↓'} {Math.abs(trend)}% {trendLabel ?? 'vs mois dernier'}
          </p>
        )}
      </div>
    </Card>
  )
}

export function EmptyState({
  title,
  description,
  icon,
  action,
}: {
  title: string
  description?: string
  icon?: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && (
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-[#5e5e72] mb-4"
          style={{ background: 'rgba(20,20,32,0.8)', border: '1px solid #2a2a3a' }}>
          {icon}
        </div>
      )}
      <p className="text-sm font-medium text-[#9898ac]">{title}</p>
      {description && (
        <p className="text-xs text-[#5e5e72] mt-1 max-w-xs">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
