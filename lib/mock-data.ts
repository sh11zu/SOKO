// ============================================================
// SOKO — Données de démonstration
// ============================================================

import type {
  Publisher, Author, Genre, Location, Edition,
  Buyer, Vendor, SeriesRow, VolumeRow, InvoiceRow,
  LibrarySeriesCard, LibraryVolume, WishlistItem,
  ReadingProgressItem, DashboardStats
} from '@/types'

// ---- Éditeurs ----
export const PUBLISHERS: Publisher[] = [
  { id: 1, name: 'Pika Édition', country: 'France', code: 'PIK', seriesCount: 12 },
  { id: 2, name: 'Kana', country: 'France', code: 'KAN', seriesCount: 9 },
  { id: 3, name: 'Glénat Manga', country: 'France', code: 'GLE', seriesCount: 7 },
  { id: 4, name: 'Kurokawa', country: 'France', code: 'KUR', seriesCount: 8 },
  { id: 5, name: 'Delcourt / Tonkam', country: 'France', code: 'DEL', seriesCount: 6 },
  { id: 6, name: 'Shueisha', country: 'Japon', code: 'SHU', seriesCount: 3 },
  { id: 7, name: 'Viz Media', country: 'USA', code: 'VIZ', seriesCount: 2 },
  { id: 8, name: 'Ki-oon', country: 'France', code: 'KIO', seriesCount: 5 },
]

// ---- Auteurs ----
export const AUTHORS: Author[] = [
  { id: 1, name: 'Hajime Isayama', roles: ['Mangaka'], seriesCount: 1 },
  { id: 2, name: 'Kentaro Miura', roles: ['Mangaka'], seriesCount: 1 },
  { id: 3, name: 'Yuki Tabata', roles: ['Mangaka', 'Scénario'], seriesCount: 1 },
  { id: 4, name: 'Makoto Yukimura', roles: ['Mangaka', 'Scénario'], seriesCount: 1 },
  { id: 5, name: 'Tsugumi Ohba', roles: ['Scénario'], seriesCount: 2 },
  { id: 6, name: 'Takeshi Obata', roles: ['Mangaka'], seriesCount: 2 },
  { id: 7, name: 'Naoki Urasawa', roles: ['Mangaka', 'Scénario'], seriesCount: 2 },
  { id: 8, name: 'Kazue Kato', roles: ['Mangaka', 'Scénario'], seriesCount: 1 },
  { id: 9, name: 'Akira Toriyama', roles: ['Mangaka', 'Scénario', 'Histoire originale'], seriesCount: 3 },
  { id: 10, name: 'Hiromu Arakawa', roles: ['Mangaka', 'Scénario'], seriesCount: 2 },
]

// ---- Genres ----
export const GENRES: Genre[] = [
  { id: 1, name: 'Action', seriesCount: 8 },
  { id: 2, name: 'Aventure', seriesCount: 10 },
  { id: 3, name: 'Fantasy', seriesCount: 7 },
  { id: 4, name: 'Science-fiction', seriesCount: 4 },
  { id: 5, name: 'Horreur', seriesCount: 2 },
  { id: 6, name: 'Comédie', seriesCount: 3 },
  { id: 7, name: 'Drame', seriesCount: 5 },
  { id: 8, name: 'Historique', seriesCount: 3 },
  { id: 9, name: 'Psychologique', seriesCount: 4 },
  { id: 10, name: 'Slice of life', seriesCount: 2 },
]

// ---- Emplacements ----
export const LOCATIONS: Location[] = [
  { id: 1, name: 'Bibliothèque A', description: 'Étagère principale, niveau 1', volumeCount: 45 },
  { id: 2, name: 'Bibliothèque B', description: 'Étagère principale, niveau 2', volumeCount: 38 },
  { id: 3, name: 'Bureau', description: 'Rangement bureau, colonne droite', volumeCount: 12 },
  { id: 4, name: 'Salon', description: 'Meuble salon', volumeCount: 8 },
  { id: 5, name: 'Stockage', description: 'Cartons en cave', volumeCount: 22 },
]

