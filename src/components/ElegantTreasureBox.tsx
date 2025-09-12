"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import {
  Gift,
  Heart,
  Lock,
  Sparkles,
  Star,
  X,
  Eye,
  EyeOff,
  Image as ImageIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ParticleProps {
  id: number;
  x: number;
  y: number;
  type: "star" | "heart" | "sparkle";
}

interface ElegantTreasureBoxProps {
  friendSlug: string;
  friendName: string;
  hint: string;
  isUnlocked: boolean;
  message?: string;
  mediaUrl?: string;
  onUnlock: () => void;
}

export const ElegantTreasureBox: React.FC<ElegantTreasureBoxProps> = ({
  friendSlug,
  friendName,
  hint,
  isUnlocked,
  message,
  mediaUrl,
  onUnlock,
}) => {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showMedia, setShowMedia] = useState(false);
  const [particles, setParticles] = useState<ParticleProps[]>([]);
  const controls = useAnimation();

  const createElegantParticles = () => {
    const newParticles: ParticleProps[] = [];
    const types: ParticleProps["type"][] = ["star", "heart", "sparkle"];

    for (let i = 0; i < 8; i++) {
      newParticles.push({
        id: i,
        x: (Math.random() - 0.5) * 120,
        y: (Math.random() - 0.5) * 120,
        type: types[i % types.length],
      });
    }
    setParticles(newParticles);

    // Clear particles after animation
    setTimeout(() => setParticles([]), 2000);
  };

  const treasureVariants = {
    locked: {
      scale: 1,
      rotateY: 0,
      background:
        "linear-gradient(135deg, rgba(247, 243, 233, 0.7) 0%, rgba(242, 237, 228, 0.8) 50%, rgba(240, 235, 225, 0.9) 100%)",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(255, 45, 45, 0.1)",
      borderColor: "rgba(255, 45, 45, 0.2)",
    },
    hover: {
      scale: 1.02,
      background:
        "linear-gradient(135deg, rgba(247, 243, 233, 0.8) 0%, rgba(242, 237, 228, 0.9) 50%, rgba(240, 235, 225, 1) 100%)",
      boxShadow:
        "0 12px 40px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(255, 45, 45, 0.15)",
      borderColor: "rgba(255, 45, 45, 0.3)",
      transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
    },
    unlocking: {
      scale: [1, 1.03, 1.08, 1.03, 1],
      rotateY: [0, -2, 2, -1, 0],
      background: [
        "linear-gradient(135deg, rgba(247, 243, 233, 0.7) 0%, rgba(242, 237, 228, 0.8) 100%)",
        "linear-gradient(135deg, rgba(254, 243, 199, 0.9) 0%, rgba(253, 230, 138, 0.8) 100%)",
        "linear-gradient(135deg, rgba(247, 243, 233, 0.95) 0%, rgba(242, 237, 228, 0.9) 100%)",
      ],
      boxShadow: [
        "0 8px 32px rgba(0, 0, 0, 0.08)",
        "0 16px 48px rgba(255, 45, 45, 0.2)",
        "0 20px 56px rgba(255, 45, 45, 0.3)",
        "0 16px 48px rgba(255, 45, 45, 0.2)",
        "0 12px 40px rgba(255, 45, 45, 0.15)",
      ],
      transition: {
        duration: 1.8,
        ease: [0.25, 0.1, 0.25, 1] as const,
        times: [0, 0.25, 0.5, 0.75, 1],
      },
    },
    unlocked: {
      scale: 1,
      rotateY: 0,
      background:
        "linear-gradient(135deg, rgba(247, 243, 233, 0.95) 0%, rgba(242, 237, 228, 0.9) 100%)",
      boxShadow:
        "0 12px 40px rgba(255, 45, 45, 0.15), 0 4px 12px rgba(255, 45, 45, 0.08)",
      borderColor: "rgba(255, 45, 45, 0.3)",
    },
  };

  const handleUnlock = async () => {
    if (isUnlocked) {
      // If already unlocked, show modal directly
      setShowModal(true);
      return;
    }

    // If locked, trigger the guess flow instead of unlocking directly
    onUnlock();
  };

  const renderParticle = (particle: ParticleProps) => {
    const icons = {
      star: <Star className="w-3 h-3 text-red-500" />,
      heart: <Heart className="w-2.5 h-2.5 text-red-500" />,
      sparkle: <Sparkles className="w-2.5 h-2.5 text-red-600" />,
    };
    return icons[particle.type];
  };

  return (
    <motion.div className="relative w-full">
      {/* Elegant Particles */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{
              x: 0,
              y: 0,
              opacity: 0,
              scale: 0,
              rotate: 0,
            }}
            animate={{
              x: particle.x,
              y: particle.y,
              opacity: [0, 0.8, 0],
              scale: [0, 1.2, 0],
              rotate: [0, 180, 360],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.8,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="absolute top-1/2 left-1/2 pointer-events-none z-20"
          >
            {renderParticle(particle)}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Treasure Box */}
      <motion.div
        variants={treasureVariants}
        animate={isUnlocking ? "unlocking" : isUnlocked ? "unlocked" : "locked"}
        whileHover={!isUnlocked && !isUnlocking ? "hover" : {}}
        className="cursor-pointer"
        onClick={handleUnlock}
      >
        <Card className="relative overflow-hidden border transition-all duration-300 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            {/* Icon with subtle animation */}
            <motion.div
              animate={
                isUnlocking
                  ? {
                      rotate: [0, -3, 3, -2, 0],
                      scale: [1, 1.05, 1],
                    }
                  : {}
              }
              transition={{
                duration: 0.8,
                repeat: isUnlocking ? 2 : 0,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="relative mb-4"
            >
              {isUnlocked ? (
                <motion.div
                  initial={{ scale: 0, rotate: -90, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.25, 0.1, 0.25, 1],
                    delay: 0.2,
                  }}
                >
                  <Gift className="w-14 h-14 mx-auto text-red-600" />
                </motion.div>
              ) : (
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative"
                >
                  <Lock className="w-14 h-14 mx-auto text-red-500" />
                  {/* Subtle pulsing glow for locked state */}
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 0 rgba(255, 45, 45, 0)",
                        "0 0 15px rgba(255, 45, 45, 0.3)",
                        "0 0 0 rgba(255, 45, 45, 0)",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 rounded-full"
                  />
                </motion.div>
              )}

              {/* Subtle glow effect */}
              {isUnlocked && (
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(255, 45, 45, 0)",
                      "0 0 20px rgba(255, 45, 45, 0.2)",
                      "0 0 0 rgba(255, 45, 45, 0)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="absolute inset-0 rounded-full"
                />
              )}
            </motion.div>

            {/* Title with elegant transition */}
            <motion.h3
              animate={isUnlocked ? { color: "#dc2626" } : { color: "#991b1b" }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="font-heading text-xl mb-2 font-medium"
            >
              {isUnlocked ? `${friendName}'s Gift` : "Mystery Treasure"}
            </motion.h3>

            {/* Elegant unlock button */}
            {!isUnlocked && (
              <motion.div
                animate={
                  isUnlocking
                    ? { scale: 0, opacity: 0 }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.1 }}
                >
                  <Button
                    variant="romantic"
                    size="sm"
                    disabled={isUnlocking}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUnlock();
                    }}
                    className="font-medium"
                  >
                    Start Unlocking!
                  </Button>
                </motion.div>
              </motion.div>
            )}

            {/* Show content button for unlocked treasures */}
            {isUnlocked && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.1 }}
                >
                  <Button
                    variant="romantic"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowModal(true);
                    }}
                    className="font-medium bg-red-600 hover:bg-red-700"
                  >
                    View Message
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Message Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="bg-white rounded-2xl p-6 max-w-3xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-2xl text-red-600 font-medium">
                  {friendName}&lsquo;s Gift
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Modal Content */}
              <div className="space-y-4">
                {/* Message */}
                {message && (
                  <motion.div
                    className="bg-gradient-to-r from-red-50 to-red-50 rounded-xl p-4 border border-red-200/50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                  >
                    <p className="text-gray-700 leading-relaxed">{message}</p>
                  </motion.div>
                )}

                {/* Media Section */}
                {mediaUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    className="space-y-3"
                  >
                    {/* Media Toggle Button */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-gray-600" />
                        <span className="text-gray-700 font-medium">
                          Shared Media
                        </span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowMedia(!showMedia)}
                        className="flex items-center gap-2"
                      >
                        {showMedia ? (
                          <>
                            <EyeOff className="w-4 h-4" />
                            Hide
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4" />
                            Show
                          </>
                        )}
                      </Button>
                    </div>

                    {/* Media Content */}
                    <AnimatePresence>
                      {showMedia && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, scale: 0.95 }}
                          animate={{ opacity: 1, height: "auto", scale: 1 }}
                          exit={{ opacity: 0, height: 0, scale: 0.95 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.25, 0.1, 0.25, 1],
                          }}
                          className="relative rounded-xl overflow-hidden shadow-lg"
                        >
                          <Image
                            src={mediaUrl}
                            alt={`Gift from ${friendName}`}
                            width={0}
                            height={0}
                            sizes="100vw"
                            className="w-full h-auto object-cover"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
