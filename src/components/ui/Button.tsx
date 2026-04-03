import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2.5 text-sm',
        size === 'lg' && 'px-6 py-3 text-base',
        variant === 'primary' && 'bg-primary text-white hover:bg-primary-light',
        variant === 'accent' && 'bg-accent text-primary hover:bg-accent-light',
        variant === 'outline' && 'border border-primary/20 text-primary hover:bg-surface-dark',
        variant === 'ghost' && 'text-primary hover:bg-surface-dark',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
