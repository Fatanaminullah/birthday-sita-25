-- Diagnostic: Check current missions table structure
-- Run this in Supabase SQL Editor to see what columns actually exist

-- Check all columns in missions table
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'missions' 
ORDER BY ordinal_position;

-- Check if missions table exists and show its structure
\d missions;
