import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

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
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('API error:', errorMessage);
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

    // Calculate score based on method (matching the flow document)
    let score = 0;
    if (isCorrect) {
      switch (method) {
        case 'direct':
          score = 3; // Direct guess without clues
          break;
        case 'hint':
          score = 2; // Used hint only
          break;
        case 'letter_reveal':
          score = 1; // Used letter reveals
          break;
        default:
          score = 1;
      }
    }

    // Update progress via treasure-progress API
    const progressResponse = await fetch(`${request.url.split('/api/')[0]}/api/treasure-progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        friendSlug,
        method,
        points: score,
        isCorrect
      })
    });

    if (!progressResponse.ok) {
      console.error('Failed to update progress');
    }

    return NextResponse.json({
      isCorrect,
      correctName,
      score,
      message: isCorrect 
        ? `🎉 Amazing! This treasure is from ${correctName}! You earned ${score} points!` 
        : `Close! The answer was ${correctName}. The treasure is now unlocked for you! 💕`
    });

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('API error:', errorMessage);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