// ---- Éditions ----
export const EDITIONS: Edition[] = [
  { id: 1, name: 'Standard', type: 'REG', volumeCount: 89 },
  { id: 2, name: 'Perfect', type: 'SPE', volumeCount: 14 },
  { id: 3, name: 'Collector', type: 'SPE', volumeCount: 4 },
  { id: 4, name: 'Intégrale', type: 'SPE', volumeCount: 7 },
  { id: 5, name: 'Coffret', type: 'SPE', volumeCount: 3 },
]

// ---- Acheteurs ----
export const BUYERS: Buyer[] = [
  { id: 1, name: 'Ethan', volumeCount: 78 },
  { id: 2, name: 'Collectif', volumeCount: 12 },
  { id: 3, name: 'Cadeau', volumeCount: 5 },
]

// ---- Vendeurs ----
export const VENDORS: Vendor[] = [
  { id: 1, name: 'Amazon', location: 'FRANCE', invoiceCount: 18 },
  { id: 2, name: 'FNAC', location: 'Paris (75)', invoiceCount: 7 },
  { id: 3, name: 'Cultura', location: 'Marseille (13)', invoiceCount: 4 },
  { id: 4, name: 'Book-Off', location: 'JAPON', invoiceCount: 2 },
  { id: 5, name: 'Manga Avenue', location: 'FRANCE', invoiceCount: 3 },
  { id: 6, name: 'FNAC', location: 'Lyon (69)', invoiceCount: 2 },
]

// ---- Séries ----
export const SERIES: SeriesRow[] = [
  {
    id: 1, ids: '001', name: 'L\'Attaque des Titans', audience: 'Seinen',
    publisher: PUBLISHERS[1], // Kana
    authors: [{ id: 1, name: 'Hajime Isayama', role: 'Mangaka' }],
    status: 'Terminée', volumeCount: 34, reference: 'KAN5001',
  },
  {
    id: 2, ids: '002', name: 'Berserk', audience: 'Seinen',
    publisher: PUBLISHERS[2], // Glénat
    authors: [{ id: 2, name: 'Kentaro Miura', role: 'Mangaka' }],
    status: 'En cours', volumeCount: 42, reference: 'GLE5002',
  },
  {
    id: 3, ids: '003', name: 'Black Clover', audience: 'Shonen',
    publisher: PUBLISHERS[0], // Pika
    authors: [{ id: 3, name: 'Yuki Tabata', role: 'Mangaka' }],
    status: 'En cours', volumeCount: 36, reference: 'PIK3003',
  },
  {
    id: 4, ids: '004', name: 'Vinland Saga', audience: 'Seinen',
    publisher: PUBLISHERS[0], // Pika
    authors: [{ id: 4, name: 'Makoto Yukimura', role: 'Mangaka' }],
    status: 'En cours', volumeCount: 28, reference: 'PIK5004',
  },
  {
    id: 5, ids: '005', name: 'Death Note', audience: 'Shonen',
    publisher: PUBLISHERS[3], // Kurokawa
    authors: [
      { id: 5, name: 'Tsugumi Ohba', role: 'Scénario' },
      { id: 6, name: 'Takeshi Obata', role: 'Mangaka' },
    ],
    status: 'Terminée', volumeCount: 12, reference: 'KUR3005',
  },
  {
    id: 6, ids: '006', name: '20th Century Boys', audience: 'Seinen',
    publisher: PUBLISHERS[4], // Delcourt
    authors: [{ id: 7, name: 'Naoki Urasawa', role: 'Mangaka' }],
    status: 'Terminée', volumeCount: 22, reference: 'DEL5006',
  },
  {
    id: 7, ids: '007', name: 'Blue Exorcist', audience: 'Shonen',
    publisher: PUBLISHERS[3], // Kurokawa
    authors: [{ id: 8, name: 'Kazue Kato', role: 'Mangaka' }],
    status: 'En cours', volumeCount: 31, reference: 'KUR3007',
  },
  {
    id: 8, ids: '008', name: 'Fullmetal Alchemist', audience: 'Shonen',
    publisher: PUBLISHERS[0], // Pika
    authors: [{ id: 10, name: 'Hiromu Arakawa', role: 'Mangaka' }],
    status: 'Terminée', volumeCount: 27, reference: 'PIK3008',
  },
  {
    id: 9, ids: '009', name: 'Monster', audience: 'Seinen',
    publisher: PUBLISHERS[4], // Delcourt
    authors: [{ id: 7, name: 'Naoki Urasawa', role: 'Mangaka' }],
    status: 'Terminée', volumeCount: 18, reference: 'DEL5009',
  },
  {
    id: 10, ids: '010', name: 'Dragon Ball', audience: 'Shonen',
    publisher: PUBLISHERS[2], // Glénat
    authors: [{ id: 9, name: 'Akira Toriyama', role: 'Mangaka' }],
    status: 'Terminée', volumeCount: 42, reference: 'GLE3010',
  },
  {
    id: 11, ids: '011', name: 'Planetes', audience: 'Seinen',
    publisher: PUBLISHERS[7], // Ki-oon
    authors: [{ id: 4, name: 'Makoto Yukimura', role: 'Mangaka' }],
    status: 'Terminée', volumeCount: 4, reference: 'KIO5011',
  },
  {
    id: 12, ids: '012', name: 'Bakuman', audience: 'Shonen',
    publisher: PUBLISHERS[3], // Kurokawa
    authors: [
      { id: 5, name: 'Tsugumi Ohba', role: 'Scénario' },
      { id: 6, name: 'Takeshi Obata', role: 'Mangaka' },
    ],
    status: 'Terminée', volumeCount: 20, reference: 'KUR3012',
  },
]

