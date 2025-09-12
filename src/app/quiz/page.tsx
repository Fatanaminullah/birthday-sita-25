"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button, Card, CardContent } from "@/components/ui";
import { QuizCard } from "@/components";
import { useToast } from "@/components/ui";
import {
  quizQuestions,
  type QuizAnswers,
  transformQuizAnswersToDB,
} from "@/lib/quiz";

export default function SitaQuizPage() {
  const router = useRouter();
  const { showToast, ToastContainer } = useToast();

  // Quiz state
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasExistingAnswers, setHasExistingAnswers] = useState(false);

  useEffect(() => {
    checkExistingAnswers();
  }, []);

  const checkExistingAnswers = async () => {
    try {
      const response = await fetch("/api/sita-quiz");
      if (response.ok) {
        const data = await response.json();
        if (data.data) {
          setHasExistingAnswers(true);
          showToast("You have already completed the quiz!", "success");
          // Redirect back to home after a brief delay
          setTimeout(() => router.push("/"), 2000);
        }
      }
    } catch (error) {
      console.error("Error checking existing answers:", error);
    }
  };

  const handleAnswerSelect = (questionKey: string, answer: "A" | "B") => {
    setAnswers((prev) => ({
      ...prev,
      [questionKey]: answer,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      // Quiz completed, submit answers
      handleSubmitQuiz();
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    setIsSubmitting(true);

    try {
      // Transform answers to database format
      const dbAnswers = transformQuizAnswersToDB(answers as QuizAnswers);

      const response = await fetch("/api/sita-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          answers: dbAnswers,
        }),
      });

      if (response.ok) {
        showToast("Quiz completed successfully! 🎉", "success");
        // Redirect to home page after brief delay
        setTimeout(() => router.push("/"), 1500);
      } else {
        const errorData = await response.json();
        showToast(errorData.error || "Failed to save quiz answers", "error");
      }
    } catch (error) {
      console.error("Error submitting quiz:", error);
      showToast("An unexpected error occurred. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isQuizComplete = Object.keys(answers).length === quizQuestions.length;
  const currentQuestionData = quizQuestions[currentQuestion];
  const currentAnswer = answers[currentQuestionData?.key as keyof QuizAnswers];

  if (hasExistingAnswers) {
    return (
      <div className="min-h-screen bg-romantic-gradient-enhanced flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Card className="bg-white/90 backdrop-blur-sm max-w-md mx-4">
            <CardContent className="p-8">
              <Heart className="text-primary mx-auto mb-4" size={48} />
              <h2 className="font-heading text-2xl mb-4">Already Completed!</h2>
              <p className="text-gray-600 mb-6">
                You have already completed your quiz. Redirecting back to
                home...
              </p>
              <Button onClick={() => router.push("/")}>Go Home</Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-romantic-gradient-enhanced relative overflow-hidden">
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

      <div className="relative z-10 p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center flex-col justify-between space-y-8  mb-8"
        >
          <div className="flex justify-start w-full">
            <Button
              variant="outline"
              onClick={() => router.push("/")}
              className="bg-white/80 backdrop-blur-sm"
            >
              <ArrowLeft className="mr-2" size={20} />
              Back to Home
            </Button>
          </div>
          <div className="text-center">
            <h1
              className="font-heading text-3xl md:text-5xl text-gray-800"
              style={{
                textShadow:
                  "2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(214, 51, 132, 0.5)",
              }}
            >
              Know Yourself Quiz
            </h1>
            <p className="font-body text-gray-700 mt-2">
              Answer these questions about your preferences
            </p>
          </div>
          <div className="w-[120px]" /> {/* Spacer */}
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 max-w-2xl mx-auto"
        >
          <Card className="bg-white/90 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-body font-semibold text-lg">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </h3>
                <span className="text-sm text-gray-600">
                  {Math.round(
                    ((currentQuestion + 1) / quizQuestions.length) * 100
                  )}
                  % Complete
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div
                  className="bg-gradient-to-r from-pink-400 to-purple-400 h-3 rounded-full"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${
                      ((currentQuestion + 1) / quizQuestions.length) * 100
                    }%`,
                  }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quiz Content */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <QuizCard
                question={currentQuestionData}
                onAnswer={(questionKey: string, optionId: string) =>
                  handleAnswerSelect(questionKey, optionId as "A" | "B")
                }
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-between items-center mt-8"
          >
            <Button
              variant="outline"
              onClick={handlePrevQuestion}
              disabled={currentQuestion === 0}
              className="bg-white/80 backdrop-blur-sm"
            >
              <ArrowLeft className="mr-2" size={20} />
              Previous
            </Button>

            {/* <div className="flex gap-2">
              {quizQuestions.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentQuestion
                      ? "bg-primary scale-125"
                      : index < currentQuestion
                      ? "bg-green-400"
                      : answers[quizQuestions[index].key as keyof QuizAnswers]
                      ? "bg-blue-400"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div> */}

            <Button
              onClick={handleNextQuestion}
              disabled={!currentAnswer || isSubmitting}
              variant="romantic"
            >
              {currentQuestion === quizQuestions.length - 1 ? (
                <>
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="mr-2"
                    >
                      <Heart size={20} />
                    </motion.div>
                  ) : (
                    <Check className="mr-2" size={20} />
                  )}
                  {isSubmitting ? "Saving..." : "Complete Quiz"}
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="ml-2" size={20} />
                </>
              )}
            </Button>
          </motion.div>

          {/* Completion Status */}
          {isQuizComplete && currentQuestion === quizQuestions.length - 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-6 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Check className="text-green-500 mx-auto mb-4" size={48} />
                  </motion.div>
                  <h3 className="font-heading text-2xl text-green-800 mb-2">
                    Quiz Complete! 🎉
                  </h3>
                  <p className="text-green-700">
                    Click &quot;Complete Quiz&quot; to save your answers and return to the
                    home page.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
}
