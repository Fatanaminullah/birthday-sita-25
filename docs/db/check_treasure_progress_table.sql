-- Check treasure_guessing_progress table structure
-- Run this in Supabase SQL Editor to see the current state

-- Check if table exists
SELECT EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name = 'treasure_guessing_progress'
) AS table_exists;

-- Show current columns in treasure_guessing_progress table
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_schema = 'public'
AND table_name = 'treasure_guessing_progress' 
ORDER BY ordinal_position;

-- Show any existing data
SELECT count(*) as total_records FROM treasure_guessing_progress;

-- Show sample data if any exists
SELECT * FROM treasure_guessing_progress LIMIT 5;
