'use client'

import { useState } from 'react'
import { Play, ChevronDown, ChevronRight } from 'lucide-react'
import { CurriculumModule } from '@/types'

interface CurriculumAccordionProps {
  module: CurriculumModule
  index: number
}

export default function CurriculumAccordion({ module, index }: CurriculumAccordionProps) {
  const [isOpen, setIsOpen] = useState(index === 0) // First module open by default

  return (
    <div className="border border-border rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-muted transition-colors"
      >
        <div>
          <h4 className="font-semibold">{module.title}</h4>
          <p className="text-sm text-muted-foreground mt-1">
            {module.lessons.length} lectures • {module.duration}
          </p>
        </div>
        {isOpen ? (
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-border">
          {module.lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="flex items-center justify-between p-4 pl-8 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <Play className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{lesson.title}</span>
              </div>
              <span className="text-xs text-muted-foreground">{lesson.duration}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}