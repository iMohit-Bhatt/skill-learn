import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Clock, Users, BookOpen, Award, Play, Download, Globe, ChevronDown, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import CourseCard from '@/components/CourseCard'
import CurriculumAccordion from '@/components/CurriculumAccordion'
import { formatPrice, formatDate } from '@/lib/utils'
import { Course } from '@/types'
import coursesData from '@/data/courses.json'
import instructorsData from '@/data/instructors.json'

interface CourseDetailPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return coursesData.map((course) => ({
    slug: course.slug,
  }))
}

export async function generateMetadata({ params }: CourseDetailPageProps) {
  const course = coursesData.find(c => c.slug === params.slug)

  if (!course) {
    return {
      title: 'Course Not Found',
    }
  }

  const instructor = instructorsData.find(i => i.id === course.instructorId)

  return {
    title: `${course.title} | SkillLearn`,
    description: course.description,
    keywords: `${course.category}, ${course.level}, ${instructor?.name}, online course, training`,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [course.thumbnail],
    },
  }
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const course = coursesData.find(c => c.slug === params.slug)

  if (!course) {
    notFound()
  }

  const instructor = instructorsData.find(i => i.id === course.instructorId)
  const relatedCourses = coursesData
    .filter(c => c.category === course.category && c.id !== course.id)
    .slice(0, 3)

  const enhancedCourse = {
    ...course,
    instructor
  } as Course

  return (
    <div className="min-h-screen bg-background">
      {/* Course Header */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Course Info */}
            <div className="lg:col-span-2">
              {/* Breadcrumb */}
              <nav className="text-sm mb-6">
                <Link href="/" className="text-muted-foreground hover:text-primary">
                  Home
                </Link>
                <span className="mx-2 text-muted-foreground">/</span>
                <Link href="/courses" className="text-muted-foreground hover:text-primary">
                  Courses
                </Link>
                <span className="mx-2 text-muted-foreground">/</span>
                <Link href={`/courses?category=${course.category.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} className="text-muted-foreground hover:text-primary">
                  {course.category}
                </Link>
                <span className="mx-2 text-muted-foreground">/</span>
                <span className="text-foreground">{course.title}</span>
              </nav>

              {/* Course Title & Meta */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {course.category}
                  </span>
                  <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm font-medium">
                    {course.level}
                  </span>
                </div>

                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                  {course.title}
                </h1>

                <p className="text-xl text-muted-foreground mb-6">
                  {course.description}
                </p>

                {/* Course Meta */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{course.rating}</span>
                    <span>({course.reviews?.length || 0} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{course.enrolled.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    <span>{course.language}</span>
                  </div>
                  {course.certificate && (
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      <span>Certificate</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Instructor Card */}
              {instructor && (
                <Card className="mb-8">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Meet Your Instructor</h3>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={instructor.avatar}
                          alt={instructor.name}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-2">
                          <Link href={`/instructors/${instructor.slug}`} className="hover:text-primary transition-colors">
                            {instructor.name}
                          </Link>
                        </h4>
                        <p className="text-muted-foreground mb-3">{instructor.bio}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{instructor.rating} Rating</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{instructor.studentsCount.toLocaleString()} Students</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            <span>{instructor.coursesCount} Courses</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="shadow-xl">
                  <div className="relative aspect-video overflow-hidden rounded-t-lg">
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <Button variant="secondary" size="lg" className="bg-white/20 backdrop-blur-sm">
                        <Play className="w-6 h-6 mr-2" />
                        Preview Course
                      </Button>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="mb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl font-bold text-primary">
                          {formatPrice(course.price)}
                        </span>
                        {course.originalPrice && (
                          <span className="text-lg text-muted-foreground line-through">
                            {formatPrice(course.originalPrice)}
                          </span>
                        )}
                      </div>
                      {course.originalPrice && (
                        <div className="text-sm text-success font-medium">
                          Save {formatPrice(course.originalPrice - course.price)}!
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 mb-6">
                      <Button size="lg" className="w-full">
                        Enroll Now
                      </Button>
                      <Button variant="outline" size="lg" className="w-full">
                        Add to Wishlist
                      </Button>
                    </div>

                    <div className="text-xs text-muted-foreground text-center mb-6">
                      30-day money-back guarantee
                    </div>

                    {/* Course Includes */}
                    <div className="border-t border-border pt-6">
                      <h4 className="font-semibold mb-4">This course includes:</h4>
                      <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-3">
                          <Play className="w-4 h-4 text-primary" />
                          <span>12+ hours on-demand video</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Download className="w-4 h-4 text-primary" />
                          <span>Downloadable resources</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Globe className="w-4 h-4 text-primary" />
                          <span>Full lifetime access</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Award className="w-4 h-4 text-primary" />
                          <span>Certificate of completion</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* What You'll Learn */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">What you'll learn</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {course.whatYouLearn.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-success/20 text-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          ✓
                        </div>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Course Curriculum */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Course content</CardTitle>
                  <p className="text-muted-foreground">
                    {course.curriculum.length} sections • {course.curriculum.reduce((acc, module) => acc + module.lessons.length, 0)} lectures • {course.duration} total length
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {course.curriculum.map((module, index) => (
                      <CurriculumAccordion key={module.id} module={module as any} index={index} />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Reviews */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Student feedback</CardTitle>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-4xl font-bold">{course.rating}</span>
                      <div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <div className="text-sm text-muted-foreground">Course rating</div>
                      </div>
                    </div>
                    <div className="text-muted-foreground">
                      {course.reviews?.length || 0} reviews
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {course.reviews && course.reviews.length > 0 ? (
                    <div className="space-y-6">
                      {course.reviews.map((review) => (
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
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Related Courses */}
            <div className="lg:col-span-1">
              {relatedCourses.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Related Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {relatedCourses.map((relatedCourse) => (
                        <CourseCard
                          key={relatedCourse.id}
                          course={relatedCourse as any}
                          className="shadow-sm"
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}