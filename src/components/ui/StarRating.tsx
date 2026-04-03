import { cn } from '@/lib/utils'
import { getScoreGrade, getScoreLabel } from '@/lib/scoring'

interface StarRatingProps {
  score: number
  showScore?: boolean
  size?: 'sm' | 'md'
  className?: string
}

export default function StarRating({
  score,
  showScore = false,
  size = 'md',
  className,
}: StarRatingProps) {
  const grade = getScoreGrade(score)
  const label = getScoreLabel(score)

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1',
        size === 'sm' && 'text-xs',
        size === 'md' && 'text-sm',
        className
      )}
      title={`비즈니스 적합도 ${score}점 (${label})`}
    >
      <span className="text-accent font-bold">{grade}</span>
      {showScore && (
        <span className="text-muted text-xs">({score}점)</span>
      )}
    </span>
  )
}
