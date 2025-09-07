"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui'
import { Button } from '@/components/ui'
import { Heart, Check } from 'lucide-react'
import { cn } from '../lib/utils'
import Image from 'next/image'

export interface QuizOption {
  id: string
  text: string
  image?: string
  emoji?: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: [QuizOption, QuizOption] // Always exactly 2 options for "this or that"
  selectedAnswer?: string
}

interface QuizCardProps {
  question: QuizQuestion
  onAnswer: (questionId: string, optionId: string) => void
  isAnswered?: boolean
  showResult?: boolean
  correctAnswer?: string
  className?: string
}

export function QuizCard({ 
  question, 
  onAnswer, 
  isAnswered = false, 
  showResult = false,
  correctAnswer,
  className 
}: QuizCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(
    question.selectedAnswer || null
  )
  const [isAnimating, setIsAnimating] = useState(false)

  const handleOptionClick = (optionId: string) => {
    if (isAnswered || isAnimating) return
    
    setIsAnimating(true)
    setSelectedOption(optionId)
    
    // Add delay for animation
    setTimeout(() => {
      onAnswer(question.id, optionId)
      setIsAnimating(false)
    }, 500)
  }

  const isCorrectAnswer = (optionId: string) => {
    return showResult && correctAnswer === optionId
  }

  const isWrongAnswer = (optionId: string) => {
    return showResult && selectedOption === optionId && correctAnswer !== optionId
  }

  return (
    <motion.div
      className={cn("w-full max-w-2xl mx-auto", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden border-pink-200 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="text-center bg-gradient-to-r from-pink-50 to-rose-50">
          <CardTitle className="text-xl md:text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <Heart className="w-6 h-6 text-pink-500 fill-current" />
            This or That?
            <Heart className="w-6 h-6 text-pink-500 fill-current" />
          </CardTitle>
          <motion.p 
            className="text-lg text-gray-700 mt-4 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {question.question}
          </motion.p>
        </CardHeader>

        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {question.options.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <motion.div
                  className={cn(
                    "relative cursor-pointer rounded-xl overflow-hidden transition-all duration-300",
                    selectedOption === option.id && !showResult && "ring-4 ring-pink-400",
                    isCorrectAnswer(option.id) && "ring-4 ring-green-400",
                    isWrongAnswer(option.id) && "ring-4 ring-red-400",
                    isAnswered && selectedOption !== option.id && "opacity-60"
                  )}
                  whileHover={!isAnswered ? { scale: 1.02 } : {}}
                  whileTap={!isAnswered ? { scale: 0.98 } : {}}
                  onClick={() => handleOptionClick(option.id)}
                >
                  <Card className="border-2 border-transparent hover:border-pink-200 transition-all duration-300">
                    <CardContent className="p-4">
                      {/* Image or Emoji */}
                      {option.image ? (
                        <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                          <Image
                            src={option.image}
                            alt={option.text}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : option.emoji ? (
                        <div className="text-6xl text-center mb-4">
                          {option.emoji}
                        </div>
                      ) : null}

                      {/* Option Text */}
                      <div className="text-center">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                          {option.text}
                        </h3>
                      </div>

                      {/* Selection Indicator */}
                      <AnimatePresence>
                        {selectedOption === option.id && (
                          <motion.div
                            className="absolute top-2 right-2"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: "spring", stiffness: 200 }}
                          >
                            <div className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center",
                              showResult 
                                ? isCorrectAnswer(option.id) 
                                  ? "bg-green-500" 
                                  : "bg-red-500"
                                : "bg-pink-500"
                            )}>
                              <Check className="w-5 h-5 text-white" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Correct Answer Indicator (when showing results) */}
                      <AnimatePresence>
                        {showResult && isCorrectAnswer(option.id) && selectedOption !== option.id && (
                          <motion.div
                            className="absolute top-2 right-2"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5 }}
                          >
                            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                              <Check className="w-5 h-5 text-white" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Hover Glow Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-pink-400/10 to-rose-400/10 rounded-lg opacity-0"
                        whileHover={!isAnswered ? { opacity: 1 } : {}}
                        transition={{ duration: 0.2 }}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Result Message */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                className="mt-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <p className="text-lg font-medium">
                  {selectedOption === correctAnswer ? (
                    <span className="text-green-600">
                      ✨ Perfect match! You know Sita well! ✨
                    </span>
                  ) : (
                    <span className="text-orange-600">
                      💝 Close! Sita's preference might surprise you! 💝
                    </span>
                  )}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading Animation */}
          <AnimatePresence>
            {isAnimating && (
              <motion.div
                className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="w-8 h-8 border-4 border-pink-200 border-t-pink-500 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  )
}
