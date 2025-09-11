import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('treasure_guessing_progress')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Error fetching treasure progress:', error)
      return NextResponse.json(
        { error: 'Failed to fetch treasure progress' },
        { status: 500 }
      )
    }

    // Transform the data to match the expected format
    const progressData = data?.map(item => ({
      friend_slug: item.friend_slug,
      revealed_first_letter: item.revealed_first_letter || false,
      revealed_last_letter: item.revealed_last_letter || false,
      hint_revealed: item.hint_revealed || false,
      is_unlocked: item.is_guessed || false, // Map is_guessed to is_unlocked
      guessed_correctly: item.guessed_correctly || false,
      points_earned: item.points_earned || 0,
      attempt_count: item.attempt_count || 0
    })) || []

    return NextResponse.json({
      success: true,
      data: progressData
    })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    console.error('Unexpected error:', errorMessage)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { friendSlug, method, points, isCorrect } = await request.json()

    if (!friendSlug) {
      return NextResponse.json(
        { error: 'Friend slug is required' },
        { status: 400 }
      )
    }

    // Update or insert progress
    const { data, error } = await supabase
      .from('treasure_guessing_progress')
      .upsert(
        {
          friend_slug: friendSlug,
          is_guessed: true,
          guessed_correctly: isCorrect || false,
          points_earned: points || 0,
          hint_revealed: method === 'hint' || method === 'letter_hint',
          revealed_first_letter: method?.includes('letter'),
          revealed_last_letter: method === 'letter_both',
          attempt_count: 1, // We can improve this later to increment
          updated_at: new Date().toISOString()
        },
        {
          onConflict: 'friend_slug'
        }
      )
      .select()

    if (error) {
      console.error('Error updating treasure progress:', error)
      return NextResponse.json(
        { error: 'Failed to update treasure progress' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: data?.[0] || null
    })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    console.error('Unexpected error:', errorMessage)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
