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
import { User as UserType } from '@/types'

const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'My Courses', href: '/dashboard/my-courses', icon: BookOpen },
  { name: 'Certificates', href: '/dashboard/certificates', icon: Award },
  { name: 'Progress', href: '/dashboard/progress', icon: BarChart3 },
  { name: 'Schedule', href: '/dashboard/schedule', icon: Calendar },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings }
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
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-background border-b border-border/60 z-50 flex items-center px-4 gap-3">
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <span className="font-bold text-foreground">SkillLearn</span>
        </div>
      </div>

      {/* Mobile Overlay + Drawer */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <div
        className={`lg:hidden fixed top-0 left-0 w-72 h-full bg-background z-50 shadow-2xl transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent
          user={user}
          pathname={pathname}
          onLogout={handleLogout}
          onClose={() => setIsMobileMenuOpen(false)}
          isMobile={true}
        />
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed top-0 left-0 w-64 h-full bg-background z-40 shadow-[2px_0_12px_-4px_rgba(0,0,0,0.06)]">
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
  user: UserType | null
  pathname: string
  onLogout: () => void
  onClose?: () => void
  isMobile: boolean
}

function SidebarContent({ user, pathname, onLogout, onClose, isMobile }: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Header / Logo */}
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground tracking-tight">SkillLearn</span>
          </Link>
          {isMobile && onClose && (
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-muted rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* User Profile */}
      {user && (
        <div className="px-5 pb-5">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center ring-2 ring-blue-200 flex-shrink-0">
              <span className="text-white font-bold text-sm">
                {user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
              </span>
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-sm text-foreground truncate">{user.name}</div>
              <div className="text-xs text-muted-foreground truncate">{user.email}</div>
              <span className="inline-block mt-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                {user.role}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary/8 text-primary border-l-[3px] border-primary pl-[9px]'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                  }`}
                >
                  <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-primary' : ''}`} />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Sign Out */}
      <div className="px-3 pb-4 pt-2">
        <div className="border-t border-border/60 pt-3">
          <button
            onClick={onLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full text-left rounded-lg text-sm font-medium text-red-500/80 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-[18px] h-[18px]" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}