// ---- Factures ----
export const INVOICES: InvoiceRow[] = [
  {
    id: 1, number: 'F20260401', monthLabel: 'Avril 2026',
    buyer: BUYERS[0], vendor: VENDORS[0],
    purchaseDate: '2026-04-01', receptionDate: '2026-04-05',
    status: 'Clôturée', volumeCount: 8, totalAmount: 96.00,
  },
  {
    id: 2, number: 'F20260402', monthLabel: 'Avril 2026',
    buyer: BUYERS[0], vendor: VENDORS[1],
    purchaseDate: '2026-04-02', receptionDate: null,
    status: 'En transit', volumeCount: 3, totalAmount: 36.00,
  },
  {
    id: 3, number: 'F20260301', monthLabel: 'Mars 2026',
    buyer: BUYERS[0], vendor: VENDORS[0],
    purchaseDate: '2026-03-15', receptionDate: '2026-03-21',
    status: 'Clôturée', volumeCount: 5, totalAmount: 60.00,
  },
  {
    id: 4, number: 'F20260302', monthLabel: 'Mars 2026',
    buyer: BUYERS[0], vendor: VENDORS[2],
    purchaseDate: '2026-03-20', receptionDate: null,
    status: 'Incomplète', volumeCount: 2, totalAmount: null,
  },
  {
    id: 5, number: 'F20260201', monthLabel: 'Février 2026',
    buyer: BUYERS[0], vendor: VENDORS[4],
    purchaseDate: '2026-02-10', receptionDate: '2026-02-18',
    status: 'Clôturée', volumeCount: 6, totalAmount: 72.50,
  },
]

