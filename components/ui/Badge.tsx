import { cn } from '@/lib/utils'
import type {
  SeriesStatus, OwnershipStatus, InvoiceStatus,
  ReleaseStatus, WishlistPriority, AuthorRole,
} from '@/types'
import {
  seriesStatusColor, ownershipStatusColor, invoiceStatusColor,
  releaseStatusColor, priorityColor, roleColor,
} from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'outline' | 'solid'
}

export function Badge({ children, className, variant = 'outline' }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap',
      variant === 'outline' && 'border-current',
      variant === 'solid' && 'border-transparent',
      variant === 'default' && 'border-bg-border bg-bg-elevated text-text-secondary',
      className,
    )}>
      {children}
    </span>
  )
}

export function SeriesStatusBadge({ status }: { status: SeriesStatus }) {
  return (
    <Badge className={seriesStatusColor(status)}>
      {status}
    </Badge>
  )
}

export function OwnershipBadge({ status }: { status: OwnershipStatus }) {
  return (
    <Badge className={ownershipStatusColor(status)}>
      {status}
    </Badge>
  )
}

export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const dot: Record<InvoiceStatus, string> = {
    'Clôturée': 'bg-emerald-400',
    'En transit': 'bg-amber-400',
    'Incomplète': 'bg-rose-400',
  }
  return (
    <Badge className={cn(invoiceStatusColor(status), 'gap-1.5')}>
      <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dot[status])} />
      {status}
    </Badge>
  )
}

export function ReleaseStatusBadge({ status }: { status: ReleaseStatus }) {
  return (
    <Badge className={releaseStatusColor(status)}>
      {status}
    </Badge>
  )
}

export function PriorityBadge({ priority }: { priority: WishlistPriority }) {
  return (
    <Badge className={priorityColor(priority)}>
      {priority}
    </Badge>
  )
}

export function RoleBadge({ role }: { role: AuthorRole }) {
  const abbrev: Record<AuthorRole, string> = {
    'Mangaka': 'MK',
    'Scénario': 'SC',
    'Chara-design': 'CD',
    'Histoire originale': 'HO',
  }
  return (
    <span
      title={role}
      className={cn(
        'inline-flex items-center justify-center w-6 h-6 rounded text-xs font-bold border border-current/20',
        roleColor(role),
      )}
    >
      {abbrev[role]}
    </span>
  )
}

export function AudienceBadge({ audience }: { audience: string }) {
  const colors: Record<string, string> = {
    Shonen:  'text-sky-400 bg-sky-400/10 border-sky-400/20',
    Seinen:  'text-violet-400 bg-violet-400/10 border-violet-400/20',
    Shojo:   'text-pink-400 bg-pink-400/10 border-pink-400/20',
    Josei:   'text-rose-400 bg-rose-400/10 border-rose-400/20',
    Kodomo:  'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    Yaoi:    'text-fuchsia-400 bg-fuchsia-400/10 border-fuchsia-400/20',
    Yuri:    'text-teal-400 bg-teal-400/10 border-teal-400/20',
    Hentai:  'text-red-400 bg-red-400/10 border-red-400/20',
    Book:    'text-amber-400 bg-amber-400/10 border-amber-400/20',
    Special: 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20',
  }
  return (
    <Badge className={colors[audience] ?? 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20'}>
      {audience}
    </Badge>
  )
}

export function CountPill({ count, className }: { count: number; className?: string }) {
  return (
    <span className={cn(
      'inline-flex items-center justify-center min-w-[28px] h-5 px-1.5 rounded-full text-xs font-semibold bg-bg-elevated text-text-muted border border-bg-border',
      className,
    )}>
      {count}
    </span>
  )
}

export function TrendBadge({ trend }: { trend: number }) {
  const isPositive = trend >= 0
  return (
    <span className={cn(
      'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-medium',
      isPositive
        ? 'text-emerald-400 bg-emerald-400/10'
        : 'text-rose-400 bg-rose-400/10',
    )}>
      {isPositive ? '↑' : '↓'} {Math.abs(trend)}%
    </span>
  )
}
