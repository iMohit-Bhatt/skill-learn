'use client'

import { useState } from 'react'
import { useToast } from '@/contexts/ToastContext'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const { showToast } = useToast()

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      showToast('Please enter your email address.', 'error')
      return
    }
    showToast('Thanks for subscribing! You will receive updates soon.', 'success')
    setEmail('')
  }

  return (
    <form onSubmit={handleSubscribe} className="flex w-full md:w-auto">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 md:w-64 px-4 py-2 border border-border rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-primary text-white rounded-r-md hover:bg-primary-dark transition-colors"
      >
        Subscribe
      </button>
    </form>
  )
}
