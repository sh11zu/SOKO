import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  description?: string
  action?: React.ReactNode
  italic?: boolean
  className?: string
}

export function PageHeader({ title, description, action, italic, className }: PageHeaderProps) {
  return (
    <div className={cn('flex items-start justify-between gap-4 mb-6', className)}>
      <div>
        <h2
          className={cn(
            'text-[28px] text-[#f0f0f4] leading-none',
            italic && 'italic',
          )}
          style={{ fontFamily: "'Metamorphous', serif", letterSpacing: '-0.02em' }}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-[5px] text-[13px] text-[#5e5e72]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

interface SectionHeaderProps {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function SectionHeader({ title, description, action, className }: SectionHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between gap-4 mb-4', className)}>
      <div>
        <h3 className="text-base font-semibold text-[#f0f0f4]">{title}</h3>
        {description && (
          <p className="text-xs text-[#5e5e72] mt-0.5">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
