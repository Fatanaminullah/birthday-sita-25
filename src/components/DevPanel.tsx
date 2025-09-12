'use client'

import React, { useState, useEffect } from 'react'
import { LogOut, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { logout, isAuthenticated } from '@/lib/auth'

export function DevPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)

  // Check auth status on component mount and when panel opens
  useEffect(() => {
    setAuthenticated(isAuthenticated())
  }, [isOpen])

  const handleLogout = () => {
    logout()
    setAuthenticated(false)
    window.location.reload() // Force page reload to show auth modal
  }

  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="bg-white rounded-lg shadow-lg border p-4 min-w-[200px]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm">Dev Panel</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-gray-600">Auth Status:</span>{' '}
              <span className={authenticated ? 'text-green-600' : 'text-red-600'}>
                {authenticated ? 'Authenticated' : 'Not Authenticated'}
              </span>
            </div>
        
            
            {authenticated && (
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="w-full mt-3"
              >
                <LogOut className="mr-2" size={14} />
                Logout
              </Button>
            )}
          </div>
        </div>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          variant="outline"
          size="sm"
          className="bg-white/90 backdrop-blur-sm"
        >
          <Settings size={16} />
        </Button>
      )}
    </div>
  )
}
