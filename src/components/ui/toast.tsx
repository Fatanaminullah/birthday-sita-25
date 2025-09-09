'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertCircle, CheckCircle } from 'lucide-react'

interface ToastProps {
  message: string
  type: 'error' | 'success'
  onClose: () => void
  duration?: number
}

export function Toast({ message, type, onClose, duration = 5000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [onClose, duration])

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -50, scale: 0.9 }}
      className={`fixed top-4 right-4 z-50 max-w-sm w-full px-4 py-3 rounded-lg shadow-lg backdrop-blur-sm ${
        type === 'error'
          ? 'bg-red-500/90 border border-red-400 text-white'
          : 'bg-green-500/90 border border-green-400 text-white'
      }`}
    >
      <div className="flex items-center space-x-3">
        {type === 'error' ? (
          <AlertCircle size={20} />
        ) : (
          <CheckCircle size={20} />
        )}
        <p className="font-medium flex-1 text-sm">{message}</p>
        <button
          onClick={onClose}
          className="text-white/80 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>
      </div>
    </motion.div>
  )
}

interface ToastContextType {
  showToast: (message: string, type: 'error' | 'success') => void
}

// Simple toast hook for use in components
export function useToast() {
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; type: 'error' | 'success' }>>([])

  const showToast = (message: string, type: 'error' | 'success') => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts(prev => [...prev, { id, message, type }])
  }

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  const ToastContainer = () => (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  )

  return { showToast, ToastContainer }
}
