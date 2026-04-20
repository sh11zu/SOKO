'use client'

import { usePathname } from 'next/navigation'
import { Search, Bell, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { NAV_SECTIONS } from '@/config/nav'
import { ChevronRight } from 'lucide-react'

function getPageInfo(pathname: string): { section: string; page: string } {
  for (const section of NAV_SECTIONS) {
    for (const item of section.items) {
      if (pathname === item.href || pathname.startsWith(item.href + '/')) {
        return { section: section.label, page: item.label }
      }
    }
  }
  return { section: '–', page: '–' }
}

interface TopbarProps {
  action?: React.ReactNode
}

export function Topbar({ action }: TopbarProps) {
  const pathname = usePathname()
  const { section, page } = getPageInfo(pathname)
  const [search, setSearch] = useState('')
  const [focused, setFocused] = useState(false)

  return (
    <header
      className="flex items-center gap-4 h-14 px-5 shrink-0"
      style={{
        background: 'rgba(7,7,14,0.82)',
        backdropFilter: 'blur(24px) saturate(160%)',
        borderBottom: '1px solid rgba(42,42,58,0.5)',
        zIndex: 9,
      }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-[5px] flex-1 min-w-0">
        <span className="text-[12px] text-[#5e5e72] whitespace-nowrap">{section}</span>
        <ChevronRight size={13} className="text-[#5e5e72] shrink-0" />
        <span className="text-[13px] font-semibold text-[#f0f0f4] whitespace-nowrap">{page}</span>
      </div>

      {/* Search */}
      <div className="relative hidden md:flex items-center">
        <Search
          size={13}
          className="absolute left-2.5 text-[#5e5e72] pointer-events-none shrink-0"
        />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Rechercher..."
          className="h-9 pl-8 pr-8 w-[200px] rounded-[10px] text-[13px] text-[#f0f0f4] placeholder:text-[#5e5e72] bg-[rgba(14,14,22,0.7)] outline-none font-[Ubuntu,sans-serif] transition-all"
          style={{
            border: focused
              ? '1px solid rgba(124,106,247,0.5)'
              : '1px solid #2a2a3a',
            backdropFilter: 'blur(12px)',
            boxShadow: focused ? '0 0 0 3px rgba(124,106,247,0.1)' : 'none',
          }}
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-2.5 text-[#5e5e72] hover:text-[#9898ac] flex items-center"
          >
            <X size={11} strokeWidth={2.5} />
          </button>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Bell with crimson dot */}
        <button
          title="Notifications"
          className="relative w-[34px] h-[34px] flex items-center justify-center rounded-[9px] text-[#5e5e72] hover:text-[#9898ac] transition-all"
          style={{
            background: 'rgba(14,14,22,0.7)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(42,42,58,0.6)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.1)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(42,42,58,0.6)'
          }}
        >
          <Bell size={15} />
          <span
            className="absolute top-[7px] right-[7px] w-1.5 h-1.5 rounded-full bg-[#c4445a]"
            style={{ boxShadow: '0 0 8px #c4445a' }}
          />
        </button>

        {action ?? (
          <button
            className="flex items-center gap-1.5 h-9 px-3.5 rounded-[10px] bg-[#7c6af7] hover:bg-[#9585f8] text-white text-[13px] font-medium transition-all"
            style={{ boxShadow: '0 0 20px rgba(124,106,247,0.2)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 28px rgba(124,106,247,0.4)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(124,106,247,0.2)'
            }}
          >
            <Plus size={13} strokeWidth={2.5} />
            <span className="hidden sm:inline">Ajouter</span>
          </button>
        )}
      </div>
    </header>
  )
}
