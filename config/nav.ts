import type { NavSection } from '@/types'

export const NAV_SECTIONS: NavSection[] = [
  {
    label: 'Données',
    items: [
      { label: 'Séries',       href: '/data/series',     icon: 'BookMarked' },
      { label: 'Éditeurs',     href: '/data/publishers', icon: 'Building2' },
      { label: 'Auteurs',      href: '/data/authors',    icon: 'Users' },
      { label: 'Autres données', href: '/data/other',   icon: 'LayoutGrid' },
    ],
  },
  {
    label: 'Gestion',
    items: [
      { label: 'Factures',  href: '/management/invoices', icon: 'Receipt' },
      { label: 'Acheteurs', href: '/management/buyers',   icon: 'ShoppingBag' },
      { label: 'Vendeurs',  href: '/management/vendors',  icon: 'Store' },
    ],
  },
  {
    label: 'Consultation',
    items: [
      { label: 'Mangathèque', href: '/collection/library',      icon: 'Library' },
      { label: 'Wishlist',    href: '/collection/wishlist',      icon: 'Heart' },
      { label: 'Pile à lire', href: '/collection/reading-list', icon: 'BookOpen' },
      { label: 'Volumes',     href: '/collection/volumes',       icon: 'Layers' },
    ],
  },
  {
    label: 'Statistiques',
    items: [
      { label: 'Tableau de bord', href: '/stats/dashboard', icon: 'BarChart3' },
    ],
  },
]
