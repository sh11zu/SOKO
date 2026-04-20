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
      'badge-el inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap',
      variant === 'outline' && 'border-current',
      variant === 'solid'   && 'border-transparent',
      variant === 'default' && 'border-[#2a2a3a] bg-[rgba(20,20,32,0.8)] text-[#9898ac]',
      className,
    )}>
      {children}
    </span>
  )
}

export function SeriesStatusBadge({ status }: { status: SeriesStatus }) {
  const map: Record<string, { color: string; bg: string; border: string; glow: string; pulse: boolean }> = {
    'En cours':   { color: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.22)',  glow: 'rgba(52,211,153,0.22)',  pulse: true  },
    'Terminée':   { color: '#38bdf8', bg: 'rgba(56,189,248,0.1)',  border: 'rgba(56,189,248,0.22)',  glow: 'rgba(56,189,248,0.18)',  pulse: false },
    'Abandonnée': { color: '#fb7185', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.22)', glow: 'rgba(251,113,133,0.18)', pulse: false },
    'En pause':   { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.22)',  glow: 'rgba(251,191,36,0.18)',  pulse: false },
  }
  const c = map[status] ?? map['En cours']
  return (
    <span
      className="badge-el inline-flex items-center gap-[5px] px-2 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap"
      style={{ color: c.color, background: c.bg, borderColor: c.border }}
    >
      <span
        className={cn('w-1.5 h-1.5 rounded-full shrink-0', c.pulse && 'pulse-dot')}
        style={{ background: c.color }}
      />
      {status}
    </span>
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
  const map: Record<string, { color: string; bg: string; border: string; blink: boolean }> = {
    'Clôturée':   { color: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.22)',  blink: false },
    'En transit': { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.22)',  blink: true  },
    'Incomplète': { color: '#fb7185', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.22)', blink: false },
  }
  const c = map[status] ?? map['Clôturée']
  return (
    <span
      className="badge-el inline-flex items-center gap-[5px] px-2 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap"
      style={{ color: c.color, background: c.bg, borderColor: c.border }}
    >
      <span
        className={cn('w-1.5 h-1.5 rounded-full shrink-0', c.blink && 'blink-dot')}
        style={{ background: c.color }}
      />
      {status}
    </span>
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
  const map: Record<string, { color: string; bg: string; border: string; icon: string }> = {
    'Haute':   { color: '#fb7185', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.22)', icon: '▲' },
    'Moyenne': { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.22)',  icon: '–' },
    'Basse':   { color: '#71717a', bg: 'rgba(113,113,122,0.1)', border: 'rgba(113,113,122,0.22)', icon: '▼' },
  }
  const c = map[priority] ?? map['Basse']
  return (
    <span
      className="badge-el inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap"
      style={{ color: c.color, background: c.bg, borderColor: c.border }}
    >
      <span style={{ fontSize: 8 }}>{c.icon}</span>
      {priority}
    </span>
  )
}

export function RoleBadge({ role }: { role: AuthorRole }) {
  const abbrev: Record<AuthorRole, string> = {
    'Mangaka': 'MK',
    'Scénario': 'SC',
    'Chara-design': 'CD',
    'Histoire originale': 'HO',
  }
  const map: Record<string, { color: string; bg: string; border: string }> = {
    'Mangaka':            { color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', border: 'rgba(167,139,250,0.28)' },
    'Scénario':           { color: '#38bdf8', bg: 'rgba(56,189,248,0.12)',  border: 'rgba(56,189,248,0.28)' },
    'Chara-design':       { color: '#f472b6', bg: 'rgba(244,114,182,0.12)', border: 'rgba(244,114,182,0.28)' },
    'Histoire originale': { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',  border: 'rgba(251,191,36,0.28)' },
  }
  const c = map[role] ?? map['Mangaka']
  return (
    <span
      title={role}
      className="badge-el inline-flex items-center justify-center w-6 h-6 rounded-[6px] text-[10px] font-bold border"
      style={{ color: c.color, background: c.bg, borderColor: c.border }}
    >
      {abbrev[role] ?? role.slice(0, 2).toUpperCase()}
    </span>
  )
}

export function AudienceBadge({ audience }: { audience: string }) {
  const map: Record<string, { color: string; bg: string; border: string }> = {
    Shonen:  { color: '#38bdf8', bg: 'rgba(56,189,248,0.1)',  border: 'rgba(56,189,248,0.22)' },
    Seinen:  { color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.22)' },
    Shojo:   { color: '#f472b6', bg: 'rgba(244,114,182,0.1)', border: 'rgba(244,114,182,0.22)' },
    Josei:   { color: '#fb7185', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.22)' },
    Kodomo:  { color: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.22)' },
    Yaoi:    { color: '#e879f9', bg: 'rgba(232,121,249,0.1)', border: 'rgba(232,121,249,0.22)' },
    Yuri:    { color: '#2dd4bf', bg: 'rgba(45,212,191,0.1)',  border: 'rgba(45,212,191,0.22)' },
    Hentai:  { color: '#f87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.22)' },
    Book:    { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.22)' },
    Special: { color: '#71717a', bg: 'rgba(113,113,122,0.1)', border: 'rgba(113,113,122,0.22)' },
  }
  const c = map[audience] ?? { color: '#71717a', bg: 'rgba(113,113,122,0.1)', border: 'rgba(113,113,122,0.22)' }
  return (
    <span
      className="badge-el inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap"
      style={{ color: c.color, background: c.bg, borderColor: c.border }}
    >
      {audience}
    </span>
  )
}

export function CountPill({ count, accent, className }: { count: number; accent?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'pill-pop inline-flex items-center justify-center min-w-[26px] h-5 px-1.5 rounded-full text-[11px] font-semibold border',
        className,
      )}
      style={accent ? {
        background: 'rgba(124,106,247,0.15)',
        color: '#7c6af7',
        border: '1px solid rgba(124,106,247,0.28)',
      } : {
        background: 'rgba(20,20,32,0.8)',
        color: '#5e5e72',
        border: '1px solid #2a2a3a',
      }}
    >
      {count}
    </span>
  )
}

export function TrendBadge({ trend }: { trend: number }) {
  const isPositive = trend >= 0
  return (
    <span
      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[6px] text-[11px] font-medium"
      style={isPositive ? {
        color: '#34d399',
        background: 'rgba(52,211,153,0.1)',
      } : {
        color: '#fb7185',
        background: 'rgba(251,113,133,0.1)',
      }}
    >
      {isPositive ? '↑' : '↓'} {Math.abs(trend)}%
    </span>
  )
}
