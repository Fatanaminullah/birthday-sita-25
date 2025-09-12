"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Sparkles, Gift, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition, PageContent } from "@/components/PageTransition";
import { useState, useEffect } from "react";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isBirthdayTime, setIsBirthdayTime] = useState(false);
  const [sitaQuizCompleted, setSitaQuizCompleted] = useState<boolean | null>(null);

  useEffect(() => {
    const targetDate = new Date("2025-09-13T00:00:00");

    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setIsBirthdayTime(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    checkSitaQuizStatus();
  }, []);

  const checkSitaQuizStatus = async () => {
    try {
      const response = await fetch('/api/sita-quiz');
      if (response.ok) {
        const data = await response.json();
        setSitaQuizCompleted(!!data.data);
      } else {
        setSitaQuizCompleted(false);
      }
    } catch (error) {
      console.error('Error checking Sita quiz status:', error);
      setSitaQuizCompleted(false);
    }
  };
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
                x:
                  typeof window !== "undefined"
                    ? Math.random() * window.innerWidth
                    : Math.random() * 1200,
                y:
                  typeof window !== "undefined"
                    ? window.innerHeight + 100
                    : 900,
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
          <PageContent className="max-w-4xl w-full mx-auto">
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
                  delay: 0.3,
                }}
                style={{
                  textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
                }}
              >
                Happy 25th Birthday
              </motion.h1>

              <motion.h2
                className="font-heading text-4xl md:text-6xl lg:text-7xl text-gray-700 mb-8"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 0.6,
                }}
                style={{
                  textShadow: "0.5px 0.5px 1px rgba(0,0,0,0.1)",
                }}
              >
                Sita Cahyani Arasy
              </motion.h2>

              {/* Refined welcome message */}
              <motion.div
                className="glass-effect-strong rounded-3xl p-8 md:p-10 mb-12 max-w-2xl mx-auto border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 1.5,
                }}
              >
                <motion.p
                  className="font-body text-lg md:text-xl text-gray-800 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.9, duration: 0.8 }}
                >
                  <span className="text-2xl mr-2">🎁</span>
                  Your friends have prepared something special for you.
                  <br className="hidden md:block" />
                  <br />
                  Embark on a treasure adventure where six of your closest
                  friends have hidden heartfelt messages and surprises. Complete
                  the treasure hunt to unlock their love and birthday wishes.
                </motion.p>
              </motion.div>

              {/* Birthday Countdown */}
              <motion.div
                className="glass-effect-strong rounded-2xl p-6 mb-10 max-w-lg mx-auto border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 0.9,
                }}
              >
                {isBirthdayTime ? (
                  <motion.div
                    className="text-center"
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                  >
                    <h3 className="font-heading text-2xl md:text-3xl text-gray-800 mb-2">
                      🎉 It&apos;s Your Birthday! 🎉
                    </h3>
                    <p className="font-body text-lg text-gray-700">
                      Happy 25th Birthday, Sita!
                    </p>
                  </motion.div>
                ) : (
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Clock className="text-purple-400" size={20} />
                      <h3 className="font-heading text-xl md:text-2xl text-gray-800">
                        Countdown to Your Birthday
                      </h3>
                      <Clock className="text-purple-400" size={20} />
                    </div>

                    <div className="grid grid-cols-4 gap-3 md:gap-4">
                      <motion.div
                        className="bg-white/20 rounded-xl p-3 backdrop-blur-sm border border-white/10"
                        animate={{
                          scale: [1, 1.02, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: 0,
                        }}
                      >
                        <div className="font-heading text-2xl md:text-3xl font-bold text-gray-800">
                          {timeLeft.days}
                        </div>
                        <div className="font-body text-xs md:text-sm text-gray-600 uppercase tracking-wide">
                          Days
                        </div>
                      </motion.div>

                      <motion.div
                        className="bg-white/20 rounded-xl p-3 backdrop-blur-sm border border-white/10"
                        animate={{
                          scale: [1, 1.02, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: 0.5,
                        }}
                      >
                        <div className="font-heading text-2xl md:text-3xl font-bold text-gray-800">
                          {timeLeft.hours}
                        </div>
                        <div className="font-body text-xs md:text-sm text-gray-600 uppercase tracking-wide">
                          Hours
                        </div>
                      </motion.div>

                      <motion.div
                        className="bg-white/20 rounded-xl p-3 backdrop-blur-sm border border-white/10"
                        animate={{
                          scale: [1, 1.02, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: 1,
                        }}
                      >
                        <div className="font-heading text-2xl md:text-3xl font-bold text-gray-800">
                          {timeLeft.minutes}
                        </div>
                        <div className="font-body text-xs md:text-sm text-gray-600 uppercase tracking-wide">
                          Minutes
                        </div>
                      </motion.div>

                      <motion.div
                        className="bg-white/20 rounded-xl p-3 backdrop-blur-sm border border-white/10"
                        animate={{
                          scale: [1, 1.02, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: 1.5,
                        }}
                      >
                        <div className="font-heading text-2xl md:text-3xl font-bold text-gray-800">
                          {timeLeft.seconds}
                        </div>
                        <div className="font-body text-xs md:text-sm text-gray-600 uppercase tracking-wide">
                          Seconds
                        </div>
                      </motion.div>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Play Game First Button - Only show when countdown is active and Sita hasn't taken quiz */}
              {!isBirthdayTime && sitaQuizCompleted === false && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.25, 0.1, 0.25, 1],
                    delay: 1.8,
                  }}
                  className="mb-6"
                >
                  <Link href="/quiz">
                    <motion.div
                      whileHover={{
                        scale: 1.02,
                        transition: { duration: 0.2 },
                      }}
                      whileTap={{
                        scale: 0.98,
                        transition: { duration: 0.1 },
                      }}
                    >
                      <Button
                        size="lg"
                        className="bg-emerald-400 text-white font-body font-medium px-8 py-4 text-lg rounded-full transition-all duration-300 border border-white/20 shadow-lg hover:shadow-xl"
                      >
                        <motion.div
                          animate={{
                            rotate: [0, 1, -1, 0],
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: [0.25, 0.1, 0.25, 1],
                          }}
                        >
                          <Heart className="mr-3 fill-current" size={20} />
                        </motion.div>
                        Play Game First!
                        <motion.div
                          animate={{
                            rotate: [0, -1, 1, 0],
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: [0.25, 0.1, 0.25, 1],
                            delay: 1.25,
                          }}
                        >
                          <Sparkles className="ml-3" size={20} />
                        </motion.div>
                      </Button>
                    </motion.div>
                  </Link>
                </motion.div>
              )}

              {/* Sophisticated CTA button */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 2.1,
                }}
              >
                {isBirthdayTime ? (
                  <Link href="/game">
                    <motion.div
                      whileHover={{
                        scale: 1.02,
                        transition: { duration: 0.2 },
                      }}
                      whileTap={{
                        scale: 0.98,
                        transition: { duration: 0.1 },
                      }}
                    >
                      <Button
                        size="lg"
                        className="bg-red-600 hover:bg-red-700 text-white font-body font-medium px-10 py-5 text-xl rounded-full transition-all duration-300 border border-white/20 shadow-lg hover:shadow-xl"
                        style={{
                          backgroundColor: '#D20220',
                          borderColor: 'rgba(210, 2, 32, 0.3)'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#B01E3C'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#D20220'
                        }}
                      >
                        <motion.div
                          animate={{
                            rotate: [0, 1, -1, 0],
                            scale: [1, 1.02, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: [0.25, 0.1, 0.25, 1],
                          }}
                        >
                          <Gift className="mr-3" size={24} />
                        </motion.div>
                        Start Your Adventure
                        <motion.div
                          animate={{
                            rotate: [0, -1, 1, 0],
                            scale: [1, 1.02, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: [0.25, 0.1, 0.25, 1],
                            delay: 1.5,
                          }}
                        >
                          <Sparkles className="ml-3" size={24} />
                        </motion.div>
                      </Button>
                    </motion.div>
                  </Link>
                ) : (
                  <motion.div
                    className="cursor-not-allowed"
                    whileHover={{
                      scale: 1.01,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <Button
                      size="lg"
                      disabled
                      className="bg-gray-300 text-gray-500 font-body font-medium px-10 py-5 text-lg rounded-full transition-all duration-300 border border-gray-200 shadow-lg cursor-not-allowed opacity-60"
                    >
                      <motion.div
                        animate={{
                          rotate: [0, 0.5, -0.5, 0],
                          scale: [1, 1.01, 1],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: [0.25, 0.1, 0.25, 1],
                        }}
                      >
                        <Gift className="mr-3" size={24} />
                      </motion.div>
                      Wait for Your Birthday...
                      <motion.div
                        animate={{
                          rotate: [0, -0.5, 0.5, 0],
                          scale: [1, 1.01, 1],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: [0.25, 0.1, 0.25, 1],
                          delay: 2,
                        }}
                      >
                        <Clock className="ml-3" size={24} />
                      </motion.div>
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </PageContent>
        </div>

        {/* Elegant footer */}
        <motion.footer
          className="mb-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          <motion.div
            className="glass-effect rounded-full px-6 py-3 mx-auto inline-block border border-white/10"
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.2 },
            }}
          >
            <p className="font-body text-sm text-gray-700 font-medium">
              Made with{" "}
              <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="inline-block"
              >
                ❤️
              </motion.span>{" "}
              by Bebe for Sita&apos;s 25th Birthday
            </p>
          </motion.div>
        </motion.footer>
      </div>
    </PageTransition>
  );
}
