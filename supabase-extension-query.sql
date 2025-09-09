-- Birthday Sita 25 - Guess-the-Friend Extension
-- Run this query in Supabase SQL Editor to add the new guess-the-friend functionality
-- (Only run this if you've already executed the base schema)

-- Create treasure_mysteries table for guess-the-friend functionality
CREATE TABLE treasure_mysteries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  friend_slug TEXT NOT NULL UNIQUE REFERENCES missions(slug) ON DELETE CASCADE,
  descriptive_hint TEXT NOT NULL CHECK (char_length(descriptive_hint) >= 50),
  first_letter_question TEXT NOT NULL,
  first_letter_options JSONB NOT NULL,
  first_letter_answer TEXT NOT NULL,
  last_letter_question TEXT NOT NULL,
  last_letter_options JSONB NOT NULL,
  last_letter_answer TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create treasure_guessing_progress table to track Sita's guessing progress
CREATE TABLE treasure_guessing_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  friend_slug TEXT NOT NULL UNIQUE REFERENCES missions(slug) ON DELETE CASCADE,
  current_guess TEXT,
  is_solved BOOLEAN DEFAULT false,
  score INTEGER DEFAULT 0,
  guess_method TEXT CHECK (guess_method IN ('direct', 'hint', 'letter_reveal')),
  last_attempt_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create indexes for better performance
CREATE INDEX idx_treasure_mysteries_friend_slug ON treasure_mysteries(friend_slug);
CREATE INDEX idx_treasure_mysteries_options ON treasure_mysteries USING GIN (first_letter_options, last_letter_options);
CREATE INDEX idx_treasure_guessing_progress_friend_slug ON treasure_guessing_progress(friend_slug);

-- Add constraints to ensure valid data format
ALTER TABLE treasure_mysteries 
ADD CONSTRAINT valid_first_letter_options 
CHECK (jsonb_typeof(first_letter_options) = 'array' AND jsonb_array_length(first_letter_options) = 4);

ALTER TABLE treasure_mysteries 
ADD CONSTRAINT valid_last_letter_options 
CHECK (jsonb_typeof(last_letter_options) = 'array' AND jsonb_array_length(last_letter_options) = 4);

-- Add updated_at triggers for new tables
CREATE TRIGGER update_treasure_mysteries_updated_at BEFORE UPDATE
    ON treasure_mysteries FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_treasure_progress_updated_at BEFORE UPDATE
    ON treasure_guessing_progress FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security for new tables
ALTER TABLE treasure_mysteries ENABLE ROW LEVEL SECURITY;
ALTER TABLE treasure_guessing_progress ENABLE ROW LEVEL SECURITY;

-- RLS Policies for treasure_mysteries table
CREATE POLICY "Allow read access to all treasure mysteries" ON treasure_mysteries
    FOR SELECT USING (true);

CREATE POLICY "Allow insert/update treasure mysteries" ON treasure_mysteries
    FOR ALL USING (true);

-- RLS Policies for treasure_guessing_progress table
CREATE POLICY "Allow read access to all guessing progress" ON treasure_guessing_progress
    FOR SELECT USING (true);

CREATE POLICY "Allow insert/update guessing progress" ON treasure_guessing_progress
    FOR ALL USING (true);

-- Insert treasure mystery data for all friends
INSERT INTO treasure_mysteries (friend_slug, descriptive_hint, first_letter_question, first_letter_options, first_letter_answer, last_letter_question, last_letter_options, last_letter_answer) VALUES
('angel', 'I am the friend who never forgets your birthday, always has tissues ready when you cry during movies, and somehow always knows exactly what to say to make everything better. I collect vintage postcards and make the best chocolate chip cookies in our group.', 'What is my signature dish that I always bring to our hangouts?', '["Chocolate chip cookies", "Brownies", "Cupcakes", "Macarons"]', 'Chocolate chip cookies', 'What do I collect that I always show you pictures of?', '["Vintage postcards", "Stickers", "Keychains", "Books"]', 'Vintage postcards'),

('felis', 'I am the friend who sends you cat memes at 3 AM, always knows the best coffee shops in town, and has an uncanny ability to find the perfect gift for any occasion. I have a secret talent for drawing and I am obsessed with houseplants.', 'What animal do I send you memes of constantly?', '["Cats", "Dogs", "Birds", "Hamsters"]', 'Cats', 'What am I obsessed with keeping in my room?', '["Houseplants", "Books", "Artwork", "Jewelry"]', 'Houseplants'),

('alda', 'I am the friend who can make you laugh until your stomach hurts, always has the most random fun facts ready to share, and never backs down from a challenge. I love trying new restaurants and I have a weird obsession with collecting funny socks.', 'What do I love to try in different places around the city?', '["New restaurants", "Coffee shops", "Bookstores", "Parks"]', 'New restaurants', 'What do I have a weird obsession with collecting?', '["Funny socks", "Keychains", "Magnets", "Pins"]', 'Funny socks'),

('nanda', 'I am the friend who always remembers the little details about your life, gives the best advice when you are stressed, and has an amazing memory for song lyrics. I love taking long walks and I am always reading at least three books at once.', 'What do I have an amazing memory for?', '["Song lyrics", "Movie quotes", "Phone numbers", "Birthdays"]', 'Song lyrics', 'What am I always doing with multiple items at once?', '["Reading books", "Watching shows", "Playing games", "Learning languages"]', 'Reading books'),

('valen', 'I am the friend who always suggests the most creative date ideas, has an eye for beautiful photography, and can turn any boring situation into an adventure. I love vintage fashion and I have a collection of film cameras that I actually use.', 'What do I have an eye for that I love to do?', '["Beautiful photography", "Fashion design", "Interior design", "Graphic design"]', 'Beautiful photography', 'What do I collect that I actually use regularly?', '["Film cameras", "Vintage books", "Vinyl records", "Art supplies"]', 'Film cameras'),

('velen', 'I am the friend who always brings the best snacks to movie nights, knows all the latest trends before they become popular, and has the most organized planner you have ever seen. I love baking desserts and I am secretly really good at video games.', 'What do I always bring to our movie nights?', '["The best snacks", "Cozy blankets", "Good movies", "Drinks"]', 'The best snacks', 'What am I secretly really good at?', '["Video games", "Dancing", "Singing", "Drawing"]', 'Video games');

-- Verify the new tables were created successfully
SELECT 'treasure_mysteries table created with ' || COUNT(*) || ' records' as status FROM treasure_mysteries
UNION ALL
SELECT 'treasure_guessing_progress table created' as status;
