'use client'

import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, Sparkles, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageTransition, PageContent } from "@/components/PageTransition"

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-romantic-gradient-enhanced relative overflow-hidden">
        {/* Subtle Floating Elements Background */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute opacity-20"
              initial={{
                x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1200,
                y: typeof window !== 'undefined' ? window.innerHeight + 100 : 900,
                scale: 0.8,
              }}
              animate={{
                y: -150,
                x: `+=${Math.sin(i) * 50}`,
                scale: [0.8, 1, 0.8],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 12 + Math.random() * 8,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <Heart 
                className="text-pink-300 fill-current filter blur-[0.5px]" 
                size={16 + Math.random() * 8} 
              />
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 text-center">
          <PageContent className="max-w-4xl mx-auto">
            {/* Elegant backdrop */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute inset-0 bg-white/5 backdrop-blur-[2px] rounded-[2rem] border border-white/10"
            />
            
            <div className="relative">
              {/* Title with elegant reveal */}
              <motion.h1
                className="font-heading text-6xl md:text-8xl lg:text-9xl text-gray-800 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1, 
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 0.3
                }}
                style={{
                  textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                }}
              >
                Happy Birthday
              </motion.h1>
              
              <motion.h2
                className="font-heading text-4xl md:text-6xl lg:text-7xl text-gray-700 mb-8"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.8, 
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 0.6
                }}
                style={{
                  textShadow: '0.5px 0.5px 1px rgba(0,0,0,0.1)'
                }}
              >
                Sita Cahyani Arasy
              </motion.h2>

              {/* Elegant age badge */}
              <motion.div
                className="inline-flex items-center gap-3 glass-effect-strong rounded-full px-8 py-4 mb-10 border border-white/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 0.9
                }}
              >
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
                  <Sparkles className="text-amber-500" size={24} />
                </motion.div>
                <span className="font-body font-medium text-2xl md:text-3xl text-gray-800">
                  25 Years Old
                </span>
                <motion.div
                  animate={{ 
                    rotate: [0, -2, 2, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    ease: [0.25, 0.1, 0.25, 1],
                    delay: 2
                  }}
                >
                  <Sparkles className="text-amber-500" size={24} />
                </motion.div>
              </motion.div>

              {/* Refined welcome message */}
              <motion.div
                className="glass-effect-strong rounded-3xl p-8 md:p-10 mb-12 max-w-2xl mx-auto border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.8, 
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 1.2
                }}
              >
                <motion.p 
                  className="font-body text-lg md:text-xl text-gray-800 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6, duration: 0.8 }}
                >
                  <span className="text-2xl mr-2">🎁</span>
                  Your friends have prepared something special for you.
                  <br className="hidden md:block" />
                  <br />
                  Embark on a treasure adventure where six of your closest friends 
                  have hidden heartfelt messages and surprises. Complete the 
                  treasure hunt to unlock their love and birthday wishes.
                </motion.p>
              </motion.div>

              {/* Sophisticated CTA button */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 1.8
                }}
              >
                <Link href="/game">
                  <motion.div
                    whileHover={{ 
                      scale: 1.02,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      transition: { duration: 0.1 }
                    }}
                  >
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white font-body font-medium px-10 py-5 text-xl rounded-full transition-all duration-300 border border-white/20 shadow-lg hover:shadow-xl"
                    >
                      <motion.div
                        animate={{ 
                          rotate: [0, 1, -1, 0],
                          scale: [1, 1.02, 1]
                        }}
                        transition={{ 
                          duration: 3, 
                          repeat: Infinity,
                          ease: [0.25, 0.1, 0.25, 1]
                        }}
                      >
                        <Gift className="mr-3" size={24} />
                      </motion.div>
                      Start Your Adventure
                      <motion.div
                        animate={{ 
                          rotate: [0, -1, 1, 0],
                          scale: [1, 1.02, 1]
                        }}
                        transition={{ 
                          duration: 3, 
                          repeat: Infinity,
                          ease: [0.25, 0.1, 0.25, 1],
                          delay: 1.5
                        }}
                      >
                        <Sparkles className="ml-3" size={24} />
                      </motion.div>
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </PageContent>
        </div>

        {/* Elegant footer */}
        <motion.footer
          className="absolute bottom-6 left-0 right-0 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <motion.div
            className="glass-effect rounded-full px-6 py-3 mx-auto inline-block border border-white/10"
            whileHover={{ 
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
          >
            <p className="font-body text-sm text-gray-700 font-medium">
              Made with{" "}
              <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
                className="inline-block"
              >
                ❤️
              </motion.span>{" "}
              by Fatan for Sita&apos;s 25th Birthday
            </p>
          </motion.div>
        </motion.footer>
      </div>
    </PageTransition>
  )
}