// ---- Volumes ----
export const VOLUMES: VolumeRow[] = [
  {
    id: 1, idsk: 'KAN5001001', isbn: '9782505010951',
    seriesName: 'L\'Attaque des Titans', seriesId: 1,
    volumeNumber: 1, edition: EDITIONS[0], publisher: PUBLISHERS[1],
    audience: 'Seinen', seriesStatus: 'Terminée',
    authors: [{ id: 1, name: 'Hajime Isayama', role: 'Mangaka' }],
    invoiceNumber: 'F20260201', publisherPrice: 7.99, purchasePrice: 7.99,
    title: null, location: LOCATIONS[0],
    releaseStatus: 'Sorti', ownershipStatus: 'Possédé',
  },
  {
    id: 2, idsk: 'KAN5001002', isbn: '9782505012047',
    seriesName: 'L\'Attaque des Titans', seriesId: 1,
    volumeNumber: 2, edition: EDITIONS[0], publisher: PUBLISHERS[1],
    audience: 'Seinen', seriesStatus: 'Terminée',
    authors: [{ id: 1, name: 'Hajime Isayama', role: 'Mangaka' }],
    invoiceNumber: 'F20260201', publisherPrice: 7.99, purchasePrice: 7.99,
    title: null, location: LOCATIONS[0],
    releaseStatus: 'Sorti', ownershipStatus: 'Possédé',
  },
  {
    id: 3, idsk: 'PIK3003001', isbn: '9782811629205',
    seriesName: 'Black Clover', seriesId: 3,
    volumeNumber: 1, edition: EDITIONS[0], publisher: PUBLISHERS[0],
    audience: 'Shonen', seriesStatus: 'En cours',
    authors: [{ id: 3, name: 'Yuki Tabata', role: 'Mangaka' }],
    invoiceNumber: 'F20260401', publisherPrice: 7.20, purchasePrice: 6.80,
    title: null, location: LOCATIONS[1],
    releaseStatus: 'Sorti', ownershipStatus: 'Possédé',
  },
  {
    id: 4, idsk: 'GLE5002001', isbn: null,
    seriesName: 'Berserk', seriesId: 2,
    volumeNumber: 1, edition: EDITIONS[1], publisher: PUBLISHERS[2],
    audience: 'Seinen', seriesStatus: 'En cours',
    authors: [{ id: 2, name: 'Kentaro Miura', role: 'Mangaka' }],
    invoiceNumber: 'F20260301', publisherPrice: 14.99, purchasePrice: 13.50,
    title: 'L\'Épée du roi démon', location: LOCATIONS[0],
    releaseStatus: 'Sorti', ownershipStatus: 'Possédé',
  },
  {
    id: 5, idsk: 'KUR3005001', isbn: '9782368770429',
    seriesName: 'Death Note', seriesId: 5,
    volumeNumber: 1, edition: EDITIONS[0], publisher: PUBLISHERS[3],
    audience: 'Shonen', seriesStatus: 'Terminée',
    authors: [
      { id: 5, name: 'Tsugumi Ohba', role: 'Scénario' },
      { id: 6, name: 'Takeshi Obata', role: 'Mangaka' },
    ],
    invoiceNumber: 'F20260302', publisherPrice: 7.20, purchasePrice: null,
    title: 'Ennui', location: null,
    releaseStatus: 'Sorti', ownershipStatus: 'Non possédé',
  },
  {
    id: 6, idsk: 'PIK5004001', isbn: '9782811649210',
    seriesName: 'Vinland Saga', seriesId: 4,
    volumeNumber: 1, edition: EDITIONS[0], publisher: PUBLISHERS[0],
    audience: 'Seinen', seriesStatus: 'En cours',
    authors: [{ id: 4, name: 'Makoto Yukimura', role: 'Mangaka' }],
    invoiceNumber: 'F20260401', publisherPrice: 9.99, purchasePrice: 9.99,
    title: null, location: LOCATIONS[2],
    releaseStatus: 'Sorti', ownershipStatus: 'Possédé',
  },
]

// ---- Library (Mangathèque) ----
export const LIBRARY_SERIES: LibrarySeriesCard[] = SERIES.map(s => ({
  id: s.id,
  name: s.name,
  reference: s.reference,
  audience: s.audience,
  publisher: s.publisher,
  authors: s.authors,
  status: s.status,
  volumeCount: s.volumeCount,
  ownedCount: Math.floor(s.volumeCount * 0.7),
  coverUrl: null,
  genres: [GENRES[Math.floor(Math.random() * GENRES.length)]],
}))

export const LIBRARY_VOLUMES: Record<number, LibraryVolume[]> = {
  1: Array.from({ length: 5 }, (_, i) => ({
    id: i + 1, volumeNumber: i + 1,
    idsk: `KAN5001${String(i + 1).padStart(3, '0')}`,
    ownershipStatus: i < 4 ? 'Possédé' : 'Non possédé',
    releaseStatus: 'Sorti', coverUrl: null, title: null,
  })),
  2: Array.from({ length: 5 }, (_, i) => ({
    id: i + 10, volumeNumber: i + 1,
    idsk: `GLE5002${String(i + 1).padStart(3, '0')}`,
    ownershipStatus: i < 3 ? 'Possédé' : 'Non possédé',
    releaseStatus: i < 4 ? 'Sorti' : 'À paraître',
    coverUrl: null, title: i === 0 ? 'L\'Épée du roi démon' : null,
  })),
}

