import Link from 'next/link'
import { Search, Play, Star, Users, TrendingUp, Award } from 'lucide-react'
import Button from '@/components/ui/Button'
import CourseCard from '@/components/CourseCard'
import CategoryCard from '@/components/CategoryCard'
import LiveClassCard from '@/components/LiveClassCard'
import InstructorCard from '@/components/InstructorCard'
import coursesData from '@/data/courses.json'
import categoriesData from '@/data/categories.json'
import liveClassesData from '@/data/liveClasses.json'
import instructorsData from '@/data/instructors.json'

export default function Home() {
  const featuredCourses = coursesData.filter(course => course.featured).slice(0, 3)
  const popularCourses = coursesData.slice(0, 4)
  const upcomingClasses = liveClassesData.filter(cls => cls.status === 'Upcoming').slice(0, 3)
  const topInstructors = instructorsData.slice(0, 4)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Learn New Skills
                <span className="block text-primary">From Anywhere</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Join thousands of students learning from industry experts.
                Master practical skills with hands-on projects and live classes.
              </p>

              {/* Search Bar */}
              <div className="relative mb-8">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <input
                  type="text"
                  placeholder="What do you want to learn?"
                  className="w-full pl-12 pr-4 py-4 text-lg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
                />
                <Button className="absolute right-2 top-2">Search</Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/courses">Browse Courses</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/live-classes">
                    <Play className="w-5 h-5 mr-2" />
                    Watch Demo
                  </Link>
                </Button>
              </div>
            </div>

            {/* Hero Stats */}
            <div className="lg:pl-12">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold mb-6">Why Choose SkillLearn?</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">50K+</div>
                    <div className="text-sm text-muted-foreground">Active Students</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Play className="w-6 h-6 text-secondary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">200+</div>
                    <div className="text-sm text-muted-foreground">Video Courses</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Star className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">4.8</div>
                    <div className="text-sm text-muted-foreground">Average Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Award className="w-6 h-6 text-secondary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">95%</div>
                    <div className="text-sm text-muted-foreground">Completion Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Explore Popular Categories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our wide range of categories and start learning today
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {categoriesData.slice(0, 8).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link href="/courses">View All Categories</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Featured Courses
              </h2>
              <p className="text-xl text-muted-foreground">
                Handpicked courses to accelerate your career
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/courses">View All</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Most Popular Courses
              </h2>
              <p className="text-xl text-muted-foreground">
                Join thousands of students in these trending courses
              </p>
            </div>
            <Button variant="outline" asChild>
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
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Join Live Classes & Interactive Sessions
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Learn in real-time with expert instructors. Ask questions,
                participate in discussions, and get instant feedback.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/live-classes">
                    <Play className="w-5 h-5 mr-2" />
                    View Live Classes
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                  Learn More
                </Button>
              </div>
            </div>

            <div className="grid gap-6">
              {upcomingClasses.map((liveClass) => (
                <div key={liveClass.id} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-lg">{liveClass.title}</h4>
                      <p className="text-white/80">{liveClass.date} at {liveClass.time}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-white/80">By {liveClass.instructor}</div>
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
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Learn From The Best
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our expert instructors bring real-world experience to every lesson
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {topInstructors.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link href="/instructors">Meet All Instructors</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              What Our Students Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Real success stories from our learning community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Frontend Developer",
                company: "Tech Corp",
                testimonial: "SkillLearn's web development course completely transformed my career. The hands-on projects and expert guidance helped me land my dream job!",
                rating: 5,
                avatar: "/images/testimonials/sarah.jpg"
              },
              {
                name: "Michael Chen",
                role: "Data Scientist",
                company: "AI Startup",
                testimonial: "The Python for Data Science course was incredibly comprehensive. The instructors made complex concepts easy to understand.",
                rating: 5,
                avatar: "/images/testimonials/michael.jpg"
              },
              {
                name: "Priya Patel",
                role: "Digital Marketer",
                company: "Marketing Agency",
                testimonial: "The digital marketing masterclass gave me practical skills I use every day. Highly recommend to anyone looking to grow their marketing skills.",
                rating: 5,
                avatar: "/images/testimonials/priya.jpg"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role} at {testimonial.company}</div>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.testimonial}"</p>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Join thousands of students already advancing their careers with SkillLearn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register">Get Started Free</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
