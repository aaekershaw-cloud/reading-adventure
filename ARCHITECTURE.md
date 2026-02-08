# Reading Adventure - Architecture Document

## 1. Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 14 (App Router) | Server/client rendering, API routes, file-based routing |
| Language | TypeScript | Type safety across the full stack |
| Styling | Tailwind CSS | Utility-first CSS with custom kid-friendly theme |
| Animations | Framer Motion | Page transitions, game animations, reward celebrations |
| Database | better-sqlite3 | Local SQLite persistence (synchronous, no server needed) |
| Audio | Web Audio API + Howler.js | Sound effects, pronunciation audio, background music |
| State | React Context + useReducer | Game state, player session, UI preferences |
| Testing | Vitest + React Testing Library | Unit and integration tests |

### Key Decisions
- **No external auth**: This is a local app. Players are created locally with just a name and avatar.
- **No external APIs**: All content (word lists, passages, phonics rules) is bundled in the app as static data files.
- **SQLite via API routes**: All database operations go through Next.js API routes. The client never touches SQLite directly.
- **Standalone output**: Uses `output: 'standalone'` in next.config.js for potential Electron packaging.

---

## 2. File Structure

```
reading-adventure/
├── ARCHITECTURE.md
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── public/
│   ├── audio/
│   │   ├── sfx/                  # Sound effects (correct, wrong, levelup, click, pop, whoosh)
│   │   ├── music/                # Background music loops per world
│   │   └── words/                # Word pronunciation audio files (organized by grade)
│   ├── images/
│   │   ├── avatars/              # Player avatar options (30+ fun characters)
│   │   ├── worlds/               # World map backgrounds and icons
│   │   ├── badges/               # Achievement badge artwork
│   │   ├── mascot/               # Mascot character poses/expressions
│   │   └── ui/                   # UI elements, buttons, frames
│   └── fonts/                    # Kid-friendly custom fonts
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout (font loading, theme provider)
│   │   ├── page.tsx              # Landing/player select screen
│   │   ├── globals.css           # Tailwind directives + custom CSS vars
│   │   ├── onboarding/
│   │   │   └── page.tsx          # New player creation + assessment flow
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Player home: world map, stats, daily goals
│   │   ├── games/
│   │   │   ├── word-builder/
│   │   │   │   └── page.tsx      # Word Builder game
│   │   │   ├── story-quest/
│   │   │   │   └── page.tsx      # Story Quest game
│   │   │   ├── sight-word-ninja/
│   │   │   │   └── page.tsx      # Sight Word Ninja game
│   │   │   ├── spelling-bee/
│   │   │   │   └── page.tsx      # Spelling Bee Arena game
│   │   │   ├── rhyme-time/
│   │   │   │   └── page.tsx      # Rhyme Time game
│   │   │   ├── sentence-builder/
│   │   │   │   └── page.tsx      # Sentence Builder game
│   │   │   └── vocabulary-explorer/
│   │   │       └── page.tsx      # Vocabulary Explorer game
│   │   ├── achievements/
│   │   │   └── page.tsx          # Achievement gallery
│   │   ├── parent/
│   │   │   └── page.tsx          # Parent dashboard (progress reports)
│   │   └── api/
│   │       ├── players/
│   │       │   └── route.ts      # GET (list), POST (create)
│   │       ├── players/[id]/
│   │       │   └── route.ts      # GET (single), PATCH (update xp/level)
│   │       ├── assessments/
│   │       │   └── route.ts      # GET, POST
│   │       ├── sessions/
│   │       │   └── route.ts      # GET, POST (game session results)
│   │       ├── words/
│   │       │   └── route.ts      # GET (words for a game), PATCH (update mastery)
│   │       ├── achievements/
│   │       │   └── route.ts      # GET, POST (unlock)
│   │       └── streaks/
│   │           └── route.ts      # GET, POST/PATCH
│   ├── components/
│   │   ├── ui/                   # Reusable UI primitives
│   │   │   ├── Button.tsx        # Large, colorful, animated buttons
│   │   │   ├── Card.tsx          # Content cards with fun borders
│   │   │   ├── Modal.tsx         # Celebration/info modals
│   │   │   ├── ProgressBar.tsx   # XP and level progress bars
│   │   │   ├── StarRating.tsx    # 1-3 star game result display
│   │   │   ├── Timer.tsx         # Visual countdown timer
│   │   │   ├── Spinner.tsx       # Loading spinner (animated mascot)
│   │   │   └── Badge.tsx         # Achievement badge display
│   │   ├── layout/
│   │   │   ├── GameShell.tsx     # Wrapper for all games (header, score, pause, exit)
│   │   │   ├── Navbar.tsx        # Top navigation bar
│   │   │   └── PageTransition.tsx # Framer Motion page transitions
│   │   ├── game/                 # Shared game components
│   │   │   ├── LetterTile.tsx    # Draggable letter tile
│   │   │   ├── WordSlot.tsx      # Drop target for letters/words
│   │   │   ├── ScorePopup.tsx    # "+10 XP" floating animation
│   │   │   ├── Celebration.tsx   # Confetti/stars on correct answer
│   │   │   ├── StreakFire.tsx    # Streak counter with fire animation
│   │   │   ├── CountdownIntro.tsx # 3-2-1 game start countdown
│   │   │   ├── GameOverScreen.tsx # Results screen with stars and stats
│   │   │   └── HintButton.tsx    # Animated hint button (limited uses)
│   │   ├── dashboard/
│   │   │   ├── WorldMap.tsx      # Interactive world map with progress
│   │   │   ├── PlayerCard.tsx    # Player avatar + stats summary
│   │   │   ├── DailyGoals.tsx    # Daily challenge tracker
│   │   │   ├── StreakBanner.tsx  # Current streak display
│   │   │   └── RecentActivity.tsx # Last played games
│   │   ├── onboarding/
│   │   │   ├── NameEntry.tsx     # Fun name input with character limit
│   │   │   ├── AvatarPicker.tsx  # Visual avatar grid selector
│   │   │   ├── GradePicker.tsx   # Grade selection (K-8)
│   │   │   └── AssessmentGame.tsx # The initial assessment mini-game
│   │   └── parent/
│   │       ├── ProgressChart.tsx  # Recharts-based progress visualization
│   │       ├── SkillBreakdown.tsx # Per-skill accuracy breakdown
│   │       └── SessionHistory.tsx # Game history table
│   ├── lib/
│   │   ├── db.ts                 # Database connection singleton + migrations
│   │   ├── queries/
│   │   │   ├── players.ts        # Player CRUD queries
│   │   │   ├── sessions.ts       # Game session queries
│   │   │   ├── words.ts          # Word mastery queries
│   │   │   ├── achievements.ts   # Achievement queries
│   │   │   └── streaks.ts        # Streak queries
│   │   ├── engine/
│   │   │   ├── difficulty.ts     # Adaptive difficulty algorithm
│   │   │   ├── spaced-repetition.ts # SM-2 based word review scheduling
│   │   │   ├── xp.ts            # XP calculation and level thresholds
│   │   │   ├── scoring.ts       # Game scoring logic (stars, accuracy)
│   │   │   └── content-selector.ts # Picks words/passages based on level + mastery
│   │   ├── audio.ts              # Audio manager (sfx, music, pronunciation)
│   │   └── utils.ts              # Shared utility functions
│   ├── data/
│   │   ├── words/
│   │   │   ├── phonics-patterns.ts   # CVC, CVCe, blends, digraphs, diphthongs
│   │   │   ├── sight-words.ts        # Dolch + Fry lists by grade
│   │   │   ├── vocabulary.ts         # Grade-leveled vocabulary with definitions
│   │   │   └── word-families.ts      # Rhyme families (-at, -an, -ig, etc.)
│   │   ├── passages/
│   │   │   ├── grade-k.ts           # Decodable texts for kindergarten
│   │   │   ├── grade-1.ts           # Grade 1 passages
│   │   │   ├── grade-2.ts           # Grade 2 passages
│   │   │   ├── grade-3.ts           # Grade 3 passages
│   │   │   ├── grade-4-5.ts         # Upper elementary passages
│   │   │   └── grade-6-8.ts         # Middle school passages
│   │   ├── achievements.ts          # Achievement definitions (id, name, description, criteria)
│   │   └── levels.ts               # Level/world definitions, XP thresholds
│   ├── types/
│   │   ├── player.ts               # Player, Assessment types
│   │   ├── game.ts                 # GameSession, GameType, GameConfig types
│   │   ├── word.ts                 # Word, WordMastery, PhonicsPattern types
│   │   ├── achievement.ts          # Achievement types
│   │   └── content.ts              # Passage, Question, ContentLevel types
│   └── hooks/
│       ├── usePlayer.ts            # Current player context hook
│       ├── useGameSession.ts       # Game session state management
│       ├── useAudio.ts             # Audio playback hook
│       ├── useDifficulty.ts        # Adaptive difficulty hook
│       └── useAchievements.ts      # Achievement check + unlock hook
```