// ---- Wishlist ----
export const WISHLIST: WishlistItem[] = [
  {
    id: 1, seriesName: 'Berserk', volumeNumber: 3,
    publisher: PUBLISHERS[2], audience: 'Seinen',
    priority: 'Haute', estimatedPrice: 14.99,
    coverUrl: null, addedAt: '2026-03-10', note: 'Perfect Edition',
  },
  {
    id: 2, seriesName: 'Death Note', volumeNumber: 1,
    publisher: PUBLISHERS[3], audience: 'Shonen',
    priority: 'Haute', estimatedPrice: 7.20,
    coverUrl: null, addedAt: '2026-03-15', note: null,
  },
  {
    id: 3, seriesName: 'Monster', volumeNumber: null,
    publisher: PUBLISHERS[4], audience: 'Seinen',
    priority: 'Moyenne', estimatedPrice: null,
    coverUrl: null, addedAt: '2026-02-20', note: 'Intégrale si possible',
  },
  {
    id: 4, seriesName: '20th Century Boys', volumeNumber: 5,
    publisher: PUBLISHERS[4], audience: 'Seinen',
    priority: 'Basse', estimatedPrice: 9.50,
    coverUrl: null, addedAt: '2026-01-05', note: null,
  },
]

// ---- Pile à lire ----
export const READING_LIST: ReadingProgressItem[] = [
  {
    id: 1, seriesName: 'Berserk', reference: 'GLE5002',
    totalVolumes: 42, ownedVolumes: 12, readVolumes: 4,
    currentVolume: 5, coverUrl: null, status: 'En cours',
    audience: 'Seinen', publisher: PUBLISHERS[2],
  },
  {
    id: 2, seriesName: 'Vinland Saga', reference: 'PIK5004',
    totalVolumes: 28, ownedVolumes: 8, readVolumes: 8,
    currentVolume: null, coverUrl: null, status: 'En cours',
    audience: 'Seinen', publisher: PUBLISHERS[0],
  },
  {
    id: 3, seriesName: 'Black Clover', reference: 'PIK3003',
    totalVolumes: 36, ownedVolumes: 6, readVolumes: 3,
    currentVolume: 4, coverUrl: null, status: 'En cours',
    audience: 'Shonen', publisher: PUBLISHERS[0],
  },
  {
    id: 4, seriesName: '20th Century Boys', reference: 'DEL5006',
    totalVolumes: 22, ownedVolumes: 22, readVolumes: 12,
    currentVolume: 13, coverUrl: null, status: 'Terminée',
    audience: 'Seinen', publisher: PUBLISHERS[4],
  },
]

// ---- Dashboard ----
export const DASHBOARD_STATS: DashboardStats = {
  totalSeries: 12,
  totalVolumes: 317,
  ownedVolumes: 125,
  wishlistCount: 4,
  readingListCount: 4,
  totalSpent: 1248.50,
  pendingInvoices: 2,
  volumesInTransit: 3,
  monthlyPurchases: [
    { month: 'Nov', count: 4, amount: 48.00 },
    { month: 'Déc', count: 8, amount: 96.00 },
    { month: 'Jan', count: 6, amount: 72.50 },
    { month: 'Fév', count: 6, amount: 72.50 },
    { month: 'Mar', count: 7, amount: 84.00 },
    { month: 'Avr', count: 11, amount: 132.00 },
  ],
  publisherDistribution: [
    { name: 'Pika', count: 42, color: '#6366f1' },
    { name: 'Kana', count: 36, color: '#8b5cf6' },
    { name: 'Glénat', count: 28, color: '#a78bfa' },
    { name: 'Kurokawa', count: 19, color: '#c4b5fd' },
    { name: 'Autres', count: 0, color: '#e2e8f0' },
  ],
  audienceDistribution: [
    { name: 'Seinen', count: 68, color: '#6366f1' },
    { name: 'Shonen', count: 42, color: '#8b5cf6' },
    { name: 'Shojo', count: 8, color: '#a78bfa' },
    { name: 'Josei', count: 4, color: '#c4b5fd' },
    { name: 'Autres', count: 3, color: '#e2e8f0' },
  ],
  genreDistribution: [
    { name: 'Action', count: 38 },
    { name: 'Aventure', count: 42 },
    { name: 'Fantasy', count: 29 },
    { name: 'Drame', count: 21 },
    { name: 'Psychologique', count: 18 },
    { name: 'Historique', count: 14 },
  ],
}
