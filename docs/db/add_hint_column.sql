-- Mission Flow Enhancement: Add hint column to missions table
-- Run this in Supabase SQL Editor

-- Add hint column to missions table (using correct column name 'slug')
ALTER TABLE missions ADD COLUMN IF NOT EXISTS hint TEXT;

-- Update any existing missions to have default empty hint
UPDATE missions SET hint = '' WHERE hint IS NULL;

-- Verify the schema update
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'missions' 
ORDER BY ordinal_position;