---

## 3. Database Schema

```sql
-- Players table: one row per child using the app
CREATE TABLE players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    avatar TEXT NOT NULL DEFAULT 'fox',          -- avatar identifier
    grade INTEGER NOT NULL DEFAULT 0,            -- 0=K, 1-8
    reading_level INTEGER NOT NULL DEFAULT 1,    -- computed from assessments (1-20)
    xp INTEGER NOT NULL DEFAULT 0,
    level INTEGER NOT NULL DEFAULT 1,            -- display level (from XP)
    current_world INTEGER NOT NULL DEFAULT 1,    -- 1-5, unlocked world
    theme TEXT NOT NULL DEFAULT 'default',       -- unlockable UI theme
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    last_played_at TEXT
);

-- Assessments: diagnostic results that determine reading level
CREATE TABLE assessments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id INTEGER NOT NULL REFERENCES players(id),
    skill TEXT NOT NULL,              -- 'letter_recognition', 'phonemic_awareness',
                                     -- 'phonics', 'sight_words', 'fluency', 'comprehension'
    score REAL NOT NULL,              -- 0.0 - 1.0 (percentage correct)
    level_assigned INTEGER NOT NULL,  -- the reading level assigned for this skill
    questions_total INTEGER NOT NULL,
    questions_correct INTEGER NOT NULL,
    timestamp TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_assessments_player ON assessments(player_id);

-- Game sessions: one row per completed game round
CREATE TABLE game_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id INTEGER NOT NULL REFERENCES players(id),
    game_type TEXT NOT NULL,           -- 'word_builder', 'story_quest', 'sight_word_ninja',
                                      -- 'spelling_bee', 'rhyme_time', 'sentence_builder',
                                      -- 'vocabulary_explorer'
    world INTEGER NOT NULL,            -- which world (1-5)
    level_in_world INTEGER NOT NULL,   -- which level within the world
    score INTEGER NOT NULL DEFAULT 0,
    stars INTEGER NOT NULL DEFAULT 0,  -- 0-3 stars earned
    accuracy REAL NOT NULL DEFAULT 0,  -- 0.0 - 1.0
    questions_total INTEGER NOT NULL DEFAULT 0,
    questions_correct INTEGER NOT NULL DEFAULT 0,
    time_spent_seconds INTEGER NOT NULL DEFAULT 0,
    difficulty_level INTEGER NOT NULL DEFAULT 1,  -- 1-10
    xp_earned INTEGER NOT NULL DEFAULT 0,
    streak_bonus INTEGER NOT NULL DEFAULT 0,      -- bonus XP from answer streaks
    hints_used INTEGER NOT NULL DEFAULT 0,
    timestamp TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_sessions_player ON game_sessions(player_id);
CREATE INDEX idx_sessions_type ON game_sessions(player_id, game_type);

-- Word mastery: tracks each player's relationship with individual words
CREATE TABLE word_mastery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id INTEGER NOT NULL REFERENCES players(id),
    word TEXT NOT NULL,
    skill_area TEXT NOT NULL,          -- 'phonics', 'sight', 'spelling', 'vocabulary'
    times_seen INTEGER NOT NULL DEFAULT 0,
    times_correct INTEGER NOT NULL DEFAULT 0,
    times_incorrect INTEGER NOT NULL DEFAULT 0,
    mastery_level INTEGER NOT NULL DEFAULT 0,  -- 0=new, 1=learning, 2=familiar, 3=mastered
    ease_factor REAL NOT NULL DEFAULT 2.5,     -- SM-2 algorithm ease factor
    interval_days INTEGER NOT NULL DEFAULT 0,  -- days until next review
    next_review TEXT,                           -- datetime for next review
    last_seen TEXT,
    UNIQUE(player_id, word, skill_area)
);
CREATE INDEX idx_word_mastery_player ON word_mastery(player_id);
CREATE INDEX idx_word_mastery_review ON word_mastery(player_id, next_review);

-- Achievements: tracks which achievements each player has unlocked
CREATE TABLE achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id INTEGER NOT NULL REFERENCES players(id),
    achievement_id TEXT NOT NULL,      -- references achievements data file
    unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(player_id, achievement_id)
);
CREATE INDEX idx_achievements_player ON achievements(player_id);

-- Daily streaks: one row per player per day they play
CREATE TABLE daily_streaks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id INTEGER NOT NULL REFERENCES players(id),
    date TEXT NOT NULL,                -- 'YYYY-MM-DD'
    games_played INTEGER NOT NULL DEFAULT 0,
    xp_earned INTEGER NOT NULL DEFAULT 0,
    time_spent_seconds INTEGER NOT NULL DEFAULT 0,
    UNIQUE(player_id, date)
);
CREATE INDEX idx_streaks_player ON daily_streaks(player_id, date);

-- Unlockables: avatars, themes, and decorations the player has earned
CREATE TABLE unlockables (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id INTEGER NOT NULL REFERENCES players(id),
    type TEXT NOT NULL,                -- 'avatar', 'theme', 'title', 'border'
    item_id TEXT NOT NULL,             -- identifier for the unlocked item
    unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(player_id, type, item_id)
);
CREATE INDEX idx_unlockables_player ON unlockables(player_id);
```

