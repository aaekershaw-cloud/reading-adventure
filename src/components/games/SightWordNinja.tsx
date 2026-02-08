'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { GameType } from '@/types';
// shuffleArray available from '@/lib/gameEngine' if needed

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

interface FloatingWord {
  id: number;
  word: string;
  isTarget: boolean;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  speed: number;
  color: string;
  size: 'sm' | 'md' | 'lg';
}

// Word lists by level range
const WORD_LISTS: Record<string, string[]> = {
  beginner: ['the', 'a', 'is', 'I', 'it', 'in', 'to', 'and', 'my', 'we', 'go', 'up', 'see', 'can', 'not'],
  intermediate: ['after', 'again', 'always', 'because', 'before', 'does', 'first', 'goes', 'its', 'many', 'off', 'right', 'very', 'which', 'work'],
  advanced: ['around', 'before', 'different', 'important', 'thought', 'through', 'together', 'another', 'usually', 'special'],
  expert: ['necessary', 'separate', 'government', 'temperature', 'environment', 'immediately', 'restaurant', 'definitely'],
};

const PASTEL_COLORS = [
  'bg-pink-200',
  'bg-blue-200',
  'bg-green-200',
  'bg-yellow-200',
  'bg-purple-200',
  'bg-orange-200',
  'bg-teal-200',
  'bg-rose-200',
  'bg-indigo-200',
  'bg-emerald-200',
];

const WORD_SIZES: ('sm' | 'md' | 'lg')[] = ['sm', 'md', 'lg'];

function getWordsForLevel(level: number): string[] {
  if (level <= 3) return WORD_LISTS.beginner;
  if (level <= 6) return WORD_LISTS.intermediate;
  if (level <= 9) return WORD_LISTS.advanced;
  return WORD_LISTS.expert;
}

function getSpeedForLevel(level: number): { min: number; max: number } {
  if (level <= 3) return { min: 6, max: 10 };
  if (level <= 6) return { min: 5, max: 8 };
  if (level <= 9) return { min: 4, max: 7 };
  return { min: 3, max: 6 };
}

const TOTAL_ROUNDS = 10;

