'use client'

import { useState, useRef } from 'react'
import { motion, useAnimation, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lock, Gift, Heart, Sparkles, Star } from 'lucide-react'
import Image from 'next/image'

interface ParticleProps {
  id: number
  x: number
  y: number
  type: 'star' | 'heart' | 'sparkle'
}

interface ElegantTreasureBoxProps {
  friendSlug: string
  friendName: string
  hint: string
  isUnlocked: boolean
  message?: string
  mediaUrl?: string
  onUnlock: () => void
}

export const ElegantTreasureBox: React.FC<ElegantTreasureBoxProps> = ({
  friendSlug,
  friendName,
  hint,
  isUnlocked,
  message,
  mediaUrl,
  onUnlock
}) => {
  const [isUnlocking, setIsUnlocking] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const [particles, setParticles] = useState<ParticleProps[]>([])
  const controls = useAnimation()

  const createElegantParticles = () => {
    const newParticles: ParticleProps[] = []
    const types: ParticleProps['type'][] = ['star', 'heart', 'sparkle']
    
    for (let i = 0; i < 8; i++) {
      newParticles.push({
        id: i,
        x: (Math.random() - 0.5) * 120,
        y: (Math.random() - 0.5) * 120,
        type: types[i % types.length]
      })
    }
    setParticles(newParticles)
    
    // Clear particles after animation
    setTimeout(() => setParticles([]), 2000)
  }

  const treasureVariants = {
    locked: { 
      scale: 1,
      rotateY: 0,
      background: 'linear-gradient(135deg, rgba(252, 231, 243, 0.9) 0%, rgba(254, 215, 170, 0.8) 100%)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.05)',
      borderColor: 'rgba(255, 255, 255, 0.3)'
    },
    hover: {
      scale: 1.02,
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15), 0 4px 12px rgba(0, 0, 0, 0.08)',
      transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }
    },
    unlocking: {
      scale: [1, 1.03, 1.08, 1.03, 1],
      rotateY: [0, -2, 2, -1, 0],
      background: [
        'linear-gradient(135deg, rgba(252, 231, 243, 0.9) 0%, rgba(254, 215, 170, 0.8) 100%)',
        'linear-gradient(135deg, rgba(254, 243, 199, 0.9) 0%, rgba(253, 230, 138, 0.8) 100%)',
        'linear-gradient(135deg, rgba(209, 250, 229, 0.9) 0%, rgba(167, 243, 208, 0.8) 100%)'
      ],
      boxShadow: [
        '0 8px 32px rgba(0, 0, 0, 0.1)',
        '0 16px 48px rgba(34, 197, 94, 0.2)',
        '0 20px 56px rgba(34, 197, 94, 0.3)',
        '0 16px 48px rgba(34, 197, 94, 0.2)',
        '0 12px 40px rgba(34, 197, 94, 0.15)'
      ],
      transition: { 
        duration: 1.8, 
        ease: [0.25, 0.1, 0.25, 1] as const,
        times: [0, 0.25, 0.5, 0.75, 1]
      }
    },
    unlocked: {
      scale: 1,
      rotateY: 0,
      background: 'linear-gradient(135deg, rgba(209, 250, 229, 0.9) 0%, rgba(167, 243, 208, 0.8) 100%)',
      boxShadow: '0 12px 40px rgba(34, 197, 94, 0.15), 0 4px 12px rgba(34, 197, 94, 0.08)',
      borderColor: 'rgba(34, 197, 94, 0.3)'
    }
  }

  const handleUnlock = async () => {
    if (isUnlocked) {
      // If already unlocked, show content directly
      setShowContent(!showContent)
      return
    }

    // If locked, trigger the guess flow instead of unlocking directly
    onUnlock()
  }

  const renderParticle = (particle: ParticleProps) => {
    const icons = {
      star: <Star className="w-3 h-3 text-yellow-500" />,
      heart: <Heart className="w-2.5 h-2.5 text-pink-500" />,
      sparkle: <Sparkles className="w-2.5 h-2.5 text-purple-500" />
    }
    return icons[particle.type]
  }

  return (
    <motion.div className="relative">
      {/* Elegant Particles */}
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            initial={{ 
              x: 0, 
              y: 0, 
              opacity: 0, 
              scale: 0,
              rotate: 0
            }}
            animate={{
              x: particle.x,
              y: particle.y,
              opacity: [0, 0.8, 0],
              scale: [0, 1.2, 0],
              rotate: [0, 180, 360]
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 1.8,
              ease: [0.25, 0.1, 0.25, 1]
            }}
            className="absolute top-1/2 left-1/2 pointer-events-none z-20"
          >
            {renderParticle(particle)}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Treasure Box */}
      <motion.div
        variants={treasureVariants}
        animate={
          isUnlocking ? 'unlocking' :
          isUnlocked ? 'unlocked' : 'locked'
        }
        whileHover={!isUnlocked && !isUnlocking ? 'hover' : {}}
        className="cursor-pointer"
        onClick={handleUnlock}
      >
        <Card className="relative overflow-hidden border transition-all duration-300 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            {/* Icon with subtle animation */}
            <motion.div
              animate={isUnlocking ? { 
                rotate: [0, -3, 3, -2, 0],
                scale: [1, 1.05, 1]
              } : {}}
              transition={{ 
                duration: 0.8, 
                repeat: isUnlocking ? 2 : 0,
                ease: [0.25, 0.1, 0.25, 1]
              }}
              className="relative mb-4"
            >
              {isUnlocked ? (
                <motion.div
                  initial={{ scale: 0, rotate: -90, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ 
                    duration: 0.8,
                    ease: [0.25, 0.1, 0.25, 1],
                    delay: 0.2
                  }}
                >
                  <Gift className="w-14 h-14 mx-auto text-green-600" />
                </motion.div>
              ) : (
                <Lock className="w-14 h-14 mx-auto text-pink-600" />
              )}
              
              {/* Subtle glow effect */}
              {isUnlocked && (
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 0 rgba(34, 197, 94, 0)',
                      '0 0 20px rgba(34, 197, 94, 0.2)',
                      '0 0 0 rgba(34, 197, 94, 0)'
                    ]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                  className="absolute inset-0 rounded-full"
                />
              )}
            </motion.div>

            {/* Title with elegant transition */}
            <motion.h3 
              animate={isUnlocked ? { color: '#16a34a' } : { color: '#be185d' }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="font-heading text-xl mb-2 font-medium"
            >
              {isUnlocked ? `${friendName}'s Gift` : 'Locked Treasure'}
            </motion.h3>

            {/* Hint with elegant fade */}
            {!isUnlocked && (
              <motion.p 
                initial={{ opacity: 1 }}
                animate={isUnlocking ? { opacity: 0, y: -5 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-sm text-rose-600/80 mb-4 leading-relaxed"
              >
                {hint}
              </motion.p>
            )}

            {/* Elegant unlock button */}
            {!isUnlocked && (
              <motion.div
                animate={isUnlocking ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.1 }}
                >
                  <Button
                    variant="romantic"
                    size="sm"
                    disabled={isUnlocking}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleUnlock()
                    }}
                    className="font-medium"
                  >
                    Start Guessing
                  </Button>
                </motion.div>
              </motion.div>
            )}

            {/* Show content button for unlocked treasures */}
            {isUnlocked && !showContent && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.1 }}
                >
                  <Button
                    variant="romantic"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleUnlock()
                    }}
                    className="font-medium bg-green-600 hover:bg-green-700"
                  >
                    View Message
                  </Button>
                </motion.div>
              </motion.div>
            )}

            {/* Elegant content reveal */}
            <AnimatePresence>
              {isUnlocked && showContent && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1
                  }}
                  exit={{ 
                    opacity: 0, 
                    y: -10,
                    scale: 0.95,
                    transition: { duration: 0.3 }
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                  className="mt-4 space-y-4"
                >
                  {/* Message */}
                  {message && (
                    <motion.div
                      className="bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-green-200/50"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {message}
                      </p>
                    </motion.div>
                  )}

                  {/* Media */}
                  {mediaUrl && (
                    <motion.div
                      className="relative rounded-xl overflow-hidden"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      <Image
                        src={mediaUrl}
                        alt={`Gift from ${friendName}`}
                        width={200}
                        height={200}
                        className="w-full h-auto object-cover"
                      />
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
