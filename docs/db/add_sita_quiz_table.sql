-- Add table to store Sita's quiz answers
-- This replaces the hardcoded sitaAnswers in quiz.ts

CREATE TABLE sita_quiz_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  answers JSONB NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create index for JSONB answers
CREATE INDEX idx_sita_quiz_answers_answers ON sita_quiz_answers USING GIN (answers);

-- Constraint to ensure valid answer format (q1-q6 with A or B values)
ALTER TABLE sita_quiz_answers 
ADD CONSTRAINT valid_sita_answers_format 
CHECK (
  answers ? 'q1' AND answers ? 'q2' AND answers ? 'q3' AND 
  answers ? 'q4' AND answers ? 'q5' AND answers ? 'q6' AND
  answers->>'q1' IN ('A', 'B') AND
  answers->>'q2' IN ('A', 'B') AND
  answers->>'q3' IN ('A', 'B') AND
  answers->>'q4' IN ('A', 'B') AND
  answers->>'q5' IN ('A', 'B') AND
  answers->>'q6' IN ('A', 'B')
);

-- Create trigger for updated_at
CREATE TRIGGER update_sita_quiz_answers_updated_at BEFORE UPDATE
    ON sita_quiz_answers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE sita_quiz_answers ENABLE ROW LEVEL SECURITY;

-- RLS Policies for sita_quiz_answers table
CREATE POLICY "Allow read access to Sita's quiz answers" ON sita_quiz_answers
    FOR SELECT USING (true);

CREATE POLICY "Allow insert/update Sita's quiz answers" ON sita_quiz_answers
    FOR ALL USING (true);

-- Note: Only one record should exist in this table at a time
-- The application will handle this by checking for existing records before inserting
