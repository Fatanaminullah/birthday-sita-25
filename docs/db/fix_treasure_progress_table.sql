-- Fix treasure_guessing_progress table structure
-- Run this in Supabase SQL Editor to ensure all columns exist

-- First check current state
SELECT 'Current table structure:' as status;
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_schema = 'public'
AND table_name = 'treasure_guessing_progress' 
ORDER BY ordinal_position;

-- Ensure the table exists with all required columns
CREATE TABLE IF NOT EXISTS treasure_guessing_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  friend_slug TEXT NOT NULL,
  revealed_first_letter BOOLEAN DEFAULT false,
  revealed_last_letter BOOLEAN DEFAULT false,
  hint_revealed BOOLEAN DEFAULT false,
  is_guessed BOOLEAN DEFAULT false,
  guessed_correctly BOOLEAN DEFAULT false,
  points_earned INTEGER DEFAULT 0 CHECK (points_earned >= 0 AND points_earned <= 3),
  attempt_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Add any missing columns one by one (safe to run multiple times)
DO $$
BEGIN
    -- Add hint_revealed column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'hint_revealed') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN hint_revealed BOOLEAN DEFAULT false;
        RAISE NOTICE 'Added hint_revealed column';
    ELSE
        RAISE NOTICE 'hint_revealed column already exists';
    END IF;

    -- Add revealed_first_letter column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'revealed_first_letter') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN revealed_first_letter BOOLEAN DEFAULT false;
        RAISE NOTICE 'Added revealed_first_letter column';
    ELSE
        RAISE NOTICE 'revealed_first_letter column already exists';
    END IF;

    -- Add revealed_last_letter column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'revealed_last_letter') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN revealed_last_letter BOOLEAN DEFAULT false;
        RAISE NOTICE 'Added revealed_last_letter column';
    ELSE
        RAISE NOTICE 'revealed_last_letter column already exists';
    END IF;

    -- Add is_guessed column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'is_guessed') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN is_guessed BOOLEAN DEFAULT false;
        RAISE NOTICE 'Added is_guessed column';
    ELSE
        RAISE NOTICE 'is_guessed column already exists';
    END IF;
    
    -- Add guessed_correctly column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'guessed_correctly') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN guessed_correctly BOOLEAN DEFAULT false;
        RAISE NOTICE 'Added guessed_correctly column';
    ELSE
        RAISE NOTICE 'guessed_correctly column already exists';
    END IF;

    -- Add points_earned column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'points_earned') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN points_earned INTEGER DEFAULT 0 CHECK (points_earned >= 0 AND points_earned <= 3);
        RAISE NOTICE 'Added points_earned column';
    ELSE
        RAISE NOTICE 'points_earned column already exists';
    END IF;
    
    -- Add attempt_count column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'attempt_count') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN attempt_count INTEGER DEFAULT 0;
        RAISE NOTICE 'Added attempt_count column';
    ELSE
        RAISE NOTICE 'attempt_count column already exists';
    END IF;

    -- Add created_at column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'created_at') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now());
        RAISE NOTICE 'Added created_at column';
    ELSE
        RAISE NOTICE 'created_at column already exists';
    END IF;

    -- Add updated_at column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                  WHERE table_schema = 'public'
                  AND table_name = 'treasure_guessing_progress' 
                  AND column_name = 'updated_at') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now());
        RAISE NOTICE 'Added updated_at column';
    ELSE
        RAISE NOTICE 'updated_at column already exists';
    END IF;
END $$;

-- Create unique constraint to ensure one progress per friend (safe to run multiple times)
CREATE UNIQUE INDEX IF NOT EXISTS idx_treasure_progress_friend_slug 
ON treasure_guessing_progress(friend_slug);

-- Add foreign key constraint to missions table (safe to run multiple times)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.table_constraints 
                  WHERE constraint_name = 'treasure_guessing_progress_friend_slug_fkey') THEN
        ALTER TABLE treasure_guessing_progress 
        ADD CONSTRAINT treasure_guessing_progress_friend_slug_fkey 
        FOREIGN KEY (friend_slug) REFERENCES missions(slug) ON DELETE CASCADE;
        RAISE NOTICE 'Added foreign key constraint';
    ELSE
        RAISE NOTICE 'Foreign key constraint already exists';
    END IF;
END $$;

-- Enable RLS if not already enabled
ALTER TABLE treasure_guessing_progress ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (safe to run multiple times)
DO $$
BEGIN
    -- Drop existing policies if they exist
    DROP POLICY IF EXISTS "Allow read access to all guessing progress" ON treasure_guessing_progress;
    DROP POLICY IF EXISTS "Allow insert/update guessing progress" ON treasure_guessing_progress;
    
    -- Create new policies
    CREATE POLICY "Allow read access to all guessing progress" ON treasure_guessing_progress
        FOR SELECT USING (true);
        
    CREATE POLICY "Allow insert/update guessing progress" ON treasure_guessing_progress
        FOR ALL USING (true);
        
    RAISE NOTICE 'RLS policies created successfully';
END $$;

-- Create or replace the update trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at (safe to run multiple times)
DROP TRIGGER IF EXISTS update_treasure_progress_updated_at ON treasure_guessing_progress;
CREATE TRIGGER update_treasure_progress_updated_at BEFORE UPDATE
    ON treasure_guessing_progress FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Final verification
SELECT 'Final table structure:' as status;
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_schema = 'public'
AND table_name = 'treasure_guessing_progress' 
ORDER BY ordinal_position;

-- Show current data count
SELECT 'Current data count:' as status, count(*) as total_records 
FROM treasure_guessing_progress;
