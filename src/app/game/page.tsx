'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Heart, Sparkles, Lock, Unlock } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { TreasureBox } from '@/components/TreasureBox'
import { ConfettiAnimation } from '@/components/ConfettiAnimation'
import { Mission } from '@/lib/types'

export default function GamePage() {
  const [missions, setMissions] = useState<Mission[]>([])
  const [unlockedMissions, setUnlockedMissions] = useState<string[]>([])
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showConfetti, setShowConfetti] = useState(false)

  const friendNames = [
    { slug: 'angel', name: 'Angel' },
    { slug: 'felis', name: 'Felis' },
    { slug: 'alda', name: 'Alda' },
    { slug: 'nanda', name: 'Nanda' },
    { slug: 'valen', name: 'Valen' },
    { slug: 'velen', name: 'Velen' },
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

  const handleTreasureClick = (friendSlug: string, friendName: string) => {
    // Find mission by slug or create a placeholder
    let mission = missions.find(m => m.slug === friendSlug)
    
    if (!mission) {
      mission = {
        id: friendSlug,
        slug: friendSlug as any,
        friend_name: friendName,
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
      <div className="min-h-screen bg-romantic-gradient flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Heart className="text-primary" size={48} />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-romantic-gradient-enhanced relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 100),
              y: typeof window !== 'undefined' ? window.innerHeight : 100,
              opacity: 0.2,
            }}
            animate={{
              y: -100,
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 4 + 6,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            <Heart 
              className="text-pink-300 fill-current" 
              size={Math.random() * 15 + 10} 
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
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <Link href="/">
            <Button variant="outline" className="glass-effect-strong hover:glow-effect-soft transition-all duration-300">
              <ArrowLeft className="mr-2" size={20} />
              Back Home
            </Button>
          </Link>
          
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-6xl text-gray-800 mb-2"
                style={{
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(214, 51, 132, 0.5)'
                }}>
              Treasure Map
            </h1>
            <p className="font-body text-gray-700 mt-2 font-medium">
              {unlockedMissions.length} of {friendNames.length} treasures unlocked
            </p>
          </div>
          
          <Link href="/results">
            <Button variant="outline" className="glass-effect-strong hover:glow-effect-soft transition-all duration-300">
              View Results
            </Button>
          </Link>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-effect-strong rounded-3xl p-6 mb-8 max-w-2xl mx-auto text-center glow-effect-soft border border-white/30"
        >
          <Sparkles className="text-amber-500 mx-auto mb-3" size={32} />
          <h2 className="font-body font-semibold text-xl mb-2 text-gray-800">How to Play</h2>
          <p className="font-body text-gray-700">
            Click on each treasure box to reveal the heartfelt messages and surprises 
            your friends have left for you. Can you guess which friend left which treasure?
          </p>
        </motion.div>

        {/* Treasure Grid */}
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {friendNames.map((friend, index) => (
              <motion.div
                key={friend.slug}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className="flex flex-col items-center"
              >
                <TreasureBox
                  isUnlocked={unlockedMissions.includes(friend.slug)}
                  friendName={friend.name}
                  onClick={() => handleTreasureClick(friend.slug, friend.name)}
                  className="mb-4"
                />
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {unlockedMissions.includes(friend.slug) ? (
                      <Unlock className="text-green-500" size={16} />
                    ) : (
                      <Lock className="text-gray-400" size={16} />
                    )}
                    <h3 className="font-body font-semibold text-gray-800">
                      Treasure {index + 1}
                    </h3>
                  </div>
                  {unlockedMissions.includes(friend.slug) && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="font-body text-sm text-primary font-medium"
                    >
                      From: {friend.name}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-md mx-auto mt-12"
        >
          <div className="glass-effect-strong rounded-3xl p-4 glow-effect-soft border border-white/30">
            <div className="flex items-center justify-between mb-2">
              <span className="font-body text-sm text-gray-700 font-medium">Progress</span>
              <span className="font-body text-sm font-bold text-primary">
                {Math.round((unlockedMissions.length / friendNames.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-white/30 rounded-full h-4 overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-primary to-pink-400 h-4 rounded-full relative overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedMissions.length / friendNames.length) * 100}%` }}
                transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Message Modal */}
      <AnimatePresence>
        {selectedMission && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-20 h-20 bg-gradient-to-r from-primary to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Heart className="text-white fill-current" size={32} />
                </motion.div>
                
                <h3 className="font-heading text-3xl text-primary mb-2">
                  From {selectedMission.friend_name}
                </h3>
                
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <p className="font-body text-gray-700 leading-relaxed">
                    {selectedMission.message || "This friend hasn't left a message yet, but they're thinking of you! 💕"}
                  </p>
                </div>

                {selectedMission.media_url && (
                  <div className="mb-6">
                    <img
                      src={selectedMission.media_url}
                      alt={`Gift from ${selectedMission.friend_name}`}
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  </div>
                )}

                <Button
                  onClick={closeModal}
                  className="bg-primary hover:bg-primary/90 text-white font-body font-semibold px-8 py-3 rounded-full"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
