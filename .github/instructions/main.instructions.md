# 🤖 Copilot Instructions for Birthday Sita 25

## 📋 Project Context
You are working on a **romantic treasure adventure birthday website** for **Sita Cahyani Arasy**. This is a gamified experience combining quizzes, treasure boxes, and heartfelt messages from 6 friends (Angel, Felis, Alda, Nanda, Valen, Velen).

**Deadline:** September 13, 2025 (5 days from start)  
**Tech Stack:** Next.js 15, TypeScript, TailwindCSS, Framer Motion, Supabase  

---

## 🎨 Design & Styling Guidelines

### Theme & Visual Identity
- **Style:** Romantic, playful, glowing, magical
- **Colors:** 
  - Primary: Pastel pink (#fce7f3)
  - Secondary: Peach (#fed7aa) 
  - Accent: Yellow (#fef3c7)
  - Text: Warm brown (#471515)
- **Fonts:**
  - Headings: 'Great Vibes' (cursive, romantic)
  - Body: 'Poppins' (clean, readable)

### Animation Principles
```typescript
// Use these Tailwind animation classes:
'animate-glow'        // Glowing effect for interactive elements
'animate-float'       // Floating motion for hearts/decorative elements
'animate-sparkle'     // Sparkle effects for magical moments
'animate-treasure-unlock' // Treasure box opening animation
'animate-confetti-fall'   // Celebration confetti
```

### Component Styling Patterns
```tsx
// Romantic button styling
<button className="bg-gradient-to-r from-pink-300 to-peach-300 hover:from-pink-400 hover:to-peach-400 
                   text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-xl 
                   transform hover:scale-105 transition-all duration-300 animate-glow">

// Card with romantic glow
<div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl glow-effect 
                border border-pink-200 hover:border-pink-300 transition-all duration-300">

// Magical text styling  
<h1 className="font-heading text-4xl md:text-6xl text-transparent bg-clip-text 
               bg-gradient-to-r from-pink-600 via-rose-500 to-orange-400">
```

---

## 🗄️ Database & API Guidelines

### Supabase Schema Reference
```typescript
interface Mission {
  id: string
  slug: 'angel' | 'felis' | 'alda' | 'nanda' | 'valen' | 'velen'
  friend_name: string
  question?: string     // Custom question for Sita
  hint?: string        // Hint for treasure box
  message?: string     // Friend's message
  media_url?: string   // Uploaded media
  created_at: string
}

interface FriendQuizResult {
  id: string
  friend_slug: string
  answers: {
    q1: 'option1' | 'option2',
    q2: 'option1' | 'option2',
    // ... 6 questions total
  }
  created_at: string
}
```

### API Patterns
```typescript
// Always use server actions for mutations
'use server'

// Error handling pattern
try {
  const { data, error } = await supabase.from('missions').select('*')
  if (error) throw error
  return { success: true, data }
} catch (error) {
  return { success: false, error: error.message }
}

// File upload pattern
const uploadFile = async (file: File, bucket: string) => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}.${fileExt}`
  
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(fileName, file)
    
  if (error) throw error
  return data.path
}
```

---

## 🎮 Component Development Guidelines

### Component Structure
```typescript
// Standard component template
interface ComponentNameProps {
  // Props with proper typing
  title: string
  isActive?: boolean
  onClick?: () => void
  children?: React.ReactNode
}

export const ComponentName: React.FC<ComponentNameProps> = ({
  title,
  isActive = false,
  onClick,
  children
}) => {
  return (
    <div className="romantic-styling">
      {/* Component JSX */}
    </div>
  )
}
```

### Key Components to Build

#### 1. TreasureBox Component
```typescript
interface TreasureBoxProps {
  friendSlug: string
  isUnlocked: boolean
  message?: string
  mediaUrl?: string
  onUnlock: () => void
}

// Features:
// - Locked/unlocked states
// - Glow animation when hoverable
// - Unlock animation sequence
// - Message/media reveal
```

#### 2. QuizCard Component
```typescript
interface QuizCardProps {
  question: string
  option1: { text: string, image: string }
  option2: { text: string, image: string }
  selectedOption?: 'option1' | 'option2'
  onSelect: (option: 'option1' | 'option2') => void
}

// Features:
// - Image-based options
// - Selection state management
// - Smooth transitions
// - Mobile-responsive layout
```

#### 3. ProgressTracker Component
```typescript
interface ProgressTrackerProps {
  totalSteps: number
  currentStep: number
  friendNames: string[]
}

// Features:
// - Visual progress bar
// - Friend avatars/names
// - Completion indicators
// - Smooth progress animations
```

---

## 📱 Page Implementation Guidelines

### Routing Structure
```
/                    → Home page (Sita's entry point)
/mission/[slug]      → Friend mission pages (dynamic routing)
/game               → Treasure map for Sita
/results            → Quiz results comparison
```

### Page Layout Pattern
```tsx
export default function PageName() {
  return (
    <main className="min-h-screen bg-romantic-gradient">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingHearts />
      </div>
      
      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <PageContent />
      </div>
      
      {/* Footer */}
      <footer className="relative z-10 text-center py-4">
        <p className="text-sm text-pink-600">
          Made with ❤️ by Bebe (Fatan Aminullah)
        </p>
      </footer>
    </main>
  )
}
```

### Mission Page Flow
1. **Greeting**: Personalized welcome message
2. **Quiz Section**: 6 "this or that" questions with images
3. **Message Section**: Textarea for heartfelt message
4. **Media Upload**: Image/video upload with preview
5. **Submit**: Save to database with loading state

### Treasure Map Flow
1. **Introduction**: Explain treasure hunt concept
2. **Grid Layout**: 6 treasure boxes (2x3 or 3x2 grid)
3. **Interaction**: Click box → guess friend → reveal content
4. **Progress**: Track unlocked boxes
5. **Finale**: All boxes unlocked → confetti celebration

---

## ✨ Animation & Interaction Guidelines

### Framer Motion Patterns
```tsx
import { motion } from 'framer-motion'

// Page transitions
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
}

// Stagger children animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2
    }
  }
}

// Treasure box unlock
const treasureVariants = {
  locked: { scale: 1, rotateY: 0 },
  unlocking: { 
    scale: [1, 1.1, 1.2, 1.1, 1],
    rotateY: [0, -5, 5, -2, 0],
    transition: { duration: 0.8 }
  },
  unlocked: { scale: 1, rotateY: 180 }
}
```

### Micro-Interactions
- **Hover Effects**: Subtle scale and glow increases
- **Button Clicks**: Brief scale down then bounce back
- **Form Validation**: Shake animation for errors
- **Success States**: Checkmark with scale animation
- **Loading States**: Pulse or spin animations

---

## 📱 Responsive Design Guidelines

### Breakpoint Strategy
```typescript
// Tailwind breakpoints to use:
'sm'  // 640px+ (large phones)
'md'  // 768px+ (tablets)
'lg'  // 1024px+ (laptops)
'xl'  // 1280px+ (desktops)
```

### Mobile-First Approach
```tsx
// Start with mobile layout, then enhance for larger screens
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Treasure boxes */}
</div>

// Touch-friendly sizing
<button className="min-h-[44px] min-w-[44px] p-3">
  {/* Minimum touch target size */}
</button>

// Readable text scaling
<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
  {/* Progressive text sizing */}
</h1>
```

---

## 🚀 Performance & Optimization Guidelines

### Image Optimization
```tsx
import Image from 'next/image'

// Always use Next.js Image component
<Image
  src="/images/quiz/option1.jpg"
  alt="Quiz option 1"
  width={300}
  height={200}
  className="rounded-lg object-cover"
  priority={isAboveFold}
/>
```

### Code Splitting
```tsx
// Lazy load heavy components
import dynamic from 'next/dynamic'

const ConfettiAnimation = dynamic(() => import('@/components/ConfettiAnimation'), {
  ssr: false,
  loading: () => <div>Loading celebration...</div>
})
```

### State Management
```tsx
// Use React hooks for simple state
const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({})

// Use context for shared state
const TreasureContext = createContext<TreasureContextType>()

// Use Supabase real-time for live updates
useEffect(() => {
  const subscription = supabase
    .channel('missions')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'missions' }, handleChange)
    .subscribe()
    
  return () => subscription.unsubscribe()
}, [])
```

---

## 🔒 Security & Validation Guidelines

### Input Validation
```typescript
// Zod schemas for validation
import { z } from 'zod'

const QuizAnswersSchema = z.object({
  q1: z.enum(['option1', 'option2']),
  q2: z.enum(['option1', 'option2']),
  // ... all 6 questions
})

const MessageSchema = z.object({
  message: z.string().min(10).max(1000),
  friendSlug: z.enum(['angel', 'felis', 'alda', 'nanda', 'valen', 'velen'])
})
```

### File Upload Security
```typescript
// Validate file types and sizes
const validateFile = (file: File) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4']
  const maxSize = 10 * 1024 * 1024 // 10MB
  
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type')
  }
  
  if (file.size > maxSize) {
    throw new Error('File too large')
  }
}
```

---

## 🧪 Testing Guidelines

### Component Testing Checklist
- [ ] Renders correctly on all screen sizes
- [ ] Handles loading states gracefully
- [ ] Validates user input properly
- [ ] Animations complete without janky frames
- [ ] Keyboard navigation works
- [ ] Screen reader accessible

### User Flow Testing
- [ ] Friend can complete quiz successfully
- [ ] Message submission works with/without media
- [ ] Treasure boxes unlock correctly
- [ ] Progress saves between sessions
- [ ] Error states display helpful messages
- [ ] Mobile touch interactions work smoothly

---

## 🎯 Quality Standards

### Code Quality
- TypeScript strict mode enabled
- ESLint rules followed
- Consistent naming conventions
- Proper error boundaries
- Loading states for all async operations

### User Experience
- Loading states never exceed 3 seconds
- Clear feedback for all user actions
- Graceful degradation for slow connections
- Intuitive navigation flow
- Delightful micro-animations

### Accessibility
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG standards
- Screen reader friendly content
- Focus management in modals

---

Remember: This is a **love letter in code form**. Every interaction should feel magical and heartfelt! ✨💖
