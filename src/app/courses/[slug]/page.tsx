import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Clock, Users, BookOpen, Award, Play, Download, Globe } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import CourseCard from '@/components/CourseCard'
import CurriculumAccordion from '@/components/CurriculumAccordion'
import CourseReviewSection from '@/components/CourseReviewSection'
import { EnrollButton, WishlistButton } from '@/components/CourseActions'
import { formatPrice } from '@/lib/utils'
import { Course, CurriculumModule } from '@/types'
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

  const totalLessons = course.curriculum.reduce((acc, module) => acc + module.lessons.length, 0)
  const totalModules = course.curriculum.length

  return (
    <div className="min-h-screen bg-background">
      {/* Course Header */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <nav className="text-sm mb-6">
                <Link href="/" className="text-muted-foreground hover:text-primary">Home</Link>
                <span className="mx-2 text-muted-foreground">/</span>
                <Link href="/courses" className="text-muted-foreground hover:text-primary">Courses</Link>
                <span className="mx-2 text-muted-foreground">/</span>
                <Link href={`/courses?category=${course.category.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} className="text-muted-foreground hover:text-primary">
                  {course.category}
                </Link>
                <span className="mx-2 text-muted-foreground">/</span>
                <span className="text-foreground">{course.title}</span>
              </nav>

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
                    <Image src={course.thumbnail} alt={course.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white text-sm font-medium">
                        <Play className="w-5 h-5 inline mr-2" />
                        Preview Coming Soon
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="mb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl font-bold text-primary">{formatPrice(course.price)}</span>
                        {course.originalPrice && (
                          <span className="text-lg text-muted-foreground line-through">{formatPrice(course.originalPrice)}</span>
                        )}
                      </div>
                      {course.originalPrice && (
                        <div className="text-sm text-success font-medium">
                          Save {formatPrice(course.originalPrice - course.price)}!
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 mb-6">
                      <EnrollButton courseSlug={course.slug} />
                      <WishlistButton courseSlug={course.slug} />
                    </div>

                    <div className="text-xs text-muted-foreground text-center mb-6">
                      30-day money-back guarantee
                    </div>

                    <div className="border-t border-border pt-6">
                      <h4 className="font-semibold mb-4">This course includes:</h4>
                      <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-3">
                          <Play className="w-4 h-4 text-primary" />
                          <span>{course.duration} on-demand video</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <BookOpen className="w-4 h-4 text-primary" />
                          <span>{totalModules} modules, {totalLessons} lessons</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Download className="w-4 h-4 text-primary" />
                          <span>Downloadable resources</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Globe className="w-4 h-4 text-primary" />
                          <span>Full lifetime access</span>
                        </li>
                        {course.certificate && (
                          <li className="flex items-center gap-3">
                            <Award className="w-4 h-4 text-primary" />
                            <span>Certificate of completion</span>
                          </li>
                        )}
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
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">What you&apos;ll learn</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {course.whatYouLearn.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-success/20 text-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          &#10003;
                        </div>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Course content</CardTitle>
                  <p className="text-muted-foreground">
                    {totalModules} sections &bull; {totalLessons} lectures &bull; {course.duration} total length
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {course.curriculum.map((module, index) => (
                      <CurriculumAccordion key={module.id} module={module as CurriculumModule} index={index} />
                    ))}
                  </div>
                </CardContent>
              </Card>

              <CourseReviewSection
                courseSlug={course.slug}
                rating={course.rating}
                reviews={course.reviews || []}
              />
            </div>

            <div className="lg:col-span-1">
              {relatedCourses.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Related Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {relatedCourses.map((relatedCourse) => (
                        <CourseCard key={relatedCourse.id} course={relatedCourse as Course} className="shadow-sm" />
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
