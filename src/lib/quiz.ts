export interface QuizOption {
  id: string
  label: string
  image: string
}

export interface QuizQuestion {
  id: number
  key: string
  question: string
  correct: string
  options: QuizOption[]
}

export interface QuizAnswers {
  coffee: 'A' | 'B'
  mountain_or_beach: 'A' | 'B'
  sushi_or_ramen: 'A' | 'B'
  mall_or_nature: 'A' | 'B'
  outfit: 'A' | 'B'
  aesthetic: 'A' | 'B'
}

// Quiz data with actual images
export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    key: "coffee",
    question: "Coffee or Non-Coffee?",
    correct: "B",
    options: [
      { id: "A", label: "Coffee", image: "/quiz/coffee.jpeg" },
      { id: "B", label: "Non Coffee", image: "/quiz/non-coffee.jpeg" }
    ]
  },
  {
    id: 2,
    key: "mountain_or_beach",
    question: "Mountain or Beach?",
    correct: "B",
    options: [
      { id: "A", label: "Mountain", image: "/quiz/mountain.jpeg" },
      { id: "B", label: "Beach", image: "/quiz/beach.jpeg" }
    ]
  },
  {
    id: 3,
    key: "sushi_or_ramen",
    question: "Sushi or Ramen?",
    correct: "A",
    options: [
      { id: "A", label: "Sushi", image: "/quiz/sushi.jpeg" },
      { id: "B", label: "Ramen", image: "/quiz/ramen.jpeg" }
    ]
  },
  {
    id: 4,
    key: "mall_or_nature",
    question: "Mall or Nature?",
    correct: "A",
    options: [
      { id: "A", label: "Mall", image: "/quiz/mall.jpeg" },
      { id: "B", label: "Nature", image: "/quiz/nature.jpeg" }
    ]
  },
  {
    id: 5,
    key: "outfit",
    question: "Outfit A or Outfit B?",
    correct: "B",
    options: [
      { id: "A", label: "Outfit A", image: "/quiz/outfitA.jpeg" },
      { id: "B", label: "Outfit B", image: "/quiz/outfitB.jpeg" }
    ]
  },
  {
    id: 6,
    key: "aesthetic",
    question: "Aesthetic A or Aesthetic B?",
    correct: "A",
    options: [
      { id: "A", label: "Aesthetic A", image: "/quiz/aestheticA.jpeg" },
      { id: "B", label: "Aesthetic B", image: "/quiz/aestheticB.jpeg" }
    ]
  }
]

// Sita's actual answers (to compare against friends' answers)
export const sitaAnswers: QuizAnswers = {
  coffee: 'B', // Non Coffee
  mountain_or_beach: 'B', // Beach
  sushi_or_ramen: 'A', // Sushi
  mall_or_nature: 'A', // Mall
  outfit: 'B', // Outfit B
  aesthetic: 'A'  // Aesthetic A
}

// Utility function to transform database format (q1-q6) to descriptive format
export function transformQuizAnswersFromDB(dbAnswers: Record<string, 'A' | 'B'>): QuizAnswers {
  return {
    coffee: dbAnswers.q1,
    mountain_or_beach: dbAnswers.q2,
    sushi_or_ramen: dbAnswers.q3,
    mall_or_nature: dbAnswers.q4,
    outfit: dbAnswers.q5,
    aesthetic: dbAnswers.q6
  }
}

// Utility function to transform descriptive format to database format (q1-q6)
export function transformQuizAnswersToDB(answers: QuizAnswers): Record<string, 'A' | 'B'> {
  return {
    q1: answers.coffee,
    q2: answers.mountain_or_beach,
    q3: answers.sushi_or_ramen,
    q4: answers.mall_or_nature,
    q5: answers.outfit,
    q6: answers.aesthetic
  }
}
