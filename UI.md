# SOKO — Référence UI/UX

Document de référence pour la compréhension et l'amélioration visuelle de l'interface SOKO.  
Rédigé pour un designer ou une IA de design. Décrit l'existant réel, pas un idéal.

---

## 1. Vue d'ensemble de l'interface

### Structure globale

SOKO est une application à page unique (SPA) construite avec Next.js App Router. La mise en page est fixe : une sidebar à gauche, une topbar en haut, et une zone de contenu principale scrollable. Cette structure est identique sur toutes les pages protégées.

```
┌─────────────────────────────────────────────────────┐
│  Sidebar (w-60)  │         Topbar (h-14)            │
│                  ├─────────────────────────────────  │
│  Navigation par  │                                   │
│  sections        │    Zone de contenu (p-6)          │
│                  │    scroll vertical                 │
│  [footer user]   │                                   │
└─────────────────────────────────────────────────────┘
```

### Logique de navigation

La navigation est divisée en **4 sections** fixes définies dans `config/nav.ts` :

| Section | Rôle | Pages |
|---|---|---|
| **Données** | Référentiels métier éditables | Séries, Éditeurs, Auteurs, Autres données |
| **Gestion** | Flux d'achat et acteurs | Factures, Acheteurs, Vendeurs |
| **Consultation** | Vue collection personnelle | Mangathèque, Wishlist, Pile à lire, Volumes |
| **Statistiques** | Analyse et KPIs | Tableau de bord |

L'item actif est détecté via `usePathname()` et mis en évidence par une bordure accent + fond violet translucide.

### Organisation des pages

- **Pages Données et Gestion** : toujours un `DataTable` générique avec toolbar (recherche + filtres), tri, pagination.
- **Pages Consultation** : vues en grille de cartes (`SeriesLibraryCard`, `WishlistCard`, `ReadingProgressCard`) avec filtres propres à chaque vue.
- **Page Autres données** : exception — un `Tabs` switche entre 4 sous-tables (Emplacements, Éditions, Genres, Publics) dans la même page.
- **Dashboard** : seule page sans tableau ni grille — KPIs + 4 graphiques Recharts.

---

## 2. Architecture UI

### Layout principal — `AppShell`

**Fichier :** `components/layout/AppShell.tsx`

Composant racine de toutes les pages protégées. Wrapping `flex h-screen bg-bg overflow-hidden`.

```
AppShell
├── Sidebar         (w-60, fixe, scroll interne si besoin)
├── div.flex-col    (flex-1)
│   ├── Topbar      (h-14, fixe)
│   └── main        (flex-1 overflow-y-auto p-6)
│       └── {children}
```

`topbarAction` est un prop optionnel passé au `Topbar` pour afficher un bouton contextuel (ex : "Nouvelle facture") aligné à droite.

### Sidebar — `components/layout/Sidebar.tsx`

- Largeur fixe : `w-60` (240px)
- Fond : `bg-bg-secondary` (`#13131a`), bordure droite `border-bg-border`
- **Header** : logo (carré 7×7 px bg-accent arrondi + icône blanche) + texte "SOKO" + icône `ChevronRight` à droite
- **Navigation** : sections avec label uppercase `text-xs font-semibold text-text-disabled tracking-wider`, puis items
- **SidebarItem actif** : `bg-accent/15 text-accent border border-accent/20`, icône en accent
- **SidebarItem inactif** : `text-text-secondary hover:text-text-primary hover:bg-bg-hover border border-transparent`
- **Count badge optionnel** : pill `min-w-[20px] h-5 px-1.5 rounded-full text-xs` sur certains items
- **Footer** : avatar (initiale dans carré accent), nom utilisateur, rôle, bouton `LogOut` visible au hover

### Topbar — `components/layout/Topbar.tsx`

- Hauteur fixe : `h-14`
- Fond : `bg-bg-secondary`, bordure basse `border-bg-border`
- **Breadcrumb** : chemin calculé depuis `usePathname()`, section + page en texte `text-sm font-semibold`
- **Recherche globale** : `hidden md:flex w-60`, icône `Search` à gauche, hint `⌘K` à droite (décoratif, non fonctionnel)
- **Actions** : icône `Bell` (non fonctionnelle) + bouton "+ Ajouter" `variant="primary"` avec `shadow-glow`
- Ce bouton est soit statique soit remplacé par le `topbarAction` passé via AppShell

### PageHeader — `components/layout/PageHeader.tsx`

Deux composants distincts :

- **`PageHeader`** : titre `h2 text-xl font-semibold text-text-primary`, description `text-sm text-text-muted`, action optionnelle alignée à droite
- **`SectionHeader`** : titre `h3 text-base font-semibold`, description `text-xs text-text-muted` — utilisé pour les sous-sections dans une page

### Structure des listings (DataTable)

**Fichier :** `components/data-table/DataTable.tsx`

```
DataTable<T>
├── DataTableToolbar
│   ├── SearchInput (w-56)
│   ├── Select[] (filtres, w-40 chacun)
│   ├── [spacer flex-1]
│   └── Button "+ Ajouter" (primary sm)
├── table
│   ├── thead  (bg-bg-secondary, texte uppercase xs tracking-wide)
│   └── tbody  (rows: hover:bg-bg-hover, opacité 60% si non possédé)
└── Pagination (si filtered.length > pageSize)
```

