-- Add stage column to missions table for tracking mission progress
-- Run this in Supabase SQL Editor

ALTER TABLE missions 
ADD COLUMN stage TEXT DEFAULT 'quiz' 
CHECK (stage IN ('quiz', 'letter', 'completed'));

-- Update existing missions to have 'quiz' stage by default
UPDATE missions SET stage = 'quiz' WHERE stage IS NULL;

-- Create index for stage lookups
CREATE INDEX idx_missions_stage ON missions(stage);

-- Add comments for documentation
COMMENT ON COLUMN missions.stage IS 'Current stage of the mission: quiz (default), letter, completed';
