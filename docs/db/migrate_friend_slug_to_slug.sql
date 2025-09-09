-- Migration: Rename friend_slug column to slug in missions table
-- Run this in Supabase SQL Editor
-- This migration updates the existing missions table structure

-- Step 1: Rename the column from friend_slug to slug
ALTER TABLE missions RENAME COLUMN friend_slug TO slug;

-- Step 2: Update the unique constraint if it exists
ALTER TABLE missions DROP CONSTRAINT IF EXISTS missions_friend_slug_key;
ALTER TABLE missions ADD CONSTRAINT missions_slug_key UNIQUE (slug);

-- Step 3: Update any indexes
DROP INDEX IF EXISTS idx_missions_friend_slug;
CREATE INDEX IF NOT EXISTS idx_missions_slug ON missions(slug);

-- Step 4: Verify the change
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'missions' 
ORDER BY ordinal_position;
