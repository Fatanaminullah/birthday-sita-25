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
    q1: 'option1' | 'option2'
    q2: 'option1' | 'option2'
    q3: 'option1' | 'option2'
    q4: 'option1' | 'option2'
    q5: 'option1' | 'option2'
    q6: 'option1' | 'option2'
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
    q1: 'option1' | 'option2'
    q2: 'option1' | 'option2'
    q3: 'option1' | 'option2'
    q4: 'option1' | 'option2'
    q5: 'option1' | 'option2'
    q6: 'option1' | 'option2'
  }
}