Toutes les pages Données et Gestion utilisent ce composant avec des colonnes personnalisées (`ColumnDef<T>`).

### Structure des vues en grille

Utilisée dans les pages Consultation. Chaque grille a sa propre barre de filtres inline (non dans un DataTable) puis une grille CSS responsive.

- **Mangathèque** : `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4`
- **Wishlist** : `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4`
- **Pile à lire** : deux sections "En cours" + "Terminées", `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4`

### Structure du dashboard

**Fichier :** `app/stats/dashboard/page.tsx`

```
PageHeader
KPIGrid  (grid-cols-2 md:grid-cols-4, 8 cartes)
div.grid.grid-cols-1.md:grid-cols-2.lg:grid-cols-3 gap-4
  ├── MonthlyPurchasesChart  (md:col-span-2 — AreaChart)
  ├── PublisherChart         (PieChart donut)
  ├── AudienceChart          (BarChart horizontal)
  └── GenreChart             (BarChart vertical)
```

---

## 3. Composants UI existants

### Composants génériques (`components/ui/`)

#### `Button` — `components/ui/Button.tsx`

Bouton polymorphique, 4 variantes × 3 tailles.

| Variante | Usage | Style |
|---|---|---|
| `primary` | Action principale | `bg-accent hover:bg-accent-hover text-white shadow-glow/10` |
| `secondary` | Actions secondaires | `bg-bg-elevated border border-bg-border text-text-secondary` |
| `ghost` | Actions discrètes | `text-text-muted hover:text-text-secondary hover:bg-bg-hover` |
| `danger` | Suppression | `bg-rose-500/15 text-rose-400 border border-rose-500/20` |

Tailles : `sm` (h-7 px-2.5 text-xs), `md` (h-9 px-3.5 text-sm), `lg` (h-10 px-5 text-sm).

#### `Card` — `components/ui/Card.tsx`

Conteneur de surface avec 3 composants :

- **`Card`** : `rounded-xl bg-bg-card border border-bg-border shadow-card`, prop `hover` ajoute `hover:shadow-card-hover hover:border-bg-elevated`. Padding : `sm=p-3`, `md=p-4`, `lg=p-6`
- **`StatCard`** : layout KPI — icône en haut à droite, valeur large en bas à gauche, trend badge en bas à droite
- **`EmptyState`** : état vide centré — icône `w-12 h-12` dans carré arrondi, titre `text-sm font-medium`, description `text-xs text-text-muted`

#### `Badge` — `components/ui/Badge.tsx`

Base + 10 badges spécialisés. Tous partagent : `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap`.

| Badge spécialisé | Couleurs associées |
|---|---|
| `SeriesStatusBadge` | En cours=emerald, Terminée=sky, Abandonnée=rose, En pause=amber |
| `OwnershipBadge` | Possédé=emerald, Non possédé=zinc, Perdu=rose, Vendu=orange, Prêté=violet |
| `InvoiceStatusBadge` | Clôturée=emerald, En transit=sky, Incomplète=amber (+ dot indicateur) |
| `ReleaseStatusBadge` | Sorti=zinc, À paraître=violet |
| `PriorityBadge` | Haute=rose, Moyenne=amber, Basse=zinc |
| `AudienceBadge` | Shonen=sky, Seinen=violet, Shojo=pink, Josei=rose, Kodomo=emerald, Yaoi=fuchsia, Yuri=teal, Hentai=red, Book=amber, Special=zinc |
| `RoleBadge` | Carré 6×6 px, abréviation 2 lettres — Mangaka=violet, Scénario=sky, Chara-design=pink, Histoire originale=amber |
| `CountPill` | `min-w-[28px] h-5 px-1.5 rounded-full text-xs font-semibold bg-bg-elevated text-text-muted border border-bg-border` |
| `TrendBadge` | ↑ positive=emerald, ↓ négative=rose, avec pourcentage |

#### `SearchInput` — `components/ui/SearchInput.tsx`

Champ de recherche `h-9` avec icône `Search` à gauche et bouton `×` de reset à droite (affiché uniquement si valeur non vide).  
Focus : `border-accent/50 ring-1 ring-accent/20`.

#### `Select` — `components/ui/Select.tsx`

Select natif `h-9` avec `ChevronDown` en overlay à droite. Options passées en prop (`{ value, label }[]`). Placeholder en `text-text-muted`.

#### `Tabs` — `components/ui/Tabs.tsx`

Deux composants distincts :

- **`Tabs`** : conteneur `p-1 rounded-xl bg-bg-elevated border border-bg-border`, tab actif = `bg-bg-card shadow-card border border-bg-border`, badge count optionnel `h-4 min-w-[18px]`
- **`SegmentedControl`** : variante plus serrée sans padding conteneur, bordure continue, tab actif = `bg-accent/15 text-accent`

#### `Pagination` — `components/ui/Pagination.tsx`

Texte "X–Y sur Z", boutons `w-7 h-7`, page active = `bg-accent/15 text-accent border border-accent/20`. Ellipsis pour > 7 pages. Boutons prev/next avec icônes `ChevronLeft/Right`.

