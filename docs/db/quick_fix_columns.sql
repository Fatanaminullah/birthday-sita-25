-- Quick fix for missing columns in treasure_guessing_progress table
-- Run this in Supabase SQL Editor immediately

-- Check current table structure first
SELECT 'Current columns:' as info;
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_schema = 'public' 
AND table_name = 'treasure_guessing_progress'
ORDER BY ordinal_position;

-- Add all missing columns that the API requires
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS hint_revealed BOOLEAN DEFAULT false;
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS revealed_first_letter BOOLEAN DEFAULT false;
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS revealed_last_letter BOOLEAN DEFAULT false;
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS is_guessed BOOLEAN DEFAULT false;
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS guessed_correctly BOOLEAN DEFAULT false;
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS points_earned INTEGER DEFAULT 0;
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS attempt_count INTEGER DEFAULT 0;
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now());
ALTER TABLE treasure_guessing_progress ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now());

-- Verify the columns were added
SELECT 'Updated columns:' as info;
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_schema = 'public' 
AND table_name = 'treasure_guessing_progress'
ORDER BY ordinal_position;

-- Success message
SELECT 'All required columns have been added successfully!' as result;
