'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Heart, Sparkles, Lock, Unlock } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ElegantTreasureBox } from '@/components/ElegantTreasureBox'
import { ConfettiAnimation } from '@/components/ConfettiAnimation'
import { PageTransition, PageContent } from '@/components/PageTransition'
import { ElegantLoading, SkeletonTreasure } from '@/components/ui/elegant-loading'
import { ElegantCard } from '@/components/ui/elegant-interactions'
import { Mission } from '@/lib/types'

export default function GamePage() {
  const [missions, setMissions] = useState<Mission[]>([])
  const [unlockedMissions, setUnlockedMissions] = useState<string[]>([])
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showConfetti, setShowConfetti] = useState(false)

  const friendNames = [
    { slug: 'angel', name: 'Angel', hint: 'A friend with angelic kindness and a heart of gold.' },
    { slug: 'felis', name: 'Felis', hint: 'Graceful and mysterious, like a cat with secrets to share.' },
    { slug: 'alda', name: 'Alda', hint: 'Strong and reliable, always there when you need them.' },
    { slug: 'nanda', name: 'Nanda', hint: 'Cheerful and bright, bringing sunshine wherever they go.' },
    { slug: 'valen', name: 'Valen', hint: 'Creative and passionate, with an artistic soul.' },
    { slug: 'velen', name: 'Velen', hint: 'Wise and thoughtful, a keeper of cherished memories.' },
  ]

  useEffect(() => {
    fetchMissions()
    // Load unlocked missions from localStorage
    const saved = localStorage.getItem('unlockedMissions')
    if (saved) {
      setUnlockedMissions(JSON.parse(saved))
    }
  }, [])

  const fetchMissions = async () => {
    try {
      const response = await fetch('/api/missions')
      if (response.ok) {
        const data = await response.json()
        setMissions(data.data || [])
      }
    } catch (error) {
      console.error('Error fetching missions:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleTreasureUnlock = (friendSlug: string) => {
    // Find mission by slug or create a placeholder
    let mission = missions.find(m => m.slug === friendSlug)
    
    if (!mission) {
      const friend = friendNames.find(f => f.slug === friendSlug)
      mission = {
        id: friendSlug,
        slug: friendSlug as any,
        friend_name: friend?.name || 'Unknown Friend',
        message: 'This friend hasn\'t left a message yet, but they\'re thinking of you! 💕',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    }

    setSelectedMission(mission)
    
    // Mark as unlocked
    if (!unlockedMissions.includes(friendSlug)) {
      const newUnlocked = [...unlockedMissions, friendSlug]
      setUnlockedMissions(newUnlocked)
      localStorage.setItem('unlockedMissions', JSON.stringify(newUnlocked))
      
      // Show confetti for first unlock
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }

  const closeModal = () => {
    setSelectedMission(null)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-romantic-gradient-enhanced flex items-center justify-center">
        <ElegantLoading 
          size="lg" 
          variant="gift" 
          message="Loading your treasure map..." 
        />
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-romantic-gradient-enhanced relative overflow-hidden">
        {/* Subtle floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute opacity-20"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 100),
                y: typeof window !== 'undefined' ? window.innerHeight + 50 : 100,
                scale: 0.8,
              }}
              animate={{
                y: -100,
                x: `+=${Math.sin(i) * 30}`,
                scale: [0.8, 1, 0.8],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <Heart 
                className="text-pink-300 fill-current filter blur-[0.5px]" 
                size={12 + Math.random() * 6} 
              />
            </motion.div>
          ))}
        </div>

        {/* Confetti Animation */}
        <AnimatePresence>
          {showConfetti && <ConfettiAnimation isActive={showConfetti} />}
        </AnimatePresence>

        <div className="relative z-10 p-6">
          {/* Header */}
          <PageContent>
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex items-center justify-between mb-8"
            >
              <Link href="/">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button variant="outline" className="glass-effect-strong hover:shadow-lg transition-all duration-300">
                    <ArrowLeft className="mr-2" size={20} />
                    Back Home
                  </Button>
                </motion.div>
              </Link>
              
              <div className="text-center">
                <h1 className="font-heading text-4xl md:text-6xl text-gray-800 mb-2"
                    style={{
                      textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                    }}>
                  Treasure Map
                </h1>
                <motion.p 
                  className="font-body text-gray-700 mt-2 font-medium"
                  animate={{
                    color: unlockedMissions.length === friendNames.length ? '#15803d' : '#374151'
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {unlockedMissions.length} of {friendNames.length} treasures unlocked
                </motion.p>
              </div>
              
              <Link href="/results">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button variant="outline" className="glass-effect-strong hover:shadow-lg transition-all duration-300">
                    View Results
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </PageContent>

          {/* Instructions */}
          <PageContent>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <ElegantCard className="p-6 mb-8 max-w-2xl mx-auto text-center">
                <motion.div
                  animate={{ 
                    rotate: [0, 2, -2, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                >
                  <Sparkles className="text-amber-500 mx-auto mb-3" size={28} />
                </motion.div>
                <h2 className="font-body font-semibold text-xl mb-3 text-gray-800">How to Play</h2>
                <p className="font-body text-gray-700 leading-relaxed mb-4">
                  Click on each treasure box to reveal the heartfelt messages and surprises 
                  your friends have left for you. Can you guess which friend left which treasure?
                </p>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <Link href="/guess-the-friend">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        variant="outline" 
                        className="bg-gradient-to-r from-purple-100 to-pink-100 border-purple-300 text-purple-700 hover:from-purple-200 hover:to-pink-200 font-medium"
                      >
                        🕵️‍♀️ Try Guess-the-Friend Challenge!
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </ElegantCard>
            </motion.div>
          </PageContent>

          {/* Treasure Grid */}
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
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                  className="flex flex-col items-center"
                >
                  {isLoading ? (
                    <SkeletonTreasure />
                  ) : (
                    <ElegantTreasureBox
                      friendSlug={friend.slug}
                      friendName={friend.name}
                      hint={friend.hint}
                      isUnlocked={unlockedMissions.includes(friend.slug)}
                      message={missions.find(m => m.slug === friend.slug)?.message}
                      mediaUrl={missions.find(m => m.slug === friend.slug)?.media_url}
                      onUnlock={() => handleTreasureUnlock(friend.slug)}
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
                        animate={unlockedMissions.includes(friend.slug) ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, -10, 0]
                        } : {}}
                        transition={{ duration: 0.6 }}
                      >
                        {unlockedMissions.includes(friend.slug) ? (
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
                      {unlockedMissions.includes(friend.slug) && (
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

          {/* Elegant Progress Bar */}
          <PageContent>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="max-w-md mx-auto mt-12"
            >
              <ElegantCard className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-body text-sm text-gray-700 font-medium">Adventure Progress</span>
                  <motion.span 
                    className="font-body text-sm font-bold text-primary"
                    animate={{
                      scale: unlockedMissions.length === friendNames.length ? [1, 1.2, 1] : 1
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {Math.round((unlockedMissions.length / friendNames.length) * 100)}%
                  </motion.span>
                </div>
                <div className="w-full bg-white/40 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-primary to-pink-400 h-3 rounded-full relative overflow-hidden"
                    initial={{ width: 0 }}
                    animate={{ width: `${(unlockedMissions.length / friendNames.length) * 100}%` }}
                    transition={{ duration: 1, delay: 1, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/30"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                </div>
              </ElegantCard>
            </motion.div>
          </PageContent>
        </div>

        {/* Elegant Message Modal */}
        <AnimatePresence>
          {selectedMission && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={closeModal}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full shadow-2xl border border-white/20"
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
                    className="font-heading text-2xl text-primary mb-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    From {selectedMission.friend_name}
                  </motion.h3>
                  
                  <motion.div 
                    className="bg-gray-50/80 rounded-xl p-6 mb-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className="font-body text-gray-700 leading-relaxed">
                      {selectedMission.message || "This friend hasn't left a message yet, but they're thinking of you! 💕"}
                    </p>
                  </motion.div>

                  {selectedMission.media_url && (
                    <motion.div 
                      className="mb-6 rounded-xl overflow-hidden"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <img
                        src={selectedMission.media_url}
                        alt={`Gift from ${selectedMission.friend_name}`}
                        className="w-full h-40 object-cover"
                      />
                    </motion.div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        onClick={closeModal}
                        className="bg-primary hover:bg-primary/90 text-white font-body font-medium px-8 py-3 rounded-full transition-all duration-300"
                      >
                        Close
                      </Button>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