---

### Composants DataTable (`components/data-table/`)

#### `DataTable` — `components/data-table/DataTable.tsx`

Composant générique `<T>`. Voir section 2 pour la structure complète.  
Props clés : `columns`, `data`, `keyExtractor`, `searchKeys`, `filters`, `pageSize` (défaut 20), `rowClassName` (fonction → string CSS conditionnelle).

#### Cellules spécialisées — `components/data-table/cells.tsx`

| Cellule | Rendu |
|---|---|
| `PrimaryCell` | Texte principal `text-sm text-text-primary` + sous-texte `text-xs text-text-muted` |
| `RefCell` | Code monospace, fond `bg-accent/10 border-accent/15 text-accent/90 px-1.5 py-0.5 rounded` |
| `CodeCell` | Code générique, fond `bg-bg-elevated text-text-secondary font-mono text-xs` |
| `PriceCell` | Prix formaté EUR ou `—` |
| `DateCell` | Date fr-FR ou `—` |
| `CountCell` | `CountPill` centré |
| `VolumeNumberCell` | Carré `w-8 h-6 bg-bg-elevated border` avec numéro centré `text-xs font-bold` |
| `AuthorsCell` | Colonne flex : `RoleBadge` + nom par auteur |
| `AuthorsCellCompact` | Ligne unique : badges rôle + noms abrégés |
| `AudienceCell` | `AudienceBadge` |
| `RolesCell` | Plusieurs `RoleBadge` en ligne |
| `CountryCell` | Emoji drapeau + nom pays |

---

### Composants Dashboard (`components/dashboard/`)

#### `KPIGrid` — `components/dashboard/KPIGrid.tsx`

8 `StatCard` fixes dans `grid-cols-2 md:grid-cols-4 gap-4`. KPIs affichés :

1. Séries (icône BookMarked, accent)
2. Volumes totaux (Layers, accent)
3. Volumes possédés (Package) + unité `%`
4. Dépenses totales (Wallet)
5. Wishlist (Heart)
6. Pile à lire (BookOpen)
7. Factures en attente (Receipt)
8. En transit (TrendingUp)

#### Graphiques — `components/dashboard/ChartCard.tsx`

Tous les graphiques utilisent Recharts avec thème sombre personnalisé : grilles `#2a2a38`, axes `#5e5e72`, tooltip `bg-bg-elevated border-bg-border rounded-lg shadow-card text-xs`.

| Graphique | Type Recharts | Particularité |
|---|---|---|
| `MonthlyPurchasesChart` | `AreaChart` (col-span-2) | Gradient fill accent 30%→0%, deux axes Y (count + montant) |
| `PublisherChart` | `PieChart` donut | innerRadius=55, outerRadius=80, paddingAngle=3, couleurs libres |
| `AudienceChart` | `BarChart` horizontal | Couleurs par audience |
| `GenreChart` | `BarChart` vertical | Fill accent `#7c6af7`, coins hauts arrondis `[4,4,0,0]` |

---

### Composants Collection (`components/collection/`)

#### `SeriesLibraryCard` — `components/collection/SeriesLibraryCard.tsx`

Carte de la Mangathèque. Verticale, expansible.

```
Card (hover, padding none)
├── Couverture h-32
│   └── Placeholder : icône Library dans bg-gradient (bg-elevated → bg-border)
├── Corps (p-3)
│   ├── Nom série (font-semibold text-sm)
│   ├── Éditeur (text-xs text-text-muted)
│   ├── Barre de progression linéaire
│   └── Bouton "Voir les volumes" / "Masquer"
└── Section expandable (border-t)
    └── VolumeTiles : w-10 h-14, 3 états visuels
        ├── Possédé  : bg-accent/20 border-accent/30 text-accent
        ├── À paraître : bg-bg-elevated border-dashed text-text-disabled
        └── Autre    : bg-bg-elevated border-bg-border text-text-muted
```

Quand expandée : `border-accent/20 shadow-glow/10`.

Indicateurs de statut spécial sur VolumeTile : point 2×2 px positionné `-top-1 -right-1`.

#### `WishlistCard` — `components/collection/WishlistCard.tsx`

Carte wishlist. Verticale, non expansible.

```
Card (hover, padding none)
├── Couverture h-28
│   ├── Placeholder : icône Heart (couleur change au hover)
│   └── Badge priorité (position absolute top-right)
├── Corps (p-3)
│   ├── Nom série (font-semibold text-sm)
│   ├── Volume ou "Série complète" (text-accent/70)
│   ├── Audience + éditeur (flex gap-1.5)
│   ├── Prix + date (flex justify-between)
│   └── Note (optionnel) : icône StickyNote + texte italic text-xs text-text-muted, fond bordé
```

#### `ReadingProgressCard` — `components/collection/ReadingProgressCard.tsx`

Carte pile à lire. Horizontale, non expansible.

```
Card (padding md)
├── Icône (Terminée=CheckCircle2 emerald / En cours=BookOpen accent)
├── Infos
│   ├── Nom + badges Audience + Statut série
│   ├── "En cours : Tome N" (box accent) OU "Série possédée terminée !" (box emerald)
│   └── Texte "X lus / Y possédés · Z%"
└── Barre de progression (h-2, gradient accent ou emerald si terminée)
```

