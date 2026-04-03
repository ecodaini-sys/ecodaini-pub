import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'accent' | 'outline' | 'muted' | 'score'
  className?: string
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        variant === 'default' && 'bg-primary text-white',
        variant === 'accent' && 'bg-accent text-primary',
        variant === 'outline' && 'border border-primary/20 text-primary',
        variant === 'muted' && 'bg-surface-dark text-muted',
        variant === 'score' && 'bg-accent/10 text-accent font-bold',
        className
      )}
    >
      {children}
    </span>
  )
}
