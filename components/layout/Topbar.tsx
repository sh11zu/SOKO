'use client'

import { usePathname } from 'next/navigation'
import { Search, Bell, Plus } from 'lucide-react'
import { NAV_SECTIONS } from '@/config/nav'

function getPageInfo(pathname: string): { title: string; breadcrumb: string[] } {
  for (const section of NAV_SECTIONS) {
    for (const item of section.items) {
      if (pathname === item.href || pathname.startsWith(item.href + '/')) {
        return {
          title: item.label,
          breadcrumb: [section.label, item.label],
        }
      }
    }
  }
  return { title: 'SOKO', breadcrumb: [] }
}

interface TopbarProps {
  action?: React.ReactNode
}

export function Topbar({ action }: TopbarProps) {
  const pathname = usePathname()
  const { title, breadcrumb } = getPageInfo(pathname)

  return (
    <header className="flex items-center gap-4 h-14 px-6 border-b border-bg-border bg-bg-secondary shrink-0">
      {/* Breadcrumb + titre */}
      <div className="flex-1 min-w-0">
        {breadcrumb.length > 1 && (
          <p className="text-xs text-text-muted mb-0.5 hidden sm:block">
            {breadcrumb[0]}
          </p>
        )}
        <h1 className="text-sm font-semibold text-text-primary truncate">{title}</h1>
      </div>

      {/* Recherche globale */}
      <div className="hidden md:flex items-center gap-2 w-60 h-8 px-3 rounded-lg bg-bg-elevated border border-bg-border text-sm text-text-muted hover:border-accent/30 transition-colors cursor-text">
        <Search size={13} className="shrink-0" />
        <span className="flex-1 text-xs">Recherche globale…</span>
        <kbd className="text-xs px-1.5 py-0.5 rounded bg-bg-border text-text-muted font-mono">⌘K</kbd>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          title="Notifications"
          className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-hover border border-transparent hover:border-bg-border"
        >
          <Bell size={15} />
        </button>
        {action ?? (
          <button className="flex items-center gap-2 h-8 px-3 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium shadow-glow/20 transition-all">
            <Plus size={14} />
            <span className="hidden sm:inline">Ajouter</span>
          </button>
        )}
      </div>
    </header>
  )
}
