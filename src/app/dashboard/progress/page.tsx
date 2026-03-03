'use client'

import { useAuth } from '@/contexts/AuthContext'
import { formatDate } from '@/lib/utils'
import {
  Clock,
  CheckCircle,
  BookOpen,
  ArrowRight,
  Flame,
  Play,
  HelpCircle,
  PenTool,
  FileText,
  ChevronDown,
  ChevronUp,
  Circle,
  Trophy,
  Target,
  Zap,
  Star,
  Lock,
  Award,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useMemo, useEffect } from 'react'
import coursesData from '@/data/courses.json'
import { CourseProgress } from '@/types'

// ── Mock enriched progress (used when real progress is sparse) ──
const MOCK_PROGRESS: Record<string, CourseProgress> = {
  course_1: {
    courseId: 'course_1',
    completedLessons: ['lesson_1_1', 'lesson_1_2', 'lesson_1_3', 'lesson_2_1'],
    progressPercentage: 65,
    lastAccessedLesson: 'lesson_2_2',
    timeSpent: 9720,
  },
  course_3: {
    courseId: 'course_3',
    completedLessons: ['lesson_4_1'],
    progressPercentage: 100,
    lastAccessedLesson: 'lesson_4_1',
    timeSpent: 4200,
  },
}

const MOCK_ENROLLED = ['course_1', 'course_3']
const MOCK_COMPLETED = ['course_3']

// ── Weekly mock data ──
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
function generateWeeklyData() {
  // Seeded-ish random to avoid hydration mismatch
  const values = [1.5, 2.2, 0.8, 2.8, 1.2, 3.0, 0.5]
  return DAYS.map((day, i) => ({ day, hours: values[i] }))
}

const LESSON_TYPE_ICONS: Record<string, typeof Play> = {
  video: Play,
  quiz: HelpCircle,
  assignment: PenTool,
  reading: FileText,
}

type SortKey = 'progress' | 'recent' | 'name'

