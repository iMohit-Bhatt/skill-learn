'use client'

import { useState } from 'react'
import { X, Send, UserPlus, UserCheck } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useToast } from '@/contexts/ToastContext'

interface InstructorActionsProps {
  instructorName: string
}

export function MessageButton({ instructorName }: InstructorActionsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const { showToast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) {
      showToast('Please fill in all fields', 'error')
      return
    }
    showToast('Message sent!', 'success')
    setSubject('')
    setMessage('')
    setIsOpen(false)
  }

  return (
    <>
      <Button className="w-full" onClick={() => setIsOpen(true)}>
        <Send className="w-4 h-4 mr-2" />
        Message Instructor
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="relative bg-background rounded-lg shadow-xl w-full max-w-md p-6 z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Message {instructorName}</h3>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What's this about?"
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="Write your message..."
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />
              </div>
              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit">
                  <Send className="w-4 h-4 mr-2" />
                  Send
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export function FollowButton({ instructorName }: InstructorActionsProps) {
  const [isFollowing, setIsFollowing] = useState(false)
  const { showToast } = useToast()

  const handleToggle = () => {
    setIsFollowing(!isFollowing)
    showToast(
      isFollowing ? `Unfollowed ${instructorName}` : `Following ${instructorName}!`,
      'success'
    )
  }

  return (
    <Button
      variant={isFollowing ? 'default' : 'outline'}
      className="w-full"
      onClick={handleToggle}
    >
      {isFollowing ? (
        <>
          <UserCheck className="w-4 h-4 mr-2" />
          Following
        </>
      ) : (
        <>
          <UserPlus className="w-4 h-4 mr-2" />
          Follow Updates
        </>
      )}
    </Button>
  )
}
