-- Birthday Sita 25 - Complete Database Schema
-- Copy this entire file to Supabase SQL Editor

-- Create missions table
CREATE TABLE missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug IN ('angel', 'felis', 'alda', 'nanda', 'valen', 'velen')),
  friend_name TEXT NOT NULL,
  question TEXT,
  hint TEXT,
  message TEXT,
  media_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create index for faster slug lookups
CREATE INDEX idx_missions_slug ON missions(slug);

-- Create trigger function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
CREATE TRIGGER update_missions_updated_at BEFORE UPDATE
    ON missions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create friend_quiz_results table
CREATE TABLE friend_quiz_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  friend_slug TEXT NOT NULL REFERENCES missions(slug) ON DELETE CASCADE,
  answers JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create index for friend_slug lookups
CREATE INDEX idx_friend_quiz_results_friend_slug ON friend_quiz_results(friend_slug);

-- Create index for JSONB answers
CREATE INDEX idx_friend_quiz_results_answers ON friend_quiz_results USING GIN (answers);

-- Constraint to ensure valid answer format
ALTER TABLE friend_quiz_results 
ADD CONSTRAINT valid_answers_format 
CHECK (
  answers ? 'q1' AND answers ? 'q2' AND answers ? 'q3' AND 
  answers ? 'q4' AND answers ? 'q5' AND answers ? 'q6'
);

-- Enable Row Level Security
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE friend_quiz_results ENABLE ROW LEVEL SECURITY;

-- RLS Policies for missions table
CREATE POLICY "Allow read access to all missions" ON missions
    FOR SELECT USING (true);

CREATE POLICY "Allow insert/update missions" ON missions
    FOR ALL USING (true);

-- RLS Policies for friend_quiz_results table
CREATE POLICY "Allow read access to all quiz results" ON friend_quiz_results
    FOR SELECT USING (true);

CREATE POLICY "Allow insert quiz results" ON friend_quiz_results
    FOR INSERT WITH CHECK (true);

-- Insert initial friends data
INSERT INTO missions (slug, friend_name, hint) VALUES
('angel', 'Angel', 'The one who always brings light to every room 👼'),
('felis', 'Felis', 'The one with the biggest heart and warmest hugs 🤗'),
('alda', 'Alda', 'The one who makes everyone laugh until their cheeks hurt 😄'),
('nanda', 'Nanda', 'The one who always knows the right words to say 💭'),
('valen', 'Valen', 'The one who turns ordinary moments into adventures 🌟'),
('velen', 'Velen', 'The one who makes every day feel like a celebration 🎉');

-- Create storage bucket for media uploads
INSERT INTO storage.buckets (id, name, public) 
VALUES ('media-uploads', 'media-uploads', true);

-- Storage policies
CREATE POLICY "Allow public read access" ON storage.objects
FOR SELECT USING (bucket_id = 'media-uploads');

CREATE POLICY "Allow authenticated uploads" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'media-uploads');

CREATE POLICY "Allow users to update their own files" ON storage.objects
FOR UPDATE USING (bucket_id = 'media-uploads');

CREATE POLICY "Allow users to delete their own files" ON storage.objects
FOR DELETE USING (bucket_id = 'media-uploads');
