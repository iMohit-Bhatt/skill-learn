'use client'

import { useState } from 'react'
import { Play, ChevronDown, ChevronRight, FileText, HelpCircle, PenTool } from 'lucide-react'
import { CurriculumModule } from '@/types'

interface CurriculumAccordionProps {
  module: CurriculumModule
  index: number
  isOpen?: boolean
  onToggle?: () => void
}

const lessonTypeIcon: Record<string, typeof Play> = {
  video: Play,
  quiz: HelpCircle,
  assignment: PenTool,
  reading: FileText,
}

export default function CurriculumAccordion({ module, index, isOpen: controlledOpen, onToggle }: CurriculumAccordionProps) {
  const [internalOpen, setInternalOpen] = useState(index === 0)
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen

  const handleToggle = () => {
    if (onToggle) {
      onToggle()
    } else {
      setInternalOpen(!internalOpen)
    }
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={handleToggle}
        className="w-full flex items-center justify-between p-4 text-left bg-muted/30 hover:bg-muted/60 transition-colors"
      >
        <div className="flex items-center gap-3">
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-primary flex-shrink-0" />
          ) : (
            <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          )}
          <div>
            <h4 className="font-semibold text-sm">{module.title}</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              {module.lessons.length} lectures &bull; {module.duration}
            </p>
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-border divide-y divide-border/50">
          {module.lessons.map((lesson) => {
            const Icon = lessonTypeIcon[lesson.type] || Play
            return (
              <div
                key={lesson.id}
                className="flex items-center justify-between px-4 py-3 pl-12 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm">{lesson.title}</span>
                  {lesson.type !== 'video' && (
                    <span className="text-[10px] uppercase tracking-wider font-medium text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                      {lesson.type}
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0 ml-4">{lesson.duration}</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