### Migration Strategy
The `lib/db.ts` file initializes the database on first access. It runs migrations by checking a `schema_version` pragma and applying any new table/index definitions. This keeps the schema in sync without a separate migration tool.

---

## 4. Game Design

### 4.1 Word Builder

**Concept**: Players drag letter tiles onto a board to build words from phonics patterns.

**Mechanics**:
- A target image or audio clue is shown (e.g., picture of a "cat", or audio pronunciation)
- Letter tiles appear at the bottom of the screen in a shuffled row (includes 2-3 distractor letters)
- Player drags tiles into blank slots to spell the word
- Correct letter placement triggers a green glow + satisfying "click" sound
- Wrong placement triggers a gentle shake + the tile bounces back
- Completing the word triggers a celebration animation

**Difficulty Scaling**:
| Level | Pattern | Example | Distractors |
|-------|---------|---------|-------------|
| 1-2 | CVC | cat, dog, hen | 1-2 extra letters |
| 3-4 | CVCC/CCVC | jump, frog | 2-3 extra letters |
| 5-6 | CVCe | cake, bike | 3 extra letters |
| 7-8 | Blends | train, brush | 3-4 extra letters |
| 9-10 | Multi-syllable | basket, kitten | 4+ extra letters, 2 rows of slots |

**Scoring**: Base 100 points per word. +50 bonus for no wrong attempts. +25 for speed (under time threshold). -10 per wrong placement.

**Hints**: Show 1 correct letter in position. Max 2 hints per round. Using hints reduces max stars to 2.

---

### 4.2 Story Quest

**Concept**: Players read interactive passages with embedded challenges at key moments.

**Mechanics**:
- A passage displays sentence by sentence with gentle text animation
- Key words are highlighted in a different color
- At intervals, a challenge appears:
  - **Comprehension check**: Multiple-choice question about what just happened
  - **Predict next**: "What do you think happens next?" with 3 options
  - **Vocabulary**: Tap a highlighted word to see its meaning, then match it
  - **Fill-in-the-blank**: A missing word in the next sentence
- Each correct answer lets the story continue; wrong answers show a gentle hint and let them retry
- Passages have illustrations that animate as the story progresses

**Difficulty Scaling**:
| Level | Text Complexity | Sentences | Challenges |
|-------|----------------|-----------|------------|
| 1-2 | Decodable (CVC words) | 5-8 | 2-3 simple |
| 3-4 | Short vowels + sight words | 8-12 | 3-4 mixed |
| 5-6 | Long vowels + blends | 12-16 | 4-5 mixed |
| 7-8 | Multi-paragraph | 16-24 | 5-6 including inference |
| 9-10 | Grade-level fiction/nonfiction | 24+ | 6+ including analysis |

**Scoring**: 100 points per correct challenge response. Bonus for completing entire passage. Stars based on accuracy across all challenges.

---

### 4.3 Sight Word Ninja

**Concept**: Words fly across the screen. Players must tap/click the target words before they escape. Inspired by Fruit Ninja but educational.

**Mechanics**:
- The screen shows a "target" at the top (e.g., "Tap words that start with 'sh'" or "Tap the word 'the'")
- Words float, bounce, or fly across the screen at varying speeds and arcs
- Correct taps: word explodes in a burst of color + points
- Wrong taps: screen flashes red briefly, -1 life (3 lives total)
- Missed correct words: no penalty, but reduces accuracy
- Power-ups appear occasionally:
  - **Slow-Mo**: Slows all words for 3 seconds
  - **Magnet**: Pulls all correct words to center
  - **Shield**: Protects from one wrong tap

**Difficulty Scaling**:
| Level | Target Type | Speed | Words On Screen | Duration |
|-------|------------|-------|-----------------|----------|
| 1-2 | Single sight word match | Slow | 1-2 | 30s |
| 3-4 | Category match (colors, animals) | Medium | 2-3 | 45s |
| 5-6 | Phonics pattern match | Medium-Fast | 3-4 | 60s |
| 7-8 | Multiple targets at once | Fast | 4-5 | 60s |
| 9-10 | Rapid switching targets | Very Fast | 5-6 | 90s |

**Scoring**: 50 points per correct tap. Streak multiplier (x2, x3, x4) for consecutive correct taps. Bonus for accuracy > 90%.

---

### 4.4 Spelling Bee Arena

**Concept**: Players hear a word spoken aloud and must spell it by typing or tapping letters. Progressive rounds with increasing difficulty.

**Mechanics**:
- A friendly bee mascot announces the word with audio pronunciation
- Player can tap "Repeat" to hear it again (max 3 times)
- Player can tap "Use in Sentence" to hear it in context
- A letter keyboard appears at the bottom (QWERTY or alphabetical, based on setting)
- Letters appear in slots as they're typed
- Backspace to correct mistakes
- Submit button to check the answer
- Correct: bee does a happy dance, confetti, XP awarded
- Partially correct (1-2 letters off): "Almost! Try again" with the wrong letters highlighted
- Wrong: correct spelling shown letter by letter with pronunciation, word added to review queue

**Difficulty Scaling**:
| Level | Word Type | Letters | Attempts | Helps |
|-------|----------|---------|----------|-------|
| 1-2 | CVC (cat, big) | 3 | 3 | Show first letter |
| 3-4 | CVCC/CCVC (jump, stop) | 4 | 3 | Show first letter |
| 5-6 | CVCe, digraphs (cake, ship) | 4-5 | 2 | Sentence only |
| 7-8 | Multi-syllable (basket, happy) | 5-7 | 2 | Sentence only |
| 9-10 | Complex (through, beautiful) | 7+ | 1 | None |

**Scoring**: Base 100 per word. +50 for first-attempt correct. Streak bonuses. -25 per failed attempt.

---

### 4.5 Rhyme Time

**Concept**: Match rhyming words in a fun, interactive format that alternates between bubble-pop and memory card mechanics.

**Mechanics (Bubble Pop mode)**:
- Colorful bubbles float on screen, each containing a word
- A target word appears at the top
- Player taps bubbles that rhyme with the target
- Correct: bubble pops with a satisfying animation, the rhyming sound is highlighted
- Wrong: bubble wobbles but doesn't pop
- After all rhymes found, new target word appears

**Mechanics (Memory Match mode)**:
- Cards are face-down in a grid (4x3 to 6x5)
- Player flips two cards at a time
- Cards show words; if the two words rhyme, they stay face-up and glow
- If they don't rhyme, they flip back after 1.5 seconds
- Goal: find all rhyming pairs

