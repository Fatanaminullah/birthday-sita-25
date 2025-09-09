// Database types for Birthday Sita 25
export interface Mission {
  id: string
  slug: 'angel' | 'felis' | 'alda' | 'nanda' | 'valen' | 'velen'
  friend_name: string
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
    coffee: 'A' | 'B'
    mountain_or_beach: 'A' | 'B'
    sushi_or_ramen: 'A' | 'B'
    mall_or_nature: 'A' | 'B'
    outfit: 'A' | 'B'
    aesthetic: 'A' | 'B'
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
  question?: string
}

export interface QuizSubmissionData {
  friend_slug: string
  answers: {
    coffee: 'A' | 'B'
    mountain_or_beach: 'A' | 'B'
    sushi_or_ramen: 'A' | 'B'
    mall_or_nature: 'A' | 'B'
    outfit: 'A' | 'B'
    aesthetic: 'A' | 'B'
  }
}
