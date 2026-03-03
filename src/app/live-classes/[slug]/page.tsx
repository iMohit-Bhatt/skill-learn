import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, Users, Star, Play, BookOpen } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import LiveClassCard from '@/components/LiveClassCard'
import LiveClassRegisterButton from '@/components/LiveClassRegisterButton'
import { formatPrice, formatDate } from '@/lib/utils'
import { LiveClass } from '@/types'
import liveClassesData from '@/data/liveClasses.json'
import instructorsData from '@/data/instructors.json'

interface LiveClassDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return liveClassesData.map((lc) => ({ slug: lc.slug }))
}

export async function generateMetadata({ params }: LiveClassDetailPageProps) {
  const { slug } = await params
  const liveClass = liveClassesData.find(lc => lc.slug === slug)
  if (!liveClass) return { title: 'Live Class Not Found' }

  return {
    title: `${liveClass.title} | SkillLearn Live Classes`,
    description: liveClass.description,
    keywords: `${liveClass.category}, live class, ${liveClass.instructor}, online training`,
    openGraph: {
      title: liveClass.title,
      description: liveClass.description,
      images: [liveClass.thumbnail],
    },
  }
}

export default async function LiveClassDetailPage({ params }: LiveClassDetailPageProps) {
  const { slug } = await params
  const liveClass = liveClassesData.find(lc => lc.slug === slug)
  if (!liveClass) notFound()

  const instructor = instructorsData.find(i => i.id === liveClass.instructorId)
  const relatedClasses = liveClassesData
    .filter(lc => lc.category === liveClass.category && lc.id !== liveClass.id)
    .slice(0, 3)

  const capacityPercent = Math.round((liveClass.attendees / liveClass.maxAttendees) * 100)

  const statusColor = liveClass.status === 'Live' ? 'bg-red-500' :
    liveClass.status === 'Upcoming' ? 'bg-blue-500' : 'bg-gray-500'

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-to-br from-primary/10 to-secondary/5 py-16">
        <div className="container mx-auto px-4">
          <nav className="text-sm mb-8">
            <Link href="/" className="text-muted-foreground hover:text-primary">Home</Link>
            <span className="mx-2 text-muted-foreground">/</span>
            <Link href="/live-classes" className="text-muted-foreground hover:text-primary">Live Classes</Link>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="text-foreground">{liveClass.title}</span>
          </nav>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {liveClass.category}
                </span>
                <span className={`${statusColor} text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1`}>
                  {liveClass.status === 'Live' && <span className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                  {liveClass.status}
                </span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">{liveClass.title}</h1>
              <p className="text-xl text-muted-foreground mb-8">{liveClass.description}</p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(liveClass.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{liveClass.time} &bull; {liveClass.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{liveClass.attendees} / {liveClass.maxAttendees} attendees</span>
                </div>
              </div>

              {/* Instructor Card */}
              {instructor && (
                <Card className="mb-8">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Your Instructor</h3>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                        <Image src={instructor.avatar} alt={instructor.name} width={64} height={64} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-1">
                          <Link href={`/instructors/${instructor.slug}`} className="hover:text-primary transition-colors">
                            {instructor.name}
                          </Link>
                        </h4>
                        <p className="text-muted-foreground text-sm mb-3">{instructor.bio}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{instructor.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{instructor.studentsCount.toLocaleString()} students</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            <span>{instructor.coursesCount} courses</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* What You'll Learn */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">What You&apos;ll Learn</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      `Core concepts of ${liveClass.category}`,
                      'Practical techniques and best practices',
                      'Industry-relevant hands-on exercises',
                      'Q&A session with the instructor',
                      'Access to session recordings and resources',
                      'Networking with fellow participants',
                    ].map((topic, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-success/20 text-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          &#10003;
                        </div>
                        <span className="text-sm">{topic}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="shadow-xl">
                  <div className="relative aspect-video overflow-hidden rounded-t-lg">
                    <Image src={liveClass.thumbnail} alt={liveClass.title} fill className="object-cover" />
                    <div className={`absolute top-3 left-3 ${statusColor} text-white px-3 py-1 rounded-md text-sm font-semibold flex items-center gap-1`}>
                      <Play className="w-3 h-3" />
                      {liveClass.status}
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {liveClass.price === 0 ? (
                        <span className="bg-success/10 text-success px-3 py-1 rounded-full text-lg">Free</span>
                      ) : (
                        formatPrice(liveClass.price)
                      )}
                    </div>

                    <div className="space-y-4 my-6">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Capacity</span>
                          <span className="font-medium">{liveClass.attendees} / {liveClass.maxAttendees}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary rounded-full h-2 transition-all"
                            style={{ width: `${capacityPercent}%` }}
                          />
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {liveClass.maxAttendees - liveClass.attendees} spots remaining
                        </div>
                      </div>

                      <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-3">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>{formatDate(liveClass.date)}</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>{liveClass.time} &bull; {liveClass.duration}</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Users className="w-4 h-4 text-primary" />
                          <span>By {liveClass.instructor}</span>
                        </li>
                      </ul>
                    </div>

                    <LiveClassRegisterButton classSlug={liveClass.slug} />

                    <p className="text-xs text-muted-foreground text-center mt-4">
                      Free cancellation up to 24 hours before the session
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedClasses.length > 0 && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">Related Live Classes</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedClasses.map((rc) => (
                <LiveClassCard key={rc.id} liveClass={rc as LiveClass} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
