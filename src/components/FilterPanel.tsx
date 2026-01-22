'use client'

import { useState } from 'react'
import { Filter, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Filter as FilterType } from '@/types'

interface FilterPanelProps {
  filters: FilterType
  onFilterChange: (filters: FilterType) => void
  categories: { name: string; slug: string }[]
  className?: string
}

export default function FilterPanel({ filters, onFilterChange, categories, className }: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleCategoryChange = (categorySlug: string) => {
    const newCategories = filters.categories.includes(categorySlug)
      ? filters.categories.filter(c => c !== categorySlug)
      : [...filters.categories, categorySlug]

    onFilterChange({ ...filters, categories: newCategories })
  }

  const handleLevelChange = (level: string) => {
    const newLevels = filters.levels.includes(level)
      ? filters.levels.filter(l => l !== level)
      : [...filters.levels, level]

    onFilterChange({ ...filters, levels: newLevels })
  }

  const handlePriceRangeChange = (min: number, max: number) => {
    onFilterChange({ ...filters, priceRange: [min, max] })
  }

  const handleSortChange = (sortBy: FilterType['sortBy']) => {
    onFilterChange({ ...filters, sortBy })
  }

  const clearFilters = () => {
    onFilterChange({
      categories: [],
      levels: [],
      priceRange: [0, 20000],
      duration: [],
      rating: 0,
      sortBy: 'popular'
    })
  }

  const hasActiveFilters = filters.categories.length > 0 ||
                          filters.levels.length > 0 ||
                          filters.priceRange[0] > 0 ||
                          filters.priceRange[1] < 20000 ||
                          filters.rating > 0

  const levels = ['Beginner', 'Intermediate', 'Advanced']
  const durations = ['1-4 weeks', '5-8 weeks', '9-12 weeks', '13+ weeks']
  const priceRanges = [
    { label: 'Free', min: 0, max: 0 },
    { label: 'Under ₹2,000', min: 1, max: 2000 },
    { label: '₹2,000 - ₹5,000', min: 2000, max: 5000 },
    { label: '₹5,000 - ₹10,000', min: 5000, max: 10000 },
    { label: 'Above ₹10,000', min: 10000, max: 50000 },
  ]

  return (
    <div className={className}>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-center gap-2"
        >
          <Filter className="w-4 h-4" />
          Filters
          {hasActiveFilters && (
            <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">
              {filters.categories.length + filters.levels.length}
            </span>
          )}
        </Button>
      </div>

      {/* Filter Panel */}
      <div className={`space-y-6 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
        {/* Clear Filters */}
        {hasActiveFilters && (
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Active Filters</span>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          </div>
        )}

        {/* Sort */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sort By</CardTitle>
          </CardHeader>
          <CardContent>
            <select
              value={filters.sortBy}
              onChange={(e) => handleSortChange(e.target.value as FilterType['sortBy'])}
              className="w-full p-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </CardContent>
        </Card>

        {/* Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {categories.map((category) => (
                <label key={category.slug} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category.slug)}
                    onChange={() => handleCategoryChange(category.slug)}
                    className="rounded border-border focus:ring-primary"
                  />
                  <span className="text-sm">{category.name}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Level */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {levels.map((level) => (
                <label key={level} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.levels.includes(level)}
                    onChange={() => handleLevelChange(level)}
                    className="rounded border-border focus:ring-primary"
                  />
                  <span className="text-sm">{level}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Price Range */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Price Range</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {priceRanges.map((range) => (
                <label key={range.label} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="priceRange"
                    checked={filters.priceRange[0] === range.min && filters.priceRange[1] === range.max}
                    onChange={() => handlePriceRangeChange(range.min, range.max)}
                    className="border-border focus:ring-primary"
                  />
                  <span className="text-sm">{range.label}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Rating */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Minimum Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                <label key={rating} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.rating === rating}
                    onChange={() => onFilterChange({ ...filters, rating })}
                    className="border-border focus:ring-primary"
                  />
                  <span className="text-sm">{rating}+ Stars</span>
                </label>
              ))}
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.rating === 0}
                  onChange={() => onFilterChange({ ...filters, rating: 0 })}
                  className="border-border focus:ring-primary"
                />
                <span className="text-sm">Any Rating</span>
              </label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}