import Link from 'next/link'
import { BookOpen, GraduationCap, Users, Heart, Target, Award } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import coursesData from '@/data/courses.json'
import instructorsData from '@/data/instructors.json'
import categoriesData from '@/data/categories.json'
import liveClassesData from '@/data/liveClasses.json'

export const metadata = {
  title: 'About Us | SkillLearn',
  description: 'Learn about SkillLearn\'s mission to empower learners worldwide with quality education, expert instructors, and a thriving learning community.',
}

export default function AboutPage() {
  const totalCourses = coursesData.length
  const totalInstructors = instructorsData.length
  const totalCategories = categoriesData.length
  const totalLiveClasses = liveClassesData.length

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <BookOpen className="h-10 w-10 text-primary" />
            <span className="text-3xl font-bold text-primary">SkillLearn</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            About SkillLearn
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We are on a mission to empower learners everywhere by providing accessible,
            high-quality education that bridges the gap between ambition and achievement.
            Whether you are starting a new career or leveling up your skills, SkillLearn
            is your partner in growth.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 text-center">
              Our Story
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                SkillLearn started with a simple idea: everyone deserves access to
                world-class education regardless of where they live or what they can
                afford. Founded by a group of passionate educators and technologists,
                the platform was born out of the belief that practical, skill-based
                learning can transform lives.
              </p>
              <p>
                What began as a small collection of courses has grown into a thriving
                community of students and instructors from around the globe. Our
                instructors are industry professionals who bring real-world experience
                into every lesson, ensuring that what you learn today can be applied
                tomorrow.
              </p>
              <p>
                From self-paced video courses to interactive live classes, we continue
                to expand our offerings so that every learner can find the path that
                works best for them. We believe that learning never stops, and neither
                do we.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-12 text-center">
            SkillLearn by the Numbers
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <div className="text-4xl font-bold text-foreground mb-1">{totalCourses}</div>
              <div className="text-muted-foreground">Courses</div>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-secondary" />
              </div>
              <div className="text-4xl font-bold text-foreground mb-1">{totalInstructors}</div>
              <div className="text-muted-foreground">Expert Instructors</div>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <div className="text-4xl font-bold text-foreground mb-1">{totalCategories}</div>
              <div className="text-muted-foreground">Categories</div>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-7 h-7 text-secondary" />
              </div>
              <div className="text-4xl font-bold text-foreground mb-1">{totalLiveClasses}</div>
              <div className="text-muted-foreground">Live Classes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-center">
            Our Values
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-center mb-12">
            Everything we do is guided by a commitment to our learners and the
            principles that drive meaningful education.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Quality Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every course on SkillLearn is carefully curated and reviewed to
                  meet the highest standards. We focus on practical, job-ready skills
                  that make a real difference in your career and personal growth.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-3">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Expert Instructors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our instructors are seasoned professionals with years of industry
                  experience. They bring real-world insights, hands-on projects, and
                  mentorship that go far beyond textbook learning.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Community-Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Learning is better together. SkillLearn fosters a supportive
                  community where students collaborate, share knowledge, and grow
                  alongside peers and mentors from around the world.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Explore our catalog of courses and find the perfect path for your goals.
            Your next skill is just a click away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/courses">Browse Courses</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/register">Join SkillLearn</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
