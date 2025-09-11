import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { transformQuizAnswersToDB } from '@/lib/quiz'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { friend_slug, answers } = body

    // Validate friend_slug
    const validSlugs = ['angel', 'felis', 'alda', 'nanda', 'valen', 'velen']
    if (!validSlugs.includes(friend_slug)) {
      return NextResponse.json(
        { success: false, error: 'Invalid friend slug' },
        { status: 400 }
      )
    }

    // Validate answers format
    const requiredQuestions = ['coffee', 'mountain_or_beach', 'sushi_or_ramen', 'mall_or_nature', 'outfit', 'aesthetic']
    const hasAllAnswers = requiredQuestions.every(q => 
      answers[q] && (answers[q] === 'A' || answers[q] === 'B')
    )
    
    if (!hasAllAnswers) {
      return NextResponse.json(
        { success: false, error: 'All questions must be answered with valid options (A or B)' },
        { status: 400 }
      )
    }

    // Transform answers from descriptive keys to q1-q6 format for database
    const transformedAnswers = transformQuizAnswersToDB(answers)

    // Check if this friend has already submitted results
    const { data: existingResult } = await supabase
      .from('friend_quiz_results')
      .select('id')
      .eq('friend_slug', friend_slug)
      .single()

    if (existingResult) {
      return NextResponse.json(
        { success: false, error: 'Quiz results already submitted for this friend' },
        { status: 409 }
      )
    }

    // Submit quiz results
    const { data: result, error } = await supabase
      .from('friend_quiz_results')
      .insert({ friend_slug, answers: transformedAnswers })
      .select()
      .single()

    if (error) throw error

    // Update mission stage to 'letter' after successful quiz submission
    const { error: missionError } = await supabase
      .from('missions')
      .update({ stage: 'letter' })
      .eq('slug', friend_slug)

    if (missionError) {
      console.error('Error updating mission stage:', missionError)
      // Don't fail the request if mission update fails - quiz is still submitted
    }

    return NextResponse.json({ success: true, data: result })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const { data: results, error } = await supabase
      .from('friend_quiz_results')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) throw error

    return NextResponse.json({ success: true, data: results })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    )
  }
}
