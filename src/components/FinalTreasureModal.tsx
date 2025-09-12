"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Heart, Gift, Sparkles } from "lucide-react";
import { ElegantCard } from "@/components/ui/elegant-interactions";

interface FinalTreasureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FinalTreasureModal({
  isOpen,
  onClose,
}: FinalTreasureModalProps) {
  const [isHovered, setIsHovered] = useState(false);

  const googleDriveUrl =
    "https://drive.google.com/file/d/1Gtp7NBZsHHS9UKtg_4MBQIxhjZDrVmM6/view?usp=sharing";

  const handleOpenVideo = () => {
    window.open(googleDriveUrl, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{
              type: "spring",
              damping: 20,
              stiffness: 300,
            }}
            className="w-full max-w-md mx-auto"
          >
            <ElegantCard className="p-8 text-center relative overflow-hidden">
              {/* Decorative background */}
              <div className="absolute inset-0 opacity-5">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    initial={{
                      x: Math.random() * 400,
                      y: Math.random() * 500,
                      scale: 0.5,
                    }}
                    animate={{
                      y: [null, -20, null],
                      scale: [0.5, 0.8, 0.5],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 8 + Math.random() * 4,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  >
                    <Heart className="text-pink-300 fill-current" size={16} />
                  </motion.div>
                ))}
              </div>

              {/* Close button */}
              <button
                onClick={() => {
                  onClose();
                }}
                className="absolute top-4 z-20 right-4 p-2 text-black transition-colors"
              >
                <X size={20} />
              </button>

              {/* Content */}
              <div className="relative z-10">
                {/* Animated gift icon */}
                <motion.div
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mb-6 pointer-events-none"
                >
                  <div className="relative inline-block">
                    <Gift className="text-pink-500 mx-auto" size={64} />
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.7, 1, 0.7],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -top-2 -right-2"
                    >
                      <Sparkles className="text-amber-500" size={20} />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-heading text-2xl font-bold text-gray-800 mb-4"
                >
                  🎉 Final Treasure! 🎉
                </motion.h2>

                {/* Message */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-6"
                >
                  <p className="font-body text-gray-700 leading-relaxed mb-4">
                    Congratulations! You&apos;ve unlocked all your friends&apos;
                    treasures! 🎊
                  </p>
                  <p className="font-body text-gray-700 leading-relaxed mb-4">
                    Now here&apos;s a short birthday video message from me to you...
                    💝
                  </p>
                  <p className="font-body text-sm text-gray-600 mb-6">
                    Click the button below to watch your personal birthday video
                    message!
                  </p>
                </motion.div>

                {/* Video button */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  onClick={handleOpenVideo}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="group relative overflow-hidden bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-body font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  {/* Button content */}
                  <div className="relative z-10 flex items-center gap-3">
                    <motion.div
                      animate={{
                        rotate: isHovered ? 360 : 0,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <ExternalLink size={20} />
                    </motion.div>
                    Watch Your Special Video
                  </div>

                  {/* Animated background */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: isHovered ? 1 : 0,
                      opacity: isHovered ? 0.2 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-white rounded-full"
                  />
                </motion.button>

                {/* Small note */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="font-body text-xs text-gray-500 mt-4"
                >
                  The video will open in a new tab
                </motion.p>
              </div>
            </ElegantCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
