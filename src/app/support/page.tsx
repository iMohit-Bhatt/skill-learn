'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { ChevronDown, Mail, Phone, Clock, MessageSquare, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'How do I enroll in a course?',
    answer:
      'Enrolling in a course is simple. Browse our course catalog, select the course you are interested in, and click the "Enroll Now" button on the course page. If the course is paid, you will be guided through our secure payment process. Once payment is confirmed, you will have immediate access to the course content from your dashboard.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept a wide range of payment methods including major credit cards (Visa, Mastercard, American Express), debit cards, UPI, net banking from all major Indian banks, and popular digital wallets such as Paytm and PhonePe. All transactions are processed through secure, encrypted payment gateways.',
  },
  {
    question: 'Can I get a refund?',
    answer:
      'Yes, we offer a 7-day refund policy for most courses. If you are not satisfied with your purchase, you can request a full refund within 7 days of enrollment, provided you have not completed more than 25% of the course content. Visit our Refund Policy page for complete details on eligibility and the refund process.',
  },
  {
    question: 'How do live classes work?',
    answer:
      'Live classes are real-time interactive sessions conducted by instructors through our integrated video platform. Once you register for a live class, you will receive a confirmation email with the schedule and joining link. During the session, you can ask questions, participate in discussions, and interact with the instructor and fellow learners. Recordings are typically made available within 24 hours for registered participants.',
  },
  {
    question: 'How do I contact an instructor?',
    answer:
      'You can reach out to instructors directly through the course discussion forum available on each course page. For enrolled students, there is also a direct messaging option accessible from the course dashboard. Instructors typically respond within 24-48 hours. For urgent matters, you can also contact our support team and we will facilitate the communication.',
  },
  {
    question: 'Do I get a certificate after completing a course?',
    answer:
      'Yes, upon successfully completing all required modules, assignments, and assessments in a course, you will receive a digital certificate of completion. The certificate includes your name, the course title, completion date, and a unique verification ID. You can download it from your dashboard and share it on professional networks like LinkedIn.',
  },
]

function SupportContent() {
  const searchParams = useSearchParams()
  const subjectParam = searchParams.get('subject') || ''

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(subjectParam)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Support</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a question or need help? Browse our frequently asked questions below or get in touch
            with our support team. We are here to help you get the most out of your learning experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Contact Form */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground">Send Us a Message</h2>
              </div>

              {submitted ? (
                <div className="rounded-lg border border-border bg-muted p-8 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thanks! We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
                      placeholder="Tell us more about your question or issue..."
                    />
                  </div>

                  <Button type="submit" size="lg">
                    Send Message
                  </Button>
                </form>
              )}
            </section>

            {/* FAQ Section */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground">Frequently Asked Questions</h2>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-border overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="flex items-center justify-between w-full px-5 py-4 text-left bg-background hover:bg-muted transition-colors"
                    >
                      <span className="font-medium text-foreground pr-4">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
                          openFaq === index ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openFaq === index && (
                      <div className="px-5 pb-4 pt-1">
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border border-border bg-muted p-6 space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Contact Information</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <a
                      href="mailto:support@skilllearn.com"
                      className="text-sm text-primary hover:underline"
                    >
                      support@skilllearn.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Phone</p>
                    <a
                      href="tel:+911234567890"
                      className="text-sm text-primary hover:underline"
                    >
                      +91 1234 567890
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Hours</p>
                    <p className="text-sm text-muted-foreground">Mon - Fri</p>
                    <p className="text-sm text-muted-foreground">9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>
              </div>

              <hr className="border-border" />

              <div>
                <p className="text-sm text-muted-foreground mb-3">
                  Looking for specific policy information?
                </p>
                <div className="space-y-2">
                  <Link
                    href="/privacy"
                    className="block text-sm text-primary hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    className="block text-sm text-primary hover:underline"
                  >
                    Terms of Service
                  </Link>
                  <Link
                    href="/refund"
                    className="block text-sm text-primary hover:underline"
                  >
                    Refund Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SupportPage() {
  return (
    <Suspense
      fallback={
        <div className="py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-muted rounded w-48 mx-auto" />
              <div className="h-4 bg-muted rounded w-96 mx-auto" />
            </div>
          </div>
        </div>
      }
    >
      <SupportContent />
    </Suspense>
  )
}
