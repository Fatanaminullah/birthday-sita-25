# 👥 Friends Mission Flow (with Progress Tracking + Hint Step)

Each friend has a unique private slug URL:
- /mission/angel  
- /mission/felis  
- /mission/alda  
- /mission/nanda  
- /mission/valen  
- /mission/velen  

The mission has **two stages**:
1. Quiz (fun & playful, submitted first).  
2. Letter + Media + Hint (heartfelt part, final mission).  

Progress is stored in Supabase so if a friend returns, they continue from their last completed stage.

---

## 1. Intro Screen
- Personalized greeting using `slug`.  
  Example for Angel:  
  *“Hi Angel 👋, welcome to your secret mission for Sita’s birthday!”*  

- Short explanation:  
  *“This mission has 2 parts:  
   1️⃣ A fun quiz about Sita.  
   2️⃣ A heartfelt letter, memory upload, and a little hint about yourself.  
   Your answers will become part of Sita’s birthday surprise 💖.”*  

- **Button:** “Start Mission 🚀”  

---

## 2. Mission 1: Quiz
- 6 "This or That" questions.  
- Each displayed as **two image cards**.  
- User selects one option per question.  
- Submit answers → store in `friend_quiz_results`.  

**Questions (with Sita’s answer in brackets for later comparison):**  
1. Coffee or Non-coffee (B)  
2. Mountain or Beach (B)  
3. Sushi or Ramen (A)  
4. Mall or Nature (A)  
5. Outfit A or Outfit B (B)  
6. Aesthetic A or Aesthetic B (A)  

**UI Behavior:**  
- Click an image → highlight selection.  
- Must answer all before continuing.  
- On submit → save answers to Supabase.  

**After Submit Popup:**  
- Message:  
  *“Your answers don’t really matter 😉 Sita will always love you anyway 💖 She’ll be so happy to know you joined this surprise!”*  
- Button: *“Continue to Part 2 →”*  

- Update progress → `missions.stage = letter`.  

---

## 3. Mission 2A: Heartfelt Letter
- Prompt: *“Write your special message for Sita 💌”*  
- Input: `textarea` (limit ~500 chars).  
- Store under `missions.message`.  

---

## 4. Mission 2B: Media Upload
- Prompt: *“Upload a picture or video memory with Sita 📸🎥”*  
- Upload to Supabase Storage.  
- Allowed file types: `.jpg, .png, .mp4, .mov`.  
- Max size: 20MB.  
- Store URL in `missions.media_url`.  

---

## 5. Mission 2C: Write a Hint
- Prompt: *“Now, give Sita a little hint about who you are 👀. Make it fun, mysterious, or sweet — but don’t write your name!”*  
- Examples:  
  - “We once got lost together on a trip and laughed all night.”  
  - “I’m the one who always steals your fries 🍟.”  
- Input: `textarea` (limit ~150 chars).  
- Store under `missions.hint`.  

---

## 6. Review Screen
- Show preview of friend’s inputs:  
  - Letter text.  
  - Media thumbnail/file name.  
  - Hint text.  

- Buttons:  
  - “Edit” → go back and update.  
  - “Submit Final Mission ✅” → save data.  

---

## 7. Success Screen
- Confetti animation 🎉  
- Message:  
  *“Mission Completed! Thank you Angel 🙌 Your answers, message, memory, and hint are now part of Sita’s treasure adventure.”*  

- CTA:  
  *“You can close this page now. Sita will see your surprise on her birthday 💖”*  

- Update progress → `missions.stage = completed`.  

---

## 8. Progress Tracking
- Store friend mission progress in `missions` table.  

Proposed schema update:
```sql
alter table missions add column stage text default 'quiz';
alter table missions add column message text;
alter table missions add column media_url text;
alter table missions add column hint text;
-- stage values: 'quiz', 'letter', 'completed'
```

Flow:

If stage = quiz → show Mission 1 (quiz).

If stage = letter → skip quiz, go straight to letter + media + hint.

If stage = completed → show success screen immediately.

📌 Flow Summary

Intro → greet friend & explain 2-part mission.

Quiz → 6 image-based questions → submit → popup.

Letter → heartfelt message input.

Upload → picture/video memory.

Hint → fun descriptive clue about themselves.

Review → confirm all inputs.

Submit → store in Supabase.

Success → confetti + thank you screen.

Progress tracked (quiz → letter → completed).

