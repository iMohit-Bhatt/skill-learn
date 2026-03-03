'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, Users, BookOpen, Award, Filter } from 'lucide-react'
import InstructorCard from '@/components/InstructorCard'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import instructorsData from '@/data/instructors.json'

export default function InstructorsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedExpertise, setSelectedExpertise] = useState('')
  const [sortBy, setSortBy] = useState<'rating' | 'students' | 'courses'>('rating')
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const filteredAndSortedInstructors = useMemo(() => {
    const filtered = instructorsData.filter(instructor => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch =
          instructor.name.toLowerCase().includes(query) ||
          instructor.bio.toLowerCase().includes(query) ||
          instructor.expertise.some(skill => skill.toLowerCase().includes(query))

        if (!matchesSearch) return false
      }

      // Expertise filter
      if (selectedExpertise) {
        if (!instructor.expertise.includes(selectedExpertise)) return false
      }

      return true
    })

    // Sort instructors
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'students':
          return b.studentsCount - a.studentsCount
        case 'courses':
          return b.coursesCount - a.coursesCount
        case 'rating':
        default:
          return b.rating - a.rating
      }
    })

    return filtered
  }, [searchQuery, selectedExpertise, sortBy])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedExpertise('')
    setSortBy('rating')
  }

  // Get unique expertise areas
  const allExpertise = instructorsData.flatMap(instructor => instructor.expertise)
  const uniqueExpertise = [...new Set(allExpertise)].sort()

  const hasActiveFilters = searchQuery || selectedExpertise

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Meet Our Expert Instructors
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Learn from industry professionals with years of real-world experience
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search instructors by name, expertise, or bio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
              />
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">{instructorsData.length}+</div>
              <div className="text-muted-foreground">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {instructorsData.reduce((acc, instructor) => acc + instructor.studentsCount, 0).toLocaleString()}+
              </div>
              <div className="text-muted-foreground">Students Taught</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {instructorsData.reduce((acc, instructor) => acc + instructor.coursesCount, 0)}+
              </div>
              <div className="text-muted-foreground">Courses Created</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {(instructorsData.reduce((acc, instructor) => acc + instructor.rating, 0) / instructorsData.length).toFixed(1)}
              </div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Toolbar: Title + Filters */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {searchQuery ? `Results for \u201c${searchQuery}\u201d` : 'All Instructors'}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {filteredAndSortedInstructors.length} of {instructorsData.length} instructors
                </p>
              </div>

              {/* Desktop Filters */}
              <div className="hidden md:flex items-center gap-2">
                <select
                  value={selectedExpertise}
                  onChange={(e) => setSelectedExpertise(e.target.value)}
                  className="h-9 px-3 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Skills</option>
                  {uniqueExpertise.map((skill) => (
                    <option key={skill} value={skill}>{skill}</option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'rating' | 'students' | 'courses')}
                  className="h-9 px-3 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="students">Most Students</option>
                  <option value="courses">Most Courses</option>
                </select>

                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="h-9 px-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Mobile Filter Toggle */}
              <div className="md:hidden">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                  className="flex items-center gap-2"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {hasActiveFilters && (
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </Button>
              </div>
            </div>

            {/* Mobile Filters Dropdown */}
            {isFiltersOpen && (
              <div className="md:hidden flex flex-col gap-3 p-4 border border-border rounded-lg bg-muted/50 mb-4">
                <select
                  value={selectedExpertise}
                  onChange={(e) => setSelectedExpertise(e.target.value)}
                  className="h-10 px-3 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Skills</option>
                  {uniqueExpertise.map((skill) => (
                    <option key={skill} value={skill}>{skill}</option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'rating' | 'students' | 'courses')}
                  className="h-10 px-3 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="students">Most Students</option>
                  <option value="courses">Most Courses</option>
                </select>

                {hasActiveFilters && (
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                )}
              </div>
            )}

            {/* Active Filter Pills */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2">
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    &ldquo;{searchQuery}&rdquo;
                    <button onClick={() => setSearchQuery('')} className="hover:text-primary/70">&times;</button>
                  </span>
                )}
                {selectedExpertise && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                    {selectedExpertise}
                    <button onClick={() => setSelectedExpertise('')} className="hover:text-secondary/70">&times;</button>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Instructors Grid */}
          {filteredAndSortedInstructors.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAndSortedInstructors.map((instructor) => (
                <InstructorCard key={instructor.id} instructor={instructor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
                <Users className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No instructors found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search terms or filters to find more instructors.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Share Your Expertise?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join our community of expert instructors and help shape the future of online learning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/support?subject=instructor-application">Apply to Teach</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Teach Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Why Teach With Us?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join a platform that empowers instructors and maximizes your impact
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Global Reach</h3>
                <p className="text-muted-foreground">
                  Reach students from around the world and build a global community around your expertise.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Quality Support</h3>
                <p className="text-muted-foreground">
                  Get dedicated support for course creation, marketing, and student engagement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Flexible Teaching</h3>
                <p className="text-muted-foreground">
                  Create courses on your schedule with tools designed for modern online education.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}