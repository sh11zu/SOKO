'use client'

import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  className?: string
}

export function Select({ value, onChange, options, placeholder = 'Filtrer…', className }: SelectProps) {
  return (
    <div className={cn('relative flex items-center', className)}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={cn(
          'appearance-none w-full h-9 pl-3 pr-8 rounded-lg bg-bg-elevated border border-bg-border',
          'text-sm text-text-primary',
          'focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20',
          'transition-colors cursor-pointer',
          !value && 'text-text-muted',
        )}
      >
        <option value="">{placeholder}</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <ChevronDown size={13} className="absolute right-2.5 text-text-muted pointer-events-none" />
    </div>
  )
}
