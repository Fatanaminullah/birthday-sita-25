export interface QuizQuestion {
  id: string
  question: string
  option1: {
    text: string
    image: string
  }
  option2: {
    text: string
    image: string
  }
}

export interface QuizAnswers {
  q1: 'option1' | 'option2'
  q2: 'option1' | 'option2'
  q3: 'option1' | 'option2'
  q4: 'option1' | 'option2'
  q5: 'option1' | 'option2'
  q6: 'option1' | 'option2'
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What would Sita choose for a perfect evening?',
    option1: {
      text: 'Cozy movie night at home',
      image: '/images/quiz/movie-night.jpg'
    },
    option2: {
      text: 'Romantic dinner under the stars',
      image: '/images/quiz/dinner-stars.jpg'
    }
  },
  {
    id: 'q2',
    question: 'What type of gift makes Sita happiest?',
    option1: {
      text: 'Handwritten letter with memories',
      image: '/images/quiz/handwritten-letter.jpg'
    },
    option2: {
      text: 'Beautiful jewelry or accessories',
      image: '/images/quiz/jewelry.jpg'
    }
  },
  {
    id: 'q3',
    question: 'Sita\'s ideal vacation destination?',
    option1: {
      text: 'Peaceful beach with sunset views',
      image: '/images/quiz/beach-sunset.jpg'
    },
    option2: {
      text: 'Mountain cabin with cozy fireplace',
      image: '/images/quiz/mountain-cabin.jpg'
    }
  },
  {
    id: 'q4',
    question: 'What describes Sita\'s personality best?',
    option1: {
      text: 'Adventurous and spontaneous',
      image: '/images/quiz/adventurous.jpg'
    },
    option2: {
      text: 'Thoughtful and caring',
      image: '/images/quiz/caring.jpg'
    }
  },
  {
    id: 'q5',
    question: 'Sita\'s favorite way to spend a Sunday?',
    option1: {
      text: 'Exploring new places in the city',
      image: '/images/quiz/city-exploration.jpg'
    },
    option2: {
      text: 'Reading a book in a cozy corner',
      image: '/images/quiz/reading-book.jpg'
    }
  },
  {
    id: 'q6',
    question: 'What makes Sita smile the most?',
    option1: {
      text: 'Surprise visits from loved ones',
      image: '/images/quiz/surprise-visit.jpg'
    },
    option2: {
      text: 'Achieving a personal goal',
      image: '/images/quiz/achievement.jpg'
    }
  }
]

// Sita's actual answers (to compare against friends' answers)
export const sitaAnswers: QuizAnswers = {
  q1: 'option2', // Romantic dinner under the stars
  q2: 'option1', // Handwritten letter with memories
  q3: 'option1', // Peaceful beach with sunset views
  q4: 'option2', // Thoughtful and caring
  q5: 'option1', // Exploring new places in the city
  q6: 'option1'  // Surprise visits from loved ones
}