export default function SightWordNinja({ level, onComplete, onBack }: GameProps) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [wordsCorrect, setWordsCorrect] = useState(0);
  const [wordsAttempted, setWordsAttempted] = useState(0);
  const [lives, setLives] = useState(3);
  const [targetWord, setTargetWord] = useState('');
  const [floatingWords, setFloatingWords] = useState<FloatingWord[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; id: number } | null>(null);
  const [roundActive, setRoundActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [timer, setTimer] = useState(0);
  const [missedWord, setMissedWord] = useState(false);
  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const wordIdRef = useRef(0);
  const spawnIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cleanupIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const roundRef = useRef(round);
  const targetWordRef = useRef(targetWord);
  const roundActiveRef = useRef(roundActive);

  // Keep refs in sync
  useEffect(() => { roundRef.current = round; }, [round]);
  useEffect(() => { targetWordRef.current = targetWord; }, [targetWord]);
  useEffect(() => { roundActiveRef.current = roundActive; }, [roundActive]);

  // Timer
  useEffect(() => {
    if (gameStarted && !gameOver) {
      startTimeRef.current = Date.now();
      timerRef.current = setInterval(() => {
        setTimer(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStarted, gameOver]);

  // Start game
  useEffect(() => {
    setGameStarted(true);
    startNewRound(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const startNewRound = useCallback((roundNum: number) => {
    const words = getWordsForLevel(level);
    const target = words[roundNum % words.length];
    setTargetWord(target);
    setFloatingWords([]);
    setRoundActive(true);
    setMissedWord(false);
    setFeedback(null);

    // Spawn words periodically
    const speed = getSpeedForLevel(level);
    let targetSpawned = false;
    let spawnCount = 0;
    const maxSpawns = 5 + Math.floor(level / 3);

    if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);

    const spawnWord = () => {
      if (!roundActiveRef.current || spawnCount >= maxSpawns) return;

      const words = getWordsForLevel(level);
      // Make sure target appears at least once in first half
      const shouldBeTarget = !targetSpawned && (spawnCount >= 2 || Math.random() < 0.3);
      const word = shouldBeTarget
        ? target
        : words.filter(w => w !== target)[Math.floor(Math.random() * (words.length - 1))];

      if (shouldBeTarget) targetSpawned = true;

      const startSide = Math.random() < 0.5 ? 'left' : 'right';
      const startX = startSide === 'left' ? -5 : 105;
      const endX = startSide === 'left' ? 105 : -5;
      const y = 15 + Math.random() * 55;

      const newWord: FloatingWord = {
        id: wordIdRef.current++,
        word,
        isTarget: word.toLowerCase() === target.toLowerCase(),
        x: startX,
        y,
        targetX: endX,
        targetY: y + (Math.random() - 0.5) * 20,
        speed: speed.min + Math.random() * (speed.max - speed.min),
        color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)],
        size: WORD_SIZES[Math.floor(Math.random() * WORD_SIZES.length)],
      };

      setFloatingWords(prev => [...prev, newWord]);
      spawnCount++;
    };

    // Initial spawn
    setTimeout(spawnWord, 300);
    spawnIntervalRef.current = setInterval(spawnWord, 1200 + Math.random() * 800);

    return () => {
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
    };
  }, [level]);

  // Clean up off-screen words and detect misses
  useEffect(() => {
    if (cleanupIntervalRef.current) clearInterval(cleanupIntervalRef.current);

    cleanupIntervalRef.current = setInterval(() => {
      setFloatingWords(prev => {
        const remaining = prev.filter(w => {
          // Cleanup is handled by framer-motion animation completing
          void w.x; // referenced for future off-screen detection
          return true;
        });
        return remaining;
      });
    }, 2000);

    return () => {
      if (cleanupIntervalRef.current) clearInterval(cleanupIntervalRef.current);
    };
  }, []);

  const handleWordTap = useCallback((word: FloatingWord) => {
    if (!roundActive || gameOver) return;

    if (word.isTarget) {
      // Correct!
      setFeedback({ type: 'correct', id: word.id });
      setScore(prev => prev + 100);
      setWordsCorrect(prev => prev + 1);
      setWordsAttempted(prev => prev + 1);
      setRoundActive(false);
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);

      // Remove the tapped word
      setFloatingWords(prev => prev.filter(w => w.id !== word.id));

      setTimeout(() => {
        setFeedback(null);
        if (round + 1 >= TOTAL_ROUNDS) {
          setGameOver(true);
        } else {
          setRound(prev => prev + 1);
          startNewRound(round + 1);
        }
      }, 1000);
    } else {
      // Wrong!
      setFeedback({ type: 'wrong', id: word.id });
      setWordsAttempted(prev => prev + 1);
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setGameOver(true);
        }
        return newLives;
      });

      setTimeout(() => {
        setFeedback(null);
      }, 500);
    }
  }, [roundActive, gameOver, round, startNewRound]);

  // Handle word leaving screen (miss detection)
  const handleWordExit = useCallback((word: FloatingWord) => {
    if (word.isTarget && roundActive) {
      setMissedWord(true);
      setWordsAttempted(prev => prev + 1);
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setGameOver(true);
        }
        return newLives;
      });
      setRoundActive(false);
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);

      setTimeout(() => {
        setMissedWord(false);
        if (round + 1 >= TOTAL_ROUNDS) {
          setGameOver(true);
        } else {
          setRound(prev => prev + 1);
          startNewRound(round + 1);
        }
      }, 1200);
    }
  }, [roundActive, round, startNewRound]);

  // Handle game over
  useEffect(() => {
    if (gameOver) {
      if (timerRef.current) clearInterval(timerRef.current);
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
      if (cleanupIntervalRef.current) clearInterval(cleanupIntervalRef.current);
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
        gameType: 'sight-word-ninja',
        timeSpent,
      });
    }
  }, [gameOver, score, wordsCorrect, wordsAttempted, level, onComplete]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const sizeClasses = {
    sm: 'text-lg px-4 py-2',
    md: 'text-xl px-5 py-2.5',
    lg: 'text-2xl px-6 py-3',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-pink-50 font-body overflow-hidden">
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
          Sight Word Ninja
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

      {/* Lives and Progress */}
      <div className="px-4 pt-3 flex items-center justify-between">
        <div className="flex gap-1">
          {[1, 2, 3].map((heart) => (
            <motion.span
              key={heart}
              className="text-2xl"
              animate={heart <= lives ? { scale: [1, 1.1, 1] } : { scale: 0.8, opacity: 0.3 }}
              transition={{ duration: 0.3 }}
            >
              {heart <= lives ? '❤️' : '🖤'}
            </motion.span>
          ))}
        </div>
        <span className="text-xs font-medium text-gray-500">
          Round {round + 1}/{TOTAL_ROUNDS}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="px-4 pt-2">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-candy-pink to-candy-purple rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((round) / TOTAL_ROUNDS) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Target Word Banner */}
      <div className="flex justify-center mt-4 px-4">
        <motion.div
          key={`target-${round}`}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gradient-to-r from-amber-400 to-yellow-400 px-8 py-3 rounded-2xl shadow-game"
        >
          <span className="text-white text-sm font-medium">Find:</span>
          <span className="text-white font-display font-bold text-3xl ml-3">
            {targetWord.toUpperCase()}
          </span>
        </motion.div>
      </div>

      {/* Missed Word Feedback */}
      <AnimatePresence>
        {missedWord && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex justify-center mt-2"
          >
            <span className="text-red-500 font-display font-bold">
              Missed! Watch for the word...
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Area */}
      <div ref={gameAreaRef} className="relative w-full" style={{ height: 'calc(100vh - 260px)' }}>
        <AnimatePresence>
          {floatingWords.map((word) => (
            <motion.button
              key={word.id}
              initial={{
                left: `${word.x}%`,
                top: `${word.y}%`,
                scale: 0.5,
                opacity: 0,
              }}
              animate={{
                left: `${word.targetX}%`,
                top: `${word.targetY}%`,
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: feedback?.id === word.id && feedback.type === 'correct' ? 1.5 : 0.5,
                opacity: 0,
              }}
              transition={{
                left: { duration: word.speed, ease: 'linear' },
                top: { duration: word.speed, ease: 'linear' },
                scale: { duration: 0.3 },
                opacity: { duration: 0.3 },
              }}
              onAnimationComplete={() => {
                handleWordExit(word);
              }}
              onClick={() => handleWordTap(word)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl font-display font-bold shadow-game cursor-pointer select-none transition-shadow hover:shadow-game-hover ${
                word.color
              } ${sizeClasses[word.size]} ${
                feedback?.id === word.id
                  ? feedback.type === 'correct'
                    ? 'ring-4 ring-green-400'
                    : 'animate-shake ring-4 ring-red-400'
                  : ''
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {word.word}
              {/* Score popup on correct */}
              {feedback?.id === word.id && feedback.type === 'correct' && (
                <motion.span
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute -top-2 left-1/2 -translate-x-1/2 text-green-600 font-bold text-lg"
                >
                  +100
                </motion.span>
              )}
            </motion.button>
          ))}
        </AnimatePresence>

        {/* Correct Feedback Overlay */}
        <AnimatePresence>
          {feedback?.type === 'correct' && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="bg-green-100/90 backdrop-blur-sm px-8 py-4 rounded-3xl">
                <span className="text-green-700 font-display font-bold text-3xl">
                  Great catch! ⭐
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
