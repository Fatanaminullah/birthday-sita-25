'use client'

import { motion } from 'framer-motion'
import { Edit2, Send, Heart, Image, FileText, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import NextImage from 'next/image'

interface ReviewSectionProps {
  message: string
  mediaFile: File | null
  mediaPreview: string | null
  hint: string
  isSubmitting: boolean
  onEdit: () => void
  onSubmit: () => void
}

export function ReviewSection({
  message,
  mediaFile,
  mediaPreview,
  hint,
  isSubmitting,
  onEdit,
  onSubmit
}: ReviewSectionProps) {
  return (
    <motion.div
      key="review-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white/90 backdrop-blur-sm">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <h2 className="font-heading text-3xl text-romantic-primary mb-4">
              Review Your Mission 📋
            </h2>
            <p className="text-romantic-dark font-body text-lg">
              Take a final look at your submissions before sending to Sita!
            </p>
          </div>
          
          <div className="space-y-6">
            {/* Message Review */}
            <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
              <div className="flex items-center mb-3">
                <FileText className="text-romantic-primary mr-2" size={20} />
                <h3 className="font-semibold text-romantic-dark">Your Message</h3>
              </div>
              <div className="bg-white rounded p-3 border">
                <p className="text-romantic-soft text-sm leading-relaxed">
                  {message || <span className="text-romantic-muted italic">No message written yet</span>}
                </p>
              </div>
            </div>

            {/* Media Review */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center mb-3">
                <Image className="text-blue-600 mr-2" size={20} aria-label="Memory icon" />
                <h3 className="font-semibold text-romantic-dark">Your Memory</h3>
              </div>
              <div className="bg-white rounded p-3 border">
                {mediaPreview ? (
                  <div className="space-y-2">
                    {mediaFile?.type.startsWith('video/') ? (
                      <video
                        src={mediaPreview}
                        controls
                        className="max-w-full h-32 mx-auto rounded"
                      />
                    ) : (
                      <NextImage
                        src={mediaPreview}
                        alt="Memory preview"
                        width={200}
                        height={128}
                        className="max-w-full h-32 object-cover mx-auto rounded"
                      />
                    )}
                    <p className="text-sm text-romantic-muted text-center">
                      {mediaFile?.name}
                    </p>
                  </div>
                ) : (
                  <p className="text-romantic-muted italic text-sm text-center">
                    No media uploaded
                  </p>
                )}
              </div>
            </div>

            {/* Hint Review */}
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
              <div className="flex items-center mb-3">
                <Lightbulb className="text-yellow-600 mr-2" size={20} />
                <h3 className="font-semibold text-romantic-dark">Your Hint</h3>
              </div>
              <div className="bg-white rounded p-3 border">
                <p className="text-romantic-soft text-sm leading-relaxed">
                  {hint || <span className="text-romantic-muted italic">No hint written yet</span>}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex flex-col justify-center gap-4 mt-8">
        <Button
          onClick={onEdit}
          variant="outline"
          size="lg"
          className="bg-white/95 backdrop-blur-sm border-2 border-gray-300 text-gray-800 font-semibold hover:bg-gray-50 hover:border-gray-400 px-6 py-3"
        >
          <Edit2 className="mr-2" size={20} />
          Edit
        </Button>
        
        <Button
          onClick={onSubmit}
          disabled={isSubmitting || !message.trim() || !hint.trim()}
          size="lg"
          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold px-8 py-3 text-lg border-0 shadow-lg hover:shadow-xl transition-all duration-300"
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
          {isSubmitting ? 'Submitting...' : 'Submit Final Mission ✅'}
        </Button>
      </div>
    </motion.div>
  )
}
