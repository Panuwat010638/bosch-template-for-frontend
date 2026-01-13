'use client'

import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Image from 'next/image'

export default function Header() {
  const { user, logout, isLoading } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  if (isLoading) {
    return (
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="h-10 animate-pulse bg-gray-200 rounded" />
        </div>
      </header>
    )
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">Istudio</h1>
          </div>

          {/* User Info & Logout */}
          {user && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                {user.avatar && (
                  <Image
                    src={user.avatar}
                    alt={user.name}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                )}
                <span className="text-sm text-gray-700">
                  ยินดีต้อนรับ, <span className="font-medium">{user.name}</span>
                </span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                ออกจากระบบ
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
