# 🎮 Sita's Birthday Game Flow (Corrected Implementation Guide)

## Overview
This is the CORRECT flow that should be implemented. The current implementation is wrong and needs to be fixed to match this unified experience.

## 1. Home Page (`/`)
- Entry point with welcome message
- Greeting → "Hi Bebe, welcome to your birthday game 🎂💖"
- Explanation → "Your mission is to unlock messages, photos, and memories from your closest friends. Each treasure chest belongs to one friend. To open it, you must guess who they are — using hints or answering relationship questions."
- CTA: **Start Your Adventure** → leads to `/game`

---

## 2. Main Game Page (`/game`) - UNIFIED EXPERIENCE
- Display 6 treasure chests (one for each friend)
- Each chest is LOCKED and labeled as "Mystery Treasure 1", "Mystery Treasure 2", etc.
- **CRITICAL**: Chests CANNOT be opened without completing the guess flow first
- Click a locked chest → enter **Integrated Guess Flow** (NOT a separate page)
- No separate "Guess-the-Friend" button or page - it's all integratedthday Game Flow (Corrected)

## 1. Intro
- Entry point: `/`
- Show:
  - Greeting → "Hi Bebe, welcome to your birthday game 🎂💖"
  - Short explanation → “Your mission is to unlock messages, photos, and memories from your closest friends. Each treasure chest belongs to one friend. To open it, you must guess who they are — using hints or answering relationship questions.”
- CTA: **Start Game**

---

## 2. Treasure Map
- Display 6 treasure chests (one for each friend).
- Each chest locked → labeled as "Mystery Treasure 1", "Mystery Treasure 2", etc.
- Click a chest → enter **Guess Flow**.

---

## 3. Integrated Guess Flow (Modal/Overlay on `/game`)

When Sita clicks a locked chest, show a modal/overlay with:

### Step 1: Two Options (Always shown)
1. **Option 1: Direct Guess with Hint**
   - Show friend's descriptive hint (from friend's mission submission).
   - Example:  
     ```
     I'm the one who always brings homemade cookies to our hangouts,
     remembers every inside joke we've ever had, and texts you random memes
     at 3 AM because I know they'll make you laugh tomorrow morning.
     ```
   - Input: free text field → "Who do you think this is?"
   - Logic:
     - ✅ Correct → Unlock treasure → go to **Mission Reveal**.
     - ❌ Wrong → "Try again" or switch to **Letter Reveal Challenge**.

2. **Option 2: Letter Reveal Challenge**
   - Show: "Answer questions about your relationship to reveal letters of the name."
   - Start with **First Letter Reveal**.

---

### Step 2: Letter Reveal Path

#### Phase 1: First Letter Reveal
- Pull 1 `first_letter` question from `treasure_mysteries.first_letter_question`
- Show multiple choice options from `treasure_mysteries.first_letter_options`
- **Questions are about Sita's relationship with her boyfriend** (not about the friends)
- Examples: "Where did we first meet?", "When is our anniversary date?", etc.
- Logic:
  - ✅ Correct answer → reveal **first letter** of friend's name (e.g., `A____`)
  - ❌ Wrong answer → show correct answer → still reveal first letter

#### Phase 2: After First Letter - Three Choices
1. **🎯 Guess the Name Now** (free text input)
2. **🔤 Reveal Last Letter** (answer another question)  
3. **🔍 Read Their Hint** (show descriptive hint)

#### Phase 3A: Last Letter Reveal
- Pull 1 `last_letter` question from `treasure_mysteries.last_letter_question`
- Show multiple choice options from `treasure_mysteries.last_letter_options`
- **Questions are about Sita's relationship with her boyfriend** (not about the friends)
- Examples: "When did we first meet?", "Where did we go on our first date?", etc.
- Logic:
  - ✅ Correct answer → reveal **last letter** (e.g., `A___L`)
  - ❌ Wrong answer → show correct answer → still reveal last letter