**Difficulty Scaling**:
| Level | Rhyme Families | Words per Round | Mode |
|-------|---------------|-----------------|------|
| 1-2 | Simple (-at, -an, -ig) | 4-6 | Bubble Pop |
| 3-4 | Mixed simple families | 6-8 | Alternating |
| 5-6 | Complex (-ight, -ound) | 8-10 | Alternating |
| 7-8 | Near-rhymes included as distractors | 10-12 | Memory Match |
| 9-10 | Multi-syllable rhymes | 12+ | Memory Match |

**Scoring**: Bubble Pop: 25 points per correct pop. Memory Match: 50 per pair, bonus for fewer total flips.

---

### 4.6 Sentence Builder

**Concept**: Arrange scrambled words into grammatically correct, meaningful sentences.

**Mechanics**:
- A set of word cards appear scrambled at the bottom of the screen
- An illustration or context clue is shown above
- Player drags words into a sentence line (left to right)
- Visual cues help: capital letter word should go first, period on last word
- As words are placed, they snap into position
- When all words placed, a "Check" button appears
- Correct order: sentence reads aloud with animation, celebration
- Wrong order: incorrect words gently highlighted, hint available

**Difficulty Scaling**:
| Level | Sentence Length | Features | Distractors |
|-------|---------------|----------|-------------|
| 1-2 | 3-4 words | Simple subject-verb | None |
| 3-4 | 4-5 words | Subject-verb-object | None |
| 5-6 | 5-7 words | Adjectives, prepositions | 1 extra word |
| 7-8 | 7-9 words | Compound sentences | 1-2 extra words |
| 9-10 | 9-12 words | Complex sentences, punctuation choices | 2-3 extra words |

**Scoring**: Base 100 per sentence. +50 for first attempt. +25 for speed. -20 per rearrangement after checking.

---

### 4.7 Vocabulary Explorer

**Concept**: Learn new words through visual stories, context clues, and multi-step interactions. More exploratory and less time-pressured than other games.

**Mechanics**:
- A new word is introduced with a large, animated illustration
- The mascot says the word aloud and shows it in large text
- Three learning steps:
  1. **See it**: Word shown in 3 different sentences with context clues
  2. **Define it**: Player picks the correct definition from 3 options (illustrated)
  3. **Use it**: Player fills in a blank in a new sentence with the correct word (from 3 options)
- After learning 4-5 words, a review round mixes all learned words
- Review formats: match word to picture, match word to definition, complete the sentence

**Difficulty Scaling**:
| Level | Word Type | Definitions | Context Complexity |
|-------|----------|-------------|-------------------|
| 1-2 | Concrete nouns (dog, tree) | Picture-based | Very simple sentences |
| 3-4 | Action verbs + adjectives | Picture + simple text | Short sentences |
| 5-6 | Abstract nouns (idea, friend) | Text-based | Paragraph context |
| 7-8 | Multi-meaning words | Text + usage examples | Multiple paragraphs |
| 9-10 | Academic vocabulary | Full definitions | Grade-level passages |

**Scoring**: 50 per correct definition pick. 50 per correct usage. 100 per review round item. No time pressure — this game rewards exploration.

---

## 5. Progression System

### 5.1 Worlds

The game is organized into 5 themed "worlds," each focusing on a core reading skill area. Worlds unlock sequentially as the player progresses.

| World | Name | Theme | Core Skill | Levels |
|-------|------|-------|------------|--------|
| 1 | Phonics Forest | Enchanted forest with talking animals | Phonics & decoding | 20 |
| 2 | Sight Word Sea | Underwater ocean adventure | Sight word fluency | 20 |
| 3 | Spelling Peaks | Mountain climbing expedition | Spelling & encoding | 20 |
| 4 | Story Jungle | Tropical jungle with hidden stories | Reading comprehension | 20 |
| 5 | Vocabulary Volcano | Volcanic island with word treasures | Vocabulary & word meaning | 20 |

**Total: 100 levels across 5 worlds.**

Each level consists of 1-2 mini-game rounds specific to that world's skill. Players must earn at least 1 star to unlock the next level. Earning 3 stars on all levels in a world unlocks a bonus challenge.

### 5.2 World Unlock Requirements

| World | Unlock Condition |
|-------|-----------------|
| 1 (Phonics Forest) | Available immediately |
| 2 (Sight Word Sea) | Complete World 1, Level 5 |
| 3 (Spelling Peaks) | Complete World 2, Level 5 |
| 4 (Story Jungle) | Complete World 3, Level 5 |
| 5 (Vocabulary Volcano) | Complete World 4, Level 5 |

Worlds unlock early (at level 5, not level 20) so players can switch between worlds and avoid fatigue. They can always go back and complete remaining levels.

### 5.3 XP and Level System

```typescript
// XP thresholds per display level (not reading level)
const XP_PER_LEVEL = [
    0,      // Level 1 (start)
    100,    // Level 2
    250,    // Level 3
    450,    // Level 4
    700,    // Level 5
    1000,   // Level 6
    1400,   // Level 7
    1900,   // Level 8
    2500,   // Level 9
    3200,   // Level 10
    4000,   // Level 11
    5000,   // Level 12
    6200,   // Level 13
    7600,   // Level 14
    9200,   // Level 15
    11000,  // Level 16
    13000,  // Level 17
    15500,  // Level 18
    18500,  // Level 19
    22000,  // Level 20 (max)
];
```

**XP Sources**:
| Source | XP Range |
|--------|---------|
| Game completion | 50-200 (based on stars) |
| Perfect round (100% accuracy) | +50 bonus |
| Streak bonus (5+ correct in a row) | +10 per extra |
| Daily login | 25 |
| Daily goal completion | 100 |
| Achievement unlock | 50-200 |
| Word mastery (new word to mastered) | 30 |

### 5.4 Star System

Every game round awards 0-3 stars:
- **0 stars**: Accuracy below 40% — "Keep trying!"
- **1 star**: Accuracy 40-69% — "Good effort!"
- **2 stars**: Accuracy 70-89% — "Great job!"
- **3 stars**: Accuracy 90-100% — "Amazing!"

Stars persist — your best star count for each level is saved. You can replay levels to earn more stars.

### 5.5 Achievements (50+)

Achievements are organized into categories:

**Progress Achievements**:
- First Steps: Complete your first game
- World Traveler: Unlock all 5 worlds
- Completionist: Earn 3 stars on every level in a world
- Grand Master: Earn 3 stars on every level in all worlds
- Level 5/10/15/20: Reach display levels

**Skill Achievements**:
- Phonics Pro: Master 50 phonics patterns
- Sight Word Sage: Master 100 sight words
- Spelling Star: Spell 100 words correctly on first attempt
- Bookworm: Complete 25 Story Quest passages
- Word Wizard: Learn 200 vocabulary words

**Streak Achievements**:
- On Fire: Get 10 correct answers in a row
- Blazing: Get 25 correct in a row
- Unstoppable: Get 50 correct in a row
- Daily Devotion: Play 7 days in a row
- Month of Reading: Play 30 days in a row

