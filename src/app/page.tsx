'use client'

import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, Sparkles, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-romantic-gradient-enhanced relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1200,
              y: typeof window !== 'undefined' ? window.innerHeight : 800,
              opacity: 0.2,
            }}
            animate={{
              y: -100,
              opacity: [0.2, 0.6, 0.2],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 4 + 6,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          >
            <Heart 
              className="text-pink-400 fill-current drop-shadow-lg" 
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
          className="max-w-4xl mx-auto relative"
        >
          {/* Text Background Overlay for Better Readability */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-3xl -z-10" />
          
          {/* Title */}
          <motion.h1
            className="font-heading text-6xl md:text-8xl lg:text-9xl text-gray-800 mb-6"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
              textShadow: '2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(214, 51, 132, 0.5)'
            }}
          >
            Happy Birthday
          </motion.h1>
          
          <motion.h2
            className="font-heading text-4xl md:text-6xl lg:text-7xl text-gray-700 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1.2 }}
            style={{
              textShadow: '1px 1px 3px rgba(0,0,0,0.2), 0 0 8px rgba(214, 51, 132, 0.3)'
            }}
          >
            Sita Cahyani Arasy
          </motion.h2>

          {/* Age Badge */}
          <motion.div
            className="inline-flex items-center gap-3 glass-effect-strong rounded-full px-8 py-4 mb-10 glow-effect-soft"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1.2, duration: 0.8, type: "spring", stiffness: 200 }}
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            >
              <Sparkles className="text-amber-500" size={28} />
            </motion.div>
            <span className="font-body font-bold text-2xl md:text-3xl text-gray-800">
              25 Years Old
            </span>
            <motion.div
              animate={{ rotate: [0, -15, 15, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, delay: 0.2 }}
            >
              <Sparkles className="text-amber-500" size={28} />
            </motion.div>
          </motion.div>

          {/* Welcome Message */}
          <motion.div
            className="glass-effect-strong rounded-3xl p-8 md:p-10 mb-12 glow-effect-soft max-w-2xl mx-auto border border-white/30"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.8, duration: 1, ease: "easeOut" }}
          >
            <motion.p 
              className="font-body text-lg md:text-xl text-gray-800 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.8 }}
            >
              <span className="text-2xl">🎁</span> Your friends have prepared something special for you!
              <br />
              <br />
              Embark on a romantic treasure adventure where six of your closest friends 
              have hidden heartfelt messages and surprises just for you. Complete the 
              treasure hunt to unlock their love and birthday wishes!
            </motion.p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 2.5, duration: 0.8, ease: "backOut" }}
          >
            <Link href="/game">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white font-body font-bold px-10 py-5 text-xl rounded-full glow-effect hover:glow-effect-strong transition-all duration-500 transform hover:scale-110 active:scale-95 border-2 border-white/20"
              >
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Gift className="mr-3" size={28} />
                </motion.div>
                <span className="relative">
                  Start Your Adventure
                  <motion.div
                    className="absolute -inset-1 bg-white/20 rounded-full"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.2, 0], opacity: [0, 0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  />
                </span>
                <motion.div
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 2, delay: 0.3 }}
                >
                  <Sparkles className="ml-3" size={28} />
                </motion.div>
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        className="absolute bottom-6 left-0 right-0 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.8 }}
      >
        <motion.div
          className="glass-effect rounded-full px-6 py-3 mx-auto inline-block"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <p className="font-body text-sm text-gray-700 font-medium">
            Made with{" "}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-block"
            >
              ❤️
            </motion.span>{" "}
            by Fatan for Sita's 25th Birthday
          </p>
        </motion.div>
      </motion.footer>
    </div>
  )
}
