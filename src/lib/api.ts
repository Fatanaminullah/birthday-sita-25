// API utility functions for Birthday Sita 25
import { Mission, FriendQuizResult, ApiResponse, UploadResponse, MissionUpdateData, QuizSubmissionData } from './types'

const API_BASE = '/api'

// Mission API calls
export async function getMissions(): Promise<Mission[]> {
  const response = await fetch(`${API_BASE}/missions`)
  const result: ApiResponse<Mission[]> = await response.json()
  
  if (!result.success) {
    throw new Error(result.error || 'Failed to fetch missions')
  }
  
  return result.data || []
}

export async function getMission(slug: string): Promise<Mission> {
  const response = await fetch(`${API_BASE}/missions/${slug}`)
  const result: ApiResponse<Mission> = await response.json()
  
  if (!result.success) {
    throw new Error(result.error || 'Failed to fetch mission')
  }
  
  return result.data!
}

export async function updateMission(slug: string, data: MissionUpdateData): Promise<Mission> {
  const response = await fetch(`${API_BASE}/missions/${slug}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  
  const result: ApiResponse<Mission> = await response.json()
  
  if (!result.success) {
    throw new Error(result.error || 'Failed to update mission')
  }
  
  return result.data!
}

// Quiz API calls
export async function submitQuizResults(data: QuizSubmissionData): Promise<FriendQuizResult> {
  const response = await fetch(`${API_BASE}/quiz-results`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  
  const result: ApiResponse<FriendQuizResult> = await response.json()
  
  if (!result.success) {
    throw new Error(result.error || 'Failed to submit quiz results')
  }
  
  return result.data!
}

export async function getQuizResults(): Promise<FriendQuizResult[]> {
  const response = await fetch(`${API_BASE}/quiz-results`)
  const result: ApiResponse<FriendQuizResult[]> = await response.json()
  
  if (!result.success) {
    throw new Error(result.error || 'Failed to fetch quiz results')
  }
  
  return result.data || []
}

// File upload
export async function uploadFile(file: File, friendSlug: string): Promise<UploadResponse> {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('friendSlug', friendSlug)
  
  const response = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData,
  })
  
  const result: ApiResponse<UploadResponse> = await response.json()
  
  if (!result.success) {
    throw new Error(result.error || 'Failed to upload file')
  }
  
  return result.data!
}

// Utility function to calculate quiz score
export function calculateQuizScore(friendAnswers: Record<string, string>, sitaAnswers: Record<string, string>): number {
  const questions = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6']
  let correct = 0
  
  questions.forEach(q => {
    if (friendAnswers[q] === sitaAnswers[q]) {
      correct++
    }
  })
  
  return Math.round((correct / questions.length) * 100)
}
