import { Badge } from '@/components/ui/badge'
import type { Category } from '@/types'

interface CategoryBadgeProps {
  category: Category
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <Badge
      variant="outline"
      style={{ borderColor: category.color, color: category.color, backgroundColor: `${category.color}20` }}
    >
      {category.name}
    </Badge>
  )
}
