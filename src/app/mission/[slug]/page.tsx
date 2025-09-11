'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import { QuizCompletionModal } from '@/components'
import { ProgressTracker } from '@/components/ProgressTracker'
import { IntroductionSection, QuizSection, LetterSection, MediaSection, HintSection, ReviewSection, CompletedSection } from '@/components/mission'
import { useToast } from '@/components/ui'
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

type MissionStage = 'intro' | 'quiz' | 'letter' | 'completed'
type LetterSubStage = 'message' | 'media' | 'hint' | 'review'

export default function MissionPage() {
  const params = useParams()
  const router = useRouter()
  const friendSlug = params.slug as string
  const friendName = friendNames[friendSlug]
  const { showToast, ToastContainer } = useToast()

  // Stage management
  const [currentStage, setCurrentStage] = useState<MissionStage>('intro')
  const [letterSubStage, setLetterSubStage] = useState<LetterSubStage>('message')
  const [mission, setMission] = useState<Mission | null>(null)
  
  // Quiz state
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({})
  const [showQuizCompletionModal, setShowQuizCompletionModal] = useState(false)
  const [isSubmittingQuiz, setIsSubmittingQuiz] = useState(false)
  
  // Letter stage state
  const [message, setMessage] = useState('')
  const [mediaFile, setMediaFile] = useState<File | null>(null)
  const [mediaPreview, setMediaPreview] = useState<string | null>(null)
  const [hint, setHint] = useState('')
  const [isSubmittingLetter, setIsSubmittingLetter] = useState(false)
  
  // Completion state
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (!friendName) {
      router.push('/game')
      return
    }
    
    fetchMissionAndDetermineStage()
  }, [friendSlug, friendName, router])

  const fetchMissionAndDetermineStage = async () => {
    try {
      const response = await fetch(`/api/missions/${friendSlug}`)
      if (response.ok) {
        const data = await response.json()
        if (data.data) {
          setMission(data.data)
          
          // Determine current stage based on mission data
          if (data.data.stage === 'completed') {
            setCurrentStage('completed')
            setShowConfetti(true)
          } else if (data.data.stage === 'letter') {
            setCurrentStage('letter')
            // Pre-fill existing data if it exists
            if (data.data.message) {
              setMessage(data.data.message)
            }
            if (data.data.hint) {
              setHint(data.data.hint)
            }
          } else {
            // Check if user has viewed intro before
            const introViewed = localStorage.getItem(`mission-intro-viewed-${friendSlug}`)
            if (introViewed) {
              setCurrentStage('quiz')
            } else {
              setCurrentStage('intro')
            }
          }
        }
      }
    } catch (error) {
      console.error('Error fetching mission:', error)
    }
  }

  const handleStartMission = () => {
    localStorage.setItem(`mission-intro-viewed-${friendSlug}`, 'true')
    setCurrentStage('quiz')
  }

  const handleAnswerSelect = (questionKey: string, answer: 'A' | 'B') => {
    setAnswers(prev => ({
      ...prev,
      [questionKey]: answer
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      // Quiz completed, submit answers
      handleSubmitQuiz()
    }
  }

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const handleSubmitQuiz = async () => {
    setIsSubmittingQuiz(true)
    
    try {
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

      if (quizResponse.ok) {
        // Show completion modal
        setShowQuizCompletionModal(true)
      } else {
        const errorData = await quizResponse.json()
        console.error('Quiz submission error:', errorData.error)
      }
    } catch (error) {
      console.error('Error submitting quiz:', error)
    } finally {
      setIsSubmittingQuiz(false)
    }
  }

  const handleQuizCompletionContinue = () => {
    setShowQuizCompletionModal(false)
    setCurrentStage('letter')
    setLetterSubStage('message') // Start from message step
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

  const handleRemoveMedia = () => {
    setMediaFile(null)
    setMediaPreview(null)
  }

  // New handler functions for letter substages
  const handleLetterContinue = () => {
    setLetterSubStage('media')
  }

  const handleMediaContinue = () => {
    setLetterSubStage('hint')
  }

  const handleHintContinue = () => {
    setLetterSubStage('review')
  }

  const handleReviewEdit = () => {
    setLetterSubStage('message') // Go back to start of letter flow
  }

  const handleSubmitLetter = async () => {
    setIsSubmittingLetter(true)
    
    try {
      let mediaUrl = ''
      
      // Upload media if provided
      if (mediaFile) {
        const formData = new FormData()
        formData.append('file', mediaFile)
        formData.append('friendSlug', friendSlug)
        
        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })
        
        const uploadData = await uploadResponse.json()
        
        if (!uploadResponse.ok) {
          // Show error toast for upload failures
          showToast(uploadData.error || 'Upload failed. Please try again.', 'error')
          return // Stop the submission process
        }
        mediaUrl = uploadData.data.url
      }

      // Update mission with message, media, hint, and mark as completed
      const missionResponse = await fetch(`/api/missions/${friendSlug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          media_url: mediaUrl,
          hint: hint,
          stage: 'completed'
        }),
      })

      const missionData = await missionResponse.json()

      if (!missionResponse.ok) {
        // Show error toast for mission update failures
        showToast(missionData.error || 'Submission failed. Please try again.', 'error')
        return // Stop the submission process
      }

      // Success! Show completion screen
      setCurrentStage('completed')
      setShowConfetti(true)
      showToast('Mission completed successfully! 🎉', 'success')
      
      // Note: No auto-redirect since this is for friends, not Sita
    } catch (error) {
      console.error('Error submitting letter:', error)
      alert(JSON.stringify(error))
      showToast('An unexpected error occurred. Please try again.', 'error')
    } finally {
      setIsSubmittingLetter(false)
    }
  }

  const isQuizComplete = Object.keys(answers).length === quizQuestions.length
  const canSubmitLetter = message.trim().length > 0 && hint.trim().length > 0

  if (!friendName) {
    return null
  }

  // Render appropriate stage
  if (currentStage === 'completed') {
    return <CompletedSection friendName={friendName} showConfetti={showConfetti} />
  }

  if (currentStage === 'intro') {
    return <IntroductionSection friendName={friendName} onStartMission={handleStartMission} />
  }

  // Main quiz and letter stages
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
          <div className="w-[120px]" /> {/* Spacer */}
          
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl text-romantic-dark"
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
          transition={{ delay: 0.1 }}
          className="mb-8 max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-2xl"
        >
          <ProgressTracker
            steps={[
              {
                id: 'quiz',
                label: 'Part 1: Quiz',
                completed: ['letter', 'completed'].includes(currentStage),
                current: currentStage === 'quiz'
              },
              {
                id: 'letter',
                label: currentStage === 'letter' ? 
                  `Part 2: ${letterSubStage === 'message' ? 'Letter' : 
                            letterSubStage === 'media' ? 'Media' : 
                            letterSubStage === 'hint' ? 'Hint' : 'Review'}` : 
                  'Part 2: Letter',
                completed: ['completed'].includes(currentStage),
                current: currentStage === 'letter'
              }
            ]}
          />
        </motion.div>

        {/* Content */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {currentStage === 'quiz' ? (
              <QuizSection
                friendName={friendName}
                currentQuestion={currentQuestion}
                answers={answers}
                isSubmittingQuiz={isSubmittingQuiz}
                onAnswerSelect={handleAnswerSelect}
                onPrevQuestion={handlePrevQuestion}
                onNextQuestion={handleNextQuestion}
              />
            ) : (
              // Letter stage with substages
              <>
                {letterSubStage === 'message' && (
                  <LetterSection
                    message={message}
                    onMessageChange={setMessage}
                    onContinue={handleLetterContinue}
                    canContinue={message.trim().length > 0}
                  />
                )}
                {letterSubStage === 'media' && (
                  <MediaSection
                    mediaFile={mediaFile}
                    mediaPreview={mediaPreview}
                    onMediaUpload={handleMediaUpload}
                    onRemoveMedia={handleRemoveMedia}
                    onContinue={handleMediaContinue}
                  />
                )}
                {letterSubStage === 'hint' && (
                  <HintSection
                    hint={hint}
                    onHintChange={setHint}
                    onContinue={handleHintContinue}
                    canContinue={hint.trim().length > 0}
                  />
                )}
                {letterSubStage === 'review' && (
                  <ReviewSection
                    message={message}
                    mediaFile={mediaFile}
                    mediaPreview={mediaPreview}
                    hint={hint}
                    isSubmitting={isSubmittingLetter}
                    onEdit={handleReviewEdit}
                    onSubmit={handleSubmitLetter}
                  />
                )}
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Quiz Completion Modal */}
      <QuizCompletionModal
        isOpen={showQuizCompletionModal}
        onContinue={handleQuizCompletionContinue}
        friendName={friendName}
      />

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  )
}
