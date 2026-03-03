'use client'

import { useState } from 'react'
import { Star, Users, ThumbsUp, MessageSquare } from 'lucide-react'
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

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-indigo-500',
  'bg-purple-500',
  'bg-pink-500',
  'bg-orange-500',
  'bg-teal-500',
]

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function getStarDistribution(reviews: Review[]) {
  const dist = [0, 0, 0, 0, 0]
  reviews.forEach(r => {
    if (r.rating >= 1 && r.rating <= 5) dist[r.rating - 1]++
  })
  return dist.reverse() // [5-star, 4-star, 3-star, 2-star, 1-star]
}

export default function CourseReviewSection({ courseSlug, rating, reviews: initialReviews }: CourseReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [showReviewForm, setShowReviewForm] = useState(false)

  const handleReviewSubmit = (review: Review) => {
    setReviews(prev => [review, ...prev])
    setShowReviewForm(false)
  }

  const starDist = getStarDistribution(reviews)
  const total = reviews.length

  return (
    <div>
      <h3 className="text-2xl font-bold text-foreground mb-6">Student Reviews</h3>

      {/* Rating Overview */}
      <div className="flex flex-col sm:flex-row gap-8 mb-8 p-6 bg-muted/40 rounded-2xl border border-border/40">
        {/* Left: Big Rating */}
        <div className="flex flex-col items-center justify-center sm:min-w-[140px]">
          <span className="text-5xl font-bold text-foreground">{rating}</span>
          <div className="flex items-center gap-0.5 mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-muted-foreground/30'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground mt-1">{total} {total === 1 ? 'review' : 'reviews'}</span>
        </div>

        {/* Right: Star Breakdown */}
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((star, idx) => {
            const count = starDist[idx]
            const percent = total > 0 ? (count / total) * 100 : 0
            return (
              <div key={star} className="flex items-center gap-3 text-sm">
                <span className="w-12 text-right text-muted-foreground">{star} star</span>
                <div className="flex-1 h-2 bg-border/60 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-8 text-muted-foreground text-xs">{count}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Write Review Button */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-muted-foreground">{total} {total === 1 ? 'review' : 'reviews'}</span>
        <button
          type="button"
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          Write a Review
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="mb-8">
          <ReviewForm courseSlug={courseSlug} onReviewSubmit={handleReviewSubmit} />
        </div>
      )}

      {/* Individual Reviews */}
      {reviews.length > 0 ? (
        <div className="space-y-6">
          {reviews.map((review, index) => (
            <div key={review.id} className="pb-6 border-b border-border/40 last:border-b-0 last:pb-0">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 ${AVATAR_COLORS[index % AVATAR_COLORS.length]} rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-xs`}>
                  {getInitials(review.userName)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-semibold text-sm">{review.userName}</span>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-muted-foreground/30'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(review.date)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
                  <button className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors">
                    <ThumbsUp className="w-3 h-3" />
                    Helpful ({review.helpful})
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-muted-foreground">
          <Users className="w-10 h-10 mx-auto mb-3 text-muted-foreground/40" />
          <p className="font-medium">No reviews yet</p>
          <p className="text-sm">Be the first to review this course!</p>
        </div>
      )}
    </div>
  )
}
