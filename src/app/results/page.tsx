'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Heart, Trophy, Star, Share2, Download } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { quizQuestions, transformQuizAnswersFromDB, type QuizAnswers } from '@/lib/quiz'
import { type FriendQuizResult } from '@/lib/types'

interface FriendResult extends FriendQuizResult {
  friend_name: string
  score: number
  matches: string[]
}

export default function ResultsPage() {
  const [friendResults, setFriendResults] = useState<FriendResult[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showShareModal, setShowShareModal] = useState(false)
  const [sitaAnswers, setSitaAnswers] = useState<QuizAnswers | null>(null)

  const friendNames: Record<string, string> = {
    angel: 'Angel',
    felis: 'Felis', 
    alda: 'Alda',
    nanda: 'Nanda',
    valen: 'Valen',
    velen: 'Velen'
  }

  useEffect(() => {
    fetchResults()
  }, [])

  const fetchResults = async () => {
    try {
      // First, get Sita's answers
      const sitaResponse = await fetch('/api/sita-quiz')
      let sitaQuizAnswers: QuizAnswers | null = null
      
      if (sitaResponse.ok) {
        const sitaData = await sitaResponse.json()
        if (sitaData.data) {
          // Transform database format to descriptive format
          sitaQuizAnswers = transformQuizAnswersFromDB(sitaData.data.answers)
          setSitaAnswers(sitaQuizAnswers)
        }
      }

      // If Sita hasn't completed the quiz yet, show appropriate message
      if (!sitaQuizAnswers) {
        setIsLoading(false)
        return
      }

      // Then get friend results
      const response = await fetch('/api/quiz-results')
      if (response.ok) {
        const data = await response.json()
        const results = data.data || []
        
        // Calculate scores and matches
        const processedResults = results.map((result: FriendQuizResult) => {
          const matches: string[] = []
          let score = 0
          
          // Transform database format (q1-q6) to descriptive format for comparison
          const friendAnswers = transformQuizAnswersFromDB(result.answers)
          
          Object.keys(sitaQuizAnswers!).forEach((questionKey) => {
            const sitaAnswer = sitaQuizAnswers![questionKey as keyof QuizAnswers]
            const friendAnswer = friendAnswers[questionKey as keyof QuizAnswers]
            
            if (sitaAnswer === friendAnswer) {
              score++
              const question = quizQuestions.find(q => q.key === questionKey)
              if (question) {
                matches.push(question.question)
              }
            }
          })

          return {
            ...result,
            friend_name: friendNames[result.friend_slug] || result.friend_slug,
            score,
            matches
          }
        })

        // Sort by score (highest first)
        processedResults.sort((a: FriendResult, b: FriendResult) => b.score - a.score)
        setFriendResults(processedResults)
      }
    } catch (error) {
      console.error('Error fetching results:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const totalQuestions = quizQuestions.length
  const averageScore = friendResults.length > 0 
    ? friendResults.reduce((sum, result) => sum + result.score, 0) / friendResults.length 
    : 0

  const getScoreColor = (score: number) => {
    const percentage = (score / totalQuestions) * 100
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreEmoji = (score: number) => {
    const percentage = (score / totalQuestions) * 100
    if (percentage >= 80) return '🏆'
    if (percentage >= 60) return '⭐'
    return '💖'
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Birthday Sita 25 - Quiz Results',
          text: `Check out how well Sita's friends know her! Average score: ${averageScore.toFixed(1)}/${totalQuestions}`,
          url: window.location.href,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      setShowShareModal(true)
      setTimeout(() => setShowShareModal(false), 2000)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-romantic-gradient flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Heart className="text-primary" size={48} />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-romantic-gradient-enhanced relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 100),
              y: typeof window !== 'undefined' ? window.innerHeight : 100,
              opacity: 0.1,
            }}
            animate={{
              y: -100,
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 6 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            <Heart 
              className="text-pink-300 fill-current" 
              size={Math.random() * 15 + 10} 
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <Link href="/game">
            <Button variant="outline" className="bg-white/80 backdrop-blur-sm">
              <ArrowLeft className="mr-2" size={20} />
              Back to Map
            </Button>
          </Link>
          
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-6xl text-gray-800"
                style={{
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(214, 51, 132, 0.5)'
                }}>
              Quiz Results
            </h1>
            <p className="font-body text-gray-700 mt-2">
              How well do your friends know you?
            </p>
          </div>
          
          <Button
            onClick={handleShare}
            variant="outline"
            className="bg-white/80 backdrop-blur-sm"
          >
            <Share2 className="mr-2" size={20} />
            Share
          </Button>
        </motion.div>

        {/* Overall Stats - Only show if Sita has completed her quiz */}
        {sitaAnswers && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto"
          >
          <Card className="bg-white/90 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <Trophy className="text-yellow-500 mx-auto mb-3" size={40} />
              <h3 className="font-body font-semibold text-lg mb-2">Friends Participated</h3>
              <p className="text-3xl font-bold text-primary">{friendResults.length}</p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/90 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <Star className="text-pink-500 mx-auto mb-3" size={40} />
              <h3 className="font-body font-semibold text-lg mb-2">Average Score</h3>
              <p className="text-3xl font-bold text-primary">
                {averageScore.toFixed(1)}/{totalQuestions}
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/90 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <Heart className="text-red-500 mx-auto mb-3 fill-current" size={40} />
              <h3 className="font-body font-semibold text-lg mb-2">Love Score</h3>
              <p className="text-3xl font-bold text-primary">
                {Math.round((averageScore / totalQuestions) * 100)}%
              </p>
            </CardContent>
          </Card>
        </motion.div>
        )}

        {/* Individual Results */}
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-heading text-3xl text-gray-800 text-center mb-8"
            style={{
              textShadow: '1px 1px 3px rgba(0,0,0,0.2), 0 0 8px rgba(214, 51, 132, 0.3)'
            }}
          >
            Individual Scores
          </motion.h2>

          {!sitaAnswers ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <Card className="bg-white/90 backdrop-blur-sm max-w-md mx-auto">
                <CardContent className="p-8">
                  <Heart className="text-yellow-400 mx-auto mb-4" size={48} />
                  <h3 className="font-body font-semibold text-xl mb-2">Quiz Not Completed</h3>
                  <p className="text-gray-600 mb-4">
                    Sita needs to complete her quiz first before we can compare friend results!
                  </p>
                  <Link href="/" className="mt-4 inline-block">
                    <Button className="bg-primary hover:bg-primary/90 text-white">
                      Go to Home Page
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ) : friendResults.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <Card className="bg-white/90 backdrop-blur-sm max-w-md mx-auto">
                <CardContent className="p-8">
                  <Heart className="text-gray-400 mx-auto mb-4" size={48} />
                  <h3 className="font-body font-semibold text-xl mb-2">No Results Yet</h3>
                  <p className="text-gray-600">
                    Ask your friends to complete their missions first!
                  </p>
                  <Link href="/game" className="mt-4 inline-block">
                    <Button className="bg-primary hover:bg-primary/90 text-white">
                      Go to Treasure Map
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {friendResults.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <Card className="bg-white/90 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">
                            {index === 0 && result.score === Math.max(...friendResults.map(r => r.score)) ? '🥇' : 
                             index === 1 ? '🥈' : 
                             index === 2 ? '🥉' : getScoreEmoji(result.score)}
                          </div>
                          <span className="font-heading text-2xl text-primary">
                            {result.friend_name}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${getScoreColor(result.score)}`}>
                            {result.score}/{totalQuestions}
                          </div>
                          <div className="text-sm text-gray-600">
                            {Math.round((result.score / totalQuestions) * 100)}% match
                          </div>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4">
                        <Progress 
                          value={(result.score / totalQuestions) * 100} 
                          className="h-3"
                        />
                      </div>
                      
                      <div>
                        <h4 className="font-body font-semibold text-sm text-gray-700 mb-3">
                          Answer Breakdown:
                        </h4>
                        <div className="space-y-2">
                          {quizQuestions.map((question) => {
                            const friendAnswers = transformQuizAnswersFromDB(result.answers)
                            const friendAnswer = friendAnswers[question.key as keyof QuizAnswers]
                            const sitaAnswer = sitaAnswers![question.key as keyof QuizAnswers]
                            const isCorrect = friendAnswer === sitaAnswer
                            
                            const friendOption = question.options.find(opt => opt.id === friendAnswer)
                            const sitaOption = question.options.find(opt => opt.id === sitaAnswer)
                            
                            return (
                              <div key={question.key} className="text-sm bg-gray-50 rounded-lg p-3">
                                <div className="font-medium text-gray-700 mb-1">
                                  {question.question}
                                </div>
                                <div className="flex items-center gap-2">
                                  {isCorrect ? (
                                    <CheckCircle className="text-green-500" size={16} />
                                  ) : (
                                    <div className="w-4 h-4 rounded-full border-2 border-red-400 flex items-center justify-center">
                                      <span className="text-red-500 text-xs">✗</span>
                                    </div>
                                  )}
                                  <span className={isCorrect ? "text-green-700" : "text-red-700"}>
                                    {result.friend_name}&lsquo;s answer: <strong>{friendOption?.label}</strong>
                                  </span>
                                </div>
                                {!isCorrect && (
                                  <div className="flex items-center gap-2 mt-1 ml-6">
                                    <span className="text-gray-600">
                                      Correct answer: <strong className="text-green-600">{sitaOption?.label}</strong>
                                    </span>
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Fun Facts */}
        {sitaAnswers && friendResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="max-w-2xl mx-auto mt-12"
          >
            <Card className="bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
              <CardHeader>
                <CardTitle className="text-center font-heading text-2xl text-primary">
                  🎉 Fun Facts 🎉
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div>
                  <p className="font-body text-gray-700">
                    <strong>{friendResults[0]?.friend_name}</strong> knows you best with a score of{' '}
                    <strong>{friendResults[0]?.score}/{totalQuestions}</strong>!
                  </p>
                </div>
                
                <div>
                  <p className="font-body text-gray-700">
                    Your friends got an average of{' '}
                    <strong>{Math.round((averageScore / totalQuestions) * 100)}%</strong> of 
                    your preferences right!
                  </p>
                </div>
                
                <div>
                  <p className="font-body text-gray-700">
                    You&apos;re surrounded by{' '}
                    <strong className="text-primary">{friendResults.length} amazing friends</strong>{' '}
                    who took the time to celebrate you! 💕
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Share Success Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="bg-white rounded-2xl p-6 max-w-sm mx-4 text-center"
            >
              <CheckCircle className="text-green-500 mx-auto mb-4" size={48} />
              <h3 className="font-body font-semibold text-lg mb-2">Link Copied!</h3>
              <p className="text-gray-600">
                The results page link has been copied to your clipboard.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function CheckCircle({ className, size }: { className?: string; size?: number }) {
  return (
    <div className={`rounded-full ${className}`} style={{ width: size, height: size }}>
      ✓
    </div>
  )
}
