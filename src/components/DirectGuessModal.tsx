'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Zap, Target } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';

interface DirectGuessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitGuess: (guess: string) => void;
  friendSlug: string;
}

export function DirectGuessModal({
  isOpen,
  onClose,
  onSubmitGuess,
  friendSlug
}: DirectGuessModalProps) {
  const [guess, setGuess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guess.trim()) return;
    
    setIsSubmitting(true);
    await onSubmitGuess(guess.trim());
    setIsSubmitting(false);
    setGuess('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <Card className="w-full max-w-md bg-white/95 backdrop-blur-md border-2 border-orange-200 shadow-2xl">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 10, -10, 0] 
                      }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Zap className="w-6 h-6 text-orange-600" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-orange-800">
                      Quick Shot Challenge
                    </h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Content */}
                <div className="space-y-6">
                  {/* Challenge Description */}
                  <div className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-lg p-4">
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="inline-block mb-3"
                      >
                        <Target className="w-8 h-8 text-orange-600" />
                      </motion.div>
                      <h4 className="font-semibold text-orange-800 mb-2">
                        🎯 High Stakes, High Rewards!
                      </h4>
                      <p className="text-orange-700 text-sm">
                        You&apos;ve chosen the bold path! One shot, no hints, pure intuition. 
                        Can you guess which friend this mystery treasure belongs to?
                      </p>
                    </div>
                  </div>

                  {/* Guess Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ⚡ Take your shot! Who is this friend?
                      </label>
                      <Input
                        value={guess}
                        onChange={(e) => setGuess(e.target.value)}
                        placeholder="                        Enter the friend&apos;s name..."
                        className="w-full text-center text-lg font-medium"
                        disabled={isSubmitting}
                        autoFocus
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={!guess.trim() || isSubmitting}
                      className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-medium py-3"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                          />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          🔥 Submit Bold Guess!
                        </>
                      )}
                    </Button>
                  </form>

                  {/* Encouragement */}
                  <div className="text-center space-y-2">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <p className="text-sm text-orange-600 font-medium">
                        ✨ Trust your instincts! ✨
                      </p>
                    </motion.div>
                    <p className="text-xs text-gray-500">
                      💪 Bold moves get bonus points for courage!
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
