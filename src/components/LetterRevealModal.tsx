"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Eye, EyeOff, HelpCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";

interface TreasureMystery {
  first_letter_question: string;
  first_letter_options: string[];
  first_letter_answer: string;
  last_letter_question: string;
  last_letter_options: string[];
  last_letter_answer: string;
}

interface LetterRevealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitGuess: (guess: string) => void;
  mysteryData: TreasureMystery | null;
  isLoading: boolean;
  friendSlug: string;
}

export function LetterRevealModal({
  isOpen,
  onClose,
  onSubmitGuess,
  mysteryData,
  isLoading,
  friendSlug,
}: LetterRevealModalProps) {
  const [currentStep, setCurrentStep] = useState<
    "first-letter" | "choice-after-first" | "last-letter" | "final-guess"
  >("first-letter");
  const [revealedFirstLetter, setRevealedFirstLetter] = useState("");
  const [revealedLastLetter, setRevealedLastLetter] = useState("");
  const [finalGuess, setFinalGuess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFirstLetterAnswer = (selectedAnswer: string) => {
    if (selectedAnswer === mysteryData?.first_letter_answer) {
      // Correct! Reveal first letter - get first letter of the friend's name
      // We need to map friend_slug to actual name to get the first letter
      const friendNames: { [key: string]: string } = {
        angel: "Angel",
        felis: "Felis",
        alda: "Alda",
        nanda: "Nanda",
        valen: "Valen",
        velen: "Velen",
      };
      const friendName = friendNames[friendSlug] || "";
      setRevealedFirstLetter(friendName.charAt(0).toUpperCase());
      setCurrentStep("choice-after-first");
    } else {
      // Incorrect, show feedback but still reveal first letter
      alert("Not quite right, but let's keep going! 😊");
      const friendNames: { [key: string]: string } = {
        angel: "Angel",
        felis: "Felis",
        alda: "Alda",
        nanda: "Nanda",
        valen: "Valen",
        velen: "Velen",
      };
      const friendName = friendNames[friendSlug] || "";
      setRevealedFirstLetter(friendName.charAt(0).toUpperCase());
      setCurrentStep("choice-after-first");
    }
  };

  const handleLastLetterAnswer = (selectedAnswer: string) => {
    if (selectedAnswer === mysteryData?.last_letter_answer) {
      // Correct! Reveal last letter
      const friendNames: { [key: string]: string } = {
        angel: "Angel",
        felis: "Felis",
        alda: "Alda",
        nanda: "Nanda",
        valen: "Valen",
        velen: "Velen",
      };
      const friendName = friendNames[friendSlug] || "";
      setRevealedLastLetter(
        friendName.charAt(friendName.length - 1).toLowerCase()
      );
      setCurrentStep("final-guess");
    } else {
      // Incorrect, show feedback but still reveal last letter
      alert("Close! But let's see if you can guess anyway! 😊");
      const friendNames: { [key: string]: string } = {
        angel: "Angel",
        felis: "Felis",
        alda: "Alda",
        nanda: "Nanda",
        valen: "Valen",
        velen: "Velen",
      };
      const friendName = friendNames[friendSlug] || "";
      setRevealedLastLetter(
        friendName.charAt(friendName.length - 1).toLowerCase()
      );
      setCurrentStep("final-guess");
    }
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!finalGuess.trim()) return;

    setIsSubmitting(true);
    await onSubmitGuess(finalGuess.trim());
    setIsSubmitting(false);

    // Reset state after submission
    setCurrentStep("first-letter");
    setRevealedFirstLetter("");
    setRevealedLastLetter("");
    setFinalGuess("");
  };

  const renderCurrentStep = () => {
    if (isLoading || !mysteryData) {
      return (
        <div className="space-y-4">
          <div className="h-6 bg-blue-200 rounded animate-pulse" />
          <div className="h-4 bg-blue-200 rounded animate-pulse" />
          <div className="h-4 bg-blue-200 rounded animate-pulse w-3/4" />
        </div>
      );
    }

    switch (currentStep) {
      case "first-letter":
        return (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-800 mb-3">
                � Answer this relationship question to reveal the first letter:
              </h4>
              <p className="text-green-700 text-sm mb-4 font-medium">
                {mysteryData.first_letter_question}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {mysteryData.first_letter_options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleFirstLetterAnswer(option)}
                    variant="outline"
                    className="text-left justify-start hover:bg-green-100 border-green-300 bg-white text-gray-900 py-3 px-4"
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case "choice-after-first":
        return (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-4">
              <div className="mb-4 p-3 bg-white/80 rounded-lg border border-blue-300">
                <p className="text-blue-800 font-medium text-center">
                  🎉 First letter revealed:{" "}
                  <span className="text-3xl font-bold text-blue-600 mx-2">
                    {revealedFirstLetter}
                  </span>
                </p>
                <p className="text-blue-600 text-sm text-center mt-1">
                  Pattern: {revealedFirstLetter}____
                </p>
              </div>
              <h4 className="font-medium text-blue-800 mb-3 text-center">
                🤔 What would you like to do next?
              </h4>
              <div className="space-y-3">
                <Button
                  onClick={() => setCurrentStep("final-guess")}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3"
                >
                  🎯 Guess the Name Now
                </Button>
                <Button
                  onClick={() => setCurrentStep("last-letter")}
                  variant="outline"
                  className="w-full border-purple-300 whitespace-normal h-fit text-purple-700 hover:bg-purple-50 bg-white py-3"
                >
                  🔤 Reveal Last Letter (Answer Another Question)
                </Button>
              </div>
            </div>
          </motion.div>
        );

      case "last-letter":
        return (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-4">
              {revealedFirstLetter && (
                <div className="mb-4 p-3 bg-white/80 rounded-lg border border-purple-300">
                  <p className="text-purple-800 font-medium text-center">
                    💫 Pattern so far:{" "}
                    <span className="text-2xl font-bold text-purple-600 mx-2">
                      {revealedFirstLetter}____
                    </span>
                  </p>
                </div>
              )}
              <h4 className="font-medium text-purple-800 mb-3">
                🔤 Answer this relationship question to reveal the last letter:
              </h4>
              <p className="text-purple-700 text-sm mb-4 font-medium">
                {mysteryData.last_letter_question}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {mysteryData.last_letter_options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleLastLetterAnswer(option)}
                    variant="outline"
                    className="text-left justify-start hover:bg-purple-100 border-purple-300 bg-white text-gray-900 py-3 px-4"
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case "final-guess":
        return (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-white/80 rounded-lg border border-amber-300">
                  <p className="text-amber-800 font-medium text-sm">
                    First Letter
                  </p>
                  <p className="text-3xl font-bold text-amber-600">
                    {revealedFirstLetter.toUpperCase() || "?"}
                  </p>
                </div>
                <div className="text-center p-3 bg-white/80 rounded-lg border border-amber-300">
                  <p className="text-amber-800 font-medium text-sm">
                    Last Letter
                  </p>
                  <p className="text-3xl font-bold text-amber-600">
                    {revealedLastLetter.toUpperCase() || "?"}
                  </p>
                </div>
              </div>
              <div className="text-center mb-4">
                <p className="text-amber-800 font-medium">
                  💫 Pattern:{" "}
                  <span className="text-2xl font-bold text-amber-600">
                    {revealedFirstLetter.toUpperCase() || "?"}____
                    {revealedLastLetter.toUpperCase() || "?"}
                  </span>
                </p>
              </div>
              <h4 className="font-medium text-amber-800 mb-3">
                🎯 Time for your final guess!
              </h4>
              <form onSubmit={handleFinalSubmit} className="space-y-3">
                <Input
                  value={finalGuess}
                  onChange={(e) => setFinalGuess(e.target.value)}
                  placeholder="Enter the friend's name..."
                  className="w-full bg-white border-2 border-amber-300 text-gray-900 placeholder-gray-500 focus:border-amber-500 focus:ring-amber-500"
                  disabled={isSubmitting}
                />
                <Button
                  type="submit"
                  disabled={!finalGuess.trim() || isSubmitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                  ) : (
                    <Send className="w-4 h-4 mr-2" />
                  )}
                  Submit Final Guess
                </Button>
              </form>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  const getStepIndicator = () => {
    const steps = [
      "first-letter",
      "choice-after-first",
      "last-letter",
      "final-guess",
    ];
    const currentIndex = steps.indexOf(currentStep);

    return (
      <div className="flex items-center justify-center space-x-2 mb-6">
        {steps.map((step, index) => {
          // Skip choice-after-first in visual indicator
          if (step === "choice-after-first") return null;

          const adjustedIndex =
            step === "last-letter" ? 1 : step === "final-guess" ? 2 : 0;
          const isActive =
            index <= currentIndex ||
            (currentStep === "choice-after-first" && index === 1);

          return (
            <div
              key={step}
              className={`w-3 h-3 rounded-full transition-colors ${
                isActive ? "bg-blue-600" : "bg-gray-300"
              }`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <Card className="w-full max-w-2xl bg-white/95 backdrop-blur-md border-2 border-blue-200 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <motion.div
                      animate={{ rotateY: [0, 180, 360] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <HelpCircle className="w-6 h-6 text-blue-600" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-blue-800">
                      Letter Reveal Challenge
                    </h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Step Indicator */}
                {getStepIndicator()}

                {/* Dynamic Content */}
                {renderCurrentStep()}

                {/* Footer */}
                <div className="text-center pt-4 border-t border-gray-200 mt-6">
                  <p className="text-xs text-gray-500">
                    💡 Answer questions about your relationship to reveal
                    letters and guess the friend!
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
