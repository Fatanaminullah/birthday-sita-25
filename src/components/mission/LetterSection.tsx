'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

interface LetterSectionProps {
  message: string
  onMessageChange: (message: string) => void
  onContinue: () => void
  canContinue: boolean
}

export function LetterSection({
  message,
  onMessageChange,
  onContinue,
  canContinue
}: LetterSectionProps) {
  return (
    <motion.div
      key="letter-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white/90 backdrop-blur-sm">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <h2 className="font-heading text-3xl text-romantic-primary mb-4">
              Mission 2A: Your Message for Sita 💕
            </h2>
            <p className="text-romantic-dark font-body text-lg">
              Write your heartfelt birthday message for Sita's special day!
            </p>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="font-body font-semibold text-romantic-dark mb-3 block">
                Write your special birthday message:
              </label>
              <Textarea
                value={message}
                onChange={(e) => onMessageChange(e.target.value)}
                placeholder="Dear Sita, on your 25th birthday..."
                className="min-h-[120px] resize-none text-romantic-soft placeholder:text-romantic-muted/60"
                maxLength={500}
              />
              <p className="text-sm text-romantic-muted mt-2">
                {message.length}/500 characters
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-center mt-8">
        <Button
          onClick={onContinue}
          disabled={!canContinue}
          size="lg"
          className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-bold px-8 py-4 text-lg border-0 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <ArrowRight className="mr-2" size={24} />
          Continue to Media
        </Button>
      </div>
    </motion.div>
  )
}
