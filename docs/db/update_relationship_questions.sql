-- Update treasure_mysteries table with correct relationship questions
-- Run this in Supabase SQL Editor

-- First, remove the existing constraints that require exactly 4 options
ALTER TABLE treasure_mysteries DROP CONSTRAINT IF EXISTS valid_first_letter_options;
ALTER TABLE treasure_mysteries DROP CONSTRAINT IF EXISTS valid_last_letter_options;

-- Add new constraints that allow 2-4 options instead of exactly 4
ALTER TABLE treasure_mysteries 
ADD CONSTRAINT valid_first_letter_options 
CHECK (jsonb_typeof(first_letter_options) = 'array' AND jsonb_array_length(first_letter_options) >= 2 AND jsonb_array_length(first_letter_options) <= 4);

ALTER TABLE treasure_mysteries 
ADD CONSTRAINT valid_last_letter_options 
CHECK (jsonb_typeof(last_letter_options) = 'array' AND jsonb_array_length(last_letter_options) >= 2 AND jsonb_array_length(last_letter_options) <= 4);

-- Friend 1 (angel) - Questions 1 & 2
UPDATE treasure_mysteries 
SET 
  first_letter_question = 'Where did we first meet?',
  first_letter_options = '["SMS", "SMB"]',
  first_letter_answer = 'SMS',
  last_letter_question = 'When did we first meet?',
  last_letter_options = '["28 Oktober 2020", "2 November 2019"]',
  last_letter_answer = '2 November 2019'
WHERE friend_slug = 'angel';

-- Friend 2 (felis) - Questions 3 & 4
UPDATE treasure_mysteries 
SET 
  first_letter_question = 'When is our anniversary date?',
  first_letter_options = '["15 June", "28 Oktober"]',
  first_letter_answer = '28 Oktober 2020',
  last_letter_question = 'Where did we go on our first date as a couple?',
  last_letter_options = '["Serang, Banten", "Bandung, Jawa Barat"]',
  last_letter_answer = 'Serang, Banten'
WHERE friend_slug = 'felis';

-- Friend 3 (alda) - Questions 5 & 6
UPDATE treasure_mysteries 
SET 
  first_letter_question = 'What is my first birthday gift to you?',
  first_letter_options = '["Bags", "Watch"]',
  first_letter_answer = 'Watch',
  last_letter_question = 'What is your first birthday gift to me?',
  last_letter_options = '["Shoes", "Sweeter"]',
  last_letter_answer = 'Sweeter'
WHERE friend_slug = 'alda';

-- Friend 4 (nanda) - Questions 7 & 8
UPDATE treasure_mysteries 
SET 
  first_letter_question = 'Where did we go on my 22nd birthday?',
  first_letter_options = '["Taman Safari", "Dufan"]',
  first_letter_answer = 'Taman Safari',
  last_letter_question = 'Which one is my favorite menu in Umaku?',
  last_letter_options = '["Umami Roll", "Scallop Grill Tobiko"]',
  last_letter_answer = 'Scallop Grill Tobiko'
WHERE friend_slug = 'nanda';

-- Friend 5 (valen) - Questions 9 & 10
UPDATE treasure_mysteries 
SET 
  first_letter_question = 'Where did we go on our first anniversary?',
  first_letter_options = '["Bortega", "Aged + Butchered"]',
  first_letter_answer = 'Bortega',
  last_letter_question = 'When is our first concert together?',
  last_letter_options = '["2 February 2020", "14 December 2019"]',
  last_letter_answer = '14 December 2019'
WHERE friend_slug = 'valen';

-- Friend 6 (velen) - Questions 11 & 12
UPDATE treasure_mysteries 
SET 
  first_letter_question = 'Where did we first spend a night together?',
  first_letter_options = '["Bandung", "Bintaro"]',
  first_letter_answer = 'Bandung',
  last_letter_question = 'When is our first kondangan date',
  last_letter_options = '["2 November 2020", "7 November 2020"]',
  last_letter_answer = '7 November 2020'
WHERE friend_slug = 'velen';
