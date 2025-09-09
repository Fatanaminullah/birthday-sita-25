'use client'

import { motion, Variants } from 'framer-motion'
import { Button, ButtonProps } from '@/components/ui/button'
import { ReactNode, useState } from 'react'

interface ElegantButtonProps extends ButtonProps {
  children: ReactNode
  glowOnHover?: boolean
  magneticEffect?: boolean
}

const buttonVariants: Variants = {
  initial: { scale: 1 },
  hover: { 
    scale: 1.02,
    transition: { 
      duration: 0.2, 
      ease: [0.25, 0.1, 0.25, 1]
    }
  },
  tap: { 
    scale: 0.98,
    transition: { duration: 0.1 }
  }
}

const glowVariants: Variants = {
  hidden: { 
    opacity: 0,
    scale: 0.8
  },
  visible: {
    opacity: [0, 0.6, 0],
    scale: [0.8, 1.2, 1.4],
    transition: { 
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
}

export const ElegantButton: React.FC<ElegantButtonProps> = ({
  children,
  glowOnHover = false,
  magneticEffect = false,
  className = '',
  ...props
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!magneticEffect) return
    
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    const deltaX = (e.clientX - centerX) * 0.1
    const deltaY = (e.clientY - centerY) * 0.1
    
    setMousePosition({ x: deltaX, y: deltaY })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
    setIsHovered(false)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  return (
    <motion.div
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      className="relative inline-block"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      animate={{
        x: mousePosition.x,
        y: mousePosition.y
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30
      }}
    >
      <Button className={className} {...props}>
        {children}
      </Button>
      
      {glowOnHover && (
        <motion.div
          variants={glowVariants}
          initial="hidden"
          animate={isHovered ? "visible" : "hidden"}
          className="absolute inset-0 bg-pink-400 rounded-full blur-md pointer-events-none -z-10"
        />
      )}
    </motion.div>
  )
}

// Elegant input with floating label
interface ElegantInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  placeholder?: string
  className?: string
}

export const ElegantInput: React.FC<ElegantInputProps> = ({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  className = ''
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const hasValue = value.length > 0

  return (
    <motion.div className={`relative ${className}`}>
      <motion.input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-pink-200 rounded-xl focus:outline-none focus:border-pink-400 transition-all duration-300 peer"
        whileFocus={{
          scale: 1.01,
          transition: { duration: 0.2 }
        }}
      />
      
      <motion.label
        animate={{
          y: isFocused || hasValue ? -28 : 0,
          scale: isFocused || hasValue ? 0.85 : 1,
          color: isFocused ? '#ec4899' : '#6b7280'
        }}
        transition={{
          duration: 0.2,
          ease: [0.25, 0.1, 0.25, 1]
        }}
        className="absolute left-4 top-3 font-medium pointer-events-none origin-left"
      >
        {label}
      </motion.label>
      
      {/* Focus ring */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: isFocused ? 1 : 0,
          opacity: isFocused ? 0.2 : 0
        }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-pink-400 rounded-xl blur-sm pointer-events-none"
      />
    </motion.div>
  )
}

// Elegant textarea with expanding animation
interface ElegantTextareaProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  rows?: number
}

export const ElegantTextarea: React.FC<ElegantTextareaProps> = ({
  label,
  value,
  onChange,
  placeholder = '',
  className = '',
  rows = 4
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const hasValue = value.length > 0

  return (
    <motion.div className={`relative ${className}`}>
      <motion.textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-pink-200 rounded-xl focus:outline-none focus:border-pink-400 transition-all duration-300 resize-none"
        animate={{
          scale: isFocused ? 1.01 : 1
        }}
        transition={{ duration: 0.2 }}
      />
      
      <motion.label
        animate={{
          y: isFocused || hasValue ? -28 : 8,
          scale: isFocused || hasValue ? 0.85 : 1,
          color: isFocused ? '#ec4899' : '#6b7280'
        }}
        transition={{
          duration: 0.2,
          ease: [0.25, 0.1, 0.25, 1]
        }}
        className="absolute left-4 top-3 font-medium pointer-events-none origin-left"
      >
        {label}
      </motion.label>
      
      {/* Focus ring */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: isFocused ? 1 : 0,
          opacity: isFocused ? 0.2 : 0
        }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-pink-400 rounded-xl blur-sm pointer-events-none"
      />
    </motion.div>
  )
}

// Elegant card with hover effects
interface ElegantCardProps {
  children: ReactNode
  className?: string
  hoverEffect?: boolean
}

export const ElegantCard: React.FC<ElegantCardProps> = ({
  children,
  className = '',
  hoverEffect = true
}) => {
  return (
    <motion.div
      className={`bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 ${className}`}
      whileHover={hoverEffect ? {
        y: -2,
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.05)',
        transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }
      } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}