**Speed Achievements**:
- Quick Draw: Complete a game in under 30 seconds
- Speed Reader: Read a passage at above-grade-level speed
- Lightning Speller: Spell 10 words in under 60 seconds

**Collection Achievements**:
- Avatar Collector: Unlock 10 avatars
- Badge Hunter: Earn 25 achievements
- Master of Words: Master 500 words total

**Hidden Achievements**:
- Night Owl: Play after 8 PM
- Early Bird: Play before 7 AM
- Try Try Again: Replay a level 5 times to earn 3 stars
- Explorer: Play every game type in one session

### 5.6 Unlockable Avatars

30 avatars organized in tiers:
- **Starter (free)**: Fox, Cat, Dog, Rabbit, Owl, Bear (6)
- **Level unlocks**: Unlock at levels 3, 5, 7, 10, 13, 15, 18, 20 (8)
- **Achievement unlocks**: Tied to specific achievements (8)
- **World completion**: One special avatar per world (5)
- **Secret**: Hidden requirements (3)

### 5.7 Unlockable Themes

UI color themes that change the app's look:
- **Default**: Bright and cheerful
- **Ocean Blue**: Unlocked with World 2
- **Forest Green**: Unlocked with World 1 completion
- **Sunset Orange**: Unlocked at Level 10
- **Galaxy Purple**: Unlocked with 50 achievements
- **Rainbow**: Unlocked with all worlds complete

---

## 6. Adaptive Difficulty Algorithm

### 6.1 Core Algorithm

The difficulty system operates per-player, per-skill-area. It maintains a `difficulty_level` (1-10) for each of the 5 skill areas.

```typescript
interface DifficultyState {
    skillArea: string;           // 'phonics' | 'sight_words' | 'spelling' | 'comprehension' | 'vocabulary'
    currentLevel: number;        // 1-10
    recentAccuracy: number[];    // last 10 game accuracies (0.0-1.0)
    recentSpeed: number[];       // last 10 game speeds (seconds)
    consecutiveHighAccuracy: number;   // count of games > 80% in a row
    consecutiveLowAccuracy: number;    // count of games < 60% in a row
}

function adjustDifficulty(state: DifficultyState, latestAccuracy: number): number {
    const avgAccuracy = average(state.recentAccuracy.slice(-5)); // last 5 games
    let newLevel = state.currentLevel;

    if (avgAccuracy > 0.85 && state.consecutiveHighAccuracy >= 3) {
        // Player is excelling — increase difficulty
        newLevel = Math.min(10, state.currentLevel + 1);
    } else if (avgAccuracy > 0.80 && state.consecutiveHighAccuracy >= 5) {
        // Slightly above threshold but took longer — still increase
        newLevel = Math.min(10, state.currentLevel + 1);
    } else if (avgAccuracy < 0.50 && state.consecutiveLowAccuracy >= 2) {
        // Struggling significantly — decrease difficulty
        newLevel = Math.max(1, state.currentLevel - 1);
    } else if (avgAccuracy < 0.60 && state.consecutiveLowAccuracy >= 3) {
        // Consistently below comfort zone — decrease
        newLevel = Math.max(1, state.currentLevel - 1);
    }
    // Otherwise, maintain current level

    return newLevel;
}
```

### 6.2 Spaced Repetition (SM-2 Variant)

Word mastery uses a simplified SM-2 algorithm:

```typescript
interface WordReview {
    word: string;
    easeFactor: number;      // starts at 2.5, min 1.3
    interval: number;        // days until next review
    repetitions: number;     // consecutive correct reviews
}

function scheduleReview(review: WordReview, quality: number): WordReview {
    // quality: 0 = wrong, 3 = correct with difficulty, 5 = perfect recall

    if (quality < 3) {
        // Reset — word needs relearning
        return {
            ...review,
            interval: 0,           // review again today
            repetitions: 0,
            easeFactor: Math.max(1.3, review.easeFactor - 0.2),
        };
    }

    let newInterval: number;
    if (review.repetitions === 0) {
        newInterval = 1;           // review tomorrow
    } else if (review.repetitions === 1) {
        newInterval = 3;           // review in 3 days
    } else {
        newInterval = Math.round(review.interval * review.easeFactor);
    }

    const newEase = review.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

    return {
        ...review,
        interval: newInterval,
        repetitions: review.repetitions + 1,
        easeFactor: Math.max(1.3, newEase),
    };
}
```

### 6.3 Mastery Levels

Each word progresses through mastery levels:

| Mastery Level | Name | Criteria |
|---------------|------|----------|
| 0 | New | Never seen |
| 1 | Learning | Seen 1-2 times, < 70% accuracy |
| 2 | Familiar | Seen 3+ times, 70-89% accuracy |
| 3 | Mastered | 5+ correct, 90%+ accuracy, interval > 7 days |

### 6.4 Content Selection (80/20 Rule)

When selecting content for a game round, the algorithm follows the 80/20 principle:

```typescript
function selectContent(playerId: number, skillArea: string, count: number): Word[] {
    const reviewWords = getWordsNeedingReview(playerId, skillArea);  // due for spaced repetition
    const familiarWords = getFamiliarWords(playerId, skillArea);     // mastery 1-2
    const newWords = getNewWords(playerId, skillArea);               // mastery 0

    const selected: Word[] = [];

    // 20% review (mastered words due for reinforcement)
    const reviewCount = Math.ceil(count * 0.2);
    selected.push(...pickRandom(reviewWords, reviewCount));

    // 60% familiar (currently learning, building toward mastery)
    const familiarCount = Math.ceil(count * 0.6);
    selected.push(...pickRandom(familiarWords, familiarCount));

    // 20% new (fresh content to keep things interesting)
    const newCount = count - selected.length;
    selected.push(...pickRandom(newWords, newCount));

    return shuffle(selected);
}
```

---

## 7. Onboarding Assessment Flow

The assessment is disguised as a fun adventure with the mascot. It should feel like playing a game, not taking a test. The entire flow takes 5-10 minutes.

### 7.1 Flow Steps

