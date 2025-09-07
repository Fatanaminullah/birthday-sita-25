'use client'

import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, Sparkles, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-romantic-gradient relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1200,
              y: typeof window !== 'undefined' ? window.innerHeight : 800,
              opacity: 0.3,
            }}
            animate={{
              y: -100,
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Heart 
              className="text-pink-400 fill-current" 
              size={Math.random() * 20 + 15} 
            />
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          {/* Title */}
          <motion.h1
            className="font-heading text-6xl md:text-8xl lg:text-9xl text-primary mb-6"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            Happy Birthday
          </motion.h1>
          
          <motion.h2
            className="font-heading text-4xl md:text-6xl lg:text-7xl text-primary/80 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Sita Cahyani Arasy
          </motion.h2>

          {/* Age Badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 mb-8 shadow-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, duration: 0.5, type: "spring" }}
          >
            <Sparkles className="text-yellow-500" size={24} />
            <span className="font-body font-semibold text-2xl text-gray-800">25 Years Old</span>
            <Sparkles className="text-yellow-500" size={24} />
          </motion.div>

          {/* Welcome Message */}
          <motion.div
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 mb-10 shadow-xl max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <p className="font-body text-lg md:text-xl text-gray-700 leading-relaxed">
              Your friends have prepared something special for you! 🎁
              <br />
              <br />
              Embark on a romantic treasure adventure where six of your closest friends 
              have hidden heartfelt messages and surprises just for you. Complete the 
              treasure hunt to unlock their love and birthday wishes!
            </p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.6 }}
          >
            <Link href="/game">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-body font-semibold px-8 py-4 text-xl rounded-full shadow-lg glow-effect hover:glow-effect-strong transition-all duration-300 transform hover:scale-105"
              >
                <Gift className="mr-3" size={24} />
                Start Your Adventure
                <Sparkles className="ml-3" size={24} />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        className="absolute bottom-4 left-0 right-0 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.5 }}
      >
        <p className="font-body text-sm text-gray-600">
          Made with ❤️ by Fatan for Sita's 25th Birthday
        </p>
      </motion.footer>
    </div>
  )
}
