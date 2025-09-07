"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Unlock, Heart, Gift } from 'lucide-react'
import { Card, CardContent } from '@/components/ui'
import { cn } from '../lib/utils'

interface TreasureBoxProps {
  isUnlocked: boolean
  friendName: string
  onClick?: () => void
  className?: string
  showPreview?: boolean
}

export function TreasureBox({ 
  isUnlocked, 
  friendName, 
  onClick, 
  className,
  showPreview = false 
}: TreasureBoxProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className={cn("relative cursor-pointer", className)}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Card className={cn(
        "relative overflow-hidden transition-all duration-300",
        isUnlocked 
          ? "bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 border-yellow-300 shadow-lg shadow-yellow-200/50" 
          : "bg-gradient-to-br from-gray-100 via-slate-50 to-gray-100 border-gray-300"
      )}>
        <CardContent className="p-6 flex flex-col items-center space-y-4">
          {/* Treasure Box Icon */}
          <motion.div
            className="relative"
            animate={isUnlocked ? { 
              rotateY: [0, 10, -10, 0],
              transition: { duration: 2, repeat: Infinity, repeatDelay: 3 }
            } : {}}
          >
            <div className={cn(
              "w-16 h-16 rounded-lg flex items-center justify-center relative overflow-hidden",
              isUnlocked 
                ? "bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg" 
                : "bg-gradient-to-br from-gray-400 to-gray-500"
            )}>
              <AnimatePresence mode="wait">
                {isUnlocked ? (
                  <motion.div
                    key="unlocked"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <Gift className="w-8 h-8 text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="locked"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Lock className="w-8 h-8 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Glow effect for unlocked boxes */}
              {isUnlocked && (
                <motion.div
                  className="absolute inset-0 bg-yellow-300 rounded-lg"
                  animate={{ 
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
            </div>

            {/* Lock/Unlock indicator */}
            <motion.div
              className={cn(
                "absolute -bottom-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center",
                isUnlocked ? "bg-green-500" : "bg-red-500"
              )}
              animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
            >
              {isUnlocked ? (
                <Unlock className="w-3 h-3 text-white" />
              ) : (
                <Lock className="w-3 h-3 text-white" />
              )}
            </motion.div>
          </motion.div>

          {/* Friend Name */}
          <motion.h3 
            className={cn(
              "text-lg font-semibold text-center",
              isUnlocked ? "text-amber-800" : "text-gray-600"
            )}
            animate={isUnlocked ? {
              color: ["#92400e", "#d97706", "#92400e"]
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {friendName}
          </motion.h3>

          {/* Status Message */}
          <motion.p 
            className={cn(
              "text-sm text-center",
              isUnlocked ? "text-amber-700" : "text-gray-500"
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {isUnlocked ? "✨ Treasure Unlocked!" : "🔒 Complete quiz to unlock"}
          </motion.p>

          {/* Floating Hearts Animation */}
          {isUnlocked && (
            <AnimatePresence>
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  initial={{ 
                    opacity: 0,
                    scale: 0,
                    x: Math.random() * 100 - 50,
                    y: 50
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    y: -100,
                    x: Math.random() * 20 - 10
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 1,
                    ease: "easeOut"
                  }}
                >
                  <Heart className="w-4 h-4 text-pink-500 fill-current" />
                </motion.div>
              ))}
            </AnimatePresence>
          )}

          {/* Preview Badge */}
          {showPreview && isUnlocked && (
            <motion.div
              className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              Ready!
            </motion.div>
          )}
        </CardContent>
      </Card>

      {/* Hover Effect Glow */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className={cn(
              "absolute inset-0 rounded-xl -z-10",
              isUnlocked 
                ? "bg-gradient-to-br from-yellow-400/20 to-amber-500/20" 
                : "bg-gradient-to-br from-gray-400/20 to-gray-500/20"
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
