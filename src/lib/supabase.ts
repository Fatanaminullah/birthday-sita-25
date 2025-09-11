import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Client for browser usage
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client for server-side operations
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Types for our database
export interface Mission {
  id: string
  slug: string
  friend_name: string
  question: string | null
  hint: string | null
  message: string | null
  media_url: string | null
  created_at: string
}

export interface FriendQuizResult {
  id: string
  friend_slug: string
  answers: Record<string, string>
  created_at: string
}
