"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui";
import { Button } from "@/components/ui";
import { Heart, Sparkles } from "lucide-react";

interface QuizCompletionModalProps {
  isOpen: boolean;
  onContinue: () => void;
  friendName: string;
}

export function QuizCompletionModal({
  isOpen,
  onContinue,
  friendName,
}: QuizCompletionModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="w-full max-w-md mx-auto"
        >
          <Card className="bg-white/95 backdrop-blur-sm border-2 border-pink-200 shadow-2xl">
            <CardContent className="p-8 text-center">
              {/* Animated icon */}
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mb-6 flex justify-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                  <Sparkles className="text-white" size={32} />
                </div>
              </motion.div>

              {/* Title */}
              <h2 className="font-heading text-2xl text-gray-800 mb-4">
                Great Job, {friendName}!
              </h2>

              {/* Message */}
              <div className="space-y-4 text-gray-700 font-body">
                <p className="text-lg font-medium">
                  Your quiz answers have been saved! 🎉
                </p>
                
                <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
                  <p className="text-sm text-pink-800 font-medium mb-2">
                    💕 A little secret...
                  </p>
                  <p className="text-pink-700">
                    Your answers don&apos;t really matter 😉 Sita will always love you anyway! 
                    She&apos;ll be so happy to know you joined this surprise!
                  </p>
                </div>

                <p className="text-base">
                  Now, let&apos;s move on to the most important part - your heartfelt message for her! 💌
                </p>
              </div>

              {/* Continue button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8"
              >
                <Button
                  onClick={onContinue}
                  size="lg"
                  className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-bold px-8 py-4 text-lg border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Heart className="mr-2" size={20} />
                  Continue to Part 2
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
