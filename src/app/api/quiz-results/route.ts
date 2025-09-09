import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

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

    const { data: result, error } = await supabase
      .from('friend_quiz_results')
      .insert({ friend_slug, answers })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, data: result })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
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
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
