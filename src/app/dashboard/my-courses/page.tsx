'use client'

import { useAuth } from '@/contexts/AuthContext'
import { BookOpen, Clock, Award, Search, ArrowRight, Plus, Play, BarChart3, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { useState, useMemo } from 'react'
import coursesData from '@/data/courses.json'

export default function MyCoursesPage() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  if (!user) return null

  const enrolledCourses = coursesData.filter(course =>
    user.enrolledCourses.includes(course.id)
  )

  const formatLearningTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  const totalLearningTime = Object.values(user.progress).reduce(
    (acc: number, p) => acc + ((p as { timeSpent?: number }).timeSpent || 0), 0
  )

  const coursesWithProgress = useMemo(() => {
    return enrolledCourses.map(course => {
      const progress = user.progress[course.id] || { progressPercentage: 0, timeSpent: 0 }
      const pct = (progress as { progressPercentage: number }).progressPercentage
      const timeSpent = (progress as { timeSpent?: number }).timeSpent || 0
      const status: 'completed' | 'in-progress' | 'not-started' =
        pct === 100 ? 'completed' : pct > 0 ? 'in-progress' : 'not-started'
      return { ...course, pct, timeSpent, status }
    })
  }, [enrolledCourses, user.progress])

  const completedCount = coursesWithProgress.filter(c => c.status === 'completed').length
  const inProgressCount = coursesWithProgress.filter(c => c.status === 'in-progress').length

  const filteredCourses = coursesWithProgress.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.category.toLowerCase().includes(searchQuery.toLowerCase())

    if (filterStatus === 'in-progress') return matchesSearch && course.status === 'in-progress'
    if (filterStatus === 'completed') return matchesSearch && course.status === 'completed'
    if (filterStatus === 'not-started') return matchesSearch && course.status === 'not-started'
    return matchesSearch
  })

  const filterTabs = [
    { key: 'all', label: 'All', count: coursesWithProgress.length },
    { key: 'in-progress', label: 'In Progress', count: inProgressCount },
    { key: 'completed', label: 'Completed', count: completedCount },
    { key: 'not-started', label: 'Not Started', count: coursesWithProgress.length - completedCount - inProgressCount },
  ]

  const statCards = [
    {
      label: 'Enrolled',
      value: enrolledCourses.length,
      icon: BookOpen,
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      label: 'In Progress',
      value: inProgressCount,
      icon: BarChart3,
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      label: 'Completed',
      value: completedCount,
      icon: CheckCircle,
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      label: 'Learning Time',
      value: formatLearningTime(totalLearningTime),
      icon: Clock,
      bg: 'bg-orange-50',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
  ]

  return (
    <div className="p-4 pt-18 lg:pt-6 lg:p-8">
      {/* Page Header */}
      <div className="relative rounded-2xl overflow-hidden mb-8" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)' }}>
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-blue-100/40 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 lg:p-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">My Courses</h1>
            <p className="text-muted-foreground text-sm">Track your progress and continue learning</p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-primary/30 text-primary rounded-full hover:bg-primary hover:text-white transition-all flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            Browse More Courses
          </Link>
        </div>
      </div>

      {/* Stats */}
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

      {/* Search & Filter */}
      <div className="bg-background rounded-2xl border border-border/40 p-4 lg:p-5 mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        {/* Search */}
        <div className="relative flex-1 w-full sm:w-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="text"
            placeholder="Search your courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 text-sm border border-border/60 rounded-full bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterStatus(tab.key)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all ${
                filterStatus === tab.key
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-muted/60 text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Courses List */}
      {filteredCourses.length > 0 ? (
        <div className="space-y-4">
          {filteredCourses.map((course) => {
            const progressColor =
              course.status === 'completed'
                ? 'from-green-500 to-emerald-500'
                : course.status === 'in-progress'
                ? 'from-blue-500 to-indigo-500'
                : 'from-gray-300 to-gray-400'

            return (
              <div
                key={course.id}
                className="bg-background rounded-2xl border border-border/40 hover:shadow-lg hover:-translate-y-0.5 hover:border-l-primary/40 transition-all overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Thumbnail */}
                  <div className="relative sm:w-48 lg:w-56 flex-shrink-0 aspect-video sm:aspect-auto">
                    <div className="w-full h-full min-h-[120px] bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                      <BookOpen className="w-10 h-10 text-primary/40" />
                    </div>
                    {/* Progress Ring */}
                    <div className="absolute bottom-2 right-2 w-11 h-11 rounded-full bg-background shadow-md flex items-center justify-center">
                      <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="15" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                        <circle
                          cx="18" cy="18" r="15" fill="none"
                          stroke={course.status === 'completed' ? '#10b981' : '#3b82f6'}
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={`${course.pct * 0.9425} 94.25`}
                        />
                      </svg>
                      <span className="absolute text-[9px] font-bold text-foreground">{course.pct}%</span>
                    </div>
                    {course.status === 'completed' && (
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-0.5 rounded-md text-[10px] font-semibold flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        Done
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-base truncate">{course.title}</h3>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/8 text-primary">
                              {course.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${progressColor} transition-all duration-500`}
                            style={{ width: `${Math.max(course.pct, 2)}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-muted-foreground w-9 text-right">{course.pct}%</span>
                      </div>

                      {/* Meta */}
                      <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{formatLearningTime(course.timeSpent)} spent</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Play className="w-3.5 h-3.5" />
                          <span>{course.duration} total</span>
                        </div>
                      </div>
                    </div>

                    {/* Action */}
                    <div className="mt-4 flex items-center gap-2">
                      {course.status === 'completed' ? (
                        <Link
                          href={`/courses/${course.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/60 rounded-full hover:bg-muted transition-colors"
                        >
                          Review Course
                        </Link>
                      ) : course.status === 'in-progress' ? (
                        <Link
                          href={`/courses/${course.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-sm transition-all"
                        >
                          Continue Learning <ArrowRight className="w-3 h-3" />
                        </Link>
                      ) : (
                        <Link
                          href={`/courses/${course.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-primary border border-primary/30 rounded-full hover:bg-primary hover:text-white transition-all"
                        >
                          Start Course <ArrowRight className="w-3 h-3" />
                        </Link>
                      )}
                      {course.status === 'completed' && (
                        <Link
                          href="/dashboard/certificates"
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-green-600 bg-green-50 rounded-full hover:bg-green-100 transition-colors"
                        >
                          <Award className="w-3 h-3" />
                          Certificate
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : enrolledCourses.length === 0 ? (
        /* No enrolled courses at all */
        <div className="bg-background rounded-2xl border border-border/40 p-12 lg:p-16 text-center">
          <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-blue-50 flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-primary/50" />
          </div>
          <h3 className="text-xl font-bold mb-2">Start Your Learning Journey</h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
            Explore our catalog of 200+ courses and start building skills that matter.
          </p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 transition-all"
          >
            Explore Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        /* Filters returned no results */
        <div className="bg-background rounded-2xl border border-border/40 p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
            <Search className="w-8 h-8 text-muted-foreground/50" />
          </div>
          <h3 className="text-lg font-bold mb-1">No courses found</h3>
          <p className="text-muted-foreground text-sm mb-5">
            Try adjusting your search or filters.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setFilterStatus('all') }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-full hover:bg-primary hover:text-white transition-all"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}
