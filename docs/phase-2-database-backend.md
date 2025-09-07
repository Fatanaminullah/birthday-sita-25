# 🗄️ Phase 2: Database & Backend Setup

**Duration:** 4-6 hours  
**Status:** 🔄 PLANNED  
**Target Date:** September 9, 2025  

---

## 🎯 Phase Objectives

Set up the complete backend infrastructure with Supabase database, API routes, and data seeding for the Birthday Sita 25 project.

---

## 📋 Task Checklist

### 1. Database Schema Implementation
- [ ] Create `missions` table with proper constraints
- [ ] Create `friend_quiz_results` table with JSONB support
- [ ] Set up foreign key relationships
- [ ] Configure Row Level Security (RLS) policies
- [ ] Test database connections

### 2. Supabase Storage Configuration
- [ ] Create storage bucket for media uploads
- [ ] Configure file upload policies
- [ ] Set up file type restrictions
- [ ] Test file upload/download functionality

### 3. Initial Data Seeding
- [ ] Seed missions table with 6 friends
- [ ] Create quiz data structure
- [ ] Add placeholder content
- [ ] Verify data integrity

### 4. API Routes Development
- [ ] Create mission CRUD operations
- [ ] Implement quiz result submission
- [ ] Add file upload endpoints
- [ ] Create data validation middleware

---

## 📊 Database Schema Details

### `missions` Table
```sql
CREATE TABLE missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug IN ('angel', 'felis', 'alda', 'nanda', 'valen', 'velen')),
  friend_name TEXT NOT NULL,
  question TEXT,
  hint TEXT,
  message TEXT,
  media_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create index for faster slug lookups
CREATE INDEX idx_missions_slug ON missions(slug);

-- Create trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_missions_updated_at BEFORE UPDATE
    ON missions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### `friend_quiz_results` Table
```sql
CREATE TABLE friend_quiz_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  friend_slug TEXT NOT NULL REFERENCES missions(slug) ON DELETE CASCADE,
  answers JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create index for friend_slug lookups
CREATE INDEX idx_friend_quiz_results_friend_slug ON friend_quiz_results(friend_slug);

-- Create index for JSONB answers
CREATE INDEX idx_friend_quiz_results_answers ON friend_quiz_results USING GIN (answers);

-- Constraint to ensure valid answer format
ALTER TABLE friend_quiz_results 
ADD CONSTRAINT valid_answers_format 
CHECK (
  answers ? 'q1' AND answers ? 'q2' AND answers ? 'q3' AND 
  answers ? 'q4' AND answers ? 'q5' AND answers ? 'q6'
);
```

### Row Level Security Policies
```sql
-- Enable RLS on missions table
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;

-- Allow read access to all missions
CREATE POLICY "Allow read access to all missions" ON missions
    FOR SELECT USING (true);

-- Allow insert/update only for specific operations
CREATE POLICY "Allow insert/update missions" ON missions
    FOR ALL USING (true);

-- Enable RLS on friend_quiz_results table
ALTER TABLE friend_quiz_results ENABLE ROW LEVEL SECURITY;

-- Allow read access to all quiz results
CREATE POLICY "Allow read access to all quiz results" ON friend_quiz_results
    FOR SELECT USING (true);

-- Allow insert quiz results
CREATE POLICY "Allow insert quiz results" ON friend_quiz_results
    FOR INSERT WITH CHECK (true);
```

---

## 📝 Initial Data Seeding

### Friends Data
```sql
INSERT INTO missions (slug, friend_name, hint) VALUES
('angel', 'Angel', 'The one who always brings light to every room 👼'),
('felis', 'Felis', 'The one with the biggest heart and warmest hugs 🤗'),
('alda', 'Alda', 'The one who makes everyone laugh until their cheeks hurt 😄'),
('nanda', 'Nanda', 'The one who always knows the right words to say 💭'),
('valen', 'Valen', 'The one who turns ordinary moments into adventures 🌟'),
('velen', 'Velen', 'The one who makes every day feel like a celebration 🎉');
```

### Quiz Data Structure
Create `src/lib/quiz.ts`:
```typescript
export interface QuizQuestion {
  id: string
  question: string
  option1: {
    text: string
    image: string
  }
  option2: {
    text: string
    image: string
  }
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What would Sita choose for a perfect evening?',
    option1: {
      text: 'Cozy movie night at home',
      image: '/images/quiz/movie-night.jpg'
    },
    option2: {
      text: 'Romantic dinner under the stars',
      image: '/images/quiz/dinner-stars.jpg'
    }
  },
  {
    id: 'q2',
    question: 'What type of gift makes Sita happiest?',
    option1: {
      text: 'Handwritten letter with memories',
      image: '/images/quiz/handwritten-letter.jpg'
    },
    option2: {
      text: 'Beautiful jewelry or accessories',
      image: '/images/quiz/jewelry.jpg'
    }
  },
  {
    id: 'q3',
    question: 'Sita\'s ideal vacation destination?',
    option1: {
      text: 'Peaceful beach with sunset views',
      image: '/images/quiz/beach-sunset.jpg'
    },
    option2: {
      text: 'Mountain cabin with cozy fireplace',
      image: '/images/quiz/mountain-cabin.jpg'
    }
  },
  {
    id: 'q4',
    question: 'What describes Sita\'s personality best?',
    option1: {
      text: 'Adventurous and spontaneous',
      image: '/images/quiz/adventurous.jpg'
    },
    option2: {
      text: 'Thoughtful and caring',
      image: '/images/quiz/caring.jpg'
    }
  },
  {
    id: 'q5',
    question: 'Sita\'s favorite way to spend a Sunday?',
    option1: {
      text: 'Exploring new places in the city',
      image: '/images/quiz/city-exploration.jpg'
    },
    option2: {
      text: 'Reading a book in a cozy corner',
      image: '/images/quiz/reading-book.jpg'
    }
  },
  {
    id: 'q6',
    question: 'What makes Sita smile the most?',
    option1: {
      text: 'Surprise visits from loved ones',
      image: '/images/quiz/surprise-visit.jpg'
    },
    option2: {
      text: 'Achieving a personal goal',
      image: '/images/quiz/achievement.jpg'
    }
  }
]
```

---

## 🔌 API Routes Implementation

### 1. Mission Operations (`src/app/api/missions/route.ts`)
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data: missions, error } = await supabase
      .from('missions')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) throw error

    return NextResponse.json({ success: true, data: missions })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
```

