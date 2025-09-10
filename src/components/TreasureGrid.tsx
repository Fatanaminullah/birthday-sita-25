'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Unlock } from 'lucide-react'
import { ElegantTreasureBox } from '@/components/ElegantTreasureBox'
import { SkeletonTreasure } from '@/components/ui/elegant-loading'
import { Mission } from '@/lib/types'

interface Friend {
  slug: string;
  name: string;
}

interface GuessProgress {
  friend_slug: string;
  revealed_first_letter: boolean;
  revealed_last_letter: boolean;
  hint_revealed: boolean;
  is_unlocked: boolean;
  guessed_correctly: boolean;
  points_earned: number;
  attempt_count: number;
}

interface TreasureGridProps {
  friendNames: Friend[];
  missions: Mission[];
  guessProgress: GuessProgress[];
  isLoading: boolean;
  onTreasureClick: (friendSlug: string) => void;
}

export const TreasureGrid = ({ 
  friendNames, 
  missions, 
  guessProgress, 
  isLoading, 
  onTreasureClick 
}: TreasureGridProps) => {
  const isUnlocked = (friendSlug: string) => {
    return guessProgress.some(
      (p) => p.friend_slug === friendSlug && p.is_unlocked
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        {friendNames.map((friend, index) => (
          <motion.div
            key={friend.slug}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.1 * index + 0.5,
              duration: 0.5,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="flex flex-col items-center"
          >
            {isLoading ? (
              <SkeletonTreasure />
            ) : (
              <ElegantTreasureBox
                friendSlug={friend.slug}
                friendName={friend.name}
                hint=""
                isUnlocked={isUnlocked(friend.slug)}
                message={
                  missions.find((m) => m.slug === friend.slug)?.message
                }
                mediaUrl={
                  missions.find((m) => m.slug === friend.slug)?.media_url
                }
                onUnlock={() => onTreasureClick(friend.slug)}
              />
            )}

            <motion.div
              className="text-center mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 * index + 0.8 }}
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <motion.div
                  animate={
                    isUnlocked(friend.slug)
                      ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, -10, 0],
                        }
                      : {}
                  }
                  transition={{ duration: 0.6 }}
                >
                  {isUnlocked(friend.slug) ? (
                    <Unlock className="text-green-500" size={16} />
                  ) : (
                    <Lock className="text-gray-400" size={16} />
                  )}
                </motion.div>
                <h3 className="font-body font-semibold text-gray-800">
                  Treasure {index + 1}
                </h3>
              </div>

              <AnimatePresence>
                {isUnlocked(friend.slug) && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="font-body text-sm text-primary font-medium"
                  >
                    From: {friend.name}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
