import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Users, BookOpen, Linkedin, Twitter, Github, Award, Clock } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import CourseCard from '@/components/CourseCard'
import LiveClassCard from '@/components/LiveClassCard'
import { MessageButton, FollowButton } from '@/components/InstructorActions'
import { formatDate } from '@/lib/utils'
import { Course, LiveClass } from '@/types'
import instructorsData from '@/data/instructors.json'
import coursesData from '@/data/courses.json'
import liveClassesData from '@/data/liveClasses.json'

interface InstructorProfilePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return instructorsData.map((instructor) => ({ slug: instructor.slug }))
}

export async function generateMetadata({ params }: InstructorProfilePageProps) {
  const { slug } = await params
  const instructor = instructorsData.find(i => i.slug === slug)
  if (!instructor) return { title: 'Instructor Not Found' }

  return {
    title: `${instructor.name} - Expert Instructor | SkillLearn`,
    description: instructor.bio,
    keywords: `${instructor.name}, instructor, ${instructor.expertise.join(', ')}, online courses`,
    openGraph: {
      title: `${instructor.name} - Expert Instructor`,
      description: instructor.bio,
      images: [instructor.avatar],
    },
  }
}

export default async function InstructorProfilePage({ params }: InstructorProfilePageProps) {
  const { slug } = await params
  const instructor = instructorsData.find(i => i.slug === slug)
  if (!instructor) notFound()

  const instructorCourses = coursesData.filter(course => course.instructorId === instructor.id)
  const instructorLiveClasses = liveClassesData.filter(liveClass => liveClass.instructorId === instructor.id)
  const totalStudents = instructorCourses.reduce((acc, course) => acc + course.enrolled, 0)
  const averageCourseRating = instructorCourses.length > 0
    ? instructorCourses.reduce((acc, course) => acc + course.rating, 0) / instructorCourses.length
    : 0

  // Gather reviews from instructor's courses
  const allReviews = instructorCourses.flatMap(course =>
    (course.reviews || []).map(review => ({
      ...review,
      courseTitle: course.title,
      courseSlug: course.slug,
    }))
  )

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-to-br from-primary/10 to-secondary/5 py-16">
        <div className="container mx-auto px-4">
          <nav className="text-sm mb-8">
            <Link href="/" className="text-muted-foreground hover:text-primary">Home</Link>
            <span className="mx-2 text-muted-foreground">/</span>
            <Link href="/instructors" className="text-muted-foreground hover:text-primary">Instructors</Link>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="text-foreground">{instructor.name}</span>
          </nav>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0">
                  <Image src={instructor.avatar} alt={instructor.name} width={128} height={128} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">{instructor.name}</h1>
                  <p className="text-xl text-muted-foreground mb-6">{instructor.bio}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <Star className="w-5 h-5 text-yellow-400 mx-auto mb-2" />
                      <div className="text-2xl font-bold">{instructor.rating}</div>
                      <div className="text-xs text-muted-foreground">Rating</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <Users className="w-5 h-5 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{instructor.studentsCount.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Students</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <BookOpen className="w-5 h-5 text-secondary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{instructor.coursesCount}</div>
                      <div className="text-xs text-muted-foreground">Courses</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <Clock className="w-5 h-5 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{instructor.experience}</div>
                      <div className="text-xs text-muted-foreground">Experience</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold text-lg mb-3">Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                      {instructor.expertise.map((skill, index) => (
                        <span key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    {instructor.social.linkedin && (
                      <Link href={instructor.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#0077B5] text-white rounded-full flex items-center justify-center hover:bg-[#005885] transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </Link>
                    )}
                    {instructor.social.twitter && (
                      <Link href={instructor.social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#1DA1F2] text-white rounded-full flex items-center justify-center hover:bg-[#0c85d0] transition-colors">
                        <Twitter className="w-5 h-5" />
                      </Link>
                    )}
                    {instructor.social.github && (
                      <Link href={instructor.social.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#333] text-white rounded-full flex items-center justify-center hover:bg-[#24292e] transition-colors">
                        <Github className="w-5 h-5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Connect with {instructor.name.split(' ')[0]}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <MessageButton instructorName={instructor.name.split(' ')[0]} />
                    <FollowButton instructorName={instructor.name.split(' ')[0]} />
                  </div>
                  <div className="mt-6 pt-6 border-t border-border">
                    <h4 className="font-semibold mb-3">Quick Facts</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2"><Award className="w-4 h-4 text-primary" /><span>{instructor.experience} of experience</span></li>
                      <li className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /><span>{totalStudents.toLocaleString()} total students</span></li>
                      <li className="flex items-center gap-2"><Star className="w-4 h-4 text-primary" /><span>{averageCourseRating.toFixed(1)} avg course rating</span></li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {instructorCourses.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold">Courses by {instructor.name.split(' ')[0]} ({instructorCourses.length})</h2>
                  <Button variant="outline" asChild><Link href="/courses">View All Courses</Link></Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {instructorCourses.map((course) => (<CourseCard key={course.id} course={course as Course} />))}
                </div>
              </div>
            )}

            {instructorLiveClasses.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold">Live Classes & Sessions ({instructorLiveClasses.length})</h2>
                  <Button variant="outline" asChild><Link href="/live-classes">View All Sessions</Link></Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {instructorLiveClasses.map((liveClass) => (<LiveClassCard key={liveClass.id} liveClass={liveClass as LiveClass} />))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-3xl font-bold mb-8">About {instructor.name.split(' ')[0]}</h2>
              <Card>
                <CardContent className="p-8">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">{instructor.bio}</p>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Teaching Philosophy</h4>
                      <p className="text-muted-foreground">{instructor.teachingPhilosophy}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Professional Background</h4>
                      <p className="text-muted-foreground">{instructor.background}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8">Student Reviews</h2>
              <Card>
                <CardContent className="p-8">
                  {allReviews.length > 0 ? (
                    <div className="space-y-6">
                      {allReviews.slice(0, 10).map((review) => (
                        <div key={`${review.courseSlug}-${review.id}`} className="border-b border-border pb-6 last:border-b-0">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                              <Users className="w-5 h-5 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold">{review.userName}</span>
                                <div className="flex items-center">
                                  {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                  ))}
                                </div>
                              </div>
                              <div className="text-xs text-muted-foreground mb-2">
                                <Link href={`/courses/${review.courseSlug}`} className="hover:text-primary">{review.courseTitle}</Link>
                                {' '}&bull; {formatDate(review.date)}
                              </div>
                              <p className="text-muted-foreground text-sm">{review.comment}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Users className="w-16 h-16 mx-auto mb-4" />
                      <h4 className="text-lg font-semibold mb-2">No reviews yet</h4>
                      <p>Student reviews will appear here once courses receive feedback.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Learn from {instructor.name.split(' ')[0]}?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">Join thousands of students who have already transformed their careers with expert instruction.</p>
          <Button size="lg" variant="secondary" asChild><Link href="/courses">View All Courses</Link></Button>
        </div>
      </section>
    </div>
  )
}
