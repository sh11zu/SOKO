# SOKO — Mangathèque

Application web de gestion de collection manga, entièrement en français.  
Stack : **Next.js 14 App Router · TypeScript · Tailwind CSS · NextAuth · MariaDB (mysql2) · Recharts**

---

## Présentation

SOKO est une application privée mono-utilisateur permettant de :

- Gérer une bibliothèque manga (séries, volumes, auteurs, éditeurs)
- Suivre les achats via un système de factures
- Consulter des statistiques (tableau de bord)
- Gérer une wishlist et une pile à lire

Toute l'interface est en **français (fr-FR)**.

---

## Stack technique

| Couche          | Technologie                                |
|-----------------|--------------------------------------------|
| Framework       | Next.js 14 (App Router)                    |
| Langage         | TypeScript 5                               |
| Styles          | Tailwind CSS v3 (thème dark custom)        |
| Auth            | NextAuth v4 (Credentials + JWT)            |
| Base de données | MariaDB / MySQL via XAMPP (dev local)      |
| Client SQL      | mysql2 (pool de connexions, Promise API)   |
| Graphiques      | Recharts                                   |
| Icônes          | Lucide React                               |

---

## Prérequis

- Node.js 18+
- XAMPP (ou tout serveur MariaDB/MySQL)
- Base de données `soko` créée et populée (voir ci-dessous)

---

## Lancer le projet

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer l'environnement

Copier `.env.example` en `.env.local` et adapter les valeurs :

```bash
cp .env.example .env.local
```

Variables requises :

```env
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<générer avec: openssl rand -base64 32>

# Credentials de secours (si DB inaccessible)
SOKO_USERNAME=admin
SOKO_PASSWORD=soko2026

# Base de données
DB_HOST=localhost
DB_PORT=3306
DB_NAME=soko
DB_USER=root
DB_PASSWORD=
```

### 3. Préparer la base de données

Démarrer XAMPP (Apache + MySQL), puis importer le schéma SQL dans phpMyAdmin ou via MySQL CLI :

```bash
mysql -u root soko < schema.sql
```

Le schéma crée toutes les tables et insère les données de référence (audiences, author_roles, editions).

### 4. Démarrer le serveur de développement

