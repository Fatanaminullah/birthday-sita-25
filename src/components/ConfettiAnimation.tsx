"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../lib/utils'

interface ConfettiPiece {
  id: string
  color: string
  x: number
  y: number
  rotation: number
  size: number
  shape: 'circle' | 'square' | 'triangle' | 'heart'
}

interface ConfettiAnimationProps {
  isActive: boolean
  duration?: number
  particleCount?: number
  colors?: string[]
  className?: string
  onComplete?: () => void
}

export function ConfettiAnimation({
  isActive,
  duration = 3000,
  particleCount = 50,
  colors = [
    '#FF69B4', '#FF1493', '#FFB6C1', '#FFC0CB', 
    '#E6E6FA', '#DDA0DD', '#FF6347', '#FFD700',
    '#98FB98', '#87CEEB', '#F0E68C'
  ],
  className,
  onComplete
}: ConfettiAnimationProps) {
  const [confettiPieces, setConfettiPieces] = useState<ConfettiPiece[]>([])

  const generateConfetti = () => {
    const pieces: ConfettiPiece[] = []
    
    for (let i = 0; i < particleCount; i++) {
      pieces.push({
        id: `confetti-${i}`,
        color: colors[Math.floor(Math.random() * colors.length)],
        x: Math.random() * 100, // Percentage
        y: -10, // Start above viewport
        rotation: Math.random() * 360,
        size: Math.random() * 8 + 4, // 4-12px
        shape: ['circle', 'square', 'triangle', 'heart'][Math.floor(Math.random() * 4)] as ConfettiPiece['shape']
      })
    }
    
    setConfettiPieces(pieces)
  }

  useEffect(() => {
    if (isActive) {
      generateConfetti()
      
      if (onComplete) {
        const timer = setTimeout(onComplete, duration)
        return () => clearTimeout(timer)
      }
    } else {
      setConfettiPieces([])
    }
  }, [isActive, duration, particleCount, onComplete])

  const getShapeComponent = (piece: ConfettiPiece) => {
    const baseClasses = "absolute"
    const style = {
      backgroundColor: piece.color,
      width: piece.size,
      height: piece.size,
    }

    switch (piece.shape) {
      case 'circle':
        return <div className={cn(baseClasses, "rounded-full")} style={style} />
      
      case 'square':
        return <div className={baseClasses} style={style} />
      
      case 'triangle':
        return (
          <div
            className={baseClasses}
            style={{
              width: 0,
              height: 0,
              borderLeft: `${piece.size / 2}px solid transparent`,
              borderRight: `${piece.size / 2}px solid transparent`,
              borderBottom: `${piece.size}px solid ${piece.color}`,
            }}
          />
        )
      
      case 'heart':
        return (
          <div className={baseClasses} style={{ fontSize: piece.size }}>
            <span style={{ color: piece.color }}>💖</span>
          </div>
        )
      
      default:
        return <div className={cn(baseClasses, "rounded-full")} style={style} />
    }
  }

  return (
    <div className={cn("fixed inset-0 pointer-events-none z-50", className)}>
      <AnimatePresence>
        {isActive && confettiPieces.map((piece) => (
          <motion.div
            key={piece.id}
            className="absolute"
            initial={{
              x: `${piece.x}vw`,
              y: `${piece.y}vh`,
              rotate: piece.rotation,
              opacity: 1,
              scale: 1
            }}
            animate={{
              x: `${piece.x + (Math.random() - 0.5) * 20}vw`,
              y: '120vh',
              rotate: piece.rotation + 360 + Math.random() * 720,
              opacity: [1, 1, 0.8, 0],
              scale: [1, 1.1, 0.9, 0.5]
            }}
            exit={{
              opacity: 0,
              scale: 0
            }}
            transition={{
              duration: duration / 1000,
              ease: [0.25, 0.46, 0.45, 0.94],
              times: [0, 0.3, 0.7, 1]
            }}
          >
            {getShapeComponent(piece)}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

// Preset confetti variants
export const HeartConfetti = (props: Omit<ConfettiAnimationProps, 'colors'>) => (
  <ConfettiAnimation
    {...props}
    colors={['#FF69B4', '#FF1493', '#FFB6C1', '#FFC0CB', '#E6E6FA']}
  />
)

export const GoldConfetti = (props: Omit<ConfettiAnimationProps, 'colors'>) => (
  <ConfettiAnimation
    {...props}
    colors={['#FFD700', '#FFA500', '#FF8C00', '#FFFF00', '#F0E68C']}
  />
)

export const RainbowConfetti = (props: Omit<ConfettiAnimationProps, 'colors'>) => (
  <ConfettiAnimation
    {...props}
    colors={[
      '#FF0000', '#FF8000', '#FFFF00', '#80FF00', '#00FF00',
      '#00FF80', '#00FFFF', '#0080FF', '#0000FF', '#8000FF',
      '#FF00FF', '#FF0080'
    ]}
  />
)

// Simple confetti trigger component
interface ConfettiTriggerProps {
  children: React.ReactNode
  onClick?: () => void
  confettiProps?: Partial<ConfettiAnimationProps>
  className?: string
}

export function ConfettiTrigger({ 
  children, 
  onClick, 
  confettiProps = {},
  className 
}: ConfettiTriggerProps) {
  const [showConfetti, setShowConfetti] = useState(false)

  const handleClick = () => {
    setShowConfetti(true)
    onClick?.()
  }

  return (
    <>
      <div 
        className={cn("cursor-pointer", className)}
        onClick={handleClick}
      >
        {children}
      </div>
      
      <ConfettiAnimation
        isActive={showConfetti}
        onComplete={() => setShowConfetti(false)}
        {...confettiProps}
      />
    </>
  )
}