Bordure : normale `border-bg-border`, terminée `border-emerald-400/20`.

---

## 4. Système visuel actuel

### Palette de couleurs

**Fichier :** `tailwind.config.ts`

#### Surfaces (du plus sombre au plus clair)

| Token | Valeur hex | Usage |
|---|---|---|
| `bg` / `bg-DEFAULT` | `#0d0d11` | Fond principal de l'app |
| `bg-secondary` | `#13131a` | Sidebar, Topbar, en-têtes de tableau |
| `bg-card` | `#18181f` | Fond des cartes |
| `bg-elevated` | `#1e1e28` | Surfaces surélevées, inputs, pills |
| `bg-hover` | `#22222e` | Hover sur rows, items sidebar |
| `bg-border` | `#2a2a38` | Toutes les bordures |

#### Texte

| Token | Valeur hex | Usage |
|---|---|---|
| `text-primary` | `#f0f0f4` | Titres, valeurs importantes |
| `text-secondary` | `#9898ac` | Texte courant dans les tableaux |
| `text-muted` | `#5e5e72` | Labels secondaires, placeholders, metadata |
| `text-disabled` | `#3a3a4a` | Éléments désactivés, bordures de volumes à paraître |

#### Accent (violet)

| Token | Valeur hex | Usage |
|---|---|---|
| `accent` | `#7c6af7` | Boutons primaires, items actifs, progress bars, refs |
| `accent-hover` | `#9585f8` | Hover sur accent |
| `accent/15` | transparent | Fond items actifs sidebar, fond tab active |
| `accent/10` | transparent | Fond ref cells, fond volumes possédés |
| `accent/20` | transparent | Fond volumes possédés tiles |
| `accent/30` | transparent | Bordure volumes possédés tiles |

#### Couleurs de statut

Toutes les couleurs de statut sont des teintes Tailwind avec opacité : fond `color/10–15`, bordure `color/20`, texte `color-400`.

| Statut | Couleur |
|---|---|
| En cours / Possédé / Clôturée | emerald |
| Terminée / En transit | sky |
| Abandonnée / Non possédé perdu / rose | rose |
| En pause / Incomplète | amber |
| Prêté / Yaoi / À paraître | violet |
| Haute priorité | rose |
| Moyenne priorité | amber |
| Basse priorité | zinc |

### Ombres

```
shadow-card       0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)
shadow-card-hover 0 4px 12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)
shadow-glow       0 0 20px rgba(124,106,247,0.2)
```

`shadow-card` : légère profondeur, presque invisible. `shadow-glow` : halo violet, utilisé sur les boutons primaires et les cartes actives.

### Arrondis

| Classe | Valeur | Usage |
|---|---|---|
| `rounded-lg` | 10px | Inputs, selects, petits blocs |
| `rounded-xl` | 14px | Cartes, toolbar, tabs container |
| `rounded-2xl` | 20px | Éléments larges (non utilisé fréquemment) |
| `rounded-full` | 50% | Pills, badges, avatars |

### Hiérarchie visuelle actuelle

1. **Fond app** `#0d0d11` — couche 0
2. **Sidebar / Topbar** `#13131a` — couche 1
3. **Cartes** `#18181f` — couche 2
4. **Surfaces surélevées** `#1e1e28` — couche 3 (inputs, pills internes)
5. **Hover** `#22222e` — couche 4 (état dynamique)

Le contraste entre couches adjacentes est faible (~7% de luminosité). Cela crée une interface très sombre et uniforme, subtile mais peu contrastée.

### Densité, spacing, bordures

- Padding de page : `p-6` (24px) dans la zone de contenu
- Spacing entre sections : `mb-5` (20px) et `mt-6` (24px) pour les graphiques
- Espacement interne cartes : `p-3` à `p-6` selon le contexte
- Bordures : toutes `border-bg-border` (`#2a2a38`) — 1px, couleur uniforme
- Séparateurs de tableau : `border-b border-bg-border` sur `thead` et `border-b` optionnel sur rows

---

## 5. Animations et interactions

### Animations CSS définies (`tailwind.config.ts`)

| Classe | Effet | Durée | Déclencheur |
|---|---|---|---|
| `animate-fade-in` | opacity 0→1 + translateY 4px→0 | 0.2s ease-out | Grilles après filtrage |
| `animate-slide-in-left` | opacity 0→1 + translateX -8px→0 | 0.2s ease-out | (défini, peu utilisé) |
| `animate-scale-in` | opacity 0→1 + scale 0.97→1 | 0.15s ease-out | (défini, peu utilisé) |

### Transitions globales

```css
/* globals.css */
* { transition: color, background-color, border-color, opacity, transform, box-shadow 150ms ease; }
```

Toutes les interactions hover bénéficient de cette transition globale 150ms.

### Hover states documentés

