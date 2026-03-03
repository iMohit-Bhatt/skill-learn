'use client'

import { useAuth } from '@/contexts/AuthContext'
import { formatDate } from '@/lib/utils'
import { Award, CheckCircle, Sparkles, Calendar, Download, Eye, X, BookOpen, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Certificate } from '@/types'

const MOCK_CERTIFICATES: Certificate[] = [
  {
    id: 'cert_001',
    courseId: 'course_3',
    courseName: 'Digital Marketing Masterclass',
    issuedDate: '2025-11-15',
    certificateUrl: '#',
  },
  {
    id: 'cert_002',
    courseId: 'course_2',
    courseName: 'Python for Data Science & Machine Learning',
    issuedDate: '2025-12-02',
    certificateUrl: '#',
  },
  {
    id: 'cert_003',
    courseId: 'course_4',
    courseName: 'Mobile App Development with Flutter',
    issuedDate: '2026-01-20',
    certificateUrl: '#',
  },
]

export default function CertificatesPage() {
  const { user } = useAuth()
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null)

  if (!user) return null

  const certificates = user.certificates.length > 0 ? user.certificates : MOCK_CERTIFICATES
  const completedCount = user.completedCourses.length || certificates.length
  const latestCert = certificates.length > 0
    ? certificates.reduce((a, b) => new Date(a.issuedDate) > new Date(b.issuedDate) ? a : b)
    : null

  const statCards = [
    {
      label: 'Total Certificates',
      value: certificates.length,
      icon: Award,
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Courses Completed',
      value: completedCount,
      icon: CheckCircle,
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      label: 'Latest Certificate',
      value: latestCert ? latestCert.courseName.split(' ').slice(0, 3).join(' ') + '…' : 'None yet',
      icon: Sparkles,
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      isText: true,
    },
  ]

  return (
    <div className="p-4 pt-18 lg:pt-6 lg:p-8">
      {/* Page Header */}
      <div className="relative rounded-2xl overflow-hidden mb-8" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)' }}>
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-blue-100/40 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 lg:p-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">My Certificates</h1>
            <p className="text-muted-foreground text-sm">Your achievements and credentials</p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-white border border-primary/20 text-primary rounded-full shadow-sm flex-shrink-0">
            <Award className="w-4 h-4" />
            {certificates.length} Certificate{certificates.length !== 1 ? 's' : ''} Earned
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
        {statCards.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className={`${stat.bg} rounded-2xl p-5 lg:p-6 hover:shadow-md hover:-translate-y-0.5 transition-all animate-fade-in-up`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
              </div>
              <div className={`${stat.isText ? 'text-base lg:text-lg' : 'text-2xl lg:text-3xl'} font-bold text-foreground truncate`}>
                {stat.value}
              </div>
              <div className="text-xs lg:text-sm text-muted-foreground mt-0.5">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Certificates Grid or Empty State */}
      {certificates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <div
              key={cert.id}
              className="group bg-background rounded-2xl border border-border/40 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all animate-fade-in-up"
              style={{ animationDelay: `${(i + 3) * 100}ms` }}
            >
              {/* Gradient accent strip */}
              <div className="h-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 group-hover:h-2 transition-all" />

              <div className="p-6 text-center">
                {/* Badge graphic */}
                <div className="relative w-24 h-24 mx-auto mb-5">
                  {/* Outer ring */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 group-hover:from-amber-200 group-hover:to-orange-200 transition-colors" />
                  {/* Inner ring */}
                  <div className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-50 to-white flex items-center justify-center">
                    <Award className="w-10 h-10 text-amber-500" />
                  </div>
                  {/* Ribbon tails */}
                  <svg className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-14 h-6" viewBox="0 0 56 24" fill="none">
                    <path d="M28 0L14 24H0L18 4L28 0Z" fill="#f59e0b" opacity="0.7" />
                    <path d="M28 0L42 24H56L38 4L28 0Z" fill="#f59e0b" opacity="0.7" />
                  </svg>
                </div>

                {/* Course name */}
                <h3 className="font-bold text-base text-foreground mb-1.5 line-clamp-2 min-h-[3rem]">
                  {cert.courseName}
                </h3>

                {/* Certificate ID */}
                <p className="text-[11px] font-mono text-muted-foreground/60 mb-3 tracking-wide">
                  ID: {cert.id.toUpperCase()}
                </p>

                {/* Issue date */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-muted/60 rounded-full text-xs text-muted-foreground mb-5">
                  <Calendar className="w-3 h-3" />
                  {formatDate(cert.issuedDate)}
                </div>

                {/* Divider */}
                <div className="border-t border-border/40 mb-5" />

                {/* Action buttons */}
                <div className="flex items-center gap-2 justify-center">
                  <button
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-sm transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Certificate
                  </button>
                  <button className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-muted-foreground border border-border/60 rounded-full hover:bg-muted/60 transition-colors">
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-background rounded-2xl border border-border/40 p-12 lg:p-16 text-center animate-fade-in-up">
          <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-purple-50 flex items-center justify-center">
            <Award className="w-10 h-10 text-purple-400" />
          </div>
          <h3 className="text-xl font-bold mb-2">No certificates yet</h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
            Complete a course to earn your first certificate!
          </p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 transition-all"
          >
            Browse Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Certificate Preview Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setPreviewCert(null)}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Modal */}
          <div
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl animate-fade-in-up overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setPreviewCert(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>

            {/* Certificate content */}
            <div className="p-8 sm:p-12">
              {/* Decorative border */}
              <div className="border-2 border-amber-300 rounded-xl p-6 sm:p-10 relative">
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-400 rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-amber-400 rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-amber-400 rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-400 rounded-br-lg" />

                <div className="text-center space-y-6">
                  {/* Logo */}
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg font-bold text-foreground">SkillLearn</span>
                  </div>

                  {/* Title */}
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-wide text-amber-600" style={{ fontVariant: 'small-caps' }}>
                      Certificate of Completion
                    </h2>
                    <div className="w-24 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mt-3" />
                  </div>

                  {/* Body */}
                  <div className="space-y-2 py-2">
                    <p className="text-sm text-muted-foreground">This certifies that</p>
                    <p className="text-2xl font-bold text-foreground">{user.name}</p>
                    <p className="text-sm text-muted-foreground">has successfully completed</p>
                    <p className="text-lg font-semibold text-primary">{previewCert.courseName}</p>
                  </div>

                  {/* Award icon */}
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                      <Award className="w-8 h-8 text-amber-500" />
                    </div>
                  </div>

                  {/* Footer info */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-amber-200">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(previewCert.issuedDate)}
                    </div>
                    <div className="font-mono tracking-wider">
                      {previewCert.id.toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal footer */}
            <div className="px-8 sm:px-12 pb-8 flex justify-center">
              <button className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md transition-all">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
