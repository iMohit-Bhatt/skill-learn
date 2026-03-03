export interface Course {
  id: string
  title: string
  slug: string
  category: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  rating: number
  price: number
  originalPrice?: number
  duration: string
  instructorId: string
  instructor?: Instructor
  thumbnail: string
  description: string
  whatYouLearn: string[]
  curriculum: CurriculumModule[]
  reviews: Review[]
  enrolled: number
  language: string
  certificate: boolean
  featured?: boolean
}

export interface CurriculumModule {
  id: string
  title: string
  lessons: Lesson[]
  duration: string
}

export interface Lesson {
  id: string
  title: string
  duration: string
  type: 'video' | 'quiz' | 'assignment' | 'reading'
  completed?: boolean
}

export interface Instructor {
  id: string
  name: string
  slug: string
  bio: string
  expertise: string[]
  avatar: string
  rating: number
  studentsCount: number
  coursesCount: number
  experience: string
  social: {
    linkedin?: string
    twitter?: string
    github?: string
  }
}

export interface LiveClass {
  id: string
  title: string
  slug: string
  description: string
  date: string
  time: string
  duration: string
  instructor: string
  instructorId: string
  status: 'Upcoming' | 'Live' | 'Recorded'
  price: number
  thumbnail: string
  category: string
  attendees: number
  maxAttendees: number
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar: string
  rating: number
  comment: string
  date: string
  helpful: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: 'student' | 'instructor' | 'admin'
  enrolledCourses: string[]
  completedCourses: string[]
  certificates: Certificate[]
  progress: { [courseId: string]: CourseProgress }
}

export interface Certificate {
  id: string
  courseId: string
  courseName: string
  issuedDate: string
  certificateUrl: string
}

export interface CourseProgress {
  courseId: string
  completedLessons: string[]
  progressPercentage: number
  lastAccessedLesson?: string
  timeSpent: number
}

export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  comment: string
  rating: number
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  coursesCount: number
  description: string
}

export interface Filter {
  categories: string[]
  levels: string[]
  priceRange: [number, number]
  duration: string[]
  rating: number
  sortBy: 'popular' | 'newest' | 'price-low' | 'price-high' | 'rating'
}