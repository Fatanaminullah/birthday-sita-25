'use client';

import { Mission } from '@/lib/types';
import { AnimatePresence, motion } from 'framer-motion';
import { Lightbulb, Send, User, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';

interface HintGuessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitGuess: (guess: string) => void;
  onUseLetterReveal: () => void;
  missionData: Mission | null;
  isLoading: boolean;
  friendSlug: string;
  wrongGuessAttempt?: string | null;
  onTryAgain?: () => void;
}

export function HintGuessModal({
  isOpen,
  onClose,
  onSubmitGuess,
  onUseLetterReveal,
  missionData,
  isLoading,
  friendSlug,
  wrongGuessAttempt,
  onTryAgain
}: HintGuessModalProps) {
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
            <Card className="w-full max-w-2xl bg-white/95 backdrop-blur-md border-2 border-amber-200 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Lightbulb className="w-6 h-6 text-amber-600" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-amber-800">
                      Mystery Friend Clue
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
                  {/* Hint Display */}
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <User className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium text-amber-800 mb-2">
                          📖 Here&apos;s what this friend wants you to know:
                        </h4>
                        {isLoading ? (
                          <div className="space-y-2">
                            <div className="h-4 bg-amber-200 rounded animate-pulse" />
                            <div className="h-4 bg-amber-200 rounded animate-pulse w-3/4" />
                            <div className="h-4 bg-amber-200 rounded animate-pulse w-1/2" />
                          </div>
                        ) : missionData && missionData.hint ? (
                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-amber-700 text-sm leading-relaxed italic"
                          >
                            &quot;{missionData.hint}&quot;
                          </motion.p>
                        ) : (
                          <p className="text-red-600 text-sm">
                            This friend hasn&apos;t submitted their hint yet. Please try again later.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Wrong Guess Feedback */}
                  {wrongGuessAttempt && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-50 border-2 border-red-200 rounded-lg p-4"
                    >
                      <div className="flex items-start space-x-3">
                        <X className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-red-800 mb-2">
                            ❌ Not quite right!
                          </h4>
                          <p className="text-red-700 text-sm mb-3">
                            Your guess &quot;<strong>{wrongGuessAttempt}</strong>&quot; wasn&apos;t correct. But don&apos;t worry - you can try again or get more clues!
                          </p>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <Button
                              onClick={() => {
                                setGuess('');
                                onTryAgain?.();
                              }}
                              size="sm"
                              className="bg-amber-600 hover:bg-amber-700 text-white"
                            >
                              🔄 Try Another Guess
                            </Button>
                            <Button
                              onClick={onUseLetterReveal}
                              variant="outline"
                              size="sm"
                              className="border-blue-300 text-blue-700 hover:bg-blue-50"
                            >
                              🔤 Get Letter Clues Instead
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Guess Form */}
                  {!wrongGuessAttempt && (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          🎯 Who do you think this friend is?
                        </label>
                        <Input
                          value={guess}
                          onChange={(e) => setGuess(e.target.value)}
                          placeholder="Type the friend&apos;s name..."
                          className="w-full bg-white border-2 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-amber-500 focus:ring-amber-500"
                          disabled={isSubmitting || isLoading}
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                          type="submit"
                          disabled={!guess.trim() || isSubmitting || isLoading}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                        >
                          {isSubmitting ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                            />
                          ) : (
                            <Send className="w-4 h-4 mr-2" />
                          )}
                          Submit Guess
                        </Button>

                        <Button
                          type="button"
                          onClick={onUseLetterReveal}
                          variant="outline"
                          disabled={isSubmitting || isLoading}
                          className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50"
                        >
                          <Lightbulb className="w-4 h-4 mr-2" />
                          Need More Clues?
                        </Button>
                      </div>
                    </form>
                  )}

                  {/* Helper Text */}
                  <div className="text-center pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500">
                      💡 Still stumped? Use &quot;Need More Clues?&quot; to reveal letters step by step!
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
