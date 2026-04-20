// ============================================================
// SOKO — Types globaux (alignés sur le schéma SQL réel)
// ============================================================

// --- Enums / unions ---

// Aligné sur la table `audiences` de la DB
export type Audience =
  | 'Special' | 'Hentai' | 'Josei' | 'Kodomo'
  | 'Book' | 'Seinen' | 'Shojo' | 'Shonen'
  | 'Yaoi' | 'Yuri'

// Aligné sur series.publication_status ENUM
export type SeriesStatus = 'En cours' | 'Terminée' | 'Abandonnée' | 'En pause'

// Aligné sur volumes.release_status ENUM
export type ReleaseStatus = 'Sorti' | 'À paraître'

// Aligné sur volumes.ownership_status ENUM
export type OwnershipStatus = 'Possédé' | 'Non possédé' | 'Perdu' | 'Vendu' | 'Prêté'

// Aligné sur invoices.status ENUM
export type InvoiceStatus = 'Incomplète' | 'En transit' | 'Clôturée'

// Aligné sur editions.type ENUM
export type EditionType = 'REG' | 'SPE'

// Aligné sur author_roles.name
export type AuthorRole = 'Scénario' | 'Mangaka' | 'Chara-design' | 'Histoire originale'

// Aligné sur publishers.country ENUM
export type Country = 'France' | 'Corée du Sud' | 'Japon' | 'Chine' | 'USA'

// Priorité wishlist (calculée depuis wishlist_items.priority TINYINT)
export type WishlistPriority = 'Haute' | 'Moyenne' | 'Basse'

// --- Entités de base ---

export interface Publisher {
  id: number
  name: string
  country: Country
  code: string // 3 lettres, ex: PIK
  seriesCount: number
}

export interface Author {
  id: number
  name: string
  roles: AuthorRole[]
  seriesCount: number
}

export interface AuthorRef {
  id: number
  name: string
  role: AuthorRole
}

export interface Genre {
  id: number
  name: string
  seriesCount: number
}

export interface AudienceData {
  id: number
  name: string
  seriesCount: number
}

export interface Location {
  id: number
  name: string
  description: string | null
  volumeCount: number
}

export interface Edition {
  id: number
  name: string
  type: EditionType
  volumeCount: number
}

export interface Buyer {
  id: number
  name: string
  volumeCount: number
}

// Un Vendor = une paire (vendeur, localisation) depuis vendor_locations
export interface Vendor {
  id: number       // vendor_locations.id
  name: string     // vendors.name
  location: string // locations.location
  invoiceCount: number
}

// --- Séries ---

export interface SeriesRow {
  id: number
  ids: string       // ex: "034" — CHAR(3) en DB
  name: string
  audience: Audience
  publisher: Publisher
  authors: AuthorRef[]
  status: SeriesStatus
  volumeCount: number
  reference: string  // calculé: publisher.code + audience_id + ids — ex: PIK7034
}

// --- Volumes ---

export interface VolumeRow {
  id: number
  idsk: string          // calculé: series.reference + volume_number 3 digits — ex: PIK7034001
  isbn: string | null
  seriesName: string
  seriesId: number
  volumeNumber: number
  edition: Edition
  publisher: Publisher
  audience: Audience
  seriesStatus: SeriesStatus
  authors: AuthorRef[]
  invoiceNumber: string | null
  publisherPrice: number | null   // series.publisher_price
  purchasePrice: number | null    // invoice_items.purchase_price
  title: string | null            // volumes.title (optionnel)
  location: Location | null       // storage_locations
  releaseStatus: ReleaseStatus
  ownershipStatus: OwnershipStatus
}

// --- Factures ---

export interface InvoiceRow {
  id: number
  number: string       // invoice_number ex: F20260401
  monthLabel: string   // calculé depuis purchase_date — ex: "avril 2026"
  buyer: Buyer
  vendor: Vendor       // via vendor_location_id → vendor + location
  purchaseDate: string // ISO date
  receptionDate: string | null
  status: InvoiceStatus
  volumeCount: number
  totalAmount: number | null // somme invoice_items.purchase_price
}

// --- Mangathèque ---

export interface LibrarySeriesCard {
  id: number
  name: string
  reference: string
  audience: Audience
  publisher: Publisher
  authors: AuthorRef[]
  status: SeriesStatus
  volumeCount: number
  ownedCount: number
  coverUrl: string | null
  genres: Genre[]
}

export interface LibraryVolume {
  id: number
  volumeNumber: number
  idsk: string
  ownershipStatus: OwnershipStatus
  releaseStatus: ReleaseStatus
  coverUrl: string | null
  title: string | null
}

// --- Wishlist ---

export interface WishlistItem {
  id: number
  seriesName: string
  volumeNumber: number | null // null = série entière
  publisher: Publisher
  audience: Audience
  priority: WishlistPriority
  estimatedPrice: number | null
  coverUrl: string | null
  addedAt: string
  note: string | null
}

// --- Pile à lire ---

export interface ReadingProgressItem {
  id: number
  seriesName: string
  reference: string
  totalVolumes: number
  ownedVolumes: number
  readVolumes: number
  currentVolume: number | null
  coverUrl: string | null
  status: SeriesStatus
  audience: Audience
  publisher: Publisher
}

// --- Dashboard ---

export interface DashboardKPI {
  label: string
  value: number | string
  unit?: string
  trend?: number
  trendLabel?: string
  icon?: string
}

export interface MonthlyPurchaseData {
  month: string
  count: number
  amount: number
}

export interface PublisherDistribution {
  name: string
  count: number
  color: string
}

export interface AudienceDistribution {
  name: string
  count: number
  color: string
}

export interface GenreDistribution {
  name: string
  count: number
}

export interface DashboardStats {
  totalSeries: number
  totalVolumes: number
  ownedVolumes: number
  wishlistCount: number
  readingListCount: number
  totalSpent: number
  monthlyPurchases: MonthlyPurchaseData[]
  publisherDistribution: PublisherDistribution[]
  audienceDistribution: AudienceDistribution[]
  genreDistribution: GenreDistribution[]
  pendingInvoices: number
  volumesInTransit: number
}

// --- Navigation ---

export interface NavItem {
  label: string
  href: string
  icon: string
  count?: number
}

export interface NavSection {
  label: string
  items: NavItem[]
}

// --- Table helpers ---

export type SortDirection = 'asc' | 'desc'

export interface SortConfig {
  key: string
  direction: SortDirection
}

export interface FilterConfig {
  key: string
  value: string
}

export interface TableState {
  search: string
  sort: SortConfig | null
  filters: FilterConfig[]
  page: number
  pageSize: number
}
