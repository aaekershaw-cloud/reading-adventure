'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameType } from '@/types';
import { shuffleArray } from '@/lib/gameEngine';

interface GameResult {
  score: number;
  accuracy: number;
  wordsCorrect: number;
  wordsAttempted: number;
  xpEarned: number;
  leveledUp: boolean;
  newLevel: number;
  gameType: GameType;
  timeSpent: number;
}

interface GameProps {
  level: number;
  onComplete: (result: GameResult) => void;
  onBack: () => void;
}

interface SentenceData {
  emoji: string;
  sentence: string;
  words: string[];
}

// -------------------------
// Sentence data by level
// -------------------------

const LEVEL_1_3: SentenceData[] = [
  { emoji: '🐱', sentence: 'The cat sat', words: ['The', 'cat', 'sat'] },
  { emoji: '🐕', sentence: 'I see a dog', words: ['I', 'see', 'a', 'dog'] },
  { emoji: '☀️', sentence: 'The sun is hot', words: ['The', 'sun', 'is', 'hot'] },
  { emoji: '🐟', sentence: 'A big fish', words: ['A', 'big', 'fish'] },
  { emoji: '🏃', sentence: 'I can run', words: ['I', 'can', 'run'] },
];

const LEVEL_4_6: SentenceData[] = [
  { emoji: '🏫', sentence: 'I go to school today', words: ['I', 'go', 'to', 'school', 'today'] },
  { emoji: '🍎', sentence: 'She has a red apple', words: ['She', 'has', 'a', 'red', 'apple'] },
  { emoji: '🌧️', sentence: 'It is raining outside now', words: ['It', 'is', 'raining', 'outside', 'now'] },
  { emoji: '📚', sentence: 'He likes to read books', words: ['He', 'likes', 'to', 'read', 'books'] },
];

const LEVEL_7_9: SentenceData[] = [
  { emoji: '🎂', sentence: 'We had a fun birthday party', words: ['We', 'had', 'a', 'fun', 'birthday', 'party'] },
  { emoji: '🏖️', sentence: 'The children played at the beach', words: ['The', 'children', 'played', 'at', 'the', 'beach'] },
  { emoji: '🌈', sentence: 'A beautiful rainbow appeared after the rain', words: ['A', 'beautiful', 'rainbow', 'appeared', 'after', 'the', 'rain'] },
];

const LEVEL_10_PLUS: SentenceData[] = [
  {
    emoji: '🔬',
    sentence: 'The scientist discovered something amazing in the laboratory',
    words: ['The', 'scientist', 'discovered', 'something', 'amazing', 'in', 'the', 'laboratory'],
  },
  {
    emoji: '🌍',
    sentence: 'We should take care of our beautiful planet',
    words: ['We', 'should', 'take', 'care', 'of', 'our', 'beautiful', 'planet'],
  },
];

function getSentencesForLevel(level: number): SentenceData[] {
  if (level <= 3) return LEVEL_1_3;
  if (level <= 6) return LEVEL_4_6;
  if (level <= 9) return LEVEL_7_9;
  return LEVEL_10_PLUS;
}

const TOTAL_ROUNDS = 8;

