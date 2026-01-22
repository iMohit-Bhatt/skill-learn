'use client'

import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import CourseCard from '@/components/CourseCard'
import {
  BookOpen,
  Award,
  Clock,
  TrendingUp,
  Play,
  Calendar,
  Users,
  Star
} from 'lucide-react'
import Link from 'next/link'
import coursesData from '@/data/courses.json'
import liveClassesData from '@/data/liveClasses.json'

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) return null

  // Mock data based on user's enrolled courses
  const enrolledCourses = coursesData.filter(course =>
    user.enrolledCourses.includes(course.id)
  )

  const upcomingLiveClasses = liveClassesData
    .filter(cls => cls.status === 'Upcoming')
    .slice(0, 3)

  const recentActivity = [
    {
      id: 1,
      type: 'course_progress',
      title: 'Completed "React Fundamentals" lesson',
      course: 'Full Stack Web Development',
      time: '2 hours ago',
      icon: Play
    },
    {
      id: 2,
      type: 'certificate',
      title: 'Earned certificate for Digital Marketing',
      course: 'Digital Marketing Masterclass',
      time: '1 day ago',
      icon: Award
    },
    {
      id: 3,
      type: 'enrollment',
      title: 'Enrolled in new course',
      course: 'Python for Data Science',
      time: '3 days ago',
      icon: BookOpen
    }
  ]

  const stats = {
    coursesEnrolled: user.enrolledCourses.length,
    coursesCompleted: user.completedCourses.length,
    certificatesEarned: user.certificates.length,
    totalLearningTime: Object.values(user.progress).reduce((acc: number, p: any) => acc + (p.timeSpent || 0), 0)
  }

  const formatLearningTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome back, {user.name.split(' ')[0]}! 👋
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your learning journey today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Courses Enrolled</p>
                <p className="text-2xl font-bold">{stats.coursesEnrolled}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Courses Completed</p>
                <p className="text-2xl font-bold">{stats.coursesCompleted}</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Certificates</p>
                <p className="text-2xl font-bold">{stats.certificatesEarned}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Learning Time</p>
                <p className="text-2xl font-bold">{formatLearningTime(stats.totalLearningTime)}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Continue Learning */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Continue Learning</span>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/dashboard/my-courses">View All</Link>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {enrolledCourses.length > 0 ? (
                <div className="grid gap-6">
                  {enrolledCourses.slice(0, 2).map((course) => {
                    const progress = user.progress[course.id] || { progressPercentage: 0 }
                    return (
                      <div key={course.id} className="flex gap-4 p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                        <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-2">{course.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{course.category}</p>
                          <div className="w-full bg-muted rounded-full h-2 mb-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all duration-300"
                              style={{ width: `${progress.progressPercentage}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">
                              {progress.progressPercentage}% complete
                            </span>
                            <Button size="sm" asChild>
                              <Link href={`/courses/${course.slug}`}>Continue</Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No courses enrolled yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Explore our course catalog and start your learning journey!
                  </p>
                  <Button asChild>
                    <Link href="/courses">Browse Courses</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <div key={activity.id} className="flex items-start gap-4 p-3 hover:bg-muted rounded-lg transition-colors">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.title}</p>
                        <p className="text-sm text-muted-foreground">{activity.course}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Live Classes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Live Classes</CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingLiveClasses.length > 0 ? (
                <div className="space-y-4">
                  {upcomingLiveClasses.map((liveClass) => (
                    <div key={liveClass.id} className="p-3 border border-border rounded-lg">
                      <h4 className="font-semibold text-sm mb-2">{liveClass.title}</h4>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <Calendar className="w-3 h-3" />
                        <span>{liveClass.date} at {liveClass.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Users className="w-3 h-3" />
                        <span>{liveClass.attendees} registered</span>
                      </div>
                      <Button size="sm" className="w-full" asChild>
                        <Link href={`/live-classes/${liveClass.slug}`}>Join Class</Link>
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <Calendar className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No upcoming classes</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Learning Goals */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Learning Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Weekly Goal</span>
                    <span className="text-sm text-muted-foreground">3/5 hours</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Course Completion</span>
                    <span className="text-sm text-muted-foreground">1/2 courses</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{ width: '50%' }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommended */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recommended for You</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {coursesData.slice(0, 2).map((course) => (
                  <div key={course.id} className="p-3 border border-border rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">{course.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{course.category}</p>
                    <Button size="sm" variant="outline" className="w-full" asChild>
                      <Link href={`/courses/${course.slug}`}>Learn More</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}