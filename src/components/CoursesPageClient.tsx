'use client'

import { useState, useMemo, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search } from 'lucide-react'
import CourseCard from '@/components/CourseCard'
import FilterPanel from '@/components/FilterPanel'
import Button from '@/components/ui/Button'
import { Filter, Course } from '@/types'
import coursesData from '@/data/courses.json'
import categoriesData from '@/data/categories.json'
import instructorsData from '@/data/instructors.json'

function CoursesContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  const sortParam = searchParams.get('sort')

  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<Filter>({
    categories: categoryParam ? [categoryParam] : [],
    levels: [],
    priceRange: [0, 20000],
    duration: [],
    rating: 0,
    sortBy: (sortParam as Filter['sortBy']) || 'popular'
  })

  // Create enhanced courses data with instructor information
  const enhancedCourses = useMemo(() => {
    return coursesData.map(course => ({
      ...course,
      instructor: instructorsData.find(instructor => instructor.id === course.instructorId)
    })) as Course[]
  }, [])

  // Filter and sort courses
  const filteredAndSortedCourses = useMemo(() => {
    let filtered = enhancedCourses.filter(course => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch =
          course.title.toLowerCase().includes(query) ||
          course.description.toLowerCase().includes(query) ||
          course.category.toLowerCase().includes(query) ||
          (course.instructor?.name.toLowerCase().includes(query))

        if (!matchesSearch) return false
      }

      // Category filter
      if (filters.categories.length > 0) {
        const categorySlug = course.category.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-')
        if (!filters.categories.includes(categorySlug)) return false
      }

      // Level filter
      if (filters.levels.length > 0) {
        if (!filters.levels.includes(course.level)) return false
      }

      // Price range filter
      if (course.price < filters.priceRange[0] || course.price > filters.priceRange[1]) {
        return false
      }

      // Rating filter
      if (filters.rating > 0 && course.rating < filters.rating) {
        return false
      }

      return true
    })

    // Sort courses
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'newest':
          return new Date(b.id).getTime() - new Date(a.id).getTime()
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'popular':
        default:
          return b.enrolled - a.enrolled
      }
    })

    return filtered
  }, [enhancedCourses, searchQuery, filters])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Search is already reactive via searchQuery state
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Explore Our Courses
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Discover the perfect course to advance your career and master new skills
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search courses, skills, or instructors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
              />
            </form>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-1">
              <FilterPanel
                filters={filters}
                onFilterChange={setFilters}
                categories={categoriesData}
              />
            </aside>

            {/* Courses Grid */}
            <main className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {searchQuery ? `Search Results for "${searchQuery}"` : 'All Courses'}
                  </h2>
                  <p className="text-muted-foreground">
                    Showing {filteredAndSortedCourses.length} of {enhancedCourses.length} courses
                  </p>
                </div>

                {/* Quick Sort on Mobile */}
                <div className="mt-4 sm:mt-0 lg:hidden">
                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as Filter['sortBy'] }))}
                    className="p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>

              {/* Active Filters Display */}
              {(filters.categories.length > 0 || filters.levels.length > 0 || searchQuery) && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {searchQuery && (
                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      Search: "{searchQuery}"
                      <button
                        onClick={() => setSearchQuery('')}
                        className="hover:bg-primary/20 rounded-full p-1"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  {filters.categories.map(categorySlug => {
                    const category = categoriesData.find(c => c.slug === categorySlug)
                    return category ? (
                      <div key={categorySlug} className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm flex items-center gap-2">
                        {category.name}
                        <button
                          onClick={() => setFilters(prev => ({
                            ...prev,
                            categories: prev.categories.filter(c => c !== categorySlug)
                          }))}
                          className="hover:bg-secondary/20 rounded-full p-1"
                        >
                          ×
                        </button>
                      </div>
                    ) : null
                  })}
                  {filters.levels.map(level => (
                    <div key={level} className="bg-muted text-foreground px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {level}
                      <button
                        onClick={() => setFilters(prev => ({
                          ...prev,
                          levels: prev.levels.filter(l => l !== level)
                        }))}
                        className="hover:bg-border rounded-full p-1"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Courses Grid */}
              {filteredAndSortedCourses.length > 0 ? (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredAndSortedCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
                    <Search className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No courses found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your filters or search terms to find more courses.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('')
                      setFilters({
                        categories: [],
                        levels: [],
                        priceRange: [0, 20000],
                        duration: [],
                        rating: 0,
                        sortBy: 'popular'
                      })
                    }}
                  >
                    Clear all filters
                  </Button>
                </div>
              )}

              {/* Load More / Pagination Placeholder */}
              {filteredAndSortedCourses.length > 12 && (
                <div className="text-center mt-12">
                  <Button variant="outline" size="lg">
                    Load More Courses
                  </Button>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </>
  )
}

function CoursesPageClient() {
  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        <CoursesContent />
      </Suspense>
    </div>
  )
}

export default CoursesPageClient