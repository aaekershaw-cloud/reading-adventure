// ============================================================
// Reading Adventure - Core Types
// ============================================================

export interface Player {
  id: number;
  name: string;
  avatar: string;
  avatarColor: string;
  grade: number;
  readingLevel: number;
  xp: number;
  totalXp: number;
  currentWorld: number;
  createdAt: string;
}

export interface Assessment {
  id: number;
  playerId: number;
  skill: ReadingSkill;
  score: number;
  maxScore: number;
  levelAssigned: number;
  timestamp: string;
}

export interface GameSession {
  id: number;
  playerId: number;
  gameType: GameType;
  score: number;
  accuracy: number;
  timeSpent: number;
  difficultyLevel: number;
  wordsAttempted: number;
  wordsCorrect: number;
  xpEarned: number;
  timestamp: string;
}

export interface WordMastery {
  id: number;
  playerId: number;
  word: string;
  timesSeen: number;
  timesCorrect: number;
  masteryLevel: MasteryLevel;
  nextReview: string;
  lastSeen: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  requirement: {
    type: string;
    target: number;
  };
}

export interface PlayerAchievement {
  playerId: number;
  achievementId: string;
  unlockedAt: string;
}

export interface DailyStreak {
  playerId: number;
  date: string;
  gamesPlayed: number;
  xpEarned: number;
}

export interface Word {
  word: string;
  level: number;
  category: 'sight' | 'phonics' | 'vocabulary';
  phonicsPattern?: string;
  definition?: string;
  syllables?: number;
}

export interface Passage {
  id: string;
  title: string;
  text: string;
  level: number;
  wordCount: number;
  topic: string;
  comprehensionQuestions: ComprehensionQuestion[];
}

export interface ComprehensionQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  type: 'literal' | 'inferential' | 'vocabulary';
}

export interface SentenceExercise {
  id: string;
  words: string[];
  correctOrder: number[];
  level: number;
  hint?: string;
}

// ============================================================
// Enums and Constants
// ============================================================

export type ReadingSkill =
  | 'letter-recognition'
  | 'phonemic-awareness'
  | 'phonics'
  | 'sight-words'
  | 'fluency'
  | 'vocabulary'
  | 'comprehension';

export type GameType =
  | 'word-builder'
  | 'story-quest'
  | 'sight-word-ninja'
  | 'spelling-bee'
  | 'rhyme-time'
  | 'sentence-builder'
  | 'vocabulary-explorer';

export type MasteryLevel = 'new' | 'learning' | 'familiar' | 'mastered';

export type AchievementCategory =
  | 'reading'
  | 'streak'
  | 'mastery'
  | 'speed'
  | 'accuracy'
  | 'collection'
  | 'special';

export type World = {
  id: number;
  name: string;
  description: string;
  skill: ReadingSkill;
  color: string;
  icon: string;
  levels: number[];
  unlockLevel: number;
};

export const WORLDS: World[] = [
  {
    id: 1,
    name: 'Letter Land',
    description: 'Master letters and sounds',
    skill: 'phonemic-awareness',
    color: '#FF6B6B',
    icon: '🏰',
    levels: [1, 2, 3, 4],
    unlockLevel: 0,
  },
  {
    id: 2,
    name: 'Phonics Forest',
    description: 'Decode words with phonics magic',
    skill: 'phonics',
    color: '#4ECDC4',
    icon: '🌲',
    levels: [5, 6, 7, 8],
    unlockLevel: 4,
  },
  {
    id: 3,
    name: 'Word Kingdom',
    description: 'Build your sight word power',
    skill: 'sight-words',
    color: '#45B7D1',
    icon: '👑',
    levels: [9, 10, 11, 12],
    unlockLevel: 8,
  },
  {
    id: 4,
    name: 'Story Mountain',
    description: 'Read and understand stories',
    skill: 'comprehension',
    color: '#96CEB4',
    icon: '⛰️',
    levels: [13, 14, 15, 16],
    unlockLevel: 12,
  },
  {
    id: 5,
    name: 'Vocabulary Valley',
    description: 'Discover amazing new words',
    skill: 'vocabulary',
    color: '#DDA0DD',
    icon: '🌈',
    levels: [17, 18, 19, 20],
    unlockLevel: 16,
  },
];

// XP required per level (progressive)
export const XP_PER_LEVEL = [
  0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200,
  4000, 5000, 6200, 7600, 9200, 11000, 13000, 15500, 18500, 22000,
];

export const GAME_CONFIG = {
  baseXpPerCorrect: 10,
  streakBonusMultiplier: 1.5,
  accuracyBonusThreshold: 0.9,
  accuracyBonusMultiplier: 2,
  levelUpAccuracyThreshold: 0.8,
  levelDownAccuracyThreshold: 0.5,
  masteryThreshold: 5, // times correct to reach mastered
  spacedRepetitionIntervals: [1, 3, 7, 14, 30], // days
};
