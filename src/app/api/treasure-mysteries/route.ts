import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const friendSlug = searchParams.get('friend_slug');

    if (!friendSlug) {
      return NextResponse.json(
        { error: 'Friend slug is required' },
        { status: 400 }
      );
    }

    const supabase = supabaseAdmin;

    // Get the treasure mystery data for this friend
    const { data: mysteryData, error } = await supabase
      .from('treasure_mysteries')
      .select('*')
      .eq('friend_slug', friendSlug)
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch mystery data' },
        { status: 500 }
      );
    }

    if (!mysteryData) {
      return NextResponse.json(
        { error: 'Mystery not found for this friend' },
        { status: 404 }
      );
    }

    return NextResponse.json({ mysteryData });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { friendSlug, guess, method } = body;

    if (!friendSlug || !guess) {
      return NextResponse.json(
        { error: 'Friend slug and guess are required' },
        { status: 400 }
      );
    }

    const supabase = supabaseAdmin;

    // Get the friend's actual name from missions table
    const { data: missionData, error: missionError } = await supabase
      .from('missions')
      .select('friend_name')
      .eq('slug', friendSlug)
      .single();

    if (missionError || !missionData) {
      return NextResponse.json(
        { error: 'Friend not found' },
        { status: 404 }
      );
    }

    const correctName = missionData.friend_name;
    
    // Normalize both names for comparison (case insensitive, trim whitespace)
    const normalizedGuess = guess.toLowerCase().trim();
    const normalizedCorrect = correctName.toLowerCase().trim();
    
    const isCorrect = normalizedGuess === normalizedCorrect;

    // Calculate score based on method
    let score = 0;
    if (isCorrect) {
      switch (method) {
        case 'direct':
          score = 100; // Maximum points for direct guess
          break;
        case 'hint':
          score = 75; // Good points for using hint
          break;
        case 'letter_reveal':
          score = 50; // Base points for using letter reveal
          break;
        default:
          score = 50;
      }
    }

    // Check if there's already a guessing progress record
    const { data: existingProgress } = await supabase
      .from('treasure_guessing_progress')
      .select('*')
      .eq('friend_slug', friendSlug)
      .single();

    if (existingProgress) {
      // Update existing progress
      const { error: updateError } = await supabase
        .from('treasure_guessing_progress')
        .update({
          current_guess: guess,
          is_solved: isCorrect,
          score: isCorrect ? score : existingProgress.score,
          last_attempt_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('friend_slug', friendSlug);

      if (updateError) {
        console.error('Progress update error:', updateError);
        return NextResponse.json(
          { error: 'Failed to update progress' },
          { status: 500 }
        );
      }
    } else {
      // Create new progress record
      const { error: insertError } = await supabase
        .from('treasure_guessing_progress')
        .insert({
          friend_slug: friendSlug,
          current_guess: guess,
          is_solved: isCorrect,
          score: isCorrect ? score : 0,
          guess_method: method,
          last_attempt_at: new Date().toISOString()
        });

      if (insertError) {
        console.error('Progress insert error:', insertError);
        return NextResponse.json(
          { error: 'Failed to save progress' },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      isCorrect,
      correctName,
      score: isCorrect ? score : 0,
      message: isCorrect 
        ? '🎉 Congratulations! You solved the mystery!' 
        : `Not quite right. The correct answer was "${correctName}". Try another treasure!`
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
