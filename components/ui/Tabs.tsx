'use client'

import { cn } from '@/lib/utils'

interface Tab {
  value: string
  label: string
  count?: number
}

interface TabsProps {
  tabs: Tab[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function Tabs({ tabs, value, onChange, className }: TabsProps) {
  return (
    <div className={cn('flex gap-1 p-1 rounded-xl bg-bg-elevated border border-bg-border', className)}>
      {tabs.map(tab => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            'flex items-center gap-2 px-3 h-8 rounded-lg text-sm font-medium transition-all duration-150',
            value === tab.value
              ? 'bg-bg-card text-text-primary shadow-card border border-bg-border'
              : 'text-text-muted hover:text-text-secondary hover:bg-bg-hover',
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={cn(
              'inline-flex items-center justify-center min-w-[18px] h-4 px-1 rounded-full text-xs',
              value === tab.value
                ? 'bg-accent/20 text-accent'
                : 'bg-bg-border text-text-muted',
            )}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

interface SegmentedControlProps {
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function SegmentedControl({ options, value, onChange, className }: SegmentedControlProps) {
  return (
    <div className={cn('flex rounded-lg overflow-hidden border border-bg-border', className)}>
      {options.map((opt, i) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'flex-1 h-8 px-3 text-sm font-medium transition-all',
            i > 0 && 'border-l border-bg-border',
            value === opt.value
              ? 'bg-accent/15 text-accent'
              : 'bg-bg-elevated text-text-muted hover:text-text-secondary hover:bg-bg-hover',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
