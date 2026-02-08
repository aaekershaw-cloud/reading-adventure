'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { GameType } from '@/types';
import { shuffleArray } from '@/lib/gameEngine';

interface GameProps {
  level: number;
  onComplete: (result: GameResult) => void;
  onBack: () => void;
}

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

interface WordEntry {
  word: string;
  emoji: string;
}

interface PlacedLetter {
  letter: string;
  sourceIndex: number;
}

// Word lists by level range
const WORD_LISTS: Record<string, WordEntry[]> = {
  beginner: [
    { word: 'cat', emoji: '🐱' },
    { word: 'dog', emoji: '🐕' },
    { word: 'sun', emoji: '☀️' },
    { word: 'hat', emoji: '🎩' },
    { word: 'pig', emoji: '🐷' },
    { word: 'red', emoji: '🔴' },
    { word: 'bus', emoji: '🚌' },
    { word: 'cup', emoji: '☕' },
    { word: 'bed', emoji: '🛏️' },
    { word: 'hen', emoji: '🐔' },
    { word: 'fox', emoji: '🦊' },
    { word: 'map', emoji: '🗺️' },
    { word: 'net', emoji: '🥅' },
    { word: 'rug', emoji: '🟫' },
    { word: 'van', emoji: '🚐' },
  ],
  intermediate: [
    { word: 'stop', emoji: '🛑' },
    { word: 'clap', emoji: '👏' },
    { word: 'frog', emoji: '🐸' },
    { word: 'trip', emoji: '✈️' },
    { word: 'drum', emoji: '🥁' },
    { word: 'best', emoji: '🏆' },
    { word: 'lamp', emoji: '💡' },
    { word: 'help', emoji: '🆘' },
    { word: 'milk', emoji: '🥛' },
    { word: 'jump', emoji: '🦘' },
  ],
  advanced: [
    { word: 'stone', emoji: '🪨' },
    { word: 'grape', emoji: '🍇' },
    { word: 'smile', emoji: '😊' },
    { word: 'flame', emoji: '🔥' },
    { word: 'phone', emoji: '📱' },
    { word: 'house', emoji: '🏠' },
    { word: 'mouse', emoji: '🐭' },
    { word: 'cloud', emoji: '☁️' },
    { word: 'train', emoji: '🚂' },
    { word: 'sweet', emoji: '🍬' },
  ],
  expert: [
    { word: 'basket', emoji: '🧺' },
    { word: 'garden', emoji: '🌻' },
    { word: 'monster', emoji: '👾' },
    { word: 'thunder', emoji: '⚡' },
    { word: 'rainbow', emoji: '🌈' },
    { word: 'dolphin', emoji: '🐬' },
    { word: 'penguin', emoji: '🐧' },
    { word: 'volcano', emoji: '🌋' },
  ],
};

const TILE_COLORS = [
  'bg-candy-red',
  'bg-candy-orange',
  'bg-candy-yellow',
  'bg-candy-green',
  'bg-candy-teal',
  'bg-candy-blue',
  'bg-candy-purple',
  'bg-candy-pink',
];

function getWordsForLevel(level: number): WordEntry[] {
  if (level <= 3) return WORD_LISTS.beginner;
  if (level <= 6) return WORD_LISTS.intermediate;
  if (level <= 9) return WORD_LISTS.advanced;
  return WORD_LISTS.expert;
}

const TOTAL_ROUNDS = 10;

