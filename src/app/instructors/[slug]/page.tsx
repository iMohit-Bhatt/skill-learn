import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Users, BookOpen, MapPin, Linkedin, Twitter, Github, Award, Clock, Play } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import CourseCard from '@/components/CourseCard'
import LiveClassCard from '@/components/LiveClassCard'
import instructorsData from '@/data/instructors.json'
import coursesData from '@/data/courses.json'
import liveClassesData from '@/data/liveClasses.json'

interface InstructorProfilePageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return instructorsData.map((instructor) => ({
    slug: instructor.slug,
  }))
}

export async function generateMetadata({ params }: InstructorProfilePageProps) {
  const instructor = instructorsData.find(i => i.slug === params.slug)

  if (!instructor) {
    return {
      title: 'Instructor Not Found',
    }
  }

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

export default function InstructorProfilePage({ params }: InstructorProfilePageProps) {
  const instructor = instructorsData.find(i => i.slug === params.slug)

  if (!instructor) {
    notFound()
  }

  // Get instructor's courses
  const instructorCourses = coursesData.filter(course => course.instructorId === instructor.id)

  // Get instructor's live classes
  const instructorLiveClasses = liveClassesData.filter(liveClass => liveClass.instructorId === instructor.id)

  // Calculate some stats
  const totalStudents = instructorCourses.reduce((acc, course) => acc + course.enrolled, 0)
  const averageCourseRating = instructorCourses.length > 0
    ? instructorCourses.reduce((acc, course) => acc + course.rating, 0) / instructorCourses.length
    : 0

  return (
    <div className="min-h-screen bg-background">
      {/* Instructor Header */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/5 py-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="text-sm mb-8">
            <Link href="/" className="text-muted-foreground hover:text-primary">
              Home
            </Link>
            <span className="mx-2 text-muted-foreground">/</span>
            <Link href="/instructors" className="text-muted-foreground hover:text-primary">
              Instructors
            </Link>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="text-foreground">{instructor.name}</span>
          </nav>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Instructor Info */}
            <div className="lg:col-span-2">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Avatar */}
                <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={instructor.avatar}
                    alt={instructor.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    {instructor.name}
                  </h1>

                  <p className="text-xl text-muted-foreground mb-6">
                    {instructor.bio}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="flex items-center justify-center mb-2">
                        <Star className="w-5 h-5 text-yellow-400" />
                      </div>
                      <div className="text-2xl font-bold text-foreground">{instructor.rating}</div>
                      <div className="text-xs text-muted-foreground">Rating</div>
                    </div>

                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="flex items-center justify-center mb-2">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div className="text-2xl font-bold text-foreground">{instructor.studentsCount.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Students</div>
                    </div>

                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="flex items-center justify-center mb-2">
                        <BookOpen className="w-5 h-5 text-secondary" />
                      </div>
                      <div className="text-2xl font-bold text-foreground">{instructor.coursesCount}</div>
                      <div className="text-xs text-muted-foreground">Courses</div>
                    </div>

                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="flex items-center justify-center mb-2">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <div className="text-2xl font-bold text-foreground">{instructor.experience}</div>
                      <div className="text-xs text-muted-foreground">Experience</div>
                    </div>
                  </div>

                  {/* Expertise Tags */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-lg mb-3">Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                      {instructor.expertise.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    {instructor.social.linkedin && (
                      <Link
                        href={instructor.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#0077B5] text-white rounded-full flex items-center justify-center hover:bg-[#005885] transition-colors"
                      >
                        <Linkedin className="w-5 h-5" />
                      </Link>
                    )}
                    {instructor.social.twitter && (
                      <Link
                        href={instructor.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#1DA1F2] text-white rounded-full flex items-center justify-center hover:bg-[#0c85d0] transition-colors"
                      >
                        <Twitter className="w-5 h-5" />
                      </Link>
                    )}
                    {instructor.social.github && (
                      <Link
                        href={instructor.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#333] text-white rounded-full flex items-center justify-center hover:bg-[#24292e] transition-colors"
                      >
                        <Github className="w-5 h-5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Connect with {instructor.name.split(' ')[0]}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button className="w-full">
                      Message Instructor
                    </Button>
                    <Button variant="outline" className="w-full">
                      Follow Updates
                    </Button>
                  </div>

                  <div className="mt-6 pt-6 border-t border-border">
                    <h4 className="font-semibold mb-3">Quick Facts</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-primary" />
                        <span>{instructor.experience} of experience</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary" />
                        <span>{totalStudents.toLocaleString()} total students</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-primary" />
                        <span>{averageCourseRating.toFixed(1)} avg course rating</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {/* Courses Section */}
            {instructorCourses.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold text-foreground">
                    Courses by {instructor.name.split(' ')[0]} ({instructorCourses.length})
                  </h2>
                  <Button variant="outline" asChild>
                    <Link href="/courses">View All Courses</Link>
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {instructorCourses.map((course) => (
                    <CourseCard key={course.id} course={course as any} />
                  ))}
                </div>
              </div>
            )}

            {/* Live Classes Section */}
            {instructorLiveClasses.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold text-foreground">
                    Live Classes & Sessions ({instructorLiveClasses.length})
                  </h2>
                  <Button variant="outline" asChild>
                    <Link href="/live-classes">View All Sessions</Link>
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {instructorLiveClasses.map((liveClass) => (
                    <LiveClassCard key={liveClass.id} liveClass={liveClass as any} />
                  ))}
                </div>
              </div>
            )}

            {/* About Section */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">
                About {instructor.name.split(' ')[0]}
              </h2>
              <Card>
                <CardContent className="p-8">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    {instructor.bio}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Teaching Philosophy</h4>
                      <p className="text-muted-foreground">
                        I believe in hands-on learning with real-world projects that prepare students
                        for actual industry challenges. My courses focus on practical skills that you
                        can immediately apply in your career.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-lg mb-4">Professional Background</h4>
                      <p className="text-muted-foreground">
                        With {instructor.experience} of industry experience, I've worked with leading
                        companies and helped shape the careers of thousands of professionals through
                        mentoring and training.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Student Reviews */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">
                Student Reviews
              </h2>
              <Card>
                <CardContent className="p-8">
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h4 className="text-lg font-semibold mb-2">Reviews coming soon</h4>
                    <p>Student reviews and testimonials will be displayed here.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Learn from {instructor.name.split(' ')[0]}?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of students who have already transformed their careers with expert instruction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              View All Courses
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary">
              Follow Instructor
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}