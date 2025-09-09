-- Complete Mission Schema for Supabase
-- This file contains the full schema for the missions functionality
-- Run this if setting up a fresh database

-- Create missions table
CREATE TABLE IF NOT EXISTS missions (
    id SERIAL PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    stage TEXT DEFAULT 'quiz' CHECK (stage IN ('quiz', 'letter', 'completed')),
    message TEXT,
    media_url TEXT,
    hint TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create friend_quiz_results table 
CREATE TABLE IF NOT EXISTS friend_quiz_results (
    id SERIAL PRIMARY KEY,
    friend_slug TEXT NOT NULL,
    q1 TEXT CHECK (q1 IN ('A', 'B')),
    q2 TEXT CHECK (q2 IN ('A', 'B')),
    q3 TEXT CHECK (q3 IN ('A', 'B')),
    q4 TEXT CHECK (q4 IN ('A', 'B')),
    q5 TEXT CHECK (q5 IN ('A', 'B')),
    q6 TEXT CHECK (q6 IN ('A', 'B')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Ensure all questions are answered
    CONSTRAINT valid_answers_format CHECK (
        q1 IS NOT NULL AND q2 IS NOT NULL AND q3 IS NOT NULL AND 
        q4 IS NOT NULL AND q5 IS NOT NULL AND q6 IS NOT NULL
    )
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_missions_slug ON missions(slug);
CREATE INDEX IF NOT EXISTS idx_missions_stage ON missions(stage);
CREATE INDEX IF NOT EXISTS idx_quiz_results_friend_slug ON friend_quiz_results(friend_slug);

-- Enable Row Level Security (optional, adjust policies as needed)
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE friend_quiz_results ENABLE ROW LEVEL SECURITY;

-- Basic policies (adjust based on your authentication setup)
-- These allow read/write access - modify based on your security requirements
CREATE POLICY IF NOT EXISTS "Allow all operations on missions" ON missions
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY IF NOT EXISTS "Allow all operations on friend_quiz_results" ON friend_quiz_results
    FOR ALL USING (true) WITH CHECK (true);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add trigger to update updated_at on missions table
DROP TRIGGER IF EXISTS update_missions_updated_at ON missions;
CREATE TRIGGER update_missions_updated_at
    BEFORE UPDATE ON missions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