export default function ProgressPage() {
  const { user } = useAuth()
  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>({})
  const [sortBy, setSortBy] = useState<SortKey>('progress')
  const [ringAnimated, setRingAnimated] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setRingAnimated(true), 300)
    return () => clearTimeout(t)
  }, [])

  if (!user) return null

  // Use real data if available, fall back to mock
  const enrolledIds = user.enrolledCourses.length > 0 ? user.enrolledCourses : MOCK_ENROLLED
  const completedIds = user.completedCourses.length > 0 ? user.completedCourses : MOCK_COMPLETED
  const progressData = Object.keys(user.progress).length > 0 ? user.progress : MOCK_PROGRESS

  const enrolledCourses = coursesData.filter(c => enrolledIds.includes(c.id))

  const weeklyData = useMemo(() => generateWeeklyData(), [])
  const weeklyTotal = weeklyData.reduce((s, d) => s + d.hours, 0)
  const maxHours = Math.max(...weeklyData.map(d => d.hours))

  // ── Computed stats ──
  const coursesWithProgress = useMemo(() => {
    return enrolledCourses.map(course => {
      const p = progressData[course.id] as CourseProgress | undefined
      const pct = p?.progressPercentage ?? 0
      const timeSpent = p?.timeSpent ?? 0
      const completedLessons = p?.completedLessons ?? []
      const totalLessons = course.curriculum.reduce((s, m) => s + m.lessons.length, 0)
      return { ...course, pct, timeSpent, completedLessons, totalLessons, progress: p }
    })
  }, [enrolledCourses, progressData])

  const avgProgress = enrolledCourses.length > 0
    ? Math.round(coursesWithProgress.reduce((s, c) => s + c.pct, 0) / coursesWithProgress.length)
    : 0

  const totalTime = Object.values(progressData).reduce(
    (s, p) => s + ((p as CourseProgress).timeSpent || 0), 0
  )

  const totalCompletedLessons = Object.values(progressData).reduce(
    (s, p) => s + ((p as CourseProgress).completedLessons?.length || 0), 0
  )

  const activeCourses = coursesWithProgress.filter(c => c.pct > 0 && c.pct < 100).length

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    return `${h}h ${m}m`
  }

  // ── Sorting ──
  const sortedCourses = useMemo(() => {
    const arr = [...coursesWithProgress]
    if (sortBy === 'progress') arr.sort((a, b) => b.pct - a.pct)
    else if (sortBy === 'recent') arr.sort((a, b) => b.timeSpent - a.timeSpent)
    else arr.sort((a, b) => a.title.localeCompare(b.title))
    return arr
  }, [coursesWithProgress, sortBy])

  const toggleCourse = (id: string) => {
    setExpandedCourses(prev => ({ ...prev, [id]: !prev[id] }))
  }

  // ── Milestones ──
  const totalTimeHours = totalTime / 3600
  const milestones = [
    {
      id: 'first-lesson',
      title: 'First Lesson',
      icon: Play,
      earned: totalCompletedLessons >= 1,
      color: 'text-green-500',
      bg: 'bg-green-50',
      ring: 'ring-green-200',
    },
    {
      id: 'halfway',
      title: 'Halfway There',
      icon: Target,
      earned: coursesWithProgress.some(c => c.pct >= 50),
      color: 'text-orange-500',
      bg: 'bg-orange-50',
      ring: 'ring-orange-200',
    },
    {
      id: 'course-complete',
      title: 'Course Complete',
      icon: Star,
      earned: completedIds.length >= 1,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
      ring: 'ring-amber-200',
    },
    {
      id: 'dedicated',
      title: 'Dedicated Learner',
      icon: Clock,
      earned: totalTimeHours >= 10,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      ring: 'ring-blue-200',
    },
    {
      id: 'fast-starter',
      title: 'Fast Starter',
      icon: Zap,
      earned: enrolledIds.length >= 3,
      color: 'text-purple-500',
      bg: 'bg-purple-50',
      ring: 'ring-purple-200',
    },
    {
      id: 'cert-earner',
      title: 'Certificate Earner',
      icon: Trophy,
      earned: (user.certificates?.length || 0) >= 1,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      ring: 'ring-amber-300',
    },
  ]

  // ── SVG ring helpers ──
  const ringRadius = 54
  const ringCircumference = 2 * Math.PI * ringRadius

  // ── Stat cards ──
  const statCards = [
    {
      label: 'Total Learning Time',
      value: formatTime(totalTime),
      icon: Clock,
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      label: 'Lessons Completed',
      value: totalCompletedLessons,
      icon: CheckCircle,
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      label: 'Active Courses',
      value: activeCourses,
      icon: BookOpen,
      bg: 'bg-orange-50',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
  ]

  // ── Empty state ──
  if (enrolledCourses.length === 0) {
    return (
      <div className="p-4 pt-18 lg:pt-6 lg:p-8">
        <div className="relative rounded-2xl overflow-hidden mb-8" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)' }}>
          <div className="relative p-6 lg:p-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">My Progress</h1>
            <p className="text-muted-foreground text-sm">Track your learning journey and stay on course</p>
          </div>
        </div>
        <div className="bg-background rounded-2xl border border-border/40 p-12 lg:p-16 text-center animate-fade-in-up">
          <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-blue-50 flex items-center justify-center">
            <Target className="w-10 h-10 text-blue-400" />
          </div>
          <h3 className="text-xl font-bold mb-2">No progress to show yet</h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
            Enroll in a course to start tracking your learning journey.
          </p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 transition-all"
          >
            Browse Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 pt-18 lg:pt-6 lg:p-8">
      {/* ── Page Header ── */}
      <div className="relative rounded-2xl overflow-hidden mb-8" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)' }}>
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-blue-100/40 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 lg:p-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">My Progress</h1>
            <p className="text-muted-foreground text-sm">Track your learning journey and stay on course</p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-orange-50 border border-orange-200 text-orange-600 rounded-full shadow-sm flex-shrink-0">
            <Flame className="w-4 h-4" />
            Active Learner
          </div>
        </div>
      </div>

      {/* ── Overview Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {/* Circular progress ring card */}
        <div
          className="bg-blue-50 rounded-2xl p-5 lg:p-6 hover:shadow-md hover:-translate-y-0.5 transition-all animate-fade-in-up col-span-1"
          style={{ animationDelay: '0ms' }}
        >
          <div className="flex items-center justify-center mb-2">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r={ringRadius} fill="none" stroke="#dbeafe" strokeWidth="8" />
                <circle
                  cx="60" cy="60" r={ringRadius}
                  fill="none"
                  stroke="url(#progressGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringAnimated ? ringCircumference - (avgProgress / 100) * ringCircumference : ringCircumference}
                  style={{ transition: 'stroke-dashoffset 1.2s ease-out' }}
                />
                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-foreground">{avgProgress}%</span>
              </div>
            </div>
          </div>
          <div className="text-xs lg:text-sm text-muted-foreground text-center mt-1">Overall Completion</div>
        </div>

        {statCards.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className={`${stat.bg} rounded-2xl p-5 lg:p-6 hover:shadow-md hover:-translate-y-0.5 transition-all animate-fade-in-up`}
              style={{ animationDelay: `${(i + 1) * 100}ms` }}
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

      {/* ── Weekly Activity Chart ── */}
      <div className="bg-background rounded-2xl border border-border/40 p-6 mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg font-bold text-foreground">Weekly Activity</h2>
            <p className="text-sm text-muted-foreground">
              This week you&apos;ve spent <span className="font-semibold text-primary">{weeklyTotal.toFixed(1)} hours</span> learning
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>Last 7 days</span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="flex items-end gap-3 sm:gap-5 h-44 px-2">
          {weeklyData.map((d, i) => {
            const pct = maxHours > 0 ? (d.hours / maxHours) * 100 : 0
            return (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold text-foreground">{d.hours}h</span>
                <div className="w-full max-w-[48px] rounded-t-lg overflow-hidden bg-blue-100" style={{ height: '100%' }}>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-indigo-500 animate-fade-in-up"
                    style={{
                      height: `${Math.max(pct, 4)}%`,
                      marginTop: 'auto',
                      animationDelay: `${400 + i * 80}ms`,
                      alignSelf: 'flex-end',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                    }}
                  />
                </div>
                <span className="text-[11px] text-muted-foreground font-medium">{d.day}</span>
              </div>
            )
          })}
        </div>

        {/* Subtle gridlines label */}
        <div className="flex items-center justify-between text-[10px] text-muted-foreground/50 mt-2 px-2">
          <span>0h</span>
          <span>{(maxHours / 2).toFixed(1)}h</span>
          <span>{maxHours.toFixed(1)}h</span>
        </div>
      </div>

      {/* ── Course-by-Course Progress ── */}
      <div className="bg-background rounded-2xl border border-border/40 p-6 mb-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <h2 className="text-lg font-bold text-foreground">Course Progress</h2>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground mr-1">Sort by:</span>
            {([
              { key: 'progress' as SortKey, label: 'Progress' },
              { key: 'recent' as SortKey, label: 'Recently Accessed' },
              { key: 'name' as SortKey, label: 'Name' },
            ]).map(tab => (
              <button
                key={tab.key}
                onClick={() => setSortBy(tab.key)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                  sortBy === tab.key
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-muted/60 text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {sortedCourses.map((course, i) => {
            const isExpanded = expandedCourses[course.id] || false
            const progressColor =
              course.pct === 100
                ? 'from-green-500 to-emerald-500'
                : course.pct > 0
                ? 'from-blue-500 to-indigo-500'
                : 'from-gray-300 to-gray-400'

            return (
              <div
                key={course.id}
                className="border border-border/40 rounded-xl hover:shadow-md hover:-translate-y-0.5 transition-all animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${400 + i * 80}ms` }}
              >
                {/* Course header */}
                <div className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-base text-foreground mb-2">{course.title}</h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/8 text-primary">
                          {course.category}
                        </span>
                        <span className={`text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          course.level === 'Beginner' ? 'bg-green-50 text-green-600' :
                          course.level === 'Intermediate' ? 'bg-orange-50 text-orange-600' :
                          'bg-red-50 text-red-600'
                        }`}>
                          {course.level}
                        </span>
                        {course.pct === 100 && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Completed
                          </span>
                        )}
                      </div>
                    </div>
                    {course.pct < 100 && course.pct > 0 && (
                      <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-sm transition-all flex-shrink-0"
                      >
                        Continue <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>

                  {/* Progress bar */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${progressColor} transition-all duration-700`}
                        style={{ width: `${Math.max(course.pct, 1)}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-foreground w-12 text-right">{course.pct}%</span>
                  </div>

                  {/* Meta row */}
                  <div className="flex items-center gap-4 flex-wrap text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{course.completedLessons.length} of {course.totalLessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatTime(course.timeSpent)} spent</span>
                    </div>
                    {course.progress?.lastAccessedLesson && (
                      <div className="flex items-center gap-1.5">
                        <Play className="w-3.5 h-3.5" />
                        <span>Last activity: recently</span>
                      </div>
                    )}
                  </div>

                  {/* Expand toggle */}
                  {course.curriculum.length > 0 && (
                    <button
                      onClick={() => toggleCourse(course.id)}
                      className="mt-3 flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-dark transition-colors"
                    >
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      {isExpanded ? 'Hide' : 'Show'} Module Details
                    </button>
                  )}
                </div>

                {/* Expanded module details */}
                {isExpanded && (
                  <div className="border-t border-border/40 bg-muted/20 px-5 py-4 space-y-4">
                    {course.curriculum.map(mod => {
                      const modLessons = mod.lessons
                      const modCompleted = modLessons.filter(l => course.completedLessons.includes(l.id)).length
                      const modPct = modLessons.length > 0 ? Math.round((modCompleted / modLessons.length) * 100) : 0

                      return (
                        <div key={mod.id}>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-sm font-semibold text-foreground">{mod.title}</h4>
                            <span className="text-[11px] text-muted-foreground">{modCompleted}/{modLessons.length} lessons</span>
                          </div>
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-3">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-400 to-indigo-400 transition-all"
                              style={{ width: `${Math.max(modPct, 2)}%` }}
                            />
                          </div>
                          <div className="space-y-1.5">
                            {modLessons.map(lesson => {
                              const done = course.completedLessons.includes(lesson.id)
                              const TypeIcon = LESSON_TYPE_ICONS[lesson.type] || FileText
                              return (
                                <div
                                  key={lesson.id}
                                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                                    done ? 'bg-green-50/60' : 'bg-background'
                                  }`}
                                >
                                  {done ? (
                                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                                  )}
                                  <TypeIcon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                                  <span className={`flex-1 truncate ${done ? 'text-foreground' : 'text-muted-foreground'}`}>
                                    {lesson.title}
                                  </span>
                                  <span className="text-[11px] text-muted-foreground flex-shrink-0">{lesson.duration}</span>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Learning Milestones ── */}
      <div className="bg-background rounded-2xl border border-border/40 p-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h2 className="text-lg font-bold text-foreground">Learning Milestones</h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {milestones.map((m) => {
            const Icon = m.earned ? m.icon : Lock
            return (
              <div
                key={m.id}
                className={`flex flex-col items-center text-center group transition-all ${
                  m.earned ? '' : 'opacity-50 grayscale'
                }`}
              >
                <div className={`relative w-16 h-16 rounded-2xl ${m.earned ? m.bg : 'bg-gray-100'} flex items-center justify-center mb-2 ${
                  m.earned ? `ring-2 ${m.ring}` : ''
                } group-hover:scale-105 transition-transform`}>
                  <Icon className={`w-7 h-7 ${m.earned ? m.color : 'text-gray-400'}`} />
                  {m.earned && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shadow-sm">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <span className={`text-[11px] font-medium leading-tight ${m.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {m.title}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