- **Rows de tableau** : `hover:bg-bg-hover` (`#22222e`) — fond légèrement plus clair
- **Cartes avec `hover`** : `hover:shadow-card-hover hover:border-bg-elevated` — ombre plus profonde + bordure légèrement visible
- **Items sidebar** : changement couleur texte + fond `bg-bg-hover`
- **Bouton primaire** : `hover:bg-accent-hover` (`#9585f8`)
- **Bouton secondary** : `hover:bg-bg-hover hover:text-text-primary`
- **Bouton ghost** : `hover:text-text-secondary hover:bg-bg-hover`
- **WishlistCard couverture** : changement de couleur de l'icône Heart

### Expansion de cartes

`SeriesLibraryCard` : le clic sur "Voir les volumes" révèle une section `border-t border-bg-border` contenant les `VolumeTiles`. Pas d'animation CSS sur l'expansion — la section apparaît directement sans transition de hauteur. La bordure de la carte passe à `border-accent/20 shadow-glow/10`.

### Interactions de navigation

- Changement de page : navigation Next.js, pas d'animation de transition de route
- Filtres (DataTable, grilles) : re-render React synchrone, `animate-fade-in` sur la grille uniquement
- Tabs (page Autres données) : changement de tab instantané sans animation

### Feedback utilisateur

- **État vide** : `EmptyState` avec icône + titre + description
- **Lignes non possédées** (volumes) : `opacity-60` via `rowClassName`
- **Focus visible** : ring 2px accent sur tous les éléments interactifs (via `globals.css`)
- **Disabled** : `opacity-50` sur boutons
- **Bouton de reset filtres** : lien texte souligné `hover:text-text-secondary`

### Ce qui est discret vs améliorable

**Discret et approprié :** Transitions 150ms sur les couleurs, shadow cards au hover, bordures actives sidebar.

**Peut être amélioré :**
- L'expansion de `SeriesLibraryCard` (pas d'animation de hauteur — apparition abrupte)
- La navigation entre pages (aucune transition de route)
- Les tabs sans indicateur animé (pas de sliding indicator)
- `animate-slide-in-left` et `animate-scale-in` sont définis mais peu ou pas utilisés

---

## 6. Typographie

### Police

**Ubuntu** — chargée via `tailwind.config.ts`, sans-serif. Anti-aliasing CSS appliqué globalement (`-webkit-font-smoothing: antialiased`).

### Hiérarchie des titres

| Élément | Classe | Rendu |
|---|---|---|
| Titre de page (`PageHeader`) | `text-xl font-semibold text-text-primary` | 20px, 600 |
| Titre de section (`SectionHeader`) | `text-base font-semibold text-text-primary` | 16px, 600 |
| En-têtes de colonnes tableau | `text-xs font-semibold uppercase tracking-wide text-text-muted` | 12px, 600, majuscules |
| Nom de série (cartes) | `text-sm font-semibold text-text-primary` | 14px, 600 |
| Labels KPI | `text-sm text-text-muted` | 14px, 400 |
| Valeurs KPI | `text-2xl font-bold text-text-primary` | 24px, 700 |
| Texte courant tableau | `text-sm text-text-secondary` | 14px, 400 |
| Metadata secondaire | `text-xs text-text-muted` | 12px, 400 |
| Codes / refs | `font-mono text-xs` | 12px, monospace |

### Logique d'affichage

- Les valeurs importantes (prix, nombres de volumes, KPIs) sont en `font-semibold` ou `font-bold`
- Les métadonnées (éditeur, date, localisation) sont en `text-text-muted` pour créer la hiérarchie
- Les références (IDSK, codes éditeurs) sont toujours en `font-mono`
- Uppercase + tracking-wide réservé aux en-têtes de colonnes uniquement

---

## 7. Types d'éléments affichés

### Tables

Structure standard : fond `bg-bg-secondary` sur l'en-tête, rows `bg-bg-card` (héritées du fond), `hover:bg-bg-hover` sur chaque ligne. Cellules `px-3 py-2.5`.

Densité : compacte. Peu de padding vertical, information maximale par ligne.

Utilisées dans : Séries, Éditeurs, Auteurs, Volumes, Factures, Acheteurs, Vendeurs, + les 4 sous-tables de Autres données.

### Cartes KPI (`StatCard`)

Layout fixe : icône `text-accent` en haut à droite dans un fond `bg-accent/10 rounded-lg`, valeur `text-2xl font-bold` en bas à gauche, `TrendBadge` en bas à droite si disponible, label `text-sm text-text-muted` au-dessus de la valeur.

### Graphiques (Recharts)

- Fond transparent sur les charts (pas de fond de carte propre)
- Tooltips custom : fond `bg-bg-elevated`, bordure `border-bg-border`, `rounded-lg shadow-card`
- Légendes : `text-xs text-text-muted`
- Axes : ticks `#5e5e72`, lignes de grille `#2a2a38`

### Cartes Mangathèque (`SeriesLibraryCard`)

Format vertical compact. Pas de vraie image (placeholder gradient). Orienté densité : grille jusqu'à 6 colonnes. Expandable pour voir les tomes individuels.

### Cartes Wishlist (`WishlistCard`)

Format vertical, légèrement plus large que les cartes bibliothèque. Accent sur le visuel de couverture et la priorité. Note italique en bas si renseignée.

### Cartes Pile à lire (`ReadingProgressCard`)

