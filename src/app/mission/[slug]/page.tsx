'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Heart, Upload, Send, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { QuizCard } from '@/components/QuizCard'
import { ProgressTracker } from '@/components/ProgressTracker'
import { ConfettiAnimation } from '@/components/ConfettiAnimation'
import { quizQuestions, type QuizAnswers } from '@/lib/quiz'
import { type Mission } from '@/lib/types'

const friendNames: Record<string, string> = {
  angel: 'Angel',
  felis: 'Felis', 
  alda: 'Alda',
  nanda: 'Nanda',
  valen: 'Valen',
  velen: 'Velen'
}

export default function MissionPage() {
  const params = useParams()
  const router = useRouter()
  const friendSlug = params.slug as string
  const friendName = friendNames[friendSlug]

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({})
  const [message, setMessage] = useState('')
  const [mediaFile, setMediaFile] = useState<File | null>(null)
  const [mediaPreview, setMediaPreview] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [mission, setMission] = useState<Mission | null>(null)

  useEffect(() => {
    if (!friendName) {
      router.push('/game')
      return
    }
    
    fetchMission()
    
    // Check if already completed
    const completed = localStorage.getItem(`mission-completed-${friendSlug}`)
    if (completed) {
      setIsCompleted(true)
    }
  }, [friendSlug, friendName, router])

  const fetchMission = async () => {
    try {
      const response = await fetch(`/api/missions/${friendSlug}`)
      if (response.ok) {
        const data = await response.json()
        if (data.data) {
          setMission(data.data)
          if (data.data.message) {
            setMessage(data.data.message)
          }
        }
      }
    } catch (error) {
      console.error('Error fetching mission:', error)
    }
  }

  const handleAnswerSelect = (questionId: string, answer: 'option1' | 'option2') => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    }
  }

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const handleMediaUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setMediaFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setMediaPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    try {
      // Submit quiz answers
      const quizResponse = await fetch('/api/quiz-results', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          friend_slug: friendSlug,
          answers: answers
        }),
      })

      let mediaUrl = ''
      
      // Upload media if provided
      if (mediaFile) {
        const formData = new FormData()
        formData.append('file', mediaFile)
        formData.append('folder', `missions/${friendSlug}`)
        
        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })
        
        if (uploadResponse.ok) {
          const uploadData = await uploadResponse.json()
          mediaUrl = uploadData.url
        }
      }

      // Update mission with message and media
      const missionResponse = await fetch(`/api/missions/${friendSlug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          media_url: mediaUrl
        }),
      })

      if (quizResponse.ok && missionResponse.ok) {
        setIsCompleted(true)
        setShowConfetti(true)
        localStorage.setItem(`mission-completed-${friendSlug}`, 'true')
        
        // Auto redirect after celebration
        setTimeout(() => {
          router.push('/game')
        }, 5000)
      }
    } catch (error) {
      console.error('Error submitting mission:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const isQuizComplete = Object.keys(answers).length === quizQuestions.length
  const canSubmit = isQuizComplete && message.trim().length > 0

  if (!friendName) {
    return null
  }

  if (isCompleted) {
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
          
          <h1 className="font-heading text-4xl text-primary mb-4">
            Mission Complete!
          </h1>
          
          <p className="font-body text-gray-700 mb-6">
            Thank you {friendName}! Your quiz answers and heartfelt message 
            have been saved for Sita's treasure hunt. 💕
          </p>
          
          <Link href="/game">
            <Button className="bg-primary hover:bg-primary/90 text-white">
              Back to Treasure Map
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  const isOnQuizSection = currentQuestion < quizQuestions.length
  const isOnMessageSection = !isOnQuizSection

  return (
    <div className="min-h-screen bg-romantic-gradient-enhanced relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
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
              duration: Math.random() * 5 + 8,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
          >
            <Heart 
              className="text-pink-300 fill-current" 
              size={Math.random() * 12 + 8} 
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
            <h1 className="font-heading text-3xl md:text-5xl text-gray-800"
                style={{
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(214, 51, 132, 0.5)'
                }}>
              Mission: {friendName}
            </h1>
          </div>
          
          <div className="w-[120px]" /> {/* Spacer */}
        </motion.div>

        {/* Progress Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <ProgressTracker
            steps={[
              ...quizQuestions.map((_, i) => ({
                id: `q${i + 1}`,
                label: `Q${i + 1}`,
                completed: Boolean(answers[`q${i + 1}` as keyof QuizAnswers]),
                current: currentQuestion === i && isOnQuizSection
              })),
              {
                id: 'message',
                label: 'Message',
                completed: message.trim().length > 0,
                current: isOnMessageSection
              }
            ]}
          />
        </motion.div>

        {/* Content */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {isOnQuizSection ? (
              <motion.div
                key={`question-${currentQuestion}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <QuizCard
                  question={{
                    id: quizQuestions[currentQuestion].id,
                    question: quizQuestions[currentQuestion].question,
                    options: [
                      {
                        id: 'option1',
                        text: quizQuestions[currentQuestion].option1.text,
                        image: quizQuestions[currentQuestion].option1.image
                      },
                      {
                        id: 'option2', 
                        text: quizQuestions[currentQuestion].option2.text,
                        image: quizQuestions[currentQuestion].option2.image
                      }
                    ],
                    selectedAnswer: answers[quizQuestions[currentQuestion].id as keyof QuizAnswers]
                  }}
                  onAnswer={(questionId: string, optionId: string) => handleAnswerSelect(questionId, optionId as 'option1' | 'option2')}
                />
                
                <div className="flex justify-between mt-8">
                  <Button
                    onClick={handlePrevQuestion}
                    disabled={currentQuestion === 0}
                    variant="outline"
                    className="bg-white/80 backdrop-blur-sm"
                  >
                    Previous
                  </Button>
                  
                  <Button
                    onClick={handleNextQuestion}
                    disabled={!answers[quizQuestions[currentQuestion].id as keyof QuizAnswers]}
                    className="bg-primary hover:bg-primary/90 text-white"
                  >
                    {currentQuestion === quizQuestions.length - 1 ? 'Continue to Message' : 'Next Question'}
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="message-section"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h2 className="font-heading text-3xl text-primary mb-6 text-center">
                      Your Message for Sita 💕
                    </h2>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="font-body font-semibold text-gray-700 mb-3 block">
                          Write your heartfelt birthday message:
                        </label>
                        <Textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Dear Sita, on your 25th birthday..."
                          className="min-h-[120px] resize-none"
                          maxLength={500}
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          {message.length}/500 characters
                        </p>
                      </div>
                      
                      <div>
                        <label className="font-body font-semibold text-gray-700 mb-3 block">
                          Add a special photo or video (optional):
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          {mediaPreview ? (
                            <div className="space-y-4">
                              {mediaFile?.type.startsWith('video/') ? (
                                <video
                                  src={mediaPreview}
                                  controls
                                  className="max-w-full h-48 mx-auto rounded-lg"
                                />
                              ) : (
                                <img
                                  src={mediaPreview}
                                  alt="Preview"
                                  className="max-w-full h-48 object-cover mx-auto rounded-lg"
                                />
                              )}
                              <Button
                                onClick={() => {
                                  setMediaFile(null)
                                  setMediaPreview(null)
                                }}
                                variant="outline"
                                size="sm"
                              >
                                Remove
                              </Button>
                            </div>
                          ) : (
                            <div>
                              <Upload className="mx-auto mb-4 text-gray-400" size={48} />
                              <input
                                type="file"
                                accept="image/*,video/*"
                                onChange={handleMediaUpload}
                                className="hidden"
                                id="media-upload"
                              />
                              <label
                                htmlFor="media-upload"
                                className="cursor-pointer inline-block"
                              >
                                <Button asChild variant="outline">
                                  <span>Choose File</span>
                                </Button>
                              </label>
                              <p className="text-sm text-gray-500 mt-2">
                                Upload a photo or video to make your message extra special
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="flex justify-between mt-8">
                  <Button
                    onClick={() => setCurrentQuestion(quizQuestions.length - 1)}
                    variant="outline"
                    className="bg-white/80 backdrop-blur-sm"
                  >
                    Back to Quiz
                  </Button>
                  
                  <Button
                    onClick={handleSubmit}
                    disabled={!canSubmit || isSubmitting}
                    className="bg-primary hover:bg-primary/90 text-white"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="mr-2"
                      >
                        <Heart size={20} />
                      </motion.div>
                    ) : (
                      <Send className="mr-2" size={20} />
                    )}
                    {isSubmitting ? 'Sending...' : 'Complete Mission'}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
