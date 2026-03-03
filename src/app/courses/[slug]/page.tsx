import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Clock, Users, BookOpen, Award, Play, Globe, Share2, Heart, BarChart3, CheckCircle } from 'lucide-react'
import CourseCard from '@/components/CourseCard'
import CurriculumSection from './CurriculumSection'
import CourseReviewSection from '@/components/CourseReviewSection'
import { EnrollButton, WishlistButton } from '@/components/CourseActions'
import { formatPrice } from '@/lib/utils'
import { Course, CurriculumModule } from '@/types'
import coursesData from '@/data/courses.json'
import instructorsData from '@/data/instructors.json'

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return coursesData.map((course) => ({
    slug: course.slug,
  }))
}

export async function generateMetadata({ params }: CourseDetailPageProps) {
  const { slug } = await params
  const course = coursesData.find(c => c.slug === slug)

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

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params
  const course = coursesData.find(c => c.slug === slug)

  if (!course) {
    notFound()
  }

  const instructor = instructorsData.find(i => i.id === course.instructorId)
  const relatedCourses = coursesData
    .filter(c => c.category === course.category && c.id !== course.id)
    .slice(0, 4)

  const totalLessons = course.curriculum.reduce((acc, module) => acc + module.lessons.length, 0)
  const totalModules = course.curriculum.length

  const discountPercent = course.originalPrice
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-indigo-400/10 blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
          {/* Breadcrumb */}
          <nav className="text-sm mb-8">
            <div className="flex flex-wrap items-center gap-1.5 text-white/50">
              <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
              <span>/</span>
              <Link href="/courses" className="hover:text-white/80 transition-colors">Courses</Link>
              <span>/</span>
              <Link href={`/courses?category=${course.category.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} className="hover:text-white/80 transition-colors">
                {course.category}
              </Link>
              <span>/</span>
              <span className="text-white/80">{course.title}</span>
            </div>
          </nav>

          <div className="max-w-3xl">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-white/15 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                {course.category}
              </span>
              <span className="bg-white/15 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                {course.level}
              </span>
              {course.featured && (
                <span className="bg-secondary/90 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Featured
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
              {course.title}
            </h1>

            {/* Description */}
            <p className="text-lg text-white/80 mb-6 leading-relaxed">
              {course.description}
            </p>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-white/70">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-white">{course.rating}</span>
                <span>({course.reviews?.length || 0} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                <span>{course.enrolled.toLocaleString()} students</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                <span>{course.language}</span>
              </div>
            </div>

            {/* Instructor mini */}
            {instructor && (
              <div className="flex items-center gap-3 mt-6">
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/30 flex-shrink-0">
                  <Image src={instructor.avatar} alt={instructor.name} width={36} height={36} className="w-full h-full object-cover" />
                </div>
                <div className="text-sm">
                  <span className="text-white/60">Created by </span>
                  <Link href={`/instructors/${instructor.slug}`} className="text-white font-medium hover:underline">
                    {instructor.name}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-4">
          <div className="flex flex-col-reverse lg:flex-row gap-10 lg:gap-14">
            {/* Left Column */}
            <div className="flex-1 min-w-0 space-y-10">
              {/* What You'll Learn */}
              <div className="border border-border/60 rounded-2xl p-6 lg:p-8 bg-primary/[0.02]">
                <h3 className="text-xl font-bold text-foreground mb-5">What You&apos;ll Learn</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {course.whatYouLearn.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum */}
              <CurriculumSection
                curriculum={course.curriculum as CurriculumModule[]}
                totalModules={totalModules}
                totalLessons={totalLessons}
                totalDuration={course.duration}
              />

              {/* Instructor */}
              {instructor && (
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-5">Your Instructor</h3>
                  <div className="flex flex-col sm:flex-row items-start gap-5 p-6 bg-muted/40 rounded-2xl border border-border/40">
                    <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border-2 border-background shadow-md">
                      <Image
                        src={instructor.avatar}
                        alt={instructor.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-lg mb-1">
                        <Link href={`/instructors/${instructor.slug}`} className="hover:text-primary transition-colors">
                          {instructor.name}
                        </Link>
                      </h4>
                      <p className="text-sm text-muted-foreground mb-3">{instructor.experience}</p>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{instructor.bio}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium text-foreground">{instructor.rating}</span>
                          <span>rating</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4" />
                          <span>{instructor.studentsCount.toLocaleString()} students</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4" />
                          <span>{instructor.coursesCount} courses</span>
                        </div>
                      </div>
                      <Link
                        href={`/instructors/${instructor.slug}`}
                        className="inline-block mt-4 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                      >
                        View Full Profile &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Reviews */}
              <CourseReviewSection
                courseSlug={course.slug}
                rating={course.rating}
                reviews={course.reviews || []}
              />
            </div>

            {/* Right Column — Sticky Sidebar */}
            <div className="w-full lg:w-[380px] flex-shrink-0">
              <div className="sticky top-24">
                <div className="bg-background rounded-2xl border border-border/60 shadow-xl overflow-hidden">
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden">
                    <Image src={course.thumbnail} alt={course.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                        <Play className="w-6 h-6 text-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    {/* Price */}
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-3xl font-bold text-foreground">{formatPrice(course.price)}</span>
                      {course.originalPrice && (
                        <span className="text-base text-muted-foreground line-through">{formatPrice(course.originalPrice)}</span>
                      )}
                      {discountPercent > 0 && (
                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-md text-xs font-semibold">
                          {discountPercent}% OFF
                        </span>
                      )}
                    </div>
                    {course.originalPrice && (
                      <p className="text-xs text-muted-foreground mb-5">
                        Save {formatPrice(course.originalPrice - course.price)}!
                      </p>
                    )}

                    {/* CTA Buttons */}
                    <div className="space-y-2.5 mb-5">
                      <EnrollButton courseSlug={course.slug} />
                      <WishlistButton courseSlug={course.slug} />
                    </div>

                    <p className="text-xs text-muted-foreground text-center mb-5">30-day money-back guarantee</p>

                    {/* Course Details */}
                    <div className="border-t border-border/60 pt-5 space-y-3.5">
                      <h4 className="font-semibold text-sm mb-3">This course includes:</h4>
                      <div className="flex items-center gap-3 text-sm">
                        <Play className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{course.duration} on-demand video</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{totalModules} modules, {totalLessons} lessons</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <BarChart3 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{course.level} level</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Globe className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{course.language} &bull; Full lifetime access</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Users className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{course.enrolled.toLocaleString()} students enrolled</span>
                      </div>
                      {course.certificate && (
                        <div className="flex items-center gap-3 text-sm">
                          <Award className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>Certificate of completion</span>
                        </div>
                      )}
                    </div>

                    {/* Share */}
                    <div className="border-t border-border/60 pt-4 mt-5">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Share2 className="w-4 h-4" />
                        <span>Share this course</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Courses */}
      {relatedCourses.length > 0 && (
        <section className="py-12 bg-muted/40 border-t border-border/40">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8">You May Also Like</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedCourses.map((relatedCourse) => (
                <CourseCard key={relatedCourse.id} course={relatedCourse as Course} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