```
[1. Welcome Screen]
    "Hi! I'm Lexie the Fox! Let's go on a reading adventure!"
    → Player enters name
    → Player picks an avatar
    → Player picks grade (with fun grade-themed icons)

[2. Letter Land] (Letter Recognition)
    "Let's explore Letter Land!"
    → Show a letter, ask "What letter is this?" with 4 choices
    → Start with uppercase, then lowercase
    → 10 questions, adaptive: skip ahead if first 5 are all correct
    → Fun animations for each correct answer

[3. Sound Safari] (Phonemic Awareness)
    "Time for a Sound Safari!"
    → "Which word starts with the same sound as 'sun'?" [sat, big, mom]
    → "Which word rhymes with 'cat'?" [hat, dog, run]
    → 8 questions mixing initial sounds and rhyming
    → Skip to harder questions if doing well

[4. Word Decoder] (Phonics)
    "Can you decode these secret words?"
    → Show CVC words: "c-a-t" → blended → player picks matching picture
    → Progress to blends, digraphs if doing well
    → 10 questions, adaptive difficulty
    → Each correct answer "unlocks" a treasure chest animation

[5. Word Spotter] (Sight Words)
    "Spot the words as fast as you can!"
    → Flash sight words one at a time, player picks from 3 options
    → Start with pre-primer Dolch words, advance through lists
    → 15 words, timed but not pressured (generous time limits)
    → Track both accuracy and response time

[6. Story Sneak Peek] (Fluency + Comprehension)
    Only shown if player is grade 1+
    "Let's read a short story together!"
    → Show a short passage (grade-appropriate based on results so far)
    → 3 comprehension questions after
    → Simple for lower scores, harder for higher

[7. Results & Level Assignment]
    "Wow, you did great! Here's your adventure level!"
    → Show a fun summary (no scores, just positive messaging)
    → Assign reading level (1-20) based on composite score
    → Recommend starting world
    → Unlock first set of games
    → Celebration animation + first achievement: "Adventure Begins!"
```

### 7.2 Level Assignment Algorithm

```typescript
interface AssessmentResults {
    letterRecognition: number;    // 0.0 - 1.0
    phonemicAwareness: number;
    phonics: number;
    sightWords: number;
    fluency: number;              // -1 if not assessed (grade K)
    comprehension: number;        // -1 if not assessed (grade K)
}

function assignReadingLevel(results: AssessmentResults, grade: number): number {
    const weights = {
        letterRecognition: 0.15,
        phonemicAwareness: 0.20,
        phonics: 0.25,
        sightWords: 0.20,
        fluency: 0.10,
        comprehension: 0.10,
    };

    // For K-1 who skip fluency/comprehension, redistribute weights
    if (results.fluency < 0) {
        weights.letterRecognition = 0.20;
        weights.phonemicAwareness = 0.25;
        weights.phonics = 0.30;
        weights.sightWords = 0.25;
        weights.fluency = 0;
        weights.comprehension = 0;
    }

    let weightedScore = 0;
    for (const [skill, weight] of Object.entries(weights)) {
        const score = results[skill as keyof AssessmentResults];
        if (score >= 0) {
            weightedScore += score * weight;
        }
    }

    // Map 0.0-1.0 score to reading level 1-20
    // Anchor to grade level: grade 0 (K) = levels 1-4, grade 1 = levels 3-7, etc.
    const gradeBaseline = Math.max(1, grade * 2 + 1); // K=1, 1=3, 2=5, 3=7...
    const levelFromScore = Math.round(weightedScore * 6); // 0-6 range from score
    const assignedLevel = Math.max(1, Math.min(20, gradeBaseline + levelFromScore - 3));

    return assignedLevel;
}
```

---

## 8. Visual Design Guidelines

### 8.1 Color Palette

```css
:root {
    /* Primary Colors */
    --color-primary: #6C63FF;        /* Friendly purple - main actions */
    --color-primary-light: #8B83FF;
    --color-primary-dark: #4D45CC;

    /* Secondary Colors */
    --color-secondary: #FF6B6B;      /* Warm coral - accents, notifications */
    --color-secondary-light: #FF8E8E;
    --color-secondary-dark: #CC5555;

    /* Accent Colors */
    --color-accent-yellow: #FFD93D;  /* Gold - stars, achievements, XP */
    --color-accent-green: #6BCB77;   /* Success green - correct answers */
    --color-accent-blue: #4ECDC4;    /* Teal - info, links */
    --color-accent-orange: #FF8C42;  /* Orange - streaks, fire */
    --color-accent-pink: #FF6F91;    /* Pink - hearts, lives */

    /* Neutral Colors */
    --color-bg-primary: #F8F9FF;     /* Very light blue-white background */
    --color-bg-secondary: #EEF0FF;   /* Slightly deeper background */
    --color-bg-card: #FFFFFF;        /* Card backgrounds */
    --color-text-primary: #2D3436;   /* Near-black for readability */
    --color-text-secondary: #636E72; /* Muted text */
    --color-text-light: #B2BEC3;     /* Placeholder/disabled text */

    /* World-Specific Colors */
    --world-1-forest: #27AE60;       /* Green for Phonics Forest */
    --world-2-sea: #2980B9;          /* Blue for Sight Word Sea */
    --world-3-peaks: #8E44AD;        /* Purple for Spelling Peaks */
    --world-4-jungle: #E67E22;       /* Orange for Story Jungle */
    --world-5-volcano: #E74C3C;      /* Red for Vocabulary Volcano */

    /* Feedback Colors */
    --color-correct: #6BCB77;
    --color-incorrect: #FF6B6B;
    --color-hint: #FFD93D;
}
```

### 8.2 Typography

```css
/* Primary font: rounded, friendly, excellent readability */
/* Use "Nunito" or "Quicksand" — both are Google Fonts, free, and kid-appropriate */

:root {
    --font-primary: 'Nunito', 'Quicksand', system-ui, sans-serif;
    --font-display: 'Fredoka One', 'Nunito', sans-serif;  /* For headings, game titles */
    --font-mono: 'Comic Neue', monospace;                   /* For letter tiles, spelling */
}

/* Size scale optimized for young readers */
--text-xs: 0.875rem;    /* 14px - small labels */
--text-sm: 1rem;         /* 16px - secondary text */
--text-base: 1.25rem;    /* 20px - body text (larger than typical for readability) */
--text-lg: 1.5rem;       /* 24px - emphasized text */
--text-xl: 2rem;         /* 32px - headings */
--text-2xl: 2.5rem;      /* 40px - game titles */
--text-3xl: 3.5rem;      /* 56px - hero/display text */

/* Line height: generous for readability */
--leading-normal: 1.6;
--leading-relaxed: 1.8;  /* For reading passages */
```

### 8.3 Animation Guidelines

**Principles**:
- Every correct answer should feel rewarding (but not distracting)
- Animations should be quick (200-400ms for UI, up to 1s for celebrations)
- Use spring physics for a playful, bouncy feel
- Reduce motion for users who prefer it (`prefers-reduced-motion`)

**Standard Animations** (Framer Motion):

```typescript
// Page transitions
const pageTransition = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

// Button press
const buttonTap = {
    whileTap: { scale: 0.95 },
    whileHover: { scale: 1.05 },
    transition: { type: "spring", stiffness: 400, damping: 17 },
};

// Correct answer celebration
const correctAnswer = {
    initial: { scale: 0, rotate: -10 },
    animate: {
        scale: [0, 1.2, 1],
        rotate: [10, -5, 0],
        transition: { duration: 0.5, type: "spring" }
    },
};

// Wrong answer shake
const wrongAnswer = {
    animate: {
        x: [0, -10, 10, -10, 10, 0],
        transition: { duration: 0.4 }
    },
};

// Score popup (+10 XP floating up)
const scorePopup = {
    initial: { opacity: 1, y: 0, scale: 0.5 },
    animate: {
        opacity: [1, 1, 0],
        y: -60,
        scale: 1,
        transition: { duration: 1.2, ease: "easeOut" }
    },
};

// Confetti burst (use a lightweight confetti library or canvas-based)
// Trigger on: 3-star completion, achievement unlock, level up

// Star earn animation
const starEarn = {
    initial: { scale: 0, rotate: -180 },
    animate: {
        scale: 1,
        rotate: 0,
        transition: { delay: i * 0.3, type: "spring", stiffness: 200 }
    },
};
```