- After last letter revealed → **Only option: Guess the Name**

#### Phase 3B: Hint After First Letter
- Show friend's descriptive hint from `missions.hint` (friend's personal message to Sita)
- Display: "Here's a hint about this friend:" + hint
- Show already revealed letter: "You already know: A____"
- **Only option: Guess the Name**

### Step 3: Final Guess (All Paths Lead Here)
- Input: Free text field for friend's name
- Logic:
  - ✅ Correct → "Amazing! This treasure is from [Friend Name]!" → Award points → Unlock chest
  - ❌ Wrong → "Close! The answer was [Friend Name]" → 0 points → Still unlock chest

### Step 4: Scoring System
- **Hint only**: 3 points  
- **1 letter only**: 2 points
- **1 letter + hint**: 2 points  
- **Both letters**: 1 point
- **Wrong guess (any method)**: 0 points

---

---

### Step 3: Final Guess
- Input: Free text field for friend’s name.
- Logic:
- ✅ Correct → “Amazing! This treasure is from [Friend Name]!” → Unlock chest.  
- ❌ Wrong → “Close! The answer was [Friend Name]” → Still unlock chest (0 score).

---

## 4. Treasure Unlock & Mission Reveal
- Small unlock animation → chest opens with glow/confetti
- Show score earned for this treasure
- Reveal friend's complete mission content:
  1. **Friend's heartfelt letter** (from `missions.message`)
  2. **Uploaded photo/video memory** (from `missions.media_url`)  
  3. **Fun reveal message** → "This treasure was from [Friend's Name]! 🎉"
- Button: **Back to Treasure Map** → return to main game view

---

## 5. Progress Tracking & Persistence
- Track unlocked chests in `treasure_guessing_progress` table
- Store scoring information and guess history
- If Sita leaves and returns:
  - **Already unlocked chests** → show as unlocked, allow re-viewing mission content
  - **Still locked chests** → remain locked, require guess flow to unlock
- Show overall progress: "X of 6 treasures unlocked"

---

## 6. Game Completion
- When all 6 treasures are unlocked:
  - Show final celebration screen with major confetti animation
  - Display total score earned
  - Message: "🎉 You've opened all the treasures! Your friends love you so much, Bebe! Happy 25th Birthday, Sita! 💖"
  - Options: 
    - **Replay memories** → browse unlocked treasures again
    - **View final results** → see score breakdown

---

## 7. Technical Implementation Notes

### Database Tables Used:
- `missions` → friend messages and media
- `treasure_mysteries` → hints and letter-reveal questions  
- `treasure_guessing_progress` → track Sita's progress and scores

### Question Mapping:
Letter reveal questions are about Sita's relationship with her boyfriend:
- **Box 1** (Friend 1): Questions 1 & 2 ("Where did we first meet?", "When did we first meet?")
- **Box 2** (Friend 2): Questions 3 & 4 ("When is our anniversary date?", "Where did we go on our first date?")
- **Box 3** (Friend 3): Questions 5 & 6 ("What is my first birthday gift to you?", "What is your first birthday gift to me?")
- **Box 4** (Friend 4): Questions 7 & 8 ("Where did we go on my 22nd birthday?", "Which one is my favorite menu in Umaku?")
- **Box 5** (Friend 5): Questions 9 & 10 ("Where did we go on our first anniversary?", "When is our first concert together?")
- **Box 6** (Friend 6): Questions 11 & 12 ("Where did we first spend a night together?", "When is our first kondangan date?")

### Key Pages:
- `/` → Home/intro
- `/game` → Main unified game experience (NOT separate guess page)
- `/results` → Final score and completion summary

### Critical Fix Needed:
The current implementation incorrectly separates the guessing into a different page (`/guess-the-friend`). This should be integrated as modals/overlays within the main `/game` page, making the treasure chests unopenable until the guess flow is completed.
