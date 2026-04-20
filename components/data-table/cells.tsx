import { cn } from '@/lib/utils'
import { formatPrice, formatDate } from '@/lib/utils'
import { CountPill, RoleBadge, AudienceBadge } from '@/components/ui/Badge'
import type { AuthorRef } from '@/types'

// Cellule prix
export function PriceCell({ value }: { value: number | null | undefined }) {
  if (value == null) return <span className="text-text-muted">—</span>
  return <span className="tabular-nums font-medium text-text-primary">{formatPrice(value)}</span>
}

// Cellule date
export function DateCell({ value }: { value: string | null | undefined }) {
  if (!value) return <span className="text-text-muted">—</span>
  return <span className="text-text-secondary tabular-nums">{formatDate(value)}</span>
}

// Cellule count (colonne sans nom)
export function CountCell({ count, className }: { count: number; className?: string }) {
  return (
    <div className={cn('flex justify-center', className)}>
      <CountPill count={count} />
    </div>
  )
}

// Cellule auteurs avec rôles (inline compact)
export function AuthorsCell({ authors }: { authors: AuthorRef[] }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {authors.map(a => (
        <span key={a.id} className="flex items-center gap-1" title={`${a.name} — ${a.role}`}>
          <RoleBadge role={a.role} />
          <span className="text-xs text-text-secondary">{a.name.split(' ').pop()}</span>
        </span>
      ))}
    </div>
  )
}

// Cellule auteurs compacte (ligne unique, rôles en icônes)
export function AuthorsCellCompact({ authors }: { authors: AuthorRef[] }) {
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {authors.map(a => (
        <span key={a.id} title={`${a.name} — ${a.role}`} className="flex items-center gap-1">
          <RoleBadge role={a.role} />
        </span>
      ))}
      <span className="text-xs text-text-secondary truncate max-w-[100px]">
        {authors.map(a => a.name.split(' ').slice(-1)[0]).join(', ')}
      </span>
    </div>
  )
}

// Cellule texte primaire (titre principal)
export function PrimaryCell({
  main,
  sub,
}: {
  main: string
  sub?: string
}) {
  return (
    <div>
      <p className="text-sm font-medium text-text-primary leading-tight">{main}</p>
      {sub && <p className="text-xs text-text-muted mt-0.5">{sub}</p>}
    </div>
  )
}

// Cellule référence monospace
export function RefCell({ value }: { value: string }) {
  return (
    <span className="font-mono text-xs text-accent/80 bg-accent/10 px-1.5 py-0.5 rounded border border-accent/15">
      {value}
    </span>
  )
}

// Cellule audience
export function AudienceCell({ audience }: { audience: string }) {
  return <AudienceBadge audience={audience} />
}

// Cellule roles (liste)
export function RolesCell({ roles }: { roles: string[] }) {
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {roles.map(role => (
        <RoleBadge key={role} role={role as any} />
      ))}
    </div>
  )
}

// Cellule pays avec drapeau emoji
export function CountryCell({ country }: { country: string }) {
  const flags: Record<string, string> = {
    France: '🇫🇷',
    Japon: '🇯🇵',
    'Corée du Sud': '🇰🇷',
    Chine: '🇨🇳',
    USA: '🇺🇸',
  }
  return (
    <span className="flex items-center gap-1.5 text-sm text-text-secondary">
      <span>{flags[country] ?? '🌍'}</span>
      {country}
    </span>
  )
}

// Cellule code éditeur monospace
export function CodeCell({ code }: { code: string }) {
  return (
    <span className="font-mono text-xs font-semibold text-text-muted bg-bg-elevated px-2 py-0.5 rounded border border-bg-border">
      {code}
    </span>
  )
}

// Cellule numéro de volume
export function VolumeNumberCell({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center justify-center w-8 h-6 rounded bg-bg-elevated border border-bg-border text-xs font-bold tabular-nums text-text-primary">
      {n}
    </span>
  )
}