export default function SentenceBuilder({ level, onComplete, onBack }: GameProps) {
  const startTime = useMemo(() => Date.now(), []);

  // Build round data
  const rounds = useMemo(() => {
    const pool = getSentencesForLevel(level);
    const selected: SentenceData[] = [];
    for (let i = 0; i < TOTAL_ROUNDS; i++) {
      selected.push(pool[i % pool.length]);
    }
    return shuffleArray(selected);
  }, [level]);

  const [round, setRound] = useState(0);
  const [wordBank, setWordBank] = useState<string[]>([]);
  const [placedWords, setPlacedWords] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalAttempted, setTotalAttempted] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [wrongIndices, setWrongIndices] = useState<number[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const currentSentence = rounds[round];

  // Initialize word bank for current round
  useEffect(() => {
    if (currentSentence) {
      setWordBank(shuffleArray([...currentSentence.words]));
      setPlacedWords([]);
      setFeedback(null);
      setWrongIndices([]);
    }
  }, [round, currentSentence]);

  const handleWordTap = useCallback(
    (word: string, fromBank: boolean, index: number) => {
      if (feedback !== null) return;

      if (fromBank) {
        // Move from bank to answer area
        setWordBank((prev) => {
          const newBank = [...prev];
          newBank.splice(index, 1);
          return newBank;
        });
        setPlacedWords((prev) => [...prev, word]);
      } else {
        // Move from answer area back to bank
        setPlacedWords((prev) => {
          const newPlaced = [...prev];
          newPlaced.splice(index, 1);
          return newPlaced;
        });
        setWordBank((prev) => [...prev, word]);
      }
    },
    [feedback]
  );

  const handleCheck = useCallback(() => {
    if (placedWords.length !== currentSentence.words.length) return;

    setTotalAttempted((prev) => prev + 1);

    const builtSentence = placedWords.join(' ');
    const isCorrect = builtSentence === currentSentence.sentence;

    if (isCorrect) {
      setFeedback('correct');
      setScore((prev) => prev + 10);
      setTotalCorrect((prev) => prev + 1);

      setTimeout(() => {
        const nextRound = round + 1;
        if (nextRound < TOTAL_ROUNDS) {
          setRound(nextRound);
        } else {
          setIsComplete(true);
        }
      }, 1500);
    } else {
      // Find which words are in wrong positions
      const wrong: number[] = [];
      placedWords.forEach((w, i) => {
        if (w !== currentSentence.words[i]) {
          wrong.push(i);
        }
      });
      setWrongIndices(wrong);
      setFeedback('wrong');

      setTimeout(() => {
        setFeedback(null);
        setWrongIndices([]);
      }, 1500);
    }
  }, [placedWords, currentSentence, round]);

  // Game complete
  useEffect(() => {
    if (isComplete) {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      const accuracy = totalAttempted > 0 ? totalCorrect / totalAttempted : 0;
      const xpEarned = Math.round(score * (1 + level * 0.1));
      onComplete({
        score,
        accuracy,
        wordsCorrect: totalCorrect,
        wordsAttempted: totalAttempted,
        xpEarned,
        leveledUp: false,
        newLevel: level,
        gameType: 'sentence-builder',
        timeSpent,
      });
    }
  }, [isComplete, score, totalCorrect, totalAttempted, level, onComplete, startTime]);

  if (!currentSentence) return null;

  const allPlaced = placedWords.length === currentSentence.words.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-cyan-50 to-teal-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/80 backdrop-blur-sm shadow-sm">
        <button
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-display font-bold text-blue-800">Sentence Builder</h1>
        <div className="flex items-center gap-1 bg-blue-100 px-3 py-1.5 rounded-full">
          <span className="text-blue-600 font-bold">{score}</span>
          <span className="text-blue-400 text-sm">pts</span>
        </div>
      </div>

      {/* Progress */}
      <div className="px-4 py-2">
        <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"
            animate={{ width: `${(round / TOTAL_ROUNDS) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-xs text-blue-600 mt-1 text-center">
          Sentence {round + 1} of {TOTAL_ROUNDS}
        </p>
      </div>

      <div className="flex-1 px-4 pb-6 flex flex-col items-center">
        {/* Emoji hint */}
        <motion.div
          key={round}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="text-6xl mt-4 mb-2"
        >
          {currentSentence.emoji}
        </motion.div>

        <p className="text-blue-700 font-body font-semibold mb-4">
          Build the sentence!
        </p>

        {/* Answer area */}
        <div className="w-full max-w-lg bg-white rounded-3xl p-4 shadow-game mb-6 min-h-[80px]">
          <div className="flex flex-wrap gap-2 justify-center items-center min-h-[56px]">
            <AnimatePresence mode="popLayout">
              {placedWords.map((word, i) => {
                const isWrong = wrongIndices.includes(i);
                const isCorrectFeedback = feedback === 'correct';

                return (
                  <motion.button
                    key={`placed-${i}-${word}`}
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      x: isWrong ? [0, -4, 4, -4, 4, 0] : 0,
                    }}
                    exit={{ opacity: 0, scale: 0.8, y: -20 }}
                    onClick={() => handleWordTap(word, false, i)}
                    disabled={feedback !== null}
                    className={`px-4 py-3 rounded-xl text-lg font-body font-bold shadow-sm transition-colors
                      ${
                        isCorrectFeedback
                          ? 'bg-green-100 border-2 border-green-400 text-green-800'
                          : isWrong
                          ? 'bg-red-100 border-2 border-red-400 text-red-800'
                          : 'bg-blue-50 border-2 border-blue-200 text-blue-800 hover:bg-blue-100'
                      }
                    `}
                  >
                    {word}
                  </motion.button>
                );
              })}
            </AnimatePresence>

            {/* Empty slots */}
            {placedWords.length === 0 && (
              <p className="text-gray-400 font-body text-sm">
                Tap words below to build the sentence
              </p>
            )}
          </div>

          {/* Slot indicators */}
          <div className="flex gap-1 justify-center mt-3">
            {currentSentence.words.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-colors ${
                  i < placedWords.length
                    ? feedback === 'correct'
                      ? 'bg-green-400 w-8'
                      : 'bg-blue-400 w-8'
                    : 'bg-gray-200 w-8'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Feedback message */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mb-4 px-6 py-3 rounded-2xl font-display font-bold text-lg ${
                feedback === 'correct'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {feedback === 'correct' ? 'Perfect sentence!' : 'Not quite right. Try again!'}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Check button */}
        {allPlaced && feedback === null && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCheck}
            className="mb-6 px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-display font-bold rounded-2xl shadow-game hover:shadow-game-hover transition-shadow"
          >
            Check Sentence
          </motion.button>
        )}

        {/* Word bank */}
        <div className="w-full max-w-lg mt-auto">
          <p className="text-xs text-blue-500 font-bold uppercase tracking-wide mb-2 text-center">
            Word Bank
          </p>
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-4 shadow-card">
            <div className="flex flex-wrap gap-2 justify-center min-h-[56px]">
              <AnimatePresence mode="popLayout">
                {wordBank.map((word, i) => (
                  <motion.button
                    key={`bank-${i}-${word}`}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handleWordTap(word, true, i)}
                    disabled={feedback !== null}
                    className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl text-lg font-body font-bold text-gray-800 shadow-card hover:shadow-card-hover hover:border-blue-300 transition-all"
                  >
                    {word}
                  </motion.button>
                ))}
              </AnimatePresence>

              {wordBank.length === 0 && (
                <p className="text-gray-400 font-body text-sm">
                  All words placed above
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
