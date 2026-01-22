'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User } from '@/types'

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, userType: 'student' | 'instructor') => Promise<void>
  logout: () => void
  register: (userData: RegisterData) => Promise<void>
  isLoading: boolean
}

interface RegisterData {
  name: string
  email: string
  password: string
  userType: 'student' | 'instructor'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const mockUser: User = {
  id: 'user_1',
  name: 'John Doe',
  email: 'john@example.com',
  avatar: '/images/avatars/default.jpg',
  role: 'student',
  enrolledCourses: ['course_1', 'course_3'],
  completedCourses: [],
  certificates: [],
  progress: {
    course_1: {
      courseId: 'course_1',
      completedLessons: ['lesson_1_1'],
      progressPercentage: 15,
      lastAccessedLesson: 'lesson_1_1',
      timeSpent: 2400
    }
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('training-platform-user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, userType: 'student' | 'instructor') => {
    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const loggedInUser = {
      ...mockUser,
      email,
      role: userType,
      name: userType === 'instructor' ? 'Dr. Sarah Johnson' : 'John Doe'
    }

    setUser(loggedInUser)
    localStorage.setItem('training-platform-user', JSON.stringify(loggedInUser))
    setIsLoading(false)
  }

  const register = async (userData: RegisterData) => {
    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const newUser: User = {
      id: `user_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      avatar: '/images/avatars/default.jpg',
      role: userData.userType,
      enrolledCourses: [],
      completedCourses: [],
      certificates: [],
      progress: {}
    }

    setUser(newUser)
    localStorage.setItem('training-platform-user', JSON.stringify(newUser))
    setIsLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('training-platform-user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}