Format horizontal. Met en avant la progression de lecture (barre + pourcentage). Deux états visuels distincts : en cours (accent violet) vs terminé (emerald).

### Badges de statut

Tous les badges de statut suivent le même format visuel (fond coloré/10, texte coloré-400, bordure colorée/20, `rounded-full`, `text-xs`). Uniformité totale de structure, différenciation uniquement par couleur.

### Count pills

Format discret : `bg-bg-elevated border-bg-border text-text-muted`. Utilisé dans la sidebar pour les compteurs de navigation, dans les colonnes de tables pour les counts, dans les onglets Tabs.

### Cellules spécialisées

- **RefCell** : seule cellule à utiliser la couleur accent directement (not via badge) — accent `#7c6af7` sur fond `accent/10`
- **VolumeNumberCell** : petit carré centré, très compact
- **AuthorsCell** : empilement vertical de `[RoleBadge] [Nom]` par auteur

---

## 8. Relation front ↔ back

### Pages branchées sur la base de données (mysql2 + Server Components)

| Page | Fichier query | Tables principales |
|---|---|---|
| Séries | `lib/queries/series.ts` | `series`, `publishers`, `audiences`, `series_authors`, `author_roles`, `volumes` |
| Éditeurs | `lib/queries/publishers.ts` | `publishers`, `series` |
| Auteurs | `lib/queries/authors.ts` | `authors`, `author_roles`, `series_authors`, `series` |
| Volumes | `lib/queries/volumes.ts` | `volumes`, `series`, `publishers`, `editions`, `storage_locations`, `series_authors` |
| Factures | `lib/queries/invoices.ts` | `invoices`, `buyers`, `vendors`, `volumes` |
| Acheteurs | `lib/queries/buyers.ts` | `buyers` |
| Vendeurs | `lib/queries/vendors.ts` | `vendors` |
| Autres données | `lib/queries/other.ts` | `storage_locations`, `editions`, `genres`, `audiences`, `series_genres`, `volumes` |

### Pages encore sur les mocks (`lib/mock-data.ts`)

| Page | Import mock |
|---|---|
| Mangathèque | `LIBRARY_SERIES`, `LIBRARY_VOLUMES` |
| Wishlist | `WISHLIST` |
| Pile à lire | `READING_LIST` |
| Dashboard | `DASHBOARD_STATS` |

Ces 4 pages n'ont pas encore de queries SQL. Les données sont statiques et ne se mettent pas à jour en temps réel.

### Comment les données sont mappées

Toutes les queries utilisent `lib/mappers.ts` pour convertir les chaînes SQL en types TypeScript :
- `mapCountry(str)` → `Country` enum
- `mapSeriesStatus(str)` → `SeriesStatus`
- `mapAudience(str)` → `Audience`
- `mapAuthorRole(str)` → `AuthorRole`
- `mapReleaseStatus(str)` → `ReleaseStatus`
- `mapOwnershipStatus(str)` → `OwnershipStatus`

### Champs calculés côté front

- **`reference`** (séries) : calculé par `buildSeriesReference(publisherCode, audienceId, ids)` — format `EDP-S-042` par exemple
- **`idsk`** (volumes) : calculé par `buildVolumeIdsk(reference, volumeNumber)` — format `EDP-S-042-001`
- **`seriesCount`** sur Publisher : agrégé via `COUNT(DISTINCT s.id)` en SQL, passé tel quel
- **`volumeCount`** sur SeriesRow : agrégé SQL, converti avec `Number()`
- **Progress bars** (ReadingProgressCard) : `readVolumes / totalVolumes * 100`, calculé dans le composant
- **Tri wishlist** : par priorité (Haute → Moyenne → Basse), calculé dans la page (`useMemo`)
- **Filtrage collection** : entièrement côté client via `useMemo` + `useState`

### Champs venant directement du back

- Toutes les chaînes de texte (noms, titres, codes, ISBN)
- Dates (ISO string depuis la DB)
- Montants (string → Number())
- Statuts (string → mappé en enum TypeScript)

### Jointures et agrégations nécessaires

- **Séries** : 2 requêtes SQL (séries + auteurs par série), assemblage en JS côté serveur (Map par series_id)
- **Volumes** : requête complexe — 8 tables joinées, auteurs récupérés séparément
- **Autres données** : 4 fonctions séparées, chacune avec `LEFT JOIN` + `COUNT`

---

## 9. Contraintes métier visibles dans l'UI

### Référence série

Format : `[CODE_EDITEUR]-[LETTRE_PUBLIC]-[IDS]` (ex : `KDK-S-001`).  
Affichée via `RefCell` — seule cellule avec fond et texte accent, signalant son importance identificatrice.  
Construite côté serveur via `buildSeriesReference()`.

### IDSK (identifiant volume)

Format : `[référence_série]-[numéro_volume_3_digits]` (ex : `KDK-S-001-003`).  
Affiché en première colonne de la table Volumes, via `RefCell` — même traitement visuel que la référence série.  
Constructeur : `buildVolumeIdsk()`.

### Statuts série (SeriesStatus)

4 valeurs : `En cours`, `Terminée`, `Abandonnée`, `En pause`.  
Chaque statut a sa couleur propre via `SeriesStatusBadge`. Le statut influence aussi la `ReadingProgressCard` (badge affiché à côté du nom) et les filtres des grilles de consultation.

### Statuts volume

**Deux statuts orthogonaux sur chaque volume :**
- `ownershipStatus` : Possédé / Non possédé / Perdu / Vendu / Prêté
- `releaseStatus` : Sorti / À paraître

Ces deux statuts coexistent dans la même cellule du tableau Volumes (flex-col). Dans les `VolumeTiles` de la Mangathèque, le `releaseStatus` À paraître prend le dessus visuellement (bordure pointillée, texte disabled).

Les volumes `Non possédé` ont `opacity-60` sur toute leur row dans le tableau.

### Count pills

Ubiquitaires — affichés dans la sidebar (nombre d'items par section), dans les onglets Tabs, dans les colonnes sans label (`CountCell`). Toujours discrets : fond `bg-bg-elevated`, texte `text-text-muted`.

### Auteurs avec rôles

Un auteur peut avoir plusieurs rôles (`AuthorRole[]` dans `types/index.ts`). La relation série-auteur est `n:n` avec un rôle par lien (table `series_authors` avec `author_role_id`). Dans l'UI, chaque auteur est affiché avec son `RoleBadge` (carré 6×6, abréviation 2 lettres). La cellule `AuthorsCell` empile les auteurs verticalement.

### Affichage des factures

Une facture possède : un numéro, une mensualité (label texte ex. "Février 2026"), un acheteur, un vendeur, des dates d'achat et de réception, un total, un statut. Le numéro est affiché comme une `RefCell` inline spéciale (fond accent, monospace).

Le `volumeCount` de la facture (nombre de volumes liés) est affiché via `CountCell` en dernière colonne.

### Lecture / Progression

La progression est stockée dans `ReadingProgressItem` avec `readVolumes`, `currentVolume`, `totalVolumes`. L'UI calcule le pourcentage et l'affiche sur la barre. Le `currentVolume` est affiché explicitement ("En cours : Tome N"). La série est considérée "terminée" quand `readVolumes === totalVolumes`.

### Wishlist

Items triés par priorité (`Haute > Moyenne > Basse`). Chaque item peut pointer vers une série entière ou un tome spécifique. La note (`note?: string`) est optionnelle — le bloc note n'est rendu que si renseigné. Le prix est un `estimatedPrice` (estimation, pas un prix réel d'achat).

---

## 10. Points faibles et améliorations possibles

### Limites visuelles actuelles

**Absence d'images réelles**  
Toutes les couvertures sont des placeholders gradient + icône. L'application est visuellement très texte/donnée. L'impact visuel d'une vraie mangathèque (couvertures colorées, art manga) est totalement absent.

**Contraste faible entre couches**  
Les 5 niveaux de fond (`#0d0d11` → `#22222e`) sont proches. La hiérarchie visuelle repose quasi-exclusivement sur la typographie et les bordures subtiles, pas sur le contraste de surfaces. Sur certains écrans sombres, la structure peut paraître plate.

**Peu d'animation**  
`animate-fade-in` sur les grilles, transitions 150ms globales. Les expansions (`SeriesLibraryCard`) n'ont pas d'animation de hauteur. La navigation entre pages est sans transition.

**Topbar : éléments non fonctionnels**  
La recherche globale et la cloche de notification sont présentes visuellement mais non connectées à une logique. Cela peut créer une fausse attente chez l'utilisateur.

### Composants qui peuvent être améliorés

- **SeriesLibraryCard** : l'expansion mériterait une animation `max-height` CSS. Le placeholder couverture est très générique.
- **WishlistCard** : même problème de placeholder. La structure est correcte mais manque de personnalité visuelle.
- **StatCard** : la valeur KPI est grande mais l'icône est petite et peu mise en valeur. Le `TrendBadge` est discret au point d'être invisible rapidement.
- **Pagination** : fonctionnelle mais visuellement basique.
- **Select** : select natif HTML, pas de select custom. Limitation sur le styling cross-browser (dropdown héritera du thème OS).
- **InvoiceStatusBadge** : le dot indicateur est une bonne idée mais son rendu est similaire aux autres badges, l'unicité est perdue.

### Cohérence à renforcer

- La page Mangathèque a sa propre barre de filtres (custom, inline) alors que les pages Données utilisent la toolbar intégrée au DataTable. L'expérience de filtrage est visuellement différente.
- Le bouton "+ Ajouter" est parfois dans la Topbar (via `topbarAction`), parfois dans la toolbar du DataTable. Il faudrait choisir une position canonique.
- Les cartes collection ont des hauteurs de couverture différentes (h-28 pour Wishlist, h-32 pour Mangathèque) sans raison structurelle forte.
- `SegmentedControl` et `Tabs` ont des rôles similaires — la distinction d'usage n'est pas toujours évidente.

### Éléments à harmoniser

- Les titres de section "En cours (N)" et "Terminées (N)" dans la Pile à lire sont rendus directement avec du texte inline, pas via `SectionHeader`.
- Les "reset filtres" (boutons underline texte) ne sont pas cohérents entre les pages.
- Certaines pages utilisent `mb-5` pour espacer les sections, d'autres `mt-6`. L'espacement vertical entre les blocs n'est pas systématique.

