'use client'

import { useState } from 'react'
import CurriculumAccordion from '@/components/CurriculumAccordion'
import { CurriculumModule } from '@/types'

interface CurriculumSectionProps {
  curriculum: CurriculumModule[]
  totalModules: number
  totalLessons: number
  totalDuration: string
}

export default function CurriculumSection({ curriculum, totalModules, totalLessons, totalDuration }: CurriculumSectionProps) {
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    if (curriculum.length > 0) {
      initial[curriculum[0].id] = true
    }
    return initial
  })

  const allOpen = curriculum.every(m => openModules[m.id])

  const toggleAll = () => {
    if (allOpen) {
      setOpenModules({})
    } else {
      const all: Record<string, boolean> = {}
      curriculum.forEach(m => { all[m.id] = true })
      setOpenModules(all)
    }
  }

  const toggleModule = (id: string) => {
    setOpenModules(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl font-bold text-foreground">Course Content</h3>
        <button
          type="button"
          onClick={toggleAll}
          className="text-sm font-medium text-primary hover:text-primary-dark transition-colors"
        >
          {allOpen ? 'Collapse All' : 'Expand All'}
        </button>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        {totalModules} sections &bull; {totalLessons} lectures &bull; {totalDuration} total length
      </p>
      <div className="space-y-3">
        {curriculum.map((module, index) => (
          <CurriculumAccordion
            key={module.id}
            module={module}
            index={index}
            isOpen={!!openModules[module.id]}
            onToggle={() => toggleModule(module.id)}
          />
        ))}
      </div>
    </div>
  )
}
