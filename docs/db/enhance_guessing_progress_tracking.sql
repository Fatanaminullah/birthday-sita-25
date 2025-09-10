-- Enhancement: Better tracking for unified treasure guessing flow
-- Run this in Supabase SQL Editor

-- First, let's check what columns actually exist
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'treasure_guessing_progress' 
ORDER BY ordinal_position;

-- Add method tracking to better understand how each treasure was unlocked
ALTER TABLE treasure_guessing_progress 
ADD COLUMN IF NOT EXISTS unlock_method TEXT DEFAULT 'not_unlocked' 
CHECK (unlock_method IN ('not_unlocked', 'direct_guess', 'hint_only', 'letter_first', 'letter_both', 'letter_hint'));

-- Add timestamp for when treasure was unlocked
ALTER TABLE treasure_guessing_progress 
ADD COLUMN IF NOT EXISTS unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NULL;

-- Add total score field for better tracking (though we can calculate this)
ALTER TABLE treasure_guessing_progress 
ADD COLUMN IF NOT EXISTS session_attempts JSONB DEFAULT '[]';

-- Check if the table has any data before updating
DO $$
BEGIN
    -- Only update if the table has data and the columns exist
    IF EXISTS (SELECT 1 FROM treasure_guessing_progress LIMIT 1) THEN
        -- Check if is_guessed column exists before using it
        IF EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_name = 'treasure_guessing_progress' 
                  AND column_name = 'is_guessed') THEN
            
            UPDATE treasure_guessing_progress 
            SET unlock_method = CASE 
                WHEN is_guessed AND guessed_correctly AND NOT hint_revealed AND NOT revealed_first_letter THEN 'direct_guess'
                WHEN is_guessed AND hint_revealed AND NOT revealed_first_letter THEN 'hint_only'
                WHEN is_guessed AND revealed_first_letter AND NOT revealed_last_letter AND NOT hint_revealed THEN 'letter_first'
                WHEN is_guessed AND revealed_first_letter AND revealed_last_letter THEN 'letter_both'
                WHEN is_guessed AND revealed_first_letter AND hint_revealed THEN 'letter_hint'
                ELSE 'not_unlocked'
            END;

            -- Set unlocked_at for already completed treasures
            UPDATE treasure_guessing_progress 
            SET unlocked_at = updated_at 
            WHERE is_guessed = true AND unlocked_at IS NULL;
            
        ELSE
            RAISE NOTICE 'Column is_guessed does not exist, skipping data migration';
        END IF;
    ELSE
        RAISE NOTICE 'No existing data to migrate';
    END IF;
END $$;

-- Add comments for documentation
COMMENT ON COLUMN treasure_guessing_progress.unlock_method IS 'Method used to unlock: direct_guess, hint_only, letter_first, letter_both, letter_hint, not_unlocked';
COMMENT ON COLUMN treasure_guessing_progress.unlocked_at IS 'Timestamp when treasure was successfully unlocked';
COMMENT ON COLUMN treasure_guessing_progress.session_attempts IS 'Array of attempt details for analytics: [{method, guess, correct, timestamp}]';

-- Create index for unlock method lookups (only if column was added successfully)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns 
              WHERE table_name = 'treasure_guessing_progress' 
              AND column_name = 'unlock_method') THEN
        CREATE INDEX IF NOT EXISTS idx_treasure_progress_unlock_method ON treasure_guessing_progress(unlock_method);
    END IF;
END $$;

-- Create index for unlocked_at for timeline queries (only if column was added successfully)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns 
              WHERE table_name = 'treasure_guessing_progress' 
              AND column_name = 'unlocked_at') THEN
        CREATE INDEX IF NOT EXISTS idx_treasure_progress_unlocked_at ON treasure_guessing_progress(unlocked_at);
    END IF;
END $$;

-- Final verification of the schema
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'treasure_guessing_progress' 
ORDER BY ordinal_position;
