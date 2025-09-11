"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuizCard } from "@/components";
import { quizQuestions, type QuizAnswers } from "@/lib/quiz";

interface QuizSectionProps {
  friendName: string;
  currentQuestion: number;
  answers: Partial<QuizAnswers>;
  isSubmittingQuiz: boolean;
  onAnswerSelect: (questionKey: string, answer: "A" | "B") => void;
  onPrevQuestion: () => void;
  onNextQuestion: () => void;
}

export function QuizSection({
  friendName,
  currentQuestion,
  answers,
  isSubmittingQuiz,
  onAnswerSelect,
  onPrevQuestion,
  onNextQuestion,
}: QuizSectionProps) {
  return (
    <motion.div
      key={`question-${currentQuestion}`}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
    >
      <QuizCard
        question={{
          id: quizQuestions[currentQuestion].id,
          key: quizQuestions[currentQuestion].key,
          question: quizQuestions[currentQuestion].question,
          correct: quizQuestions[currentQuestion].correct,
          options: quizQuestions[currentQuestion].options,
          selectedAnswer:
            answers[quizQuestions[currentQuestion].key as keyof QuizAnswers],
        }}
        onAnswer={(questionKey: string, optionId: string) =>
          onAnswerSelect(questionKey, optionId as "A" | "B")
        }
      />

      <div className="flex justify-between mt-8">
        <Button
          onClick={onPrevQuestion}
          disabled={currentQuestion === 0}
          variant="outline"
          className="bg-white/95 backdrop-blur-sm border-2 border-gray-300 text-gray-800 font-semibold hover:bg-gray-50 hover:border-gray-400"
        >
          Previous
        </Button>

        <Button
          onClick={onNextQuestion}
          disabled={
            !answers[quizQuestions[currentQuestion].key as keyof QuizAnswers] ||
            isSubmittingQuiz
          }
          className="bg-rose-600 hover:bg-rose-700 text-white font-semibold border-0"
        >
          {isSubmittingQuiz ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="mr-2"
            >
              <Heart size={20} />
            </motion.div>
          ) : null}
          {currentQuestion === quizQuestions.length - 1
            ? isSubmittingQuiz
              ? "Submitting..."
              : "Complete Quiz"
            : "Next Question"}
        </Button>
      </div>
    </motion.div>
  );
}