export default function WordBuilder({ level, onComplete, onBack }: GameProps) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [wordsCorrect, setWordsCorrect] = useState(0);
  const [wordsAttempted, setWordsAttempted] = useState(0);
  const [gameWords, setGameWords] = useState<WordEntry[]>([]);
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([]);
  const [placedLetters, setPlacedLetters] = useState<PlacedLetter[]>([]);
  const [usedIndices, setUsedIndices] = useState<Set<number>>(new Set());
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [shakeIndex, setShakeIndex] = useState<number | null>(null);
  const [roundComplete, setRoundComplete] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [timer, setTimer] = useState(0);
  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Initialize game words
  useEffect(() => {
    const words = getWordsForLevel(level);
    const selected = shuffleArray(words).slice(0, TOTAL_ROUNDS);
    setGameWords(selected);
    setGameStarted(true);
    startTimeRef.current = Date.now();
  }, [level]);

  // Timer
  useEffect(() => {
    if (gameStarted && !gameOver) {
      timerRef.current = setInterval(() => {
        setTimer(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStarted, gameOver]);

  // Set up each round
  useEffect(() => {
    if (gameWords.length > 0 && round < TOTAL_ROUNDS) {
      const currentWord = gameWords[round].word;
      const letters = currentWord.split('');
      setScrambledLetters(shuffleArray(letters));
      setPlacedLetters([]);
      setUsedIndices(new Set());
      setFeedback(null);
      setRoundComplete(false);
    }
  }, [round, gameWords]);

  const currentWord = gameWords[round]?.word || '';
  const currentEmoji = gameWords[round]?.emoji || '';

  const handleLetterClick = useCallback((letter: string, index: number) => {
    if (usedIndices.has(index) || roundComplete) return;

    const nextPosition = placedLetters.length;
    const correctLetter = currentWord[nextPosition];

    if (letter.toLowerCase() === correctLetter.toLowerCase()) {
      // Correct letter
      const newPlaced = [...placedLetters, { letter, sourceIndex: index }];
      const newUsed = new Set(usedIndices);
      newUsed.add(index);
      setPlacedLetters(newPlaced);
      setUsedIndices(newUsed);

      // Check if word is complete
      if (newPlaced.length === currentWord.length) {
        setRoundComplete(true);
        setFeedback('correct');
        setWordsCorrect(prev => prev + 1);
        setWordsAttempted(prev => prev + 1);
        setScore(prev => prev + (currentWord.length * 10));

        // Move to next round after celebration
        setTimeout(() => {
          if (round + 1 >= TOTAL_ROUNDS) {
            setGameOver(true);
          } else {
            setRound(prev => prev + 1);
          }
        }, 1500);
      }
    } else {
      // Wrong letter - shake animation
      setShakeIndex(index);
      setFeedback('wrong');
      setTimeout(() => {
        setShakeIndex(null);
        setFeedback(null);
      }, 500);
    }
  }, [usedIndices, roundComplete, placedLetters, currentWord, round]);

  // Handle game over
  useEffect(() => {
    if (gameOver) {
      if (timerRef.current) clearInterval(timerRef.current);
      const timeSpent = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const accuracy = wordsAttempted > 0 ? wordsCorrect / wordsAttempted : 0;
      onComplete({
        score,
        accuracy,
        wordsCorrect,
        wordsAttempted,
        xpEarned: 0,
        leveledUp: false,
        newLevel: level,
        gameType: 'word-builder',
        timeSpent,
      });
    }
  }, [gameOver, score, wordsCorrect, wordsAttempted, level, onComplete]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (!gameStarted || gameWords.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-purple-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="text-6xl"
        >
          🔤
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 font-body">
      {/* Header Bar */}
      <div className="bg-white/80 backdrop-blur-sm shadow-card px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
        </button>

        <h1 className="font-display font-bold text-lg text-gray-800">
          Word Builder
        </h1>

        <div className="flex items-center gap-3">
          <div className="bg-candy-yellow/20 px-3 py-1 rounded-full text-sm font-bold text-amber-700">
            {score} pts
          </div>
          <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-600">
            {formatTime(timer)}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-gray-500">
            Round {round + 1}/{TOTAL_ROUNDS}
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-candy-teal to-candy-blue rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((round) / TOTAL_ROUNDS) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Game Area */}
      <div className="flex flex-col items-center justify-center px-4 pt-8 pb-4">
        {/* Emoji Hint */}
        <motion.div
          key={`emoji-${round}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-7xl mb-4"
        >
          {currentEmoji}
        </motion.div>

        <p className="text-gray-500 text-sm font-medium mb-6">
          Spell the word!
        </p>

        {/* Letter Slots (answer area) */}
        <div className="flex gap-2 mb-10">
          {currentWord.split('').map((letter, i) => {
            const placed = placedLetters[i];
            return (
              <motion.div
                key={`slot-${round}-${i}`}
                className={`w-[50px] h-[60px] rounded-xl border-2 border-dashed flex items-center justify-center text-2xl font-bold font-display transition-colors ${
                  placed
                    ? feedback === 'correct' && roundComplete
                      ? 'bg-green-100 border-green-400 text-green-700'
                      : 'bg-white border-candy-blue text-gray-800 shadow-game'
                    : 'border-gray-300 bg-gray-50'
                }`}
                initial={placed ? { scale: 0.5, y: 40 } : {}}
                animate={placed ? { scale: 1, y: 0 } : {}}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {placed?.letter.toUpperCase() || ''}
              </motion.div>
            );
          })}
        </div>

        {/* Completion Celebration */}
        <AnimatePresence>
          {roundComplete && feedback === 'correct' && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="mb-6"
            >
              <div className="flex items-center gap-2 bg-green-100 px-6 py-3 rounded-2xl">
                <span className="text-3xl">⭐</span>
                <span className="text-green-700 font-display font-bold text-xl">
                  Perfect!
                </span>
                <span className="text-3xl">⭐</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wrong Feedback */}
        <AnimatePresence>
          {feedback === 'wrong' && !roundComplete && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-4"
            >
              <span className="text-red-500 font-display font-bold text-sm">
                Try again!
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scrambled Letter Tiles */}
        <div className="flex flex-wrap justify-center gap-3 max-w-md">
          {scrambledLetters.map((letter, i) => {
            const isUsed = usedIndices.has(i);
            const isShaking = shakeIndex === i;
            const colorClass = TILE_COLORS[i % TILE_COLORS.length];

            return (
              <motion.button
                key={`letter-${round}-${i}`}
                onClick={() => handleLetterClick(letter, i)}
                disabled={isUsed || roundComplete}
                className={`w-[50px] h-[60px] rounded-xl shadow-game text-2xl font-bold font-display transition-all ${
                  isUsed
                    ? 'bg-gray-200 text-gray-400 shadow-none opacity-40'
                    : `bg-white text-gray-800 hover:shadow-game-hover active:scale-95 cursor-pointer`
                }`}
                initial={{ scale: 0, rotate: -20 }}
                animate={{
                  scale: isUsed ? 0.8 : 1,
                  rotate: 0,
                  x: isShaking ? [0, -5, 5, -5, 5, 0] : 0,
                }}
                transition={
                  isShaking
                    ? { duration: 0.4, ease: 'easeInOut' }
                    : { type: 'spring', stiffness: 200, delay: i * 0.05 }
                }
                whileTap={!isUsed && !roundComplete ? { scale: 0.9 } : {}}
              >
                <span className={`${isUsed ? '' : ''}`}>
                  {letter.toUpperCase()}
                </span>
                {/* Color accent bar at bottom */}
                {!isUsed && (
                  <div className={`absolute bottom-0 left-0 right-0 h-1.5 ${colorClass} rounded-b-xl`} />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
