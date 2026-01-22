'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  BookOpen,
  Award,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  BarChart3,
  Calendar
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: Home
  },
  {
    name: 'My Courses',
    href: '/dashboard/my-courses',
    icon: BookOpen
  },
  {
    name: 'Certificates',
    href: '/dashboard/certificates',
    icon: Award
  },
  {
    name: 'Progress',
    href: '/dashboard/progress',
    icon: BarChart3
  },
  {
    name: 'Schedule',
    href: '/dashboard/schedule',
    icon: Calendar
  },
  {
    name: 'Profile',
    href: '/dashboard/profile',
    icon: User
  },
  {
    name: 'Settings',
    href: '/dashboard/settings',
    icon: Settings
  }
]

export default function DashboardSidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-20 left-4 z-50">
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 bg-white border border-border rounded-md shadow-sm"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="lg:hidden fixed top-0 left-0 w-64 h-full bg-white z-50 shadow-xl">
            <SidebarContent
              user={user}
              pathname={pathname}
              onLogout={handleLogout}
              onClose={() => setIsMobileMenuOpen(false)}
              isMobile={true}
            />
          </div>
        </>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed top-0 left-0 w-64 h-full bg-white border-r border-border z-40">
        <SidebarContent
          user={user}
          pathname={pathname}
          onLogout={handleLogout}
          isMobile={false}
        />
      </div>
    </>
  )
}

interface SidebarContentProps {
  user: any
  pathname: string
  onLogout: () => void
  onClose?: () => void
  isMobile: boolean
}

function SidebarContent({ user, pathname, onLogout, onClose, isMobile }: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">SkillLearn</span>
          </div>
          {isMobile && onClose && (
            <button
              onClick={onClose}
              className="p-1 hover:bg-muted rounded-md"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {user && (
          <div className="mt-4 p-3 bg-primary/5 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-sm">{user.name}</div>
                <div className="text-xs text-muted-foreground">{user.email}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  )
}