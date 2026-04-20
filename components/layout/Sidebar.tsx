'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BookMarked, Building2, Users, LayoutGrid,
  Receipt, ShoppingBag, Store, Library, Heart,
  BookOpen, Layers, BarChart3, LogOut, BookText,
  ChevronRight,
} from 'lucide-react'
import { NAV_SECTIONS } from '@/config/nav'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/types'

const ICON_MAP: Record<string, React.ElementType> = {
  BookMarked, Building2, Users, LayoutGrid,
  Receipt, ShoppingBag, Store, Library, Heart,
  BookOpen, Layers, BarChart3,
}

interface SidebarItemProps {
  item: NavItem
  active: boolean
}

function SidebarItem({ item, active }: SidebarItemProps) {
  const Icon = ICON_MAP[item.icon] ?? BookText

  return (
    <Link
      href={item.href}
      className={cn(
        'group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
        active
          ? 'bg-accent/15 text-accent border border-accent/20'
          : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover border border-transparent',
      )}
    >
      <Icon
        size={16}
        className={cn(
          'shrink-0 transition-colors',
          active ? 'text-accent' : 'text-text-muted group-hover:text-text-secondary',
        )}
      />
      <span className="flex-1 truncate">{item.label}</span>
      {item.count !== undefined && (
        <span className={cn(
          'inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-medium',
          active
            ? 'bg-accent/20 text-accent'
            : 'bg-bg-elevated text-text-muted',
        )}>
          {item.count}
        </span>
      )}
    </Link>
  )
}

interface SidebarSectionProps {
  label: string
  items: NavItem[]
  pathname: string
}

function SidebarSection({ label, items, pathname }: SidebarSectionProps) {
  return (
    <div className="space-y-0.5">
      <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest text-text-muted select-none">
        {label}
      </p>
      {items.map(item => (
        <SidebarItem
          key={item.href}
          item={item}
          active={pathname === item.href || pathname.startsWith(item.href + '/')}
        />
      ))}
    </div>
  )
}

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex flex-col h-full w-60 bg-bg-secondary border-r border-bg-border">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-14 border-b border-bg-border shrink-0">
        <div className="w-7 h-7 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center">
          <BookText size={14} className="text-accent" />
        </div>
        <span className="font-bold text-lg tracking-tight text-text-primary">SOKO</span>
        <ChevronRight size={14} className="text-text-muted ml-auto" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin">
        {NAV_SECTIONS.map(section => (
          <SidebarSection
            key={section.label}
            label={section.label}
            items={section.items}
            pathname={pathname}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-bg-border shrink-0">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-bg-hover cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-accent">E</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">Ethan</p>
            <p className="text-xs text-text-muted truncate">Admin</p>
          </div>
          <button
            title="Se déconnecter"
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-text-muted hover:text-rose-400"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  )
}
