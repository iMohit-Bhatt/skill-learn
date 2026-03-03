'use client'

import { useState } from 'react'
import { Star, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { ReviewForm } from '@/components/CourseActions'
import { formatDate } from '@/lib/utils'

interface Review {
  id: number
  userName: string
  rating: number
  comment: string
  date: string
  helpful: number
}

interface CourseReviewSectionProps {
  courseSlug: string
  rating: number
  reviews: Review[]
}

export default function CourseReviewSection({ courseSlug, rating, reviews: initialReviews }: CourseReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)

  const handleReviewSubmit = (review: Review) => {
    setReviews(prev => [review, ...prev])
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Student feedback</CardTitle>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-4xl font-bold">{rating}</span>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">Course rating</div>
            </div>
          </div>
          <div className="text-muted-foreground">
            {reviews.length} reviews
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {reviews.length > 0 ? (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold">{review.userName}</span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(review.date)}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                    <div className="mt-3">
                      <button className="text-sm text-muted-foreground hover:text-primary">
                        Helpful ({review.helpful})
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            No reviews yet. Be the first to review this course!
          </div>
        )}
        <ReviewForm courseSlug={courseSlug} onReviewSubmit={handleReviewSubmit} />
      </CardContent>
    </Card>
  )
}
