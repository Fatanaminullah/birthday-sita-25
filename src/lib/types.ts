// Database types for Birthday Sita 25
export interface Mission {
  id: string
  slug: 'angel' | 'felis' | 'alda' | 'nanda' | 'valen' | 'velen'
  friend_name: string
  stage: 'quiz' | 'letter' | 'completed'
  question?: string
  hint?: string
  message?: string
  media_url?: string
  created_at: string
  updated_at: string
}

export interface FriendQuizResult {
  id: string
  friend_slug: string
  answers: {
    // Database format uses q1-q6 keys
    q1: 'A' | 'B'  // coffee
    q2: 'A' | 'B'  // mountain_or_beach
    q3: 'A' | 'B'  // sushi_or_ramen
    q4: 'A' | 'B'  // mall_or_nature
    q5: 'A' | 'B'  // outfit
    q6: 'A' | 'B'  // aesthetic
  }
  created_at: string
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export interface UploadResponse {
  path: string
  url: string
}

// Form data types
export interface MissionUpdateData {
  message?: string
  media_url?: string
  hint?: string
  question?: string
  stage?: 'quiz' | 'letter' | 'completed'
}

export interface QuizSubmissionData {
  friend_slug: string
  answers: {
    // Frontend format uses descriptive keys
    coffee: 'A' | 'B'
    mountain_or_beach: 'A' | 'B'
    sushi_or_ramen: 'A' | 'B'
    mall_or_nature: 'A' | 'B'
    outfit: 'A' | 'B'
    aesthetic: 'A' | 'B'
  }
}
