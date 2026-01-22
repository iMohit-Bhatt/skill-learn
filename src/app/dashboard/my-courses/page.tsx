'use client'

import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { BookOpen, Play, Clock, Award, Search } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import coursesData from '@/data/courses.json'

export default function MyCoursesPage() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  if (!user) return null

  const enrolledCourses = coursesData.filter(course =>
    user.enrolledCourses.includes(course.id)
  )

  const completedCourses = coursesData.filter(course =>
    user.completedCourses.includes(course.id)
  )

  const filteredCourses = enrolledCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.category.toLowerCase().includes(searchQuery.toLowerCase())

    const progress = user.progress[course.id]?.progressPercentage || 0

    if (filterStatus === 'in-progress') {
      return matchesSearch && progress > 0 && progress < 100
    }
    if (filterStatus === 'completed') {
      return matchesSearch && progress === 100
    }
    if (filterStatus === 'not-started') {
      return matchesSearch && progress === 0
    }

    return matchesSearch
  })

  const formatLearningTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">My Courses</h1>
        <p className="text-muted-foreground">
          Track your learning progress and continue your education journey
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold">{enrolledCourses.length}</div>
            <div className="text-sm text-muted-foreground">Enrolled Courses</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-success" />
            </div>
            <div className="text-2xl font-bold">{completedCourses.length}</div>
            <div className="text-sm text-muted-foreground">Completed Courses</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-2xl font-bold">
              {formatLearningTime(Object.values(user.progress).reduce((acc: number, p: any) => acc + (p.timeSpent || 0), 0))}
            </div>
            <div className="text-sm text-muted-foreground">Total Learning Time</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search your courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Courses</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="not-started">Not Started</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const progress = user.progress[course.id] || { progressPercentage: 0, timeSpent: 0 }
            const isCompleted = progress.progressPercentage === 100

            return (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <div className="relative aspect-video overflow-hidden rounded-t-lg">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-primary" />
                  </div>
                  {isCompleted && (
                    <div className="absolute top-3 right-3 bg-success text-white px-2 py-1 rounded-md text-xs flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      Completed
                    </div>
                  )}
                </div>

                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{course.category}</p>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">{progress.progressPercentage}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isCompleted ? 'bg-success' : 'bg-primary'
                        }`}
                        style={{ width: `${progress.progressPercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatLearningTime(progress.timeSpent || 0)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" asChild>
                      <Link href={`/courses/${course.slug}`}>
                        <Play className="w-4 h-4 mr-2" />
                        {progress.progressPercentage === 0 ? 'Start' : 'Continue'}
                      </Link>
                    </Button>
                    {isCompleted && (
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/dashboard/certificates`}>
                          <Award className="w-4 h-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">
              {searchQuery || filterStatus !== 'all' ? 'No courses found' : 'No courses enrolled yet'}
            </h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery || filterStatus !== 'all'
                ? 'Try adjusting your search or filters to find your courses.'
                : 'Start your learning journey by enrolling in a course!'}
            </p>
            <Button asChild>
              <Link href="/courses">
                {searchQuery || filterStatus !== 'all' ? 'Browse All Courses' : 'Explore Courses'}
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}