'use client'

import { useAuth } from '@/contexts/AuthContext'
import {
  BookOpen,
  Award,
  Clock,
  Play,
  Calendar,
  Users,
  Star,
  ArrowRight,
  Bell,
  CheckCircle,
  Zap
} from 'lucide-react'
import Link from 'next/link'
import coursesData from '@/data/courses.json'
import liveClassesData from '@/data/liveClasses.json'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) return null

  const enrolledCourses = coursesData.filter(course =>
    user.enrolledCourses.includes(course.id)
  )

  const upcomingLiveClasses = liveClassesData
    .filter(cls => cls.status === 'Upcoming')
    .slice(0, 3)

  const recentActivity = [
    {
      id: 1,
      type: 'lesson',
      title: 'Completed "React Fundamentals" lesson',
      course: 'Full Stack Web Development',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'text-green-500 bg-green-50'
    },
    {
      id: 2,
      type: 'certificate',
      title: 'Earned certificate for Digital Marketing',
      course: 'Digital Marketing Masterclass',
      time: '1 day ago',
      icon: Award,
      color: 'text-purple-500 bg-purple-50'
    },
    {
      id: 3,
      type: 'enrollment',
      title: 'Enrolled in new course',
      course: 'Python for Data Science',
      time: '3 days ago',
      icon: BookOpen,
      color: 'text-blue-500 bg-blue-50'
    }
  ]

  const stats = {
    coursesEnrolled: user.enrolledCourses.length,
    coursesCompleted: user.completedCourses.length,
    certificatesEarned: user.certificates.length,
    totalLearningTime: Object.values(user.progress).reduce((acc: number, p) => acc + ((p as { timeSpent?: number }).timeSpent || 0), 0)
  }

  const formatLearningTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  const firstName = user.name.split(' ')[0]

  const statCards = [
    {
      label: 'Courses Enrolled',
      value: stats.coursesEnrolled,
      icon: BookOpen,
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Completed',
      value: stats.coursesCompleted,
      icon: CheckCircle,
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      label: 'Certificates',
      value: stats.certificatesEarned,
      icon: Award,
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      label: 'Learning Time',
      value: formatLearningTime(stats.totalLearningTime),
      icon: Clock,
      bg: 'bg-orange-50',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
  ]

  return (
    <div className="p-4 pt-18 lg:pt-6 lg:p-8">
      {/* Welcome Header */}
      <div className="relative rounded-2xl overflow-hidden mb-8" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)' }}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-blue-100/40 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 lg:p-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
              {getGreeting()}, {firstName}!
            </h1>
            <p className="text-muted-foreground text-sm lg:text-base">
              {stats.coursesEnrolled > 0
                ? "You're making great progress. Keep it up!"
                : 'Start your learning journey today.'}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button className="relative p-2.5 rounded-xl bg-background border border-border/60 hover:bg-muted/50 transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-500/20 transition-all"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className={`${stat.bg} rounded-2xl p-5 lg:p-6 hover:shadow-md hover:-translate-y-0.5 transition-all`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs lg:text-sm text-muted-foreground mt-0.5">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Left Column (~70%) */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Continue Learning */}
          <div className="bg-background rounded-2xl border border-border/40 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-foreground">Continue Learning</h2>
              <Link href="/dashboard/my-courses" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors inline-flex items-center gap-1">
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {enrolledCourses.length > 0 ? (
              <div className="space-y-4">
                {enrolledCourses.slice(0, 3).map((course) => {
                  const progress = user.progress[course.id] || { progressPercentage: 0 }
                  const pct = (progress as { progressPercentage: number }).progressPercentage
                  return (
                    <div key={course.id} className="flex items-center gap-4 p-4 rounded-xl border border-border/40 hover:shadow-md hover:-translate-y-0.5 transition-all">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{course.title}</h3>
                        <span className="inline-block mt-1 text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/8 text-primary">
                          {course.category}
                        </span>
                        <div className="flex items-center gap-3 mt-2.5">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-muted-foreground w-9 text-right">{pct}%</span>
                        </div>
                      </div>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-sm transition-all flex-shrink-0"
                      >
                        Continue <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-10">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-1">No courses enrolled yet</h3>
                <p className="text-sm text-muted-foreground mb-4">Explore our catalog and start learning!</p>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-lg bg-primary hover:bg-primary-dark transition-colors"
                >
                  Browse Courses
                </Link>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-background rounded-2xl border border-border/40 p-6">
            <h2 className="text-lg font-bold text-foreground mb-5">Recent Activity</h2>
            <div className="space-y-1">
              {recentActivity.map((activity) => {
                const Icon = activity.icon
                return (
                  <div key={activity.id} className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-muted/40 transition-colors">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.course}</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0 mt-0.5">{activity.time}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Column (~30%) */}
        <div className="w-full lg:w-[320px] flex-shrink-0 space-y-6">
          {/* Upcoming Live Classes */}
          <div className="bg-background rounded-2xl border border-border/40 p-6">
            <h2 className="text-lg font-bold text-foreground mb-5">Upcoming Classes</h2>
            {upcomingLiveClasses.length > 0 ? (
              <div className="space-y-3">
                {upcomingLiveClasses.map((liveClass) => (
                  <div key={liveClass.id} className="p-3.5 rounded-xl border border-border/40 border-l-[3px] border-l-secondary hover:shadow-sm transition-all">
                    <h4 className="font-semibold text-sm mb-2 line-clamp-1">{liveClass.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{liveClass.date} at {liveClass.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <Users className="w-3.5 h-3.5" />
                      <span>{liveClass.attendees} registered</span>
                    </div>
                    <Link
                      href={`/live-classes/${liveClass.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium border border-primary/30 text-primary rounded-full hover:bg-primary hover:text-white transition-all"
                    >
                      Join Class
                    </Link>
                  </div>
                ))}
                <Link
                  href="/live-classes"
                  className="block text-center text-sm font-medium text-primary hover:text-primary-dark transition-colors pt-2"
                >
                  View All Live Classes &rarr;
                </Link>
              </div>
            ) : (
              <div className="text-center py-6">
                <Calendar className="w-10 h-10 mx-auto mb-2 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">No upcoming classes</p>
              </div>
            )}
          </div>

          {/* Learning Goals */}
          <div className="bg-background rounded-2xl border border-border/40 p-6">
            <h2 className="text-lg font-bold text-foreground mb-5">Learning Goals</h2>
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Weekly Goal</span>
                  <span className="text-xs font-semibold text-muted-foreground">3/5 hrs</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" style={{ width: '60%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Course Completion</span>
                  <span className="text-xs font-semibold text-muted-foreground">1/2</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5">
                  <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-secondary" style={{ width: '50%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Recommended */}
          <div className="bg-background rounded-2xl border border-border/40 p-6">
            <h2 className="text-lg font-bold text-foreground mb-5">Recommended</h2>
            <div className="space-y-3">
              {coursesData.slice(0, 2).map((course) => (
                <div key={course.id} className="p-3.5 rounded-xl border border-border/40 hover:shadow-sm transition-all">
                  <h4 className="font-semibold text-sm mb-1.5 line-clamp-1">{course.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                    </div>
                    <span>{course.category}</span>
                  </div>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium border border-border text-foreground rounded-full hover:bg-muted transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
