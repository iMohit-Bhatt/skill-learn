import Link from 'next/link'
import Image from 'next/image'
import { Star, Users, BookOpen } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Instructor } from '@/types'

interface InstructorCardProps {
  instructor: Instructor
  className?: string
}

export default function InstructorCard({ instructor, className }: InstructorCardProps) {
  return (
    <Card className={`hover:shadow-lg transition-shadow duration-300 ${className}`}>
      <CardContent className="p-8 text-center">
        <div className="relative w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-md">
          <Image
            src={instructor.avatar}
            alt={instructor.name}
            fill
            className="object-cover"
          />
        </div>

        <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors">
          <Link href={`/instructors/${instructor.slug}`}>
            {instructor.name}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {instructor.bio}
        </p>

        <div className="flex justify-center gap-2 mb-4 flex-wrap">
          {instructor.expertise.slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
          {instructor.expertise.length > 3 && (
            <span className="text-xs text-muted-foreground">
              +{instructor.expertise.length - 3} more
            </span>
          )}
        </div>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center justify-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{instructor.rating} Rating</span>
          </div>
          <div className="flex items-center justify-center gap-1 text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>{instructor.studentsCount.toLocaleString()} Students</span>
          </div>
          <div className="flex items-center justify-center gap-1 text-muted-foreground">
            <BookOpen className="w-4 h-4" />
            <span>{instructor.coursesCount} Courses</span>
          </div>
        </div>

        <Button variant="outline" size="sm" asChild>
          <Link href={`/instructors/${instructor.slug}`}>
            View Profile
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}