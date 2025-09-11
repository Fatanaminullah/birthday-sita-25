'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

// Quiz questions data
const quizQuestions = [
  {
    id: 1,
    key: "q1",
    question: "Coffee or Non-Coffee?",
    options: [
      { id: "A", label: "Coffee", image: "/quiz/coffee.jpeg" },
      { id: "B", label: "Non Coffee", image: "/quiz/non-coffee.jpeg" }
    ]
  },
  {
    id: 2,
    key: "q2", 
    question: "Mountain or Beach?",
    options: [
      { id: "A", label: "Mountain", image: "/quiz/mountain.jpeg" },
      { id: "B", label: "Beach", image: "/quiz/beach.jpeg" }
    ]
  },
  {
    id: 3,
    key: "q3",
    question: "Sushi or Ramen?", 
    options: [
      { id: "A", label: "Sushi", image: "/quiz/sushi.jpeg" },
      { id: "B", label: "Ramen", image: "/quiz/ramen.jpeg" }
    ]
  },
  {
    id: 4,
    key: "q4",
    question: "Mall or Nature?",
    options: [
      { id: "A", label: "Mall", image: "/quiz/mall.jpeg" },
      { id: "B", label: "Nature", image: "/quiz/nature.jpeg" }
    ]
  },
  {
    id: 5,
    key: "q5", 
    question: "Outfit A or Outfit B?",
    options: [
      { id: "A", label: "Outfit A", image: "/quiz/outfitA.jpeg" },
      { id: "B", label: "Outfit B", image: "/quiz/outfitB.jpeg" }
    ]
  },
  {
    id: 6,
    key: "q6",
    question: "Aesthetic A or Aesthetic B?",
    options: [
      { id: "A", label: "Aesthetic A", image: "/quiz/aestheticA.jpeg" },
      { id: "B", label: "Aesthetic B", image: "/quiz/aestheticB.jpeg" }
    ]
  }
];

interface QuizResultsDisplayProps {
  friendName: string;
  quizData: { answers: Record<string, string> };
}

export const QuizResultsDisplay = ({ friendName, quizData }: QuizResultsDisplayProps) => {
  return (
    <div className="bg-gray-50 border-2 border-gray-400 rounded-xl p-4 max-h-96 overflow-y-auto">
      <h4 className="text-black font-bold mb-4 text-center text-lg">
        📊 {friendName}&apos;s Quiz Answers
      </h4>
      {quizData ? (
        <div className="space-y-6">
          {quizQuestions.map((question) => {
            const friendAnswer = quizData.answers[question.key];
            return (
              <div key={question.id} className="space-y-2">
                <h5 className="text-black font-semibold text-sm text-center mb-3">
                  {question.question}
                </h5>
                <div className="grid grid-cols-2 gap-3">
                  {question.options.map((option) => {
                    const isSelected = friendAnswer === option.id;
                    return (
                      <div
                        key={option.id}
                        className={`relative rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                          isSelected 
                            ? 'border-primary ring-2 ring-primary/30 shadow-lg' 
                            : 'border-gray-300 opacity-60'
                        }`}
                      >
                        <Image
                          src={option.image}
                          alt={option.label}
                          width={120}
                          height={160}
                          className="w-full aspect-[3/4] object-cover"
                        />
                        <div className={`absolute inset-0 flex items-center justify-center ${
                          isSelected 
                            ? 'bg-primary/20' 
                            : 'bg-gray-500/20'
                        }`}>
                          <span className={`text-xs font-bold px-2 py-1 rounded ${
                            isSelected 
                              ? 'bg-primary text-white' 
                              : 'bg-gray-600 text-white'
                          }`}>
                            {option.label}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="absolute top-1 right-1">
                            <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-bold">✓</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-black font-bold">
            {friendName} hasn&apos;t completed the quiz yet.
          </p>
        </div>
      )}
    </div>
  );
};
