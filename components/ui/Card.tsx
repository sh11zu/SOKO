import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({ children, className, hover = false, padding = 'md' }: CardProps) {
  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  }
  return (
    <div
      className={cn(
        'rounded-xl bg-bg-card border border-bg-border shadow-card',
        hover && 'hover:shadow-card-hover hover:border-bg-elevated cursor-pointer transition-all duration-200',
        paddings[padding],
        className,
      )}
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
    <Card className={cn('flex flex-col gap-3', className)}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wide">{label}</p>
        {icon && (
          <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
            {icon}
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-text-primary tabular-nums">
          {value}
          {unit && <span className="text-sm font-normal text-text-muted ml-1">{unit}</span>}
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
        <div className="w-12 h-12 rounded-xl bg-bg-elevated border border-bg-border flex items-center justify-center text-text-muted mb-4">
          {icon}
        </div>
      )}
      <p className="text-sm font-medium text-text-secondary">{title}</p>
      {description && (
        <p className="text-xs text-text-muted mt-1 max-w-xs">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
