"use client";

import { motion } from "framer-motion";
import { ElegantCard } from "@/components/ui/elegant-interactions";
import { Button } from "./ui";
import Link from "next/link";

interface GameProgressBarProps {
  unlockedCount: number;
  totalTreasures: number;
}

export const GameProgressBar = ({
  unlockedCount,
  totalTreasures,
}: GameProgressBarProps) => {
  const progressPercentage = Math.round((unlockedCount / totalTreasures) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="max-w-md mx-auto mt-12"
    >
      <ElegantCard className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-body text-sm text-gray-700 font-medium">
            Adventure Progress
          </span>
          <motion.span
            className="font-body text-sm font-bold text-primary"
            animate={{
              scale: unlockedCount === totalTreasures ? [1, 1.2, 1] : 1,
            }}
            transition={{ duration: 0.5 }}
          >
            {progressPercentage}%
          </motion.span>
        </div>
        <div className="w-full bg-white/40 rounded-full h-3 overflow-hidden">
          <motion.div
            className="bg-pink-400 h-3 rounded-full relative overflow-hidden"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{
              duration: 1,
              delay: 1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <motion.div
              className="absolute inset-0 bg-white/30"
              animate={{ x: ["-100%", "100%"] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.div>
        </div>
        {progressPercentage === 100 && (
          <div className="flex justify-center mt-3">
            <Link href="/results">
              <Button>Check out your friends mission result!</Button>
            </Link>
          </div>
        )}
      </ElegantCard>
    </motion.div>
  );
};
