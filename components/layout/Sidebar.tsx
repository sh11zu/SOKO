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
        'group relative flex items-center gap-2.5 px-2.5 py-[7px] rounded-[10px] text-[13px] font-medium transition-all duration-150',
        active
          ? 'text-[#7c6af7] border border-[rgba(124,106,247,0.22)]'
          : 'text-[#9898ac] hover:text-[#f0f0f4] border border-transparent hover:bg-white/[0.04]',
      )}
      style={active ? {
        background: 'linear-gradient(90deg, rgba(124,106,247,0.16) 0%, rgba(124,106,247,0.04) 100%)',
        boxShadow: '0 0 18px rgba(124,106,247,0.1)',
      } : undefined}
    >
      {/* Active left accent bar */}
      {active && (
        <span
          className="absolute left-0 top-[18%] bottom-[18%] w-0.5 rounded-r bg-[#7c6af7]"
          style={{ boxShadow: '0 0 8px #7c6af7' }}
        />
      )}

      <Icon
        size={15}
        className={cn(
          'shrink-0 transition-colors',
          active ? 'text-[#7c6af7]' : 'text-[#5e5e72] group-hover:text-[#9898ac]',
        )}
      />
      <span className="flex-1 truncate">{item.label}</span>
      {item.count !== undefined && (
        <span
          className={cn(
            'pill-pop inline-flex items-center justify-center min-w-[26px] h-5 px-1.5 rounded-full text-[11px] font-semibold border',
            active
              ? 'bg-[rgba(124,106,247,0.15)] text-[#7c6af7] border-[rgba(124,106,247,0.28)]'
              : 'bg-[rgba(20,20,32,0.8)] text-[#5e5e72] border-[#2a2a3a]',
          )}
        >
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
    <div className="space-y-px">
      <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3a3a4a] select-none">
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
    <aside
      className="flex flex-col h-full shrink-0"
      style={{
        width: 240,
        background: 'rgba(7,7,14,0.88)',
        backdropFilter: 'blur(28px) saturate(180%)',
        borderRight: '1px solid rgba(42,42,58,0.55)',
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-2.5 px-3.5 h-14 shrink-0"
        style={{ borderBottom: '1px solid rgba(42,42,58,0.45)' }}
      >
        <div
          className="w-[30px] h-[30px] rounded-[10px] shrink-0 flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(124,106,247,0.3), rgba(124,106,247,0.08))',
            border: '1px solid rgba(124,106,247,0.38)',
            boxShadow: '0 0 18px rgba(124,106,247,0.22)',
          }}
        >
          <BookText size={14} className="text-[#7c6af7]" />
        </div>
        <span
          className="flex-1 text-[19px] text-[#f0f0f4] select-none"
          style={{ fontFamily: "'Metamorphous', serif", letterSpacing: '-0.02em' }}
        >
          SOKO
        </span>
        <ChevronRight size={13} className="text-[#5e5e72]" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-[18px] scrollbar-thin">
        {NAV_SECTIONS.map(section => (
          <SidebarSection
            key={section.label}
            label={section.label}
            items={section.items}
            pathname={pathname}
          />
        ))}
      </nav>

      {/* Footer user */}
      <div
        className="px-2 py-2.5 shrink-0"
        style={{ borderTop: '1px solid rgba(42,42,58,0.45)' }}
      >
        <div className="flex items-center gap-2.5 px-2.5 py-[7px] rounded-[10px] cursor-pointer group transition-colors hover:bg-white/[0.04]">
          <div
            className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[11px] font-bold text-[#7c6af7]"
            style={{
              background: 'linear-gradient(135deg, rgba(124,106,247,0.28), rgba(124,106,247,0.08))',
              border: '1px solid rgba(124,106,247,0.3)',
            }}
          >
            E
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-[#f0f0f4] truncate">Ethan</p>
            <p className="text-[10px] text-[#5e5e72] truncate">Admin</p>
          </div>
          <button
            title="Se déconnecter"
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-[#5e5e72] hover:text-rose-400"
          >
            <LogOut size={13} />
          </button>
        </div>
      </div>
    </aside>
  )
}
