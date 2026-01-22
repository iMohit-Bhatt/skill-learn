import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, Users, Play } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { formatPrice, formatDate } from '@/lib/utils'
import { LiveClass } from '@/types'

interface LiveClassCardProps {
  liveClass: LiveClass
  className?: string
}

export default function LiveClassCard({ liveClass, className }: LiveClassCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return 'bg-red-500 animate-pulse'
      case 'Upcoming':
        return 'bg-blue-500'
      case 'Recorded':
        return 'bg-gray-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Live':
      case 'Recorded':
        return <Play className="w-3 h-3" />
      case 'Upcoming':
        return <Calendar className="w-3 h-3" />
      default:
        return <Calendar className="w-3 h-3" />
    }
  }

  return (
    <Card className={`hover:shadow-lg transition-shadow duration-300 ${className}`}>
      <div className="relative aspect-video overflow-hidden rounded-t-lg">
        <Image
          src={liveClass.thumbnail}
          alt={liveClass.title}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className={`absolute top-3 left-3 text-white px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 ${getStatusColor(liveClass.status)}`}>
          {getStatusIcon(liveClass.status)}
          {liveClass.status}
        </div>
        <div className="absolute top-3 right-3 bg-black bg-opacity-50 text-white px-2 py-1 rounded-md text-xs">
          {liveClass.category}
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary transition-colors">
          <Link href={`/live-classes/${liveClass.slug}`}>
            {liveClass.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {liveClass.description}
        </p>

        <div className="space-y-2 mb-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(liveClass.date)} at {liveClass.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{liveClass.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>
              {liveClass.attendees}/{liveClass.maxAttendees} participants
            </span>
          </div>
        </div>

        <div className="text-sm text-muted-foreground mb-3">
          <span>By {liveClass.instructor}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-primary">
            {liveClass.price === 0 ? 'Free' : formatPrice(liveClass.price)}
          </div>
          <Button size="sm" asChild>
            <Link href={`/live-classes/${liveClass.slug}`}>
              {liveClass.status === 'Live' ? 'Join Now' :
               liveClass.status === 'Recorded' ? 'Watch' : 'Register'}
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}