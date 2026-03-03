import Link from 'next/link'
import Image from 'next/image'
import { Star, Clock, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'
import { Course } from '@/types'

interface CourseCardProps {
  course: Course
  className?: string
}

export default function CourseCard({ course, className }: CourseCardProps) {
  return (
    <Card className={`h-full flex flex-col hover:shadow-lg transition-shadow duration-300 ${className}`}>
      <div className="relative aspect-video overflow-hidden rounded-t-lg">
        <Image
          src={course.thumbnail}
          alt={course.title}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
        {course.featured && (
          <div className="absolute top-3 left-3 bg-secondary text-white px-2 py-1 rounded-md text-xs font-semibold">
            Featured
          </div>
        )}
        <div className="absolute top-3 right-3 bg-black bg-opacity-50 text-white px-2 py-1 rounded-md text-xs">
          {course.level}
        </div>
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-foreground px-2.5 py-1 rounded-full text-xs font-medium shadow-sm">
          {course.category}
        </div>
      </div>

      <CardContent className="p-4 pt-5 flex flex-col gap-3 flex-1">
        <h3 className="font-semibold text-lg line-clamp-2 min-h-[3.5rem] hover:text-primary transition-colors">
          <Link href={`/courses/${course.slug}`}>
            {course.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
          {course.description}
        </p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{course.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{course.enrolled}</span>
          </div>
        </div>

        <div className="border-t border-border pt-4 mt-auto space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">
              {formatPrice(course.price)}
            </span>
            {course.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(course.originalPrice)}
              </span>
            )}
          </div>
          <Button className="w-full" asChild>
            <Link href={`/courses/${course.slug}`}>
              View Details
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}