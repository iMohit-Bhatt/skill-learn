import Link from 'next/link'
import { Play, Star, Users, Award, BookOpen, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import HeroSearch from '@/components/HeroSearch'
import CourseCard from '@/components/CourseCard'
import CategoryCard from '@/components/CategoryCard'
import InstructorCard from '@/components/InstructorCard'
import { Testimonial } from '@/types'
import coursesData from '@/data/courses.json'
import categoriesData from '@/data/categories.json'
import liveClassesData from '@/data/liveClasses.json'
import instructorsData from '@/data/instructors.json'
import testimonialsData from '@/data/testimonials.json'

const testimonials: Testimonial[] = testimonialsData

const AVATAR_COLORS = [
  'bg-primary',
  'bg-secondary',
  'bg-success',
  'bg-purple-500',
  'bg-pink-500',
]

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export default function Home() {
  const featuredCourses = coursesData.filter(course => course.featured).slice(0, 3)
  const popularCourses = coursesData.slice(0, 4)
  const upcomingClasses = liveClassesData.filter(cls => cls.status === 'Upcoming').slice(0, 3)
  const topInstructors = instructorsData.slice(0, 4)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-24 lg:py-32">
        {/* Subtle background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <div className="max-w-xl">
              <h1 className="text-5xl lg:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight mb-6">
                Learn New Skills{' '}
                <span className="text-gradient">From Anywhere</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Join thousands of students learning from industry experts.
                Master practical skills with hands-on projects and live classes.
              </p>

              <HeroSearch />

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all" asChild>
                  <Link href="/courses" className="inline-flex items-center">
                    Browse Courses
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-8 border-border/60 hover:bg-muted/50 transition-all" asChild>
                  <Link href="/live-classes" className="inline-flex items-center">
                    <Play className="w-4 h-4 mr-2" />
                    Watch Demo
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right: Abstract visual with stats */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square">
                {/* Decorative rotated layers */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 rotate-6 scale-95" />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary/5 to-secondary/5 -rotate-3" />
                <div className="relative rounded-3xl bg-background border border-border/40 shadow-2xl p-10 flex flex-col items-center justify-center gap-8">
                  <div className="grid grid-cols-2 gap-6 w-full">
                    <div className="flex flex-col items-center p-5 rounded-2xl bg-primary/5">
                      <Users className="w-8 h-8 text-primary mb-3" />
                      <span className="text-3xl font-bold text-foreground">50K+</span>
                      <span className="text-xs text-muted-foreground mt-1">Students</span>
                    </div>
                    <div className="flex flex-col items-center p-5 rounded-2xl bg-secondary/5">
                      <BookOpen className="w-8 h-8 text-secondary mb-3" />
                      <span className="text-3xl font-bold text-foreground">200+</span>
                      <span className="text-xs text-muted-foreground mt-1">Courses</span>
                    </div>
                    <div className="flex flex-col items-center p-5 rounded-2xl bg-secondary/5">
                      <Star className="w-8 h-8 text-secondary mb-3" />
                      <span className="text-3xl font-bold text-foreground">4.8</span>
                      <span className="text-xs text-muted-foreground mt-1">Avg Rating</span>
                    </div>
                    <div className="flex flex-col items-center p-5 rounded-2xl bg-primary/5">
                      <Award className="w-8 h-8 text-primary mb-3" />
                      <span className="text-3xl font-bold text-foreground">95%</span>
                      <span className="text-xs text-muted-foreground mt-1">Completion</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar — mobile only (desktop stats are in hero right column) */}
      <section className="lg:hidden border-y border-border/50 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-border/50">
            {[
              { value: '50K+', label: 'Students', icon: Users },
              { value: '200+', label: 'Courses', icon: BookOpen },
              { value: '4.8', label: 'Rating', icon: Star },
              { value: '95%', label: 'Completion', icon: Award },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center py-6">
                <stat.icon className="w-5 h-5 text-primary mb-2" />
                <span className="text-xl font-bold text-foreground">{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Explore Popular Categories
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from our wide range of categories and start learning today
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categoriesData.slice(0, 8).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div className="text-center mt-14">
            <Button variant="outline" size="lg" className="rounded-full px-8" asChild>
              <Link href="/courses">View All Categories</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-14">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
                Featured Courses
              </h2>
              <p className="text-lg text-muted-foreground">
                Handpicked courses to accelerate your career
              </p>
            </div>
            <Button variant="outline" className="hidden sm:inline-flex rounded-full" asChild>
              <Link href="/courses">View All</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="text-center mt-10 sm:hidden">
            <Button variant="outline" className="rounded-full" asChild>
              <Link href="/courses">View All Courses</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-14">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
                Most Popular Courses
              </h2>
              <p className="text-lg text-muted-foreground">
                Join thousands of students in these trending courses
              </p>
            </div>
            <Button variant="outline" className="hidden sm:inline-flex rounded-full" asChild>
              <Link href="/courses?sort=popular">View All</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Live Classes Banner */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Join Live Classes &amp; Interactive Sessions
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Learn in real-time with expert instructors. Ask questions,
                participate in discussions, and get instant feedback.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="secondary" size="lg" className="rounded-full px-8" asChild>
                  <Link href="/live-classes">
                    <Play className="w-5 h-5 mr-2" />
                    View Live Classes
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-8 bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary" asChild>
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              {upcomingClasses.map((liveClass) => (
                <div key={liveClass.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-lg">{liveClass.title}</h4>
                      <p className="text-white/70 text-sm mt-1">{liveClass.date} at {liveClass.time}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-white/70">By {liveClass.instructor}</div>
                      <div className="font-bold">{liveClass.attendees} enrolled</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Instructors */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Learn From The Best
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our expert instructors bring real-world experience to every lesson
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {topInstructors.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>

          <div className="text-center mt-14">
            <Button variant="outline" size="lg" className="rounded-full px-8" asChild>
              <Link href="/instructors">Meet All Instructors</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              What Our Students Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Real success stories from our learning community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div key={testimonial.id} className="bg-background rounded-2xl p-7 shadow-sm border border-border/40 hover:shadow-md transition-shadow">
                <div className="flex items-center mb-5">
                  <div className={`w-11 h-11 ${AVATAR_COLORS[index % AVATAR_COLORS.length]} rounded-full flex items-center justify-center mr-3 text-white font-bold text-sm`}>
                    {getInitials(testimonial.name)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role} at {testimonial.company}</div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">&ldquo;{testimonial.comment}&rdquo;</p>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-gradient-to-br from-primary via-primary-dark to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            Join thousands of students already advancing their careers with SkillLearn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="rounded-full px-10 text-base" asChild>
              <Link href="/register">Get Started Free</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-10 text-base bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
