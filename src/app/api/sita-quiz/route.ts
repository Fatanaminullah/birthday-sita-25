import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

export async function GET() {
  try {
    // Get Sita's quiz answers (should only be one record)
    const { data, error } = await supabase
      .from('sita_quiz_answers')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (error && error.code !== 'PGRST116') { // PGRST116 is "not found" error
      console.error('Database error:', error)
      return NextResponse.json({ error: 'Failed to fetch quiz answers' }, { status: 500 })
    }

    return NextResponse.json({ 
      success: true, 
      data: data || null 
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { answers } = body

    if (!answers) {
      return NextResponse.json({ error: 'Answers are required' }, { status: 400 })
    }

    // Validate answers format
    const requiredKeys = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6']
    const validValues = ['A', 'B']
    
    for (const key of requiredKeys) {
      if (!answers[key] || !validValues.includes(answers[key])) {
        return NextResponse.json({ 
          error: `Invalid answer for ${key}. Must be 'A' or 'B'` 
        }, { status: 400 })
      }
    }

    // Check if Sita already has answers
    const { data: existingData } = await supabase
      .from('sita_quiz_answers')
      .select('id')
      .limit(1)
      .single()

    if (existingData) {
      // Update existing record
      const { data, error } = await supabase
        .from('sita_quiz_answers')
        .update({
          answers: answers,
          completed_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', existingData.id)
        .select()
        .single()

      if (error) {
        console.error('Database error:', error)
        return NextResponse.json({ error: 'Failed to update quiz answers' }, { status: 500 })
      }

      return NextResponse.json({ 
        success: true, 
        data,
        message: 'Quiz answers updated successfully' 
      })
    } else {
      // Insert new record
      const { data, error } = await supabase
        .from('sita_quiz_answers')
        .insert({
          answers: answers,
          completed_at: new Date().toISOString()
        })
        .select()
        .single()

      if (error) {
        console.error('Database error:', error)
        return NextResponse.json({ error: 'Failed to save quiz answers' }, { status: 500 })
      }

      return NextResponse.json({ 
        success: true, 
        data,
        message: 'Quiz answers saved successfully' 
      })
    }
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
