'use client'

import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface GameHeaderProps {
  unlockedCount: number;
  totalTreasures: number;
}

export const GameHeader = ({ unlockedCount, totalTreasures }: GameHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex items-center justify-center mb-8"
    >
      {/* <Link href="/">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            variant="outline"
            className="glass-effect-strong hover:shadow-lg transition-all duration-300"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back Home
          </Button>
        </motion.div>
      </Link> */}

      <div className="text-center">
        <h1
          className="font-heading text-4xl md:text-6xl text-gray-800 mb-2"
          style={{
            textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
          }}
        >
          Treasure Map
        </h1>
        <motion.p
          className="font-body text-gray-700 mt-2 font-medium"
          animate={{
            color: unlockedCount === totalTreasures ? "#15803d" : "#374151",
          }}
          transition={{ duration: 0.5 }}
        >
          {unlockedCount} of {totalTreasures} treasures unlocked
        </motion.p>
      </div>

      {/* <Link href="/results">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            variant="outline"
            className="glass-effect-strong hover:shadow-lg transition-all duration-300"
          >
            View Results
          </Button>
        </motion.div>
      </Link> */}
    </motion.div>
  );
};
