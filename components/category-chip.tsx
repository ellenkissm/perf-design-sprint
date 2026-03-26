import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface CategoryChipProps {
  category: string
  color?: string
  size?: 'sm' | 'md'
  className?: string
}

export function CategoryChip({ category, color, size = 'md', className }: CategoryChipProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5'
  }

  return (
    <Badge
      className={cn(
        'font-medium border-transparent',
        sizeClasses[size],
        className
      )}
      style={{
        backgroundColor: color ? `${color}20` : undefined,
        color: color || undefined,
        borderColor: color ? `${color}40` : undefined,
      }}
    >
      {category}
    </Badge>
  )
}