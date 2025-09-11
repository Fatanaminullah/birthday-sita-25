'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface GameCompletionModalProps {
  isOpen: boolean;
  totalTreasures: number;
  totalScore: number;
  onClose: () => void;
}

export const GameCompletionModal = ({ 
  isOpen, 
  totalTreasures, 
  totalScore, 
  onClose 
}: GameCompletionModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full shadow-2xl border border-white/20 text-center"
          >
            <motion.div
              animate={{
                rotate: [0, 2, -2, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="mb-6"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="text-white" size={32} />
              </div>
            </motion.div>

            <h2 className="font-heading text-3xl text-gray-800 mb-4">
              🎉 Amazing, Sita! 🎉
            </h2>

            <p className="text-gray-700 mb-4">
              You&apos;ve unlocked all {totalTreasures} treasures with a total score of{" "}
              <strong className="text-primary">{totalScore}</strong> points!
            </p>

            <p className="text-gray-600 mb-6">
              Your friends love you so much, Bebe! Happy 25th Birthday! 💖
            </p>

            <Button
              onClick={onClose}
              className="bg-primary hover:bg-primary/90 text-white font-medium px-8 py-3 rounded-full"
            >
              Continue Celebrating!
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