### 8.4 Mascot: Lexie the Fox

**Design concept**: A friendly, encouraging fox character with big expressive eyes. Lexie appears throughout the app as a guide and cheerleader.

**Mascot states** (each needs artwork):
- `neutral` — Default friendly pose, used in navigation
- `happy` — Big smile, raised paws, used for correct answers
- `excited` — Jumping with sparkles, used for achievements/level-ups
- `thinking` — Paw on chin, used when player is thinking
- `encouraging` — Thumbs up, used after wrong answers ("Try again!")
- `reading` — Wearing glasses, holding a book, used in Story Quest
- `celebrating` — Party hat, confetti, used for major milestones
- `sleeping` — Used on the welcome-back screen ("Welcome back!")
- `waving` — Used on first launch and onboarding

### 8.5 UI Patterns for Young Users

**Touch targets**: Minimum 48x48px, preferred 56x56px or larger. Game elements should be at minimum 64x64px.

**Navigation**:
- Large, icon-first navigation with text labels
- Maximum 4-5 nav items visible at once
- Back button always visible and large
- No nested menus deeper than 2 levels

**Feedback**:
- Every tap/click should produce visual + audio feedback
- Success/failure states should be obvious through color AND animation AND sound (not relying on color alone for accessibility)
- Text instructions should be supplemented with icons or illustrations

**Reading-specific**:
- Text in reading games uses a larger base size (1.5rem minimum)
- Line spacing is generous (1.8x)
- Dyslexia-friendly mode available (switches to OpenDyslexic font, increases spacing)
- Words can be tapped to hear pronunciation

**Layout**:
- Single-column layouts for reading content
- Grid layouts (2-4 columns) for selection screens
- Fixed header with player XP/level always visible during games
- No scrolling during games — everything fits on screen

---

## 9. Reward and Motivation System

### 9.1 Immediate Feedback Loop

Every player action gets instant feedback:

| Action | Visual | Audio | Haptic (if supported) |
|--------|--------|-------|----------------------|
| Correct answer | Green flash + bounce + "+XP" popup | Bright "ding" chime | Light pulse |
| Wrong answer | Red flash + gentle shake | Soft "boop" | None |
| Streak (3+) | Fire trail + streak counter | Rising pitch chime | Double pulse |
| Streak broken | Fire extinguish animation | Soft womp | None |
| Star earned | Star drops from top, spins into place | Star chime | Medium pulse |
| Level complete | Confetti + results screen | Fanfare jingle | Strong pulse |
| Level up | Full-screen celebration, mascot dancing | Level-up anthem | Long pulse |
| Achievement unlock | Badge flies in, shimmering | Achievement sound | Triple pulse |
| Word mastered | Word glows gold, floats away | Magic chime | Light pulse |

### 9.2 Progress Visualization

**XP Bar**: Always visible in the game header. Shows current XP / next level. Fills with a smooth animation. When it fills up, it resets with a burst animation.

**World Map**: A visual map (illustrated, not abstract) showing:
- All levels as stepping stones, bridges, or paths
- Completed levels glow and show star count
- Current level pulses
- Locked levels appear faded with a small lock icon
- Completing sections reveals new parts of the illustrated landscape
- Each world has a unique illustrated environment

**Skill Radar**: In the player profile, a radar/spider chart shows the 5 skill areas with current proficiency. This grows and changes shape as the player improves.

**Word Garden**: A fun visualization where mastered words appear as flowers in a garden. New words are seeds, learning words are sprouts, familiar words are buds, mastered words are full flowers. The garden grows over time.

### 9.3 Collection and Completion Mechanics

**Star Collection**: Each level can earn 1-3 stars. A star counter in the world map shows "45/60 stars" motivating completionists.

**Achievement Gallery**: A visual trophy case / badge wall. Locked achievements show as silhouettes with cryptic hints. Unlocked ones glow and can be tapped for details.

**Word Collection**: A "Word Book" that fills up as players encounter and master words. Organized by category. Shows mastery status for each word.

**Avatar Wardrobe**: All unlockable avatars displayed in a fun closet/wardrobe UI. Locked ones show requirements.

### 9.4 Streak and Consistency Rewards

```typescript
// Daily streak bonuses
const STREAK_BONUSES = {
    1: 0,       // Day 1: no bonus (just started)
    2: 25,      // Day 2: +25 XP bonus
    3: 50,      // Day 3: +50 XP
    5: 100,     // Day 5: +100 XP + special notification
    7: 200,     // Day 7: +200 XP + "Week Warrior" badge (first time)
    14: 300,    // Day 14: +300 XP + "Fortnight Fighter" badge
    30: 500,    // Day 30: +500 XP + "Month Master" badge + avatar unlock
    60: 750,    // Day 60: +750 XP + "Dedicated Reader" badge
    100: 1000,  // Day 100: +1000 XP + "Century Scholar" badge + theme unlock
    365: 2000,  // Day 365: +2000 XP + "Year of Reading" badge + special avatar
};

// In-game answer streaks
const ANSWER_STREAK_MULTIPLIER = {
    3: 1.5,     // 3 in a row: 1.5x XP
    5: 2.0,     // 5 in a row: 2x XP + fire animation
    10: 3.0,    // 10 in a row: 3x XP + super fire
    20: 5.0,    // 20 in a row: 5x XP + legendary fire + achievement
};
```

**Daily Goals**: Each day, the player sees 3 achievable goals:
- "Play 3 games today" (appears every day)
- "Master 5 new words" (word-focused days)
- "Earn 10 stars" (completion-focused days)

Completing all 3 daily goals awards a bonus chest with random XP (50-200) and occasionally an avatar or theme unlock.

### 9.5 Parent Dashboard

Accessible via a "Parent Zone" button (requires a simple parent verification — e.g., "solve this math problem: 24 x 7" to prevent kids from accidentally entering).

**Dashboard shows**:
- **Overview**: Total time played, current level, streak, XP
- **Progress Chart**: Line graph of accuracy over time (by skill area)
- **Skill Breakdown**: Bar chart showing proficiency per skill area
- **Word Mastery**: How many words known at each mastery level
- **Session History**: List of recent game sessions with scores
- **Recommendations**: "Your child is excelling at phonics but could use more practice with sight words"
- **Settings**: Sound on/off, daily time limit, difficulty override

**No social/competitive features between children** — the focus is on personal growth and mastery, not comparison.

---

## 10. API Route Design

