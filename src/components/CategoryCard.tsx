import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/Card'
import { Category } from '@/types'
import * as Icons from 'lucide-react'

interface CategoryCardProps {
  category: Category
  className?: string
}

export default function CategoryCard({ category, className }: CategoryCardProps) {
  const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<{className?: string}>

  return (
    <Card className={`hover:shadow-lg transition-all duration-300 hover:scale-105 ${className}`}>
      <CardContent className="p-6 text-center">
        <Link href={`/courses?category=${category.slug}`} className="block">
          <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
            {IconComponent && <IconComponent className="w-6 h-6 text-primary" />}
          </div>

          <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors">
            {category.name}
          </h3>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {category.description}
          </p>

          <div className="text-xs text-primary font-medium">
            {category.coursesCount} Courses
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}