// ============================================================
// SOKO — Mappers SQL → TypeScript
// Traduit les valeurs ENUM de la DB vers les types UI
// ============================================================

import type {
  SeriesStatus, ReleaseStatus, OwnershipStatus,
  InvoiceStatus, Country, Audience, AuthorRole,
} from '@/types'

// Statut de publication d'une série
export function mapSeriesStatus(db: string): SeriesStatus {
  const map: Record<string, SeriesStatus> = {
    EN_COURS:   'En cours',
    TERMINEE:   'Terminée',
    ABANDONNEE: 'Abandonnée',
    EN_PAUSE:   'En pause',
  }
  return map[db] ?? 'En cours'
}

// Statut de parution d'un volume
export function mapReleaseStatus(db: string): ReleaseStatus {
  return db === 'A_PARAITRE' ? 'À paraître' : 'Sorti'
}

// Statut de possession d'un volume
export function mapOwnershipStatus(db: string): OwnershipStatus {
  const map: Record<string, OwnershipStatus> = {
    NON_POSSEDE: 'Non possédé',
    POSSEDE:     'Possédé',
    PERDU:       'Perdu',
    VENDU:       'Vendu',
    PRETE:       'Prêté',
  }
  return map[db] ?? 'Possédé'
}

// Statut d'une facture
export function mapInvoiceStatus(db: string): InvoiceStatus {
  const map: Record<string, InvoiceStatus> = {
    INCOMPLETE: 'Incomplète',
    IN_TRANSIT: 'En transit',
    CLOSED:     'Clôturée',
  }
  return map[db] ?? 'Incomplète'
}

// Pays d'un éditeur
export function mapCountry(db: string): Country {
  const map: Record<string, Country> = {
    FRANCE:       'France',
    COREE_DU_SUD: 'Corée du Sud',
    JAPON:        'Japon',
    CHINE:        'Chine',
    USA:          'USA',
  }
  return map[db] ?? 'France'
}

// Public visé (stocker tel quel depuis audiences.name)
export function mapAudience(name: string): Audience {
  return name as Audience
}

// Rôle auteur (stocker depuis author_roles.name)
export function mapAuthorRole(name: string): AuthorRole {
  return name as AuthorRole
}

// Calcul de la référence série : {publisher_code}{audience_id}{series.ids}
// ex: PIK7034
export function buildSeriesReference(
  publisherCode: string,
  audienceId: number,
  seriesIds: string,
): string {
  return `${publisherCode}${audienceId}${seriesIds}`
}

// Calcul de l'IDSK volume : {series_reference}{volume_number_padded_3}
// ex: PIK7034001
export function buildVolumeIdsk(
  seriesReference: string,
  volumeNumber: number,
): string {
  return `${seriesReference}${String(volumeNumber).padStart(3, '0')}`
}

// Mensualité d'une facture depuis sa date d'achat
// ex: "avril 2026"
export function buildMonthLabel(purchaseDate: Date | string): string {
  const date = typeof purchaseDate === 'string' ? new Date(purchaseDate) : purchaseDate
  return new Intl.DateTimeFormat('fr-FR', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}