```bash
npm run dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

---

## Authentification

Login sur `/login`. Par défaut, les identifiants de la table `users` sont utilisés.  
Si la base est inaccessible (XAMPP éteint), un fallback sur les variables d'env est actif :

- **Identifiant** : valeur de `SOKO_USERNAME` (défaut : `admin`)
- **Mot de passe** : valeur de `SOKO_PASSWORD` (défaut : `soko2026`)

---

## Architecture du projet

```
soko/
├── app/                         # Next.js App Router
│   ├── api/auth/[...nextauth]/  # Route handler NextAuth
│   ├── login/                   # Page de connexion (public)
│   ├── stats/dashboard/         # Tableau de bord (KPIs + graphiques)
│   ├── collection/
│   │   ├── library/             # Mangathèque (grille séries)
│   │   ├── wishlist/            # Wishlist
│   │   ├── reading-list/        # Pile à lire
│   │   └── volumes/             # Liste complète des volumes
│   ├── data/
│   │   ├── series/              # Gestion des séries
│   │   ├── publishers/          # Gestion des éditeurs
│   │   ├── authors/             # Gestion des auteurs
│   │   └── other/               # Emplacements, éditions, genres
│   └── management/
│       ├── invoices/            # Factures
│       ├── buyers/              # Acheteurs
│       └── vendors/             # Vendeurs
├── components/
│   ├── layout/                  # AppShell, Sidebar, Topbar, PageHeader
│   ├── collection/              # SeriesLibraryCard, WishlistCard, ReadingProgressCard
│   ├── dashboard/               # KPIGrid, ChartCards (Recharts)
│   ├── data-table/              # DataTable générique + renderers de cellules
│   └── ui/                      # Button, Badge, Card, Select, Pagination, Tabs
├── lib/
│   ├── db.ts                    # Pool de connexion mysql2
│   ├── mappers.ts               # SQL enums → types TypeScript + calculs (référence, IDSK)
│   ├── auth.ts                  # Config NextAuth (Credentials, DB)
│   ├── utils.ts                 # cn(), formatPrice(), formatDate(), couleurs de statut
│   ├── mock-data.ts             # Données de démo (utilisées uniquement pour pages non migrées)
│   └── queries/
│       ├── series.ts            # SELECT séries avec jointures auteurs/éditeur/audience
│       ├── publishers.ts        # SELECT éditeurs avec count séries
│       ├── authors.ts           # SELECT auteurs avec rôles et count séries
│       ├── volumes.ts           # SELECT volumes complets (jointures multiples)
│       ├── invoices.ts          # SELECT factures avec buyer, vendor, totaux
│       ├── buyers.ts            # SELECT acheteurs avec count volumes
│       ├── vendors.ts           # SELECT vendor_locations avec count factures
│       └── other.ts             # SELECT emplacements, éditions, genres
├── types/
│   └── index.ts                 # Tous les types TypeScript (alignés sur le schéma SQL)
├── config/
│   └── nav.ts                   # Structure de navigation (Sidebar)
└── middleware.ts                # Protection des routes (NextAuth)
```

---

## Couche données

### Connexion DB

`lib/db.ts` crée un **pool de connexions mysql2** configuré via variables d'env.  
Toutes les requêtes sont **paramétrées** (pas de concaténation SQL) pour éviter les injections.

### Requêtes

Chaque domaine a son fichier dans `lib/queries/` :

| Fichier              | Données renvoyées                                         |
|----------------------|-----------------------------------------------------------|
| `publishers.ts`      | Éditeurs + count séries                                   |
| `authors.ts`         | Auteurs + rôles agrégés + count séries                    |
| `series.ts`          | Séries + auteurs + éditeur + audience + count volumes     |
| `volumes.ts`         | Volumes + série + éditeur + édition + facture + auteurs   |
| `invoices.ts`        | Factures + acheteur + vendeur/localisation + totaux       |
| `buyers.ts`          | Acheteurs + count volumes achetés                         |
| `vendors.ts`         | Couples vendeur/localisation + count factures             |
| `other.ts`           | Emplacements, éditions, genres avec counts                |

### Calculs métier

| Calcul         | Formule                                               | Exemple       |
|----------------|-------------------------------------------------------|---------------|
| Référence série | `publisher.code + audience_id + series.ids`          | `PIK7034`     |
| IDSK volume    | `series_reference + volume_number (3 chiffres)`       | `PIK7034001`  |
| Mensualité     | Format `fr-FR` mois long de `purchase_date`           | `avril 2026`  |

Ces calculs sont centralisés dans `lib/mappers.ts`.

### Architecture Server / Client

Les pages listing sont des **Server Components** (async, pas de `'use client'`) qui :
1. appellent une fonction de `lib/queries/`
2. passent les données à un Client Component (`_XxxDataTable.tsx` dans le même dossier)

Le Client Component contient les définitions de colonnes (fonctions JSX) et le `DataTable` générique.

---

## Routes principales

| URL                        | Description                              | Statut DB       |
|----------------------------|------------------------------------------|-----------------|
| `/`                        | Redirect → `/stats/dashboard`            | —               |
| `/login`                   | Page de connexion                        | ✅ DB users      |
| `/stats/dashboard`         | KPIs et graphiques                       | ⚠️ Mocks         |
| `/collection/library`      | Grille des séries de la bibliothèque     | ⚠️ Mocks         |
| `/collection/wishlist`     | Wishlist                                 | ⚠️ Mocks         |
| `/collection/reading-list` | Pile à lire                              | ⚠️ Mocks         |
| `/collection/volumes`      | Tous les volumes                         | ✅ DB            |
| `/data/series`             | Listing des séries                       | ✅ DB            |
| `/data/publishers`         | Listing des éditeurs                     | ✅ DB            |
| `/data/authors`            | Listing des auteurs                      | ✅ DB            |
| `/data/other`              | Emplacements, éditions, genres           | ✅ DB            |
| `/management/invoices`     | Listing des factures                     | ✅ DB            |
| `/management/buyers`       | Listing des acheteurs                    | ✅ DB            |
| `/management/vendors`      | Listing des vendeurs                     | ✅ DB            |

---

## Schéma DB (résumé)

Tables principales :

| Table               | Description                                          |
|---------------------|------------------------------------------------------|
| `users`             | Utilisateurs (mono-user en pratique)                 |
| `publishers`        | Éditeurs manga (pays, code 3 lettres)                |
| `authors`           | Auteurs                                              |
| `author_roles`      | Rôles : Mangaka, Scénario, Chara-design, etc.        |
| `audiences`         | Public visé : Shonen, Seinen, Shojo, etc.            |
| `genres`            | Genres (Action, Fantasy, etc.)                       |
| `series`            | Séries manga                                         |
| `series_authors`    | Liaison série ↔ auteur + rôle                        |
| `series_genres`     | Liaison série ↔ genre                                |
| `editions`          | Types d'édition (Volume simple, Perfect, Coffret…)   |
| `storage_locations` | Emplacements physiques (bibliothèque, bureau…)       |
| `volumes`           | Volumes individuels avec statuts                     |
| `buyers`            | Acheteurs                                            |
| `vendors`           | Vendeurs / librairies                                |
| `locations`         | Localisations (ville, pays) des vendeurs             |
| `vendor_locations`  | Liaison vendeur ↔ localisation (clé pour factures)   |
| `invoices`          | Factures d'achat                                     |
| `invoice_items`     | Lignes de facture (volume + prix d'achat)            |
| `wishlist_items`    | Wishlist                                             |
| `reading_progress`  | Progression de lecture par série                     |

---

## Commandes

```bash
npm run dev      # Serveur de développement (localhost:3000)
npm run build    # Build de production
npm start        # Lancer le build de production
npm run lint     # ESLint
```

---

## Ce qui reste sur mocks

Les pages suivantes utilisent encore `lib/mock-data.ts` et ne nécessitent pas encore de connexion DB active :

- `/stats/dashboard` — Tableau de bord (KPIs et graphiques)
- `/collection/library` — Grille de la bibliothèque
- `/collection/wishlist` — Wishlist
- `/collection/reading-list` — Pile à lire

Ces pages fonctionnent même sans XAMPP actif.
