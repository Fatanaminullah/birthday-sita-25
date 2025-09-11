"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface IntroductionSectionProps {
  friendName: string;
  onStartMission: () => void;
}

export function IntroductionSection({
  friendName,
  onStartMission,
}: IntroductionSectionProps) {
  return (
    <div className="min-h-svh bg-romantic-gradient-enhanced relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x:
                Math.random() *
                (typeof window !== "undefined" ? window.innerWidth : 100),
              y: typeof window !== "undefined" ? window.innerHeight : 100,
              opacity: 0.1,
            }}
            animate={{
              y: -100,
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 5 + 8,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
          >
            <Heart
              className="text-pink-300 fill-current"
              size={Math.random() * 12 + 8}
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 p-6 min-h-svh flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="font-semibold text-3xl md:text-5xl text-romantic-dark mb-4">
              Mission: {friendName}
            </h1>
          </motion.div>

          {/* Mission Introduction Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-white/95 backdrop-blur-sm border-2 border-pink-200 shadow-lg">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2">
                    <h2 className="font-heading text-2xl md:text-3xl text-romantic-dark mb-4">
                      Hi {friendName}!
                    </h2>
                    <motion.div
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="mb-4"
                    >
                      👋
                    </motion.div>
                  </div>
                  <div className="space-y-4 text-romantic-soft font-body text-lg leading-relaxed">
                    <p>
                      <strong>
                        Welcome to your secret mission for Sita&apos;s 25th birthday!
                      </strong>
                    </p>
                    <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
                      <p className="font-semibold text-romantic-primary mb-2">
                        🎯 Your Mission Has 2 Parts:
                      </p>
                      <ol className="text-left space-y-2 text-romantic-accent">
                        <li>
                          <strong>1️⃣</strong> A fun quiz about Sita
                        </li>
                        <li>
                          <strong>2️⃣</strong> A heartfelt letter & memory upload
                        </li>
                      </ol>
                    </div>
                    <p className="text-sm text-romantic-muted">
                      Your answers and message will become part of Sita&apos;s
                      birthday surprise! 💖
                    </p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8"
                  >
                    <Button
                      onClick={onStartMission}
                      size="lg"
                      className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-bold px-8 py-4 text-lg border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      🚀 Start Mission
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
