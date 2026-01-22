'use client'

import { useState, useMemo } from 'react'
import { Search, Calendar, Clock, Users, Filter, Play } from 'lucide-react'
import LiveClassCard from '@/components/LiveClassCard'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { LiveClass } from '@/types'
import liveClassesData from '@/data/liveClasses.json'
import categoriesData from '@/data/categories.json'

export default function LiveClassesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const filteredClasses = useMemo(() => {
    return liveClassesData.filter(liveClass => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch =
          liveClass.title.toLowerCase().includes(query) ||
          liveClass.description.toLowerCase().includes(query) ||
          liveClass.instructor.toLowerCase().includes(query) ||
          liveClass.category.toLowerCase().includes(query)

        if (!matchesSearch) return false
      }

      // Category filter
      if (selectedCategory && liveClass.category !== selectedCategory) {
        return false
      }

      // Status filter
      if (selectedStatus && liveClass.status !== selectedStatus) {
        return false
      }

      return true
    })
  }, [searchQuery, selectedCategory, selectedStatus])

  const upcomingClasses = filteredClasses.filter(cls => cls.status === 'Upcoming')
  const liveClasses = filteredClasses.filter(cls => cls.status === 'Live')
  const recordedClasses = filteredClasses.filter(cls => cls.status === 'Recorded')

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('')
    setSelectedStatus('')
  }

  const uniqueCategories = [...new Set(liveClassesData.map(cls => cls.category))]

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Live Classes & Sessions
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Join interactive live sessions with expert instructors and fellow learners
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search live classes, topics, or instructors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
              />
            </form>
          </div>
        </div>
      </section>

      {/* Filters & Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Mobile Filter Toggle */}
          <div className="md:hidden mb-6">
            <Button
              variant="outline"
              onClick={() => setIsFiltersOpen(!isFiltersOpen)}
              className="w-full flex items-center justify-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          {/* Filters */}
          <div className={`mb-8 ${isFiltersOpen ? 'block' : 'hidden md:block'}`}>
            <Card>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">All Categories</option>
                      {uniqueCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="w-full p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">All Sessions</option>
                      <option value="Live">Live Now</option>
                      <option value="Upcoming">Upcoming</option>
                      <option value="Recorded">Recorded</option>
                    </select>
                  </div>

                  <div className="md:col-span-2 flex items-end">
                    <Button variant="outline" onClick={clearFilters} className="w-full md:w-auto">
                      Clear Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Summary */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {searchQuery ? `Search Results for "${searchQuery}"` : 'All Live Classes'}
            </h2>
            <p className="text-muted-foreground">
              Showing {filteredClasses.length} of {liveClassesData.length} sessions
            </p>
          </div>

          {/* Live Classes Section */}
          {liveClasses.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <h3 className="text-xl font-bold">Live Now ({liveClasses.length})</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveClasses.map((liveClass) => (
                  <LiveClassCard key={liveClass.id} liveClass={liveClass} />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Classes Section */}
          {upcomingClasses.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-5 h-5 text-blue-500" />
                <h3 className="text-xl font-bold">Upcoming Sessions ({upcomingClasses.length})</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingClasses.map((liveClass) => (
                  <LiveClassCard key={liveClass.id} liveClass={liveClass} />
                ))}
              </div>
            </div>
          )}

          {/* Recorded Classes Section */}
          {recordedClasses.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Play className="w-5 h-5 text-gray-500" />
                <h3 className="text-xl font-bold">Recorded Sessions ({recordedClasses.length})</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recordedClasses.map((liveClass) => (
                  <LiveClassCard key={liveClass.id} liveClass={liveClass} />
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {filteredClasses.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
                <Calendar className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No sessions found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or search terms to find more sessions.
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
            Want to Host a Live Session?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Share your expertise with our global community. Become an instructor and create engaging live sessions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Become an Instructor
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Why Join Our Live Classes?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience interactive learning like never before
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Interactive Learning</h3>
                <p className="text-muted-foreground">
                  Engage directly with instructors and peers through real-time Q&A, polls, and discussions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Flexible Schedule</h3>
                <p className="text-muted-foreground">
                  Choose from sessions at different times to fit your schedule. Can't attend? Watch the recording later.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Expert Instructors</h3>
                <p className="text-muted-foreground">
                  Learn from industry professionals with years of real-world experience in their fields.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}