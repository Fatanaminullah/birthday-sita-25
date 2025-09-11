'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { ConfettiAnimation } from '@/components/ConfettiAnimation'

interface CompletedSectionProps {
  friendName: string
  showConfetti: boolean
}

export function CompletedSection({ friendName, showConfetti }: CompletedSectionProps) {
  return (
    <div className="min-h-screen bg-romantic-gradient flex items-center justify-center relative overflow-hidden">
      <ConfettiAnimation isActive={showConfetti} />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md mx-auto p-6"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="text-white" size={48} />
        </motion.div>
        
        <h1 className="font-heading text-4xl text-romantic-primary mb-4">
          Mission Complete!
        </h1>
        
        <p className="font-body text-romantic-soft mb-6">
          Thank you {friendName}! Your quiz answers and heartfelt message 
          have been saved for Sita&apos;s treasure hunt. 💕
        </p>
        
        <p className="font-body text-romantic-muted text-sm mb-4">
          Sita will discover your special contribution when she unlocks your treasure! 🎁
        </p>

        <p className="font-body text-romantic-muted text-xs">
                          You&apos;ve already completed this mission! 🎉
        </p>
      </motion.div>
    </div>
  )
}
