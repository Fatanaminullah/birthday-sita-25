'use client'

import { motion } from 'framer-motion'
import { Lightbulb, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

interface HintSectionProps {
  hint: string
  onHintChange: (hint: string) => void
  onContinue: () => void
  canContinue: boolean
}

export function HintSection({
  hint,
  onHintChange,
  onContinue,
  canContinue
}: HintSectionProps) {
  return (
    <motion.div
      key="hint-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white/90 backdrop-blur-sm">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mb-4"
            >
              <Lightbulb className="text-yellow-500 mx-auto" size={48} />
            </motion.div>
            <h2 className="font-heading text-3xl text-romantic-primary mb-4">
              Mission 2C: Write a Hint 👀
            </h2>
            <p className="text-romantic-dark font-body text-lg">
              Now, give Sita a little hint about who you are. Make it fun, mysterious, or sweet — but don&apos;t write your name!
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
              <p className="font-semibold text-romantic-primary mb-2">💡 Example hints:</p>
              <ul className="text-romantic-dark space-y-1 text-sm">
                <li>• &quot;We once got lost together on a trip and laughed all night.&quot;</li>
                <li>• &quot;I&apos;m the one who always steals your fries 🍟.&quot;</li>
                <li>• &quot;Remember that time we stayed up until 3am talking about everything?&quot;</li>
              </ul>
            </div>
            
            <div>
              <label className="font-body font-semibold text-romantic-dark mb-3 block">
                Your mysterious hint:
              </label>
              <Textarea
                value={hint}
                onChange={(e) => onHintChange(e.target.value)}
                placeholder="I'm the one who..."
                className="min-h-[100px] resize-none text-romantic-soft placeholder:text-romantic-muted/60"
                maxLength={150}
              />
              <p className="text-sm text-romantic-muted mt-2">
                {hint.length}/150 characters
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
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold px-8 py-4 text-lg border-0 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <ArrowRight className="mr-2" size={24} />
          Continue to Review
        </Button>
      </div>
    </motion.div>
  )
}
