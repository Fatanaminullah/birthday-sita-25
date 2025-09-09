'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, HelpCircle, Eye, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface MysteryTreasureBoxProps {
  onGuessDirectly: () => void;
  onGetClues: () => void;
  isUnlocked: boolean;
  friendSlug: string;
}

export function MysteryTreasureBox({ 
  onGuessDirectly, 
  onGetClues, 
  isUnlocked,
  friendSlug 
}: MysteryTreasureBoxProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (isUnlocked) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative"
      >
        <Card className="w-64 h-64 bg-gradient-to-br from-emerald-100 to-emerald-50 border-2 border-emerald-300 flex items-center justify-center relative overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-transparent"
          />
          <div className="text-center z-10">
            <Gift className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
            <p className="text-emerald-800 font-medium">Mystery Solved!</p>
            <p className="text-emerald-600 text-sm">Treasure Unlocked</p>
          </div>
          
          {/* Success particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-emerald-400 rounded-full"
              initial={{ 
                x: 128, 
                y: 128, 
                scale: 0 
              }}
              animate={{
                x: 128 + Math.cos(i * 60 * Math.PI / 180) * 80,
                y: 128 + Math.sin(i * 60 * Math.PI / 180) * 80,
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1]
              }}
            />
          ))}
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative"
    >
      <Card className="w-64 h-64 bg-gradient-to-br from-purple-100 to-pink-50 border-2 border-purple-300 flex flex-col items-center justify-center relative overflow-hidden cursor-pointer">
        
        {/* Mysterious glow effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10"
          animate={{ 
            opacity: isHovered ? 0.3 : 0.1,
            scale: isHovered ? 1.05 : 1 
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Mystery sparkles */}
        <AnimatePresence>
          {isHovered && (
            <>
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    x: Math.random() * 200 + 32,
                    y: Math.random() * 200 + 32,
                  }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ 
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.3 
                  }}
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        <div className="text-center z-10 space-y-4">
          <motion.div
            animate={{ rotateY: isHovered ? 180 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <HelpCircle className="w-16 h-16 text-purple-600 mx-auto" />
          </motion.div>
          
          <div>
            <h3 className="text-lg font-semibold text-purple-800 mb-1">
              Mystery Friend
            </h3>
            <p className="text-purple-600 text-sm mb-4">
              Can you guess who this is?
            </p>
          </div>

          <div className="space-y-2">
            <Button
              onClick={onGuessDirectly}
              variant="outline"
              size="sm"
              className="w-full bg-white/80 hover:bg-white border-purple-300 text-purple-700 hover:text-purple-800"
            >
              <Eye className="w-4 h-4 mr-2" />
              Guess Directly
            </Button>
            
            <Button
              onClick={onGetClues}
              variant="outline"
              size="sm"
              className="w-full bg-white/80 hover:bg-white border-purple-300 text-purple-700 hover:text-purple-800"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              Get Clues First
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
