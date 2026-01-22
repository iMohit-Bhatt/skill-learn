import { Metadata } from 'next'
import CoursesPageClient from '@/components/CoursesPageClient'

export const metadata: Metadata = {
  title: 'Courses | SkillLearn - Online Training Platform',
  description: 'Browse our comprehensive collection of online courses. Learn web development, data science, mobile development, digital marketing, and more from industry experts.',
  keywords: 'online courses, programming courses, web development, data science, mobile development, digital marketing, training',
}

export default function CoursesPage() {
  return <CoursesPageClient />
}