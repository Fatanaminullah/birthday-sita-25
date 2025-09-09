# 🎯 Guess-the-Friend Flow Design

## Current vs Intended Implementation

### 🔄 **Current Implementation** (What we have now)
```
Treasure Box → Click → Immediate Unlock → Show Message
```

### 🎮 **Intended "Guess-the-Friend" Flow** (What it should be)
```
Mystery Treasure → Click → Guessing Challenge → Correct Guess → Unlock & Reveal
```

---

## 🎲 **Detailed Guess-the-Friend Flow**

### **Step 1: Mystery Presentation**
- 6 treasure boxes labeled as "Mystery Treasure 1", "Mystery Treasure 2", etc.
- Each box shows only a generic hint: "Someone special left you a surprise..."
- No friend names or specific clues are revealed initially

### **Step 2: Initial Guessing Options**
When user clicks a treasure box, Sita gets **2 initial options**:

**Option 1: Direct Guess with Hint**
```
🔍 "Read your friend's hint and guess who they are"
[Show Friend's Descriptive Hint - minimum 50 characters]

Example: "I'm the one who always brings homemade cookies to our hangouts, 
remembers every inside joke we've ever had, and texts you random memes at 
3 AM because I know they'll make you laugh tomorrow morning."

Who do you think this is? [Free Text Input]
```

**Option 2: Letter Reveal Challenge**
```
� "Answer questions about your relationship to reveal letters"
[Answer Question] → Get First Letter
```

### **Step 3A: Direct Guess Path**
- Sita reads the friend's descriptive hint
- Types friend's name in free text field
- **Correct**: Unlock treasure immediately
- **Wrong**: "Try again or choose letter reveal option"

### **Step 3B: Letter Reveal Path**

**Phase 1: First Letter Reveal**
```
❓ Question about Sita's relationship
"What's my favorite food that we always share together?"
○ Pizza    ○ Ice Cream    ○ Sushi    ○ Ramen

✅ Correct Answer → Reveals: "A____"
```

**Phase 2: After First Letter (3 options)**
```
You revealed: "A____"
Choose your next move:

1. 🎯 [Guess the Name] - Direct free text input
2. 🔤 [Reveal Last Letter] - Answer another question  
3. 🔍 [Read Friend's Hint] - See descriptive text
```

**Phase 3A: Last Letter Reveal**
```
❓ Another relationship question
"Where did we first meet?"
○ School    ○ Coffee Shop    ○ Mutual Friend    ○ Online

✅ Correct Answer → Reveals: "A___L" 
→ Only option: Guess the full name
```

**Phase 3B: Hint After First Letter**
```
Friend's Hint: "I'm the one who always brings homemade cookies..."
You know: "A____"
→ Only option: Guess the full name
```

### **Step 4: Final Guess**
- Free text input for friend's name
- **Correct**: ✅ "Amazing! This treasure is from [Friend Name]!"
- **Wrong**: ❌ "Close! The answer was [Friend Name]" → Still unlock treasure

### **Step 5: Treasure Unlock & Scoring**
- Show friend's message and media
- Track guessing performance:
  - Used hint only: 3 points
  - Used 1 letter + hint: 2 points  
  - Used 1 letter only: 2 points
  - Used both letters: 1 point
  - Wrong guess: 0 points

---

## 🛠️ **Implementation Strategy**

### **Data Structure Needed:**
```typescript
interface TreasureMystery {
  id: string
  friendSlug: string           // "angel"
  friendName: string           // "Angel"
  descriptiveHint: string      // Friend's 50+ character description
  relationshipQuestions: {
    firstLetter: {
      question: string
      options: string[]
      correctAnswer: string
    }
    lastLetter: {
      question: string  
      options: string[]
      correctAnswer: string
    }
  }
  revealedLetters: {
    first: boolean
    last: boolean
  }
  hintRevealed: boolean
  isGuessed: boolean
  guessedCorrectly: boolean
  points: number
}
```

### **Game State:**
```typescript
const [treasureMysteries, setTreasureMysteries] = useState<TreasureMystery[]>([])
const [currentMystery, setCurrentMystery] = useState<TreasureMystery | null>(null)
const [gamePhase, setGamePhase] = useState<'initial' | 'firstLetter' | 'guessing'>('initial')
const [totalScore, setTotalScore] = useState(0)
```

### **JSON Example Structure:**
```json
{
  "mysteries": [
    {
      "id": "mystery-1",
      "friendSlug": "angel",
      "friendName": "Angel", 
      "descriptiveHint": "I'm the friend who never forgets your birthday, always has tissues ready when you cry during movies, and somehow always knows exactly what to say to make everything better. I collect vintage postcards and make the best chocolate chip cookies in our group.",
      "relationshipQuestions": {
        "firstLetter": {
          "question": "What's my signature dish that I always bring to our hangouts?",
          "options": ["Chocolate chip cookies", "Brownies", "Cupcakes", "Macarons"],
          "correctAnswer": "Chocolate chip cookies"
        },
        "lastLetter": {
          "question": "What do I collect that I always show you pictures of?",
          "options": ["Vintage postcards", "Stickers", "Keychains", "Books"],
          "correctAnswer": "Vintage postcards"
        }
      }
    }
  ]
}
```

---

## 🎮 **Flow Components**

1. **MysteryTreasureBox** - Shows generic mystery treasure
2. **InitialChoiceModal** - "Hint or Letter Reveal?" 
3. **HintGuessModal** - Shows hint + free text input
4. **LetterRevealModal** - Question + multiple choice
5. **ProgressModal** - Shows revealed letters + 3 options
6. **FinalGuessModal** - Free text input for name
7. **ResultModal** - Success/failure + friend's message
8. **ScoreCard** - Final scoring summary

---

## 🎯 **Scoring System**

### **Point Values:**
- **Direct hint guess (correct)**: 3 points ⭐⭐⭐
- **1 letter + hint (correct)**: 2 points ⭐⭐
- **1 letter only (correct)**: 2 points ⭐⭐  
- **Both letters (correct)**: 1 point ⭐
- **Wrong guess**: 0 points

### **Final Results:**
```
🎯 Your Friend Knowledge Score: 15/18 points
⭐⭐⭐ Perfect guesses: 3
⭐⭐ Good guesses: 2  
⭐ Needed help: 1
💔 Missed: 0

"You know your friends incredibly well! 💕"
```

---

## 🚀 **Next Steps to Implement**

1. **Create Mystery Data**: Friend hints + relationship questions
2. **Build Multi-Phase Modal System**: Initial choice → Letter reveal → Final guess
3. **Implement Letter Reveal Logic**: Show masked name with revealed letters
4. **Add Free Text Matching**: Handle name variations (case insensitive, etc.)
5. **Create Scoring System**: Track points and performance
6. **Design Progress Indicators**: Show current state and options

This creates a challenging but fair guessing game where Sita can choose her difficulty level! 🎮
