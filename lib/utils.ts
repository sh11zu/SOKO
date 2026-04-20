import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { OwnershipStatus, SeriesStatus, InvoiceStatus, ReleaseStatus, WishlistPriority } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(value: number | null | undefined): string {
  if (value == null) return '—'
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value)
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—'
  return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(iso))
}

export function padNumber(n: number, digits = 3): string {
  return String(n).padStart(digits, '0')
}

export function seriesStatusColor(status: SeriesStatus): string {
  switch (status) {
    case 'En cours':   return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
    case 'Terminée':   return 'text-sky-400 bg-sky-400/10 border-sky-400/20'
    case 'Abandonnée': return 'text-rose-400 bg-rose-400/10 border-rose-400/20'
    case 'En pause':   return 'text-amber-400 bg-amber-400/10 border-amber-400/20'
  }
}

export function ownershipStatusColor(status: OwnershipStatus): string {
  switch (status) {
    case 'Possédé':     return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
    case 'Non possédé': return 'text-zinc-500 bg-zinc-500/10 border-zinc-500/20'
    case 'Perdu':       return 'text-rose-400 bg-rose-400/10 border-rose-400/20'
    case 'Vendu':       return 'text-orange-400 bg-orange-400/10 border-orange-400/20'
    case 'Prêté':       return 'text-violet-400 bg-violet-400/10 border-violet-400/20'
  }
}

export function invoiceStatusColor(status: InvoiceStatus): string {
  switch (status) {
    case 'Clôturée':   return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
    case 'En transit': return 'text-amber-400 bg-amber-400/10 border-amber-400/20'
    case 'Incomplète': return 'text-rose-400 bg-rose-400/10 border-rose-400/20'
  }
}

export function releaseStatusColor(status: ReleaseStatus): string {
  switch (status) {
    case 'Sorti':      return 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20'
    case 'À paraître': return 'text-violet-400 bg-violet-400/10 border-violet-400/20'
  }
}

export function priorityColor(priority: WishlistPriority): string {
  switch (priority) {
    case 'Haute':   return 'text-rose-400 bg-rose-400/10 border-rose-400/20'
    case 'Moyenne': return 'text-amber-400 bg-amber-400/10 border-amber-400/20'
    case 'Basse':   return 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20'
  }
}

export function audienceLabel(audience: string): string {
  return audience
}

export function roleColor(role: string): string {
  switch (role) {
    case 'Mangaka':           return 'text-violet-400 bg-violet-400/10'
    case 'Scénario':          return 'text-sky-400 bg-sky-400/10'
    case 'Chara-design':      return 'text-pink-400 bg-pink-400/10'
    case 'Histoire originale': return 'text-amber-400 bg-amber-400/10'
    default:                   return 'text-zinc-400 bg-zinc-400/10'
  }
}
