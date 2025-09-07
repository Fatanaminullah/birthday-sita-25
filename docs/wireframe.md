# 🏠 Home Page (`/`)

```
---------------------------------------------------------
|                   Sita’s Treasure Adventure           |
---------------------------------------------------------

   💖  "Welcome, Sita"
   "Today, you’ll go on a special treasure adventure
    prepared by your closest friends."

          [ ✨ Glowing Treasure Chest Image ✨ ]

             [ Start Adventure → /game ]

   (Optional: Passcode input: 13-09)

---------------------------------------------------------
Footer: "Made with ❤️ by Bebe (Fatan Aminullah)"
```

---

# 🎯 Friend Mission Page (`/mission/[slug]`)

*(Example: /mission/angel)*

```
---------------------------------------------------------
|                 [Friend’s Private Page]               |
---------------------------------------------------------

   "Hi Angel 👋"
   "Your mission is to help celebrate Sita’s birthday!"

   --- Section 1: Quiz ---
   Title: "This or That about Sita"
   [ QuizCard: Coffee ☕ vs Non-Coffee 🥤 ]
   [ QuizCard: Mountain 🏔️ vs Beach 🏖️ ]
   ...
   (6 questions with image options)

   --- Section 2: Message ---
   "Write a birthday wish for Sita 💌"
   [ Textarea input ]

   --- Section 3: Media ---
   "Upload a photo or record a short video 🎥"
   [ Upload Button → Supabase Storage ]

   [ Submit Mission ✅ ]

   --- Success Screen ---
   "Mission complete! Thank you Angel 💖"
```

---

# 🗺️ Treasure Map Page (`/game`)

```
---------------------------------------------------------
|             Sita’s Treasure Adventure Map             |
---------------------------------------------------------

   Intro Text:
   "Sita, each of your friends has hidden something
    special for you. Unlock all 6 treasure boxes!"

   --- Treasure Map Grid ---
   [ Treasure Box 1 ]  [ Treasure Box 2 ]  [ Treasure Box 3 ]
   [ Treasure Box 4 ]  [ Treasure Box 5 ]  [ Treasure Box 6 ]

   (Each box = locked by default, glowing animation)

   --- Unlock Flow ---
   1. Click a box → modal opens:
      "Guess who prepared this treasure?"
      [ Multiple choice: Angel, Felis, Alda, Nanda, Valen, Velen ]
   2. Answer → box unlocks → reveal:
      - Friend’s message
      - Friend’s photo/video
   3. Confetti burst 🎉

   --- Progress Indicator ---
   "Boxes unlocked: 3 / 6"

```

---

# 📊 Results Page (`/results`)

```
---------------------------------------------------------
|             How Well Do Your Friends Know You?        |
---------------------------------------------------------

   Title: "This or That Quiz Results"

   --- Table/List of Questions ---
   1. Coffee or Non-Coffee? → Sita: Coffee
      - Angel: Non-Coffee ❌
      - Felis: Coffee ✅
      - ...

   2. Mountain or Beach? → Sita: Beach
      - Alda: Mountain ❌
      - Nanda: Beach ✅
      - ...

   (Show ✅ or ❌ for each friend)

   --- Recap ---
   "Overall, your friends got 18 / 36 correct!"

   --- Ending ---
   Button: [ Back to Treasure Map ]
```

---

# 🎆 Finale (inside `/game`)

When Sita unlocks all 6 boxes:

```
---------------------------------------------------------
|               🎉 All Boxes Unlocked! 🎉               |
---------------------------------------------------------

   [ Confetti + glowing animation ]
   [ Floating hearts animation ]

   "Happy Birthday, Sita Cahyani Arasy! 💖"
   "Made with love by your friends and Bebe (Fatan Aminullah)."

   --- Final Surprise ---
   [ Special video from Bebe / Compilation montage ]
   or
   [ Big animated glowing heart saying "I Love You, Sita" ]
```

---