### Où un design system plus fort serait utile

- Définir un token de spacing vertical entre blocs de page (`space-section`, `space-block`)
- Formaliser la différence entre `Tabs` et `SegmentedControl` et documenter quand utiliser lequel
- Standardiser les tailles de couvertures de cartes
- Créer un composant `FilterBar` réutilisable (actuellement dupliqué dans chaque page grille)

---

## 11. Recommandations pour une refonte par un designer

### Ce qui doit rester stable

- **La palette sombre** : l'identité de SOKO est entièrement construite sur ce thème noir/violet. La changer serait une rupture d'identité.
- **L'accent violet `#7c6af7`** : cohérent, bien ancré dans l'ensemble des composants.
- **La structure générale** : sidebar fixe + topbar + contenu. Elle fonctionne bien pour ce type d'app de gestion.
- **La densité des tableaux** : les pages Données/Gestion sont denses par choix métier. Ne pas chercher à espacer artificiellement.
- **La logique des badges de statut** : couleurs sémantiques bien choisies (emerald=ok, rose=erreur, amber=en attente). À conserver tels quels.

### Ce qui peut évoluer visuellement

- **Les couvertures** : quand de vraies images seront disponibles, les cartes devront être repensées pour valoriser l'image (full-bleed, overlay de texte, etc.)
- **Les graphiques** : les graphiques Recharts peuvent être personnalisés davantage — angles de bars, courbes des area charts, labels améliorés
- **La sidebar** : peut gagner en expressivité — icônes plus grandes, hover states plus prononcés, logo plus travaillé
- **Les cartes KPI** : une version avec plus de respiration et un meilleur ratio icône/valeur améliorerait la lisibilité d'un coup d'œil
- **Les animations** : ajouter des transitions de route, une animation d'expansion sur les cards, un sliding indicator sur les tabs

### Ce qui ne doit pas être cassé

- **Les `ColumnDef<T>` des DataTables** : chaque colonne a une largeur et un alignement soigneusement définis. Une refonte ne doit pas casser la compatibilité.
- **Les mappings de couleurs de statut** (fonctions dans `lib/utils.ts`) : elles retournent des strings Tailwind. Si la palette change, ces fonctions doivent être mises à jour en cohérence.
- **L'identifiant IDSK / référence** dans les `RefCell` : ces cellules ont une signification fonctionnelle forte — leur traitement visuel doit rester distinct des autres cellules.
- **La logique d'opacité sur les volumes non possédés** : information métier encodée visuellement (`opacity-60`). À préserver.
- **Les `VolumeTiles`** avec leurs 3 états visuels : la distinction Possédé / À paraître / Autre est essentielle pour la lecture rapide de la collection.

### Où améliorer la lisibilité

- **Dashboard** : les 8 KPIs dans 2 lignes de 4 sont lisibles mais le scanning est lent. Regrouper par thème (collection, finances, wishlist) avec des `SectionHeader` aiderait.
- **Table Volumes** : 15 colonnes. Certaines (ISBN, éditeur) sont peu consultées. Envisager des colonnes masquables ou une vue simplifiée.
- **ReadingProgressCard** : la barre de progression + le texte "X lus / Y possédés" sont redondants. L'une des deux formes suffit.
- **Topbar breadcrumb** : affiche uniquement section + page. Sur les pages profondes, la localisation peut devenir ambiguë.

### Où améliorer la hiérarchie visuelle

- Les titres de page (`text-xl font-semibold`) sont grands mais sans séparateur ni respiration sous-jacente. Un `border-b` ou une couleur légèrement différente renforcerait la séparation titre/contenu.
- Les en-têtes de tableau uppercase sont bien mais pas suffisamment distincts du texte des cellules sur certains colonnes courtes.
- Les sous-textes `PrimaryCell` (`text-xs text-text-muted`) sont proches du seuil de lisibilité sur fond `#18181f`.

### Où renforcer l'identité visuelle manga / japon sombre

- **Logo et marque** : le logo actuel est générique (carré violet + ChevronRight). Un logotype ou une icône evocatrice (idéogramme stylisé, forme manga) renforcerait l'identité.
- **Iconographie** : Lucide icons fonctionnent bien mais sont neutres. Des icônes custom pour les sections de navigation (Mangathèque, Wishlist, Pile à lire) donneraient une touche éditoriale.
- **Couvertures et placeholders** : les gradients actuels sont trop génériques. Un motif japonais subtil (vagues, lignes, géométrie), même en placeholder, évoquerait davantage l'univers manga.
- **Headers de page** : un traitement typographique inspiré des couvertures manga (titres traités, ornements) renforcerait l'atmosphère sans alourdir la lisibilité.
- **Accent secondaire** : l'unique accent violet est correct mais limité. Un accent complémentaire (rouge torii, encre noire profonde, or) pour des éléments spéciaux (volumes rares, priorité haute, séries complètes) enrichirait la palette sans la complexifier.
- **Effets lumineux discrets** : `shadow-glow` est déjà là. L'étendre à d'autres éléments (cartes en hover, titres de section) rappellerait l'esthétique néon/nuit japonaise.
