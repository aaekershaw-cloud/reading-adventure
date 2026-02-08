import { GAME_CONFIG, XP_PER_LEVEL, MasteryLevel } from '@/types';

/**
 * Adaptive difficulty engine using spaced repetition and performance tracking
 */

export function calculateXpEarned(
  wordsCorrect: number,
  wordsAttempted: number,
  streak: number,
  difficultyLevel: number
): number {
  if (wordsAttempted === 0) return 0;

  const accuracy = wordsCorrect / wordsAttempted;
  let xp = wordsCorrect * GAME_CONFIG.baseXpPerCorrect;

  // Difficulty multiplier
  xp *= 1 + (difficultyLevel - 1) * 0.1;

  // Streak bonus
  if (streak >= 3) {
    xp *= GAME_CONFIG.streakBonusMultiplier;
  }

  // Accuracy bonus
  if (accuracy >= GAME_CONFIG.accuracyBonusThreshold) {
    xp *= GAME_CONFIG.accuracyBonusMultiplier;
  }

  return Math.round(xp);
}

export function getLevelFromXp(totalXp: number): number {
  for (let i = XP_PER_LEVEL.length - 1; i >= 0; i--) {
    if (totalXp >= XP_PER_LEVEL[i]) {
      return i + 1;
    }
  }
  return 1;
}

export function getXpForNextLevel(currentLevel: number): number {
  if (currentLevel >= XP_PER_LEVEL.length) {
    return XP_PER_LEVEL[XP_PER_LEVEL.length - 1] + 5000;
  }
  return XP_PER_LEVEL[currentLevel];
}

export function getXpProgress(totalXp: number, currentLevel: number): number {
  const currentLevelXp = XP_PER_LEVEL[currentLevel - 1] || 0;
  const nextLevelXp = getXpForNextLevel(currentLevel);
  const range = nextLevelXp - currentLevelXp;
  if (range <= 0) return 1;
  return Math.min((totalXp - currentLevelXp) / range, 1);
}

/**
 * Determines if difficulty should increase, decrease, or stay the same
 * based on recent performance
 */
export function getAdaptiveDifficulty(
  currentLevel: number,
  recentAccuracy: number,
  recentSessions: number
): number {
  if (recentSessions < 3) return currentLevel;

  if (recentAccuracy >= GAME_CONFIG.levelUpAccuracyThreshold) {
    return Math.min(currentLevel + 1, 20);
  }
  if (recentAccuracy <= GAME_CONFIG.levelDownAccuracyThreshold) {
    return Math.max(currentLevel - 1, 1);
  }
  return currentLevel;
}

/**
 * Spaced repetition: calculate next review date based on mastery level
 */
export function getNextReviewDate(masteryLevel: MasteryLevel, timesCorrect: number): Date {
  const intervals = GAME_CONFIG.spacedRepetitionIntervals;
  let intervalIndex: number;

  switch (masteryLevel) {
    case 'new':
      intervalIndex = 0;
      break;
    case 'learning':
      intervalIndex = 1;
      break;
    case 'familiar':
      intervalIndex = Math.min(2 + Math.floor(timesCorrect / 3), intervals.length - 1);
      break;
    case 'mastered':
      intervalIndex = intervals.length - 1;
      break;
  }

  const days = intervals[intervalIndex];
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

/**
 * Update mastery level based on performance
 */
export function getUpdatedMasteryLevel(
  currentLevel: MasteryLevel,
  isCorrect: boolean,
  timesCorrect: number
): MasteryLevel {
  if (!isCorrect) {
    // Drop down one level on incorrect
    if (currentLevel === 'mastered') return 'familiar';
    if (currentLevel === 'familiar') return 'learning';
    return 'new';
  }

  // Progress through levels on correct
  if (currentLevel === 'new' && timesCorrect >= 1) return 'learning';
  if (currentLevel === 'learning' && timesCorrect >= 3) return 'familiar';
  if (currentLevel === 'familiar' && timesCorrect >= GAME_CONFIG.masteryThreshold) return 'mastered';
  return currentLevel;
}

/**
 * Select words for a game session using spaced repetition
 * Mix of review words (due for review) and new words
 */
export function selectWordsForSession(
  availableWords: string[],
  reviewWords: string[],
  count: number = 10
): string[] {
  const selected: string[] = [];
  const reviewCount = Math.min(Math.ceil(count * 0.3), reviewWords.length);
  const newCount = count - reviewCount;

  // Add review words first
  const shuffledReview = [...reviewWords].sort(() => Math.random() - 0.5);
  selected.push(...shuffledReview.slice(0, reviewCount));

  // Fill with new words
  const unusedWords = availableWords.filter(w => !selected.includes(w));
  const shuffledNew = unusedWords.sort(() => Math.random() - 0.5);
  selected.push(...shuffledNew.slice(0, newCount));

  // Shuffle final selection
  return selected.sort(() => Math.random() - 0.5);
}

/**
 * Generate encouraging feedback based on performance
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function getFeedbackMessage(accuracy: number, streak: number): {
  message: string;
  emoji: string;
  type: 'amazing' | 'great' | 'good' | 'encourage';
} {
  if (accuracy >= 0.95) {
    return { message: 'PERFECT! You\'re a reading superstar!', emoji: '🌟', type: 'amazing' };
  }
  if (accuracy >= 0.8) {
    return { message: 'Awesome work! You\'re doing great!', emoji: '🎉', type: 'great' };
  }
  if (accuracy >= 0.6) {
    return { message: 'Good job! Keep practicing!', emoji: '💪', type: 'good' };
  }
  return { message: 'Nice try! Every practice makes you better!', emoji: '⭐', type: 'encourage' };
}

/**
 * Shuffle an array using Fisher-Yates algorithm
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