All API routes are in `src/app/api/` and use Next.js Route Handlers.

### Players API

```
GET    /api/players          → list all players
POST   /api/players          → create new player { name, avatar, grade }
GET    /api/players/[id]     → get player details + stats
PATCH  /api/players/[id]     → update player (xp, level, theme, avatar, reading_level)
DELETE /api/players/[id]     → delete player and all their data
```

### Assessments API

```
GET    /api/assessments?playerId=X           → get all assessments for player
POST   /api/assessments                      → save assessment result
       body: { playerId, skill, score, levelAssigned, questionsTotal, questionsCorrect }
```

### Game Sessions API

```
GET    /api/sessions?playerId=X&gameType=Y   → get sessions (filterable)
POST   /api/sessions                         → save completed game session
       body: { playerId, gameType, world, levelInWorld, score, stars, accuracy,
               questionsTotal, questionsCorrect, timeSpentSeconds, difficultyLevel,
               xpEarned, streakBonus, hintsUsed }
```

### Word Mastery API

```
GET    /api/words?playerId=X&skillArea=Y     → get word mastery data
GET    /api/words/review?playerId=X          → get words due for review
PATCH  /api/words                            → update word mastery after game
       body: { playerId, words: [{ word, skillArea, correct: boolean }] }
```

### Achievements API

```
GET    /api/achievements?playerId=X          → get unlocked achievements
POST   /api/achievements                     → unlock achievement
       body: { playerId, achievementId }
```

### Streaks API

```
GET    /api/streaks?playerId=X               → get streak data (current + history)
POST   /api/streaks                          → record daily activity
       body: { playerId, gamesPlayed, xpEarned, timeSpentSeconds }
```

---

## 11. State Management

### Client-Side State Architecture

```typescript
// PlayerContext — persists the active player across the app
interface PlayerState {
    player: Player | null;
    loading: boolean;
}

// GameContext — manages active game session state
interface GameState {
    gameType: GameType | null;
    world: number;
    level: number;
    difficulty: number;
    score: number;
    accuracy: number;
    streak: number;
    maxStreak: number;
    questionsTotal: number;
    questionsCorrect: number;
    hintsUsed: number;
    timeStarted: number;
    isPaused: boolean;
    isComplete: boolean;
    currentQuestion: number;
    questions: GameQuestion[];
}

// AudioContext — manages sound settings
interface AudioState {
    musicEnabled: boolean;
    sfxEnabled: boolean;
    volume: number;  // 0.0 - 1.0
}
```

**Context structure**:
- `PlayerProvider` wraps the entire app (set on player select, cleared on switch)
- `GameProvider` wraps only game pages (created fresh per game session)
- `AudioProvider` wraps the entire app (persists settings to localStorage)

### Server-Side Data Flow

```
Client (React) → fetch('/api/...') → API Route → lib/queries/... → better-sqlite3 → SQLite
```

All database writes happen through API routes. The client never imports `better-sqlite3`. This keeps the database on the server side and allows clean request/response patterns.

---

## 12. Content Data Structure

### Word Lists

```typescript
// src/data/words/phonics-patterns.ts
interface PhonicsPattern {
    pattern: string;           // 'CVC', 'CVCe', 'CCVC', 'consonant_blend', etc.
    subPattern?: string;       // 'short_a', 'bl_blend', 'sh_digraph'
    words: string[];
    gradeLevel: number;        // 0=K, 1-8
    difficultyTier: number;    // 1-10
}

export const phonicsPatterns: PhonicsPattern[] = [
    {
        pattern: 'CVC',
        subPattern: 'short_a',
        words: ['cat', 'bat', 'hat', 'mat', 'rat', 'sat', 'van', 'man', 'can', 'fan', 'pan', 'ran', 'bag', 'tag', 'rag', 'nap', 'map', 'tap', 'cap', 'gap'],
        gradeLevel: 0,
        difficultyTier: 1,
    },
    // ... hundreds more patterns
];

// src/data/words/sight-words.ts
interface SightWordList {
    level: string;             // 'pre_primer', 'primer', 'grade_1', etc.
    words: string[];
    gradeLevel: number;
}

// src/data/words/word-families.ts
interface WordFamily {
    ending: string;            // '-at', '-an', '-ig', '-ot'
    words: string[];
    gradeLevel: number;
}
```

### Passages

```typescript
// src/data/passages/grade-1.ts
interface Passage {
    id: string;
    title: string;
    text: string;
    gradeLevel: number;
    readingLevel: number;       // 1-20
    wordCount: number;
    targetWords: string[];      // words highlighted for vocabulary
    questions: ComprehensionQuestion[];
    illustration?: string;      // path to illustration
}

interface ComprehensionQuestion {
    type: 'multiple_choice' | 'fill_blank' | 'predict' | 'vocabulary';
    question: string;
    options: string[];
    correctIndex: number;
    afterSentence: number;      // show question after this sentence index
    explanation: string;        // shown after answering
}
```

### Achievement Definitions

```typescript
// src/data/achievements.ts
interface AchievementDefinition {
    id: string;
    name: string;
    description: string;
    icon: string;               // path to badge artwork
    category: 'progress' | 'skill' | 'streak' | 'speed' | 'collection' | 'hidden';
    criteria: AchievementCriteria;
    xpReward: number;
    unlocks?: { type: 'avatar' | 'theme'; itemId: string };
}

type AchievementCriteria =
    | { type: 'games_completed'; count: number; gameType?: string }
    | { type: 'words_mastered'; count: number; skillArea?: string }
    | { type: 'streak_days'; count: number }
    | { type: 'accuracy_streak'; count: number }
    | { type: 'stars_earned'; count: number; world?: number }
    | { type: 'level_reached'; level: number }
    | { type: 'worlds_unlocked'; count: number }
    | { type: 'custom'; checkFn: string };  // name of a checker function
```

---

## 13. Performance Considerations

- **Database**: Use prepared statements via better-sqlite3 for all queries. Batch word mastery updates into single transactions.
- **Images**: Use Next.js `<Image>` with appropriate sizes. Avatar and badge images should be SVG or small WebP.
- **Audio**: Preload common sound effects on app start. Lazy-load word pronunciations. Use audio sprites for SFX.
- **Animations**: Use Framer Motion's `layout` animations and `AnimatePresence` for smooth transitions. Disable heavy animations on low-end devices via `prefers-reduced-motion`.
- **Bundle size**: Keep game pages as separate route segments so each game only loads its own code. Use dynamic imports for heavy game components.
- **State**: Keep game state in React context (not fetching from API during gameplay). Only write to API on game completion.

---

## 14. Accessibility

- All interactive elements are keyboard-navigable
- ARIA labels on all buttons and game elements
- Color is never the sole indicator — always paired with icons, text, or animation
- Dyslexia-friendly font option (OpenDyslexic)
- Adjustable text size
- Screen reader support for navigation (games themselves are inherently visual/interactive)
- High contrast mode option
- Audio descriptions for key visual events
