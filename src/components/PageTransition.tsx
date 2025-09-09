'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { ReactNode } from 'react'

interface PageTransitionProps {
  children: ReactNode
}

// Elegant, subtle page transitions
const pageVariants = {
  initial: {
    opacity: 0,
    y: 8,
    scale: 0.999
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as const, // Custom cubic-bezier for elegance
      staggerChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 1.001,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.6, 1] as const
    }
  }
}

// Subtle stagger effect for child elements
export const pageChildVariants = {
  initial: {
    opacity: 0,
    y: 12
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1] as const
    }
  }
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="w-full min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

// Wrapper for page content that adds subtle stagger
export const PageContent: React.FC<{ children: ReactNode; className?: string }> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <motion.div
      variants={pageChildVariants}
      className={className}
    >
      {children}
    </motion.div>
  )
}
