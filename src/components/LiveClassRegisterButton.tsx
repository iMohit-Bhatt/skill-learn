'use client'

import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { useAuth } from '@/contexts/AuthContext'
import { useToast } from '@/contexts/ToastContext'

export default function LiveClassRegisterButton({ classSlug }: { classSlug: string }) {
  const { user } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()

  const handleRegister = () => {
    if (!user) {
      router.push(`/login?redirect=/live-classes/${classSlug}`)
      return
    }
    showToast('Registration feature coming soon!', 'info')
  }

  return (
    <Button size="lg" className="w-full" onClick={handleRegister}>
      Register for Class
    </Button>
  )
}
