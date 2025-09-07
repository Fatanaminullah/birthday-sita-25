"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Progress } from '@/components/ui'
import { Check, Heart, Star, Gift } from 'lucide-react'
import { cn } from '../lib/utils'

interface ProgressStep {
  id: string
  label: string
  description?: string
  completed: boolean
  current?: boolean
}

interface ProgressTrackerProps {
  steps: ProgressStep[]
  currentStep?: number
  totalSteps?: number
  showPercentage?: boolean
  variant?: 'horizontal' | 'vertical' | 'circular'
  className?: string
}

export function ProgressTracker({
  steps,
  currentStep,
  totalSteps,
  showPercentage = true,
  variant = 'horizontal',
  className
}: ProgressTrackerProps) {
  const completedSteps = steps.filter(step => step.completed).length
  const progressPercentage = totalSteps ? (completedSteps / totalSteps) * 100 : (completedSteps / steps.length) * 100

  if (variant === 'circular') {
    return (
      <motion.div
        className={cn("flex flex-col items-center space-y-4", className)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative w-32 h-32">
          {/* Background Circle */}
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-pink-100"
              stroke="currentColor"
              strokeWidth="3"
              fill="transparent"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            {/* Progress Circle */}
            <motion.path
              className="text-pink-500"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              fill="transparent"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              strokeDasharray="100, 100"
              initial={{ strokeDashoffset: 100 }}
              animate={{ strokeDashoffset: 100 - progressPercentage }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </svg>
          
          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              <Heart className="w-8 h-8 text-pink-500 fill-current mb-1" />
            </motion.div>
            {showPercentage && (
              <motion.span
                className="text-lg font-bold text-gray-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                {Math.round(progressPercentage)}%
              </motion.span>
            )}
          </div>
        </div>

        <motion.p
          className="text-sm text-gray-600 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          {completedSteps} of {totalSteps || steps.length} completed
        </motion.p>
      </motion.div>
    )
  }

  if (variant === 'vertical') {
    return (
      <motion.div
        className={cn("space-y-4", className)}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex items-start space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex flex-col items-center">
              <motion.div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  step.completed
                    ? "bg-pink-500 border-pink-500 text-white"
                    : step.current
                    ? "bg-pink-100 border-pink-500 text-pink-500"
                    : "bg-gray-100 border-gray-300 text-gray-400"
                )}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {step.completed ? (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <span className="text-sm font-medium">{index + 1}</span>
                )}
              </motion.div>
              
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-0.5 h-8 mt-2 transition-all duration-300",
                    step.completed ? "bg-pink-300" : "bg-gray-200"
                  )}
                />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className={cn(
                "text-sm font-medium transition-colors",
                step.completed ? "text-pink-700" : "text-gray-700"
              )}>
                {step.label}
              </h4>
              {step.description && (
                <p className="text-xs text-gray-500 mt-1">
                  {step.description}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    )
  }

  // Horizontal variant (default)
  return (
    <motion.div
      className={cn("w-full space-y-4", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">
            Progress
          </span>
          {showPercentage && (
            <span className="text-sm text-gray-600">
              {Math.round(progressPercentage)}%
            </span>
          )}
        </div>
        
        <Progress 
          value={progressPercentage} 
          className="h-3"
        />
        
        <div className="flex justify-between text-xs text-gray-500">
          <span>{completedSteps} completed</span>
          <span>{(totalSteps || steps.length) - completedSteps} remaining</span>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between items-center relative">
        {/* Connection Line */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 -z-10" />
        <motion.div
          className="absolute top-4 left-0 h-0.5 bg-pink-500 -z-10"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />

        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex flex-col items-center space-y-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <motion.div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center border-2 bg-white transition-all duration-300",
                step.completed
                  ? "border-pink-500 text-pink-500"
                  : step.current
                  ? "border-pink-400 text-pink-400 ring-4 ring-pink-100"
                  : "border-gray-300 text-gray-400"
              )}
              whileHover={{ scale: 1.1 }}
            >
              {step.completed ? (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Check className="w-4 h-4" />
                </motion.div>
              ) : step.current ? (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Star className="w-4 h-4 fill-current" />
                </motion.div>
              ) : (
                <Gift className="w-4 h-4" />
              )}
            </motion.div>
            
            <div className="text-center">
              <p className={cn(
                "text-xs font-medium transition-colors",
                step.completed ? "text-pink-700" : "text-gray-600"
              )}>
                {step.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
