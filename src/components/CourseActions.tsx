'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Heart, Star } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useAuth } from '@/contexts/AuthContext'
import { useToast } from '@/contexts/ToastContext'

interface CourseActionsProps {
  courseSlug: string
}

export function EnrollButton({ courseSlug }: CourseActionsProps) {
  const { user } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()

  const handleEnroll = () => {
    if (!user) {
      router.push(`/login?redirect=/courses/${courseSlug}`)
      return
    }
    showToast('Enrollment feature coming soon!', 'info')
  }

  return (
    <button
      onClick={handleEnroll}
      className="w-full py-3 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
    >
      Enroll Now
    </button>
  )
}

export function WishlistButton({ courseSlug }: CourseActionsProps) {
  const { user } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleWishlist = () => {
    if (!user) {
      router.push(`/login?redirect=/courses/${courseSlug}`)
      return
    }
    setIsWishlisted(!isWishlisted)
    showToast(
      isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!',
      'success'
    )
  }

  return (
    <button
      onClick={handleWishlist}
      className="w-full py-3 text-sm font-medium rounded-lg border border-border hover:bg-muted/50 transition-all flex items-center justify-center gap-2"
    >
      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
      {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
    </button>
  )
}

interface ReviewFormProps {
  courseSlug: string
  onReviewSubmit: (review: { userName: string; rating: number; comment: string; date: string; id: number; helpful: number }) => void
}

export function ReviewForm({ onReviewSubmit }: ReviewFormProps) {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')

  if (!user) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) {
      showToast('Please select a rating', 'error')
      return
    }
    if (!comment.trim()) {
      showToast('Please write a comment', 'error')
      return
    }
    onReviewSubmit({
      id: Date.now() + Math.random(),
      userName: user.name,
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      helpful: 0,
    })
    setRating(0)
    setComment('')
    showToast('Review submitted successfully!', 'success')
  }

  return (
    <div className="border-t border-border pt-6 mt-6">
      <h4 className="font-semibold text-lg mb-4">Write a Review</h4>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Rating</label>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="focus:outline-none"
              >
                <Star
                  className={`w-6 h-6 transition-colors ${
                    star <= (hoverRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              </button>
            ))}
            {rating > 0 && (
              <span className="ml-2 text-sm text-muted-foreground">
                {rating} out of 5
              </span>
            )}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Your Review</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="Share your experience with this course..."
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>
        <Button type="submit">Submit Review</Button>
      </form>
    </div>
  )
}
