'use client'

import { motion } from 'framer-motion'
import { Heart, Sparkles, Gift, Loader2 } from 'lucide-react'

interface ElegantLoadingProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'heart' | 'sparkle' | 'gift' | 'spinner'
  message?: string
  className?: string
}

export const ElegantLoading: React.FC<ElegantLoadingProps> = ({
  size = 'md',
  variant = 'heart',
  message = 'Loading...',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  }

  const icons = {
    heart: Heart,
    sparkle: Sparkles,
    gift: Gift,
    spinner: Loader2
  }

  const Icon = icons[variant]

  return (
    <div className={`flex flex-col items-center justify-center space-y-3 ${className}`}>
      <motion.div
        animate={variant === 'spinner' ? {
          rotate: 360
        } : {
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={variant === 'spinner' ? {
          rotate: { duration: 1, repeat: Infinity, ease: 'linear' }
        } : {
          duration: 2,
          repeat: Infinity,
          ease: [0.25, 0.1, 0.25, 1]
        }}
        className={`${sizeClasses[size]} text-pink-500`}
      >
        <Icon className="w-full h-full" />
      </motion.div>
      
      {message && (
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          className="text-sm text-pink-600 font-medium"
        >
          {message}
        </motion.p>
      )}
    </div>
  )
}

export const ElegantSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <motion.div
      animate={{
        opacity: [0.3, 0.6, 0.3]
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className={`bg-gradient-to-r from-pink-100 via-rose-100 to-pink-100 rounded-lg ${className}`}
    />
  )
}

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-100">
      <div className="space-y-4">
        <ElegantSkeleton className="h-4 w-3/4" />
        <ElegantSkeleton className="h-32 w-full rounded-xl" />
        <div className="space-y-2">
          <ElegantSkeleton className="h-3 w-full" />
          <ElegantSkeleton className="h-3 w-5/6" />
        </div>
        <ElegantSkeleton className="h-10 w-full rounded-full" />
      </div>
    </div>
  )
}

export const SkeletonTreasure: React.FC = () => {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-100">
      <div className="text-center space-y-4">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: [0.25, 0.1, 0.25, 1] }}
          className="w-14 h-14 mx-auto"
        >
          <ElegantSkeleton className="w-full h-full rounded-full" />
        </motion.div>
        <ElegantSkeleton className="h-6 w-2/3 mx-auto" />
        <ElegantSkeleton className="h-4 w-full" />
        <ElegantSkeleton className="h-4 w-4/5 mx-auto" />
        <ElegantSkeleton className="h-10 w-1/2 mx-auto rounded-full" />
      </div>
    </div>
  )
}

// Page loading component
export const PageLoading: React.FC<{ message?: string }> = ({ 
  message = 'Loading your adventure...' 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-romantic-gradient-enhanced flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-center space-y-6"
      >
        <motion.div
          className="relative"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 2, -2, 0]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: [0.25, 0.1, 0.25, 1]
          }}
        >
          <Gift className="w-16 h-16 text-pink-500 mx-auto" />
          
          {/* Subtle pulse ring */}
          <motion.div
            animate={{
              scale: [1, 2],
              opacity: [0.5, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: [0.25, 0.1, 0.25, 1]
            }}
            className="absolute inset-0 border-2 border-pink-300 rounded-full"
          />
        </motion.div>
        
        <motion.p
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          className="text-gray-700 font-medium text-lg"
        >
          {message}
        </motion.p>
      </motion.div>
    </motion.div>
  )
}
