'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AuthModal } from './AuthModal'
import { isAuthenticated, isProtectedRoute } from '@/lib/auth'

interface AuthWrapperProps {
  children: React.ReactNode
}

export function AuthWrapper({ children }: AuthWrapperProps) {
  const pathname = usePathname()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    // Check if current route needs authentication
    if (isProtectedRoute(pathname)) {
      if (!isAuthenticated()) {
        setShowAuthModal(true)
      }
    }
    setIsChecking(false)
  }, [pathname])

  const handleAuthenticated = () => {
    setShowAuthModal(false)
  }

  // Don't render anything while checking to prevent flash
  if (isChecking) {
    return null
  }

  return (
    <>
      {children}
      <AuthModal 
        isOpen={showAuthModal} 
        onAuthenticated={handleAuthenticated} 
      />
    </>
  )
}
