"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { ElegantLoading } from "@/components/ui/elegant-loading";
import { ElegantCard } from "@/components/ui/elegant-interactions";
import { PageTransition, PageContent } from "@/components/PageTransition";
import {
  InitialChoiceModal,
  DirectGuessModal,
  HintGuessModal,
  LetterRevealModal,
  ConfettiAnimation,
  TreasureGrid,
  GameHeader,
  GameProgressBar,
  MessageModal,
  GameCompletionModal,
  FinalTreasureModal,
} from "@/components";
import { Mission } from "@/lib/types";

interface TreasureMystery {
  id: string;
  friend_slug: string;
  descriptive_hint: string;
  first_letter_question: string;
  first_letter_options: string[];
  first_letter_answer: string;
  last_letter_question: string;
  last_letter_options: string[];
  last_letter_answer: string;
}

interface GuessProgress {
  friend_slug: string;
  revealed_first_letter: boolean;
  revealed_last_letter: boolean;
  hint_revealed: boolean;
  is_unlocked: boolean;
  guessed_correctly: boolean;
  points_earned: number;
  attempt_count: number;
}

export default function GamePage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [guessProgress, setGuessProgress] = useState<GuessProgress[]>([]);
  const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
  const [currentModal, setCurrentModal] = useState<
    "initial" | "direct" | "hint" | "letter" | "completion" | null
  >(null);
  const [mysteryData, setMysteryData] = useState<TreasureMystery | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [wrongGuessAttempt, setWrongGuessAttempt] = useState<string | null>(
    null
  );
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [quizData, setQuizData] = useState<{ answers: Record<string, string> } | null>(null);
  const [showFinalTreasure, setShowFinalTreasure] = useState(true);

  const friendNames = [
    { slug: "angel", name: "Angel" },
    { slug: "felis", name: "Felis" },
    { slug: "alda", name: "Alda" },
    { slug: "nanda", name: "Nanda" },
    { slug: "valen", name: "Valen" },
    { slug: "velen", name: "Velen" },
  ];

  useEffect(() => {
    fetchGameData();
  }, []);

  const fetchGameData = async () => {
    try {
      // Fetch missions
      const missionsResponse = await fetch("/api/missions");
      if (missionsResponse.ok) {
        const missionsData = await missionsResponse.json();
        setMissions(missionsData.data || []);
      }

      // Fetch guess progress
      const progressResponse = await fetch("/api/treasure-progress");
      if (progressResponse.ok) {
        const progressData = await progressResponse.json();
        setGuessProgress(progressData.data || []);
      }
    } catch (error) {
      console.error("Error fetching game data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTreasureClick = async (friendSlug: string) => {
    // Check if already unlocked
    const progress = guessProgress.find((p) => p.friend_slug === friendSlug);
    if (progress?.is_unlocked) {
      // Show mission content directly
      const mission = missions.find((m) => m.slug === friendSlug);
      if (mission) {
        setSelectedMission(mission);
      }
      return;
    }

    // Start guess flow
    setSelectedFriend(friendSlug);
    setIsLoading(true);

    try {
      // Fetch mystery data
      const response = await fetch(
        `/api/treasure-mysteries?friend_slug=${friendSlug}`
      );
      const data = await response.json();

      if (response.ok) {
        setMysteryData(data.mysteryData);
        setCurrentModal("initial");
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error("Error fetching mystery:", error);
      alert("Failed to load mystery data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuessSuccess = async (
    friendSlug: string,
    _method: string,
    _points: number
  ) => {
    // Update progress
    await fetchGameData(); // Refresh data

    // Show confetti
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);

    // Close modals
    setCurrentModal(null);
    setSelectedFriend(null);
    setMysteryData(null);

    // Show mission content
    const mission = missions.find((m) => m.slug === friendSlug);
    if (mission) {
      setSelectedMission(mission);
    }

    // Check if all completed
    const updatedProgress =
      guessProgress.filter((p) => p.is_unlocked).length + 1;
    if (updatedProgress === friendNames.length) {
      // Show final treasure after a short delay
      setTimeout(() => setShowFinalTreasure(true), 2000);
    }
  };

  const getUnlockedCount = () => {
    return guessProgress.filter((p) => p.is_unlocked).length;
  };

  const getTotalScore = () => {
    return guessProgress.reduce((total, p) => total + p.points_earned, 0);
  };

  const handleTryAgain = () => {
    setWrongGuessAttempt(null);
  };

  const handleGuess = async (
    guess: string,
    method: "direct" | "hint" | "letter_reveal"
  ) => {
    if (!selectedFriend) return;

    try {
      const response = await fetch("/api/treasure-mysteries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          friendSlug: selectedFriend,
          guess,
          method,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        if (result.isCorrect) {
          setWrongGuessAttempt(null);
          handleGuessSuccess(selectedFriend, method, result.score);
        } else {
          // For hint method, show wrong guess feedback instead of unlocking immediately
          if (method === "hint") {
            setWrongGuessAttempt(guess);
          } else {
            // For other methods, still unlock immediately with 0 points
            alert(result.message);
            handleGuessSuccess(selectedFriend, method, 0);
          }
        }
      } else {
        alert(`Error: ${result.message || "Failed to submit guess"}`);
      }
    } catch (error) {
      console.error("Error submitting guess:", error);
      alert("Failed to submit guess");
    }
  };

  const closeModal = () => {
    setSelectedMission(null);
    setShowQuizResults(false);
    setQuizData(null);
  };

  const handleShowQuizResults = async () => {
    if (!selectedMission) return;

    try {
      const response = await fetch(
        `/api/quiz-results?friend_slug=${selectedMission.slug}`
      );
      if (response.ok) {
        const result = await response.json();
        // Filter the array to find the specific friend's quiz data
        const friendQuizData = result.data?.find(
          (quiz: { friend_slug: string }) => quiz.friend_slug === selectedMission.slug
        );
        setQuizData(friendQuizData || null);
      }
    } catch (error) {
      console.error("Error fetching quiz results:", error);
    }

    setShowQuizResults(true);
  };

  const handleBackToMessage = () => {
    setShowQuizResults(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-romantic-gradient-enhanced flex items-center justify-center">
        <ElegantLoading
          size="lg"
          variant="gift"
          message="Loading your treasure map..."
        />
      </div>
    );
  }
  console.log("showFinalTreasure", showFinalTreasure)
  return (
    <PageTransition>
      <div className="min-h-screen bg-romantic-gradient-enhanced relative overflow-hidden">
        {/* Subtle floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute opacity-20"
              initial={{
                x:
                  Math.random() *
                  (typeof window !== "undefined" ? window.innerWidth : 100),
                y:
                  typeof window !== "undefined" ? window.innerHeight + 50 : 100,
                scale: 0.8,
              }}
              animate={{
                y: -100,
                x: `+=${Math.sin(i) * 30}`,
                scale: [0.8, 1, 0.8],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <Heart
                className="text-pink-300 fill-current filter blur-[0.5px]"
                size={12 + Math.random() * 6}
              />
            </motion.div>
          ))}
        </div>

        {/* Confetti Animation */}
        <AnimatePresence>
          {showConfetti && <ConfettiAnimation isActive={showConfetti} />}
        </AnimatePresence>

        <div className="relative z-10 p-6">
          {/* Header */}
          <PageContent>
            <GameHeader
              unlockedCount={getUnlockedCount()}
              totalTreasures={friendNames.length}
            />
          </PageContent>

          {/* Instructions */}
          <PageContent>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.2,
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <ElegantCard className="p-6 mb-8 max-w-2xl mx-auto text-center">
                <motion.div
                  animate={{
                    rotate: [0, 2, -2, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <Sparkles className="text-amber-500 mx-auto mb-3" size={28} />
                </motion.div>
                <h2 className="font-body font-semibold text-xl mb-3 text-gray-800">
                  How to Play
                </h2>
                <p className="font-body text-gray-700 leading-relaxed mb-4">
                  Click on a locked treasure box to begin. To unlock it, you’ll
                  need to guess which friend is behind the box. You can read the
                  special hint they’ve left for you, or reveal letters of their
                  name to help you along. Hurry—your friends are waiting for you
                  at the party!
                </p>
                {/* <div className="border-t border-gray-200 pt-4 mt-4">
                  <p className="text-sm text-gray-600">
                    🎯 <strong>Direct Guess:</strong> 3 points • 📝{" "}
                    <strong>With Hint:</strong> 2 points • 💡{" "}
                    <strong>Letter Reveals:</strong> 1-2 points
                  </p>
                </div> */}
              </ElegantCard>
            </motion.div>
          </PageContent>

          {/* Treasure Grid */}
          <TreasureGrid
            friendNames={friendNames}
            missions={missions}
            guessProgress={guessProgress}
            isLoading={isLoading}
            onTreasureClick={handleTreasureClick}
          />

          {/* Elegant Progress Bar */}
          <PageContent>
            <GameProgressBar
              unlockedCount={getUnlockedCount()}
              totalTreasures={friendNames.length}
            />
          </PageContent>
        </div>

        {/* Guess Flow Modals */}
        <InitialChoiceModal
          isOpen={currentModal === "initial"}
          onClose={() => setCurrentModal(null)}
          onReadHint={() => setCurrentModal("hint")}
          onLetterReveal={() => setCurrentModal("letter")}
          friendSlug={selectedFriend || ""}
        />

        <DirectGuessModal
          isOpen={currentModal === "direct"}
          onClose={() => setCurrentModal(null)}
          onSubmitGuess={(guess) => handleGuess(guess, "direct")}
          friendSlug={selectedFriend || ""}
        />

        <HintGuessModal
          isOpen={currentModal === "hint"}
          onClose={() => {
            setCurrentModal(null);
            setWrongGuessAttempt(null); // Reset wrong guess when closing
          }}
          onSubmitGuess={(guess) => handleGuess(guess, "hint")}
          onUseLetterReveal={() => setCurrentModal("letter")}
          missionData={
            selectedFriend
              ? missions.find((m) => m.slug === selectedFriend) || null
              : null
          }
          isLoading={isLoading}
          friendSlug={selectedFriend || ""}
          wrongGuessAttempt={wrongGuessAttempt}
          onTryAgain={handleTryAgain}
        />

        <LetterRevealModal
          isOpen={currentModal === "letter"}
          onClose={() => setCurrentModal(null)}
          onSubmitGuess={(guess) => handleGuess(guess, "letter_reveal")}
          mysteryData={mysteryData}
          isLoading={isLoading}
          friendSlug={selectedFriend || ""}
        />

        {/* Game Completion Celebration */}
        <GameCompletionModal
          isOpen={currentModal === "completion"}
          totalTreasures={friendNames.length}
          totalScore={getTotalScore()}
          onClose={() => setCurrentModal(null)}
        />

        {/* Elegant Message Modal */}
        <MessageModal
          selectedMission={selectedMission}
          showQuizResults={showQuizResults}
          quizData={quizData || { answers: {} }}
          onClose={closeModal}
          onShowQuizResults={handleShowQuizResults}
          onBackToMessage={handleBackToMessage}
        />

        {/* Final Treasure Modal */}
        <FinalTreasureModal
          isOpen={showFinalTreasure}
          onClose={() => setShowFinalTreasure(false)}
        />
      </div>
    </PageTransition>
  );
}
