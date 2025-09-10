'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Mission } from '@/lib/types'
import { QuizResultsDisplay } from './QuizResultsDisplay'

interface MessageModalProps {
  selectedMission: Mission | null;
  showQuizResults: boolean;
  quizData: any;
  onClose: () => void;
  onShowQuizResults: () => void;
  onBackToMessage: () => void;
}

// Helper function to determine if URL is a video
const isVideoUrl = (url: string): boolean => {
  return /\.(mp4|webm|ogg|mov|avi|mkv|flv|wmv|m4v)$/i.test(url) || 
         url.includes('video') || 
         url.includes('.mp4') ||
         url.includes('youtube.com') ||
         url.includes('vimeo.com');
}

export const MessageModal = ({ 
  selectedMission, 
  showQuizResults, 
  quizData, 
  onClose, 
  onShowQuizResults, 
  onBackToMessage 
}: MessageModalProps) => {
  if (!selectedMission) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-gray-300"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="w-16 h-16 bg-gradient-to-r from-primary to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Heart className="text-white fill-current" size={24} />
            </motion.div>

            <motion.h3
              className="font-heading text-2xl text-black mb-4 font-bold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              From {selectedMission.friend_name}
            </motion.h3>

            <motion.div
              className="bg-gray-50 border-2 border-gray-400 rounded-xl p-6 mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className="font-body text-black leading-relaxed font-semibold text-base">
                {selectedMission.message ||
                  "This friend hasn't left a message yet, but they're thinking of you! 💕"}
              </p>
            </motion.div>

            {selectedMission.media_url && (
              <motion.div
                className="mb-6 rounded-xl overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                {/* Render video or image based on media type */}
                {isVideoUrl(selectedMission.media_url) ? (
                  <video
                    src={selectedMission.media_url}
                    className="w-full h-40 object-cover rounded-xl"
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    poster="" // You could add a poster image here if needed
                  >
                    <p className="text-gray-500 text-sm">Your browser does not support video playback.</p>
                  </video>
                ) : (
                  <img
                    src={selectedMission.media_url}
                    alt={`Gift from ${selectedMission.friend_name}`}
                    className="w-full h-40 object-cover rounded-xl"
                    onError={(e) => {
                      // Fallback for broken images
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                )}
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-3"
            >
              {!showQuizResults ? (
                <>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={onShowQuizResults}
                      variant="default"
                    >
                      📝 See What {selectedMission.friend_name} Answered About You
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={onClose}
                      variant="outline"
                      className="w-full"
                    >
                      Close
                    </Button>
                  </motion.div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <QuizResultsDisplay 
                    friendName={selectedMission.friend_name}
                    quizData={quizData}
                  />
                  <div className="flex gap-3">
                    <Button
                      onClick={onBackToMessage}
                      variant="outline"
                      className="flex-1 bg-white border-2 border-gray-600 text-black hover:bg-gray-100 font-bold"
                    >
                      ← Back to Message
                    </Button>
                    <Button
                      onClick={onClose}
                      className="flex-1 font-bold"
                    >
                      Close
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