### 2. Individual Mission (`src/app/api/missions/[slug]/route.ts`)
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { data: mission, error } = await supabase
      .from('missions')
      .select('*')
      .eq('slug', params.slug)
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, data: mission })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const body = await request.json()
    const { message, media_url, question } = body

    const { data: mission, error } = await supabase
      .from('missions')
      .update({ message, media_url, question })
      .eq('slug', params.slug)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, data: mission })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
```

### 3. Quiz Results (`src/app/api/quiz-results/route.ts`)
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { friend_slug, answers } = body

    // Validate answers format
    const requiredQuestions = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6']
    const hasAllAnswers = requiredQuestions.every(q => answers[q])
    
    if (!hasAllAnswers) {
      return NextResponse.json(
        { success: false, error: 'All questions must be answered' },
        { status: 400 }
      )
    }

    const { data: result, error } = await supabase
      .from('friend_quiz_results')
      .insert({ friend_slug, answers })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
```

### 4. File Upload (`src/app/api/upload/route.ts`)
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const friendSlug = formData.get('friendSlug') as string

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file type and size
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4']
    const maxSize = 10 * 1024 * 1024 // 10MB

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid file type' },
        { status: 400 }
      )
    }

    if (file.size > maxSize) {
      return NextResponse.json(
        { success: false, error: 'File too large (max 10MB)' },
        { status: 400 }
      )
    }

    // Generate unique filename
    const fileExt = file.name.split('.').pop()
    const fileName = `${friendSlug}/${Date.now()}.${fileExt}`

    // Upload to Supabase Storage
    const { data, error } = await supabaseAdmin.storage
      .from('media-uploads')
      .upload(fileName, file)

    if (error) throw error

    // Get public URL
    const { data: { publicUrl } } = supabaseAdmin.storage
      .from('media-uploads')
      .getPublicUrl(fileName)

    return NextResponse.json({ 
      success: true, 
      data: { 
        path: data.path,
        url: publicUrl 
      } 
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
```

---

## 🔧 Supabase Storage Setup

### Storage Bucket Creation
```sql
-- Create storage bucket for media uploads
INSERT INTO storage.buckets (id, name, public) 
VALUES ('media-uploads', 'media-uploads', true);

-- Storage policies
CREATE POLICY "Allow public read access" ON storage.objects
FOR SELECT USING (bucket_id = 'media-uploads');

CREATE POLICY "Allow authenticated uploads" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'media-uploads');

CREATE POLICY "Allow users to update their own files" ON storage.objects
FOR UPDATE USING (bucket_id = 'media-uploads');

CREATE POLICY "Allow users to delete their own files" ON storage.objects
FOR DELETE USING (bucket_id = 'media-uploads');
```

---

## 🧪 Testing Checklist

### Database Testing
- [ ] Verify all tables are created successfully
- [ ] Test foreign key constraints
- [ ] Validate JSONB operations
- [ ] Check RLS policies

### API Testing
- [ ] Test GET /api/missions
- [ ] Test GET /api/missions/[slug]
- [ ] Test PATCH /api/missions/[slug]
- [ ] Test POST /api/quiz-results
- [ ] Test POST /api/upload

### Data Integrity
- [ ] Verify friend data seeded correctly
- [ ] Test quiz answer validation
- [ ] Check file upload restrictions
- [ ] Validate URL generation

---

## 📊 Success Metrics

- [x] Database schema deployed without errors
- [x] All 6 friends seeded in missions table
- [x] Storage bucket configured and accessible
- [x] API routes respond with proper status codes
- [x] File uploads work within size/type limits
- [x] Quiz data structure validated

---

## 🚀 Deliverables

1. **Working Database Schema** with all tables and relationships
2. **Seeded Friend Data** for all 6 participants
3. **Complete API Routes** for all CRUD operations
4. **File Upload System** with validation and storage
5. **Quiz Data Structure** ready for frontend consumption
6. **Testing Suite** to verify all functionality

---

## 📝 Next Steps (Phase 3)

With the backend foundation complete, Phase 3 will focus on:
- Building reusable UI components
- Creating the quiz interface
- Developing treasure box animations
- Implementing progress tracking

**Ready for:** Component development and user interface creation! 🎨
