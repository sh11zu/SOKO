# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SOKO is a French-language manga library management web application (Mangathèque). It's a full-stack Next.js 14 app using the App Router, TypeScript, Tailwind CSS, NextAuth, and Recharts.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm start        # Run production build
npm run lint     # Run ESLint
```

## Environment Variables

Required in `.env.local`:
- `SOKO_USERNAME` — Login username
- `SOKO_PASSWORD` — Login password
- `NEXTAUTH_SECRET` — NextAuth session signing secret

## Architecture

### App Structure

Next.js App Router with file-based routing. All routes except `/login` are protected by `middleware.ts` via NextAuth session checks.

- `app/` — Pages and API routes
  - `collection/` — Library, wishlist, reading-list, volumes views
  - `data/` — CRUD views for series, publishers, authors
  - `management/` — Invoice and buyer/vendor management
  - `stats/dashboard/` — Analytics dashboard (KPIs + charts)
  - `api/auth/[...nextauth]/` — NextAuth route handler
- `components/` — Reusable components
  - `layout/` — AppShell, Sidebar, Topbar, PageHeader
  - `data-table/` — Generic sortable/filterable/paginated DataTable
  - `collection/` — Card components (SeriesCard, WishlistCard, etc.)
  - `dashboard/` — KPIGrid and ChartCards (Recharts)
  - `ui/` — Custom primitives: Button, Card, Badge, Select, Pagination, Tabs
- `lib/` — Business logic and utilities
  - `auth.ts` — NextAuth credentials provider config
  - `mock-data.ts` — All application data (no database yet)
  - `utils.ts` — `cn()`, `formatPrice()`, `formatDate()`, status color mappers
- `config/nav.ts` — Sidebar navigation structure
- `types/index.ts` — All domain types and enums

### Data Layer

**There is no database.** All data lives in `lib/mock-data.ts` and is imported directly into components. Data does not persist between page loads or sessions.

When adding new entities, update:
1. `types/index.ts` — Add interfaces and/or union type enums
2. `lib/mock-data.ts` — Add mock records
3. Create the page in `app/` and optionally a card/row component in `components/`

### Authentication

Credentials-based auth via NextAuth (username + password from env vars). JWT session strategy with 30-day expiry. `SessionProvider` wraps the root layout.

### DataTable Pattern

`components/data-table/DataTable.tsx` is a generic `<T>` component used across most listing pages. It handles client-side sorting, searching, filtering (multi-select), and pagination. Pass `columns`, `data`, and optional `filters` config.

### Styling System

Custom Tailwind theme (see `tailwind.config.ts`):
- Dark background: `#0d0d11`
- Purple accent: `#7c6af7`
- Custom animations: `fade-in`, `slide-in-left`, `scale-in`
- Custom shadows: `card`, `card-hover`, `glow`
- Font: Ubuntu

Status/color mapping is done via helper functions in `lib/utils.ts` (e.g., `seriesStatusColor()`, `invoiceStatusColor()`). These return Tailwind class strings like `'text-green-400 bg-green-400/10 border-green-400/20'`.

### Localization

The UI is entirely in French. Use `fr-FR` locale for `formatDate()` and `formatPrice()`. Domain enums use French labels (e.g., `"En cours"`, `"Terminée"`, `"Haute"`, `"Shonen"`).
