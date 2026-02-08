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

interface SpellingWord {
  word: string;
  emoji: string;
  sentence: string;
}

// Word lists by level range
const WORD_LISTS: Record<string, SpellingWord[]> = {
  beginner: [
    { word: 'cat', emoji: '🐱', sentence: 'The ___ sat on the mat.' },
    { word: 'dog', emoji: '🐕', sentence: 'I love my ___.' },
    { word: 'sun', emoji: '☀️', sentence: 'The ___ is hot.' },
    { word: 'hat', emoji: '🎩', sentence: 'She has a red ___.' },
    { word: 'big', emoji: '🌳', sentence: 'That is a ___ tree.' },
    { word: 'cup', emoji: '☕', sentence: 'I drink from a ___.' },
    { word: 'bed', emoji: '🛏️', sentence: 'I sleep in my ___.' },
    { word: 'run', emoji: '🏃', sentence: 'I like to ___.' },
    { word: 'red', emoji: '🔴', sentence: 'The ball is ___.' },
    { word: 'pig', emoji: '🐷', sentence: 'The ___ is pink.' },
  ],
  intermediate: [
    { word: 'jump', emoji: '🦘', sentence: 'I can ___ high.' },
    { word: 'help', emoji: '🆘', sentence: 'Can you ___ me?' },
    { word: 'best', emoji: '🏆', sentence: 'You are the ___!' },
    { word: 'cold', emoji: '🥶', sentence: 'It is very ___ today.' },
    { word: 'fast', emoji: '💨', sentence: 'The car is very ___.' },
    { word: 'milk', emoji: '🥛', sentence: 'I like to drink ___.' },
    { word: 'stop', emoji: '🛑', sentence: 'Please ___ running.' },
    { word: 'clap', emoji: '👏', sentence: 'Let us ___ our hands.' },
    { word: 'drum', emoji: '🥁', sentence: 'I play the ___.' },
    { word: 'frog', emoji: '🐸', sentence: 'The ___ can hop.' },
  ],
  advanced: [
    { word: 'house', emoji: '🏠', sentence: 'I live in a ___.' },
    { word: 'friend', emoji: '🤝', sentence: 'She is my best ___.' },
    { word: 'school', emoji: '🏫', sentence: 'I go to ___ every day.' },
    { word: 'garden', emoji: '🌻', sentence: 'We grow flowers in the ___.' },
    { word: 'purple', emoji: '💜', sentence: 'My favorite color is ___.' },
    { word: 'train', emoji: '🚂', sentence: 'The ___ goes fast.' },
    { word: 'cloud', emoji: '☁️', sentence: 'I see a white ___.' },
    { word: 'smile', emoji: '😊', sentence: 'You have a nice ___.' },
    { word: 'mouse', emoji: '🐭', sentence: 'The ___ ate the cheese.' },
    { word: 'sweet', emoji: '🍬', sentence: 'The candy is ___.' },
  ],
  expert: [
    { word: 'beautiful', emoji: '🌅', sentence: 'The sunset is ___.' },
    { word: 'adventure', emoji: '🗺️', sentence: 'Going on an ___.' },
    { word: 'important', emoji: '⭐', sentence: 'This is very ___.' },
    { word: 'different', emoji: '🎨', sentence: 'We are all ___.' },
    { word: 'together', emoji: '🤝', sentence: "Let's play ___." },
    { word: 'dolphin', emoji: '🐬', sentence: 'The ___ swims in the sea.' },
    { word: 'rainbow', emoji: '🌈', sentence: 'I see a ___ in the sky.' },
    { word: 'monster', emoji: '👾', sentence: 'The friendly ___ waved.' },
    { word: 'penguin', emoji: '🐧', sentence: 'The ___ lives in the cold.' },
    { word: 'volcano', emoji: '🌋', sentence: 'The ___ erupted with lava.' },
  ],
};

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

const KEY_COLORS = [
  'bg-candy-red',
  'bg-candy-orange',
  'bg-candy-yellow',
  'bg-candy-green',
  'bg-candy-teal',
  'bg-candy-blue',
  'bg-candy-purple',
  'bg-candy-pink',
];

function getWordsForLevel(level: number): SpellingWord[] {
  if (level <= 3) return WORD_LISTS.beginner;
  if (level <= 6) return WORD_LISTS.intermediate;
  if (level <= 9) return WORD_LISTS.advanced;
  return WORD_LISTS.expert;
}

const TOTAL_ROUNDS = 10;
const FLASH_DURATION = 2000;

type Phase = 'flash' | 'spell' | 'feedback';

export default function SpellingBee({ level, onComplete, onBack }: GameProps) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [wordsCorrect, setWordsCorrect] = useState(0);
  const [wordsAttempted, setWordsAttempted] = useState(0);
  const [gameWords, setGameWords] = useState<SpellingWord[]>([]);
  const [typedLetters, setTypedLetters] = useState<string[]>([]);
  const [phase, setPhase] = useState<Phase>('flash');
  const [feedbackType, setFeedbackType] = useState<'correct' | 'wrong' | null>(null);
  const [wrongLetterIndex, setWrongLetterIndex] = useState<number | null>(null);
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

  // Flash phase: show word then hide
  useEffect(() => {
    if (phase === 'flash' && gameWords.length > 0 && round < TOTAL_ROUNDS) {
      const flashTimer = setTimeout(() => {
        setPhase('spell');
      }, FLASH_DURATION);
      return () => clearTimeout(flashTimer);
    }
  }, [phase, round, gameWords]);

  // Set up each round
  useEffect(() => {
    if (gameWords.length > 0 && round < TOTAL_ROUNDS) {
      setTypedLetters([]);
      setPhase('flash');
      setFeedbackType(null);
      setWrongLetterIndex(null);
    }
  }, [round, gameWords]);

  const currentWord = gameWords[round]?.word || '';
  const currentEmoji = gameWords[round]?.emoji || '';
  const currentSentence = gameWords[round]?.sentence || '';

  const handleKeyPress = useCallback((letter: string) => {
    if (phase !== 'spell' || typedLetters.length >= currentWord.length) return;

    setTypedLetters(prev => [...prev, letter.toLowerCase()]);
  }, [phase, typedLetters.length, currentWord.length]);

  const handleBackspace = useCallback(() => {
    if (phase !== 'spell' || typedLetters.length === 0) return;
    setTypedLetters(prev => prev.slice(0, -1));
  }, [phase, typedLetters.length]);

  const handleSubmit = useCallback(() => {
    if (phase !== 'spell') return;

    const typed = typedLetters.join('');
    const isCorrect = typed.toLowerCase() === currentWord.toLowerCase();

    setWordsAttempted(prev => prev + 1);
    setPhase('feedback');

    if (isCorrect) {
      setFeedbackType('correct');
      setWordsCorrect(prev => prev + 1);
      setScore(prev => prev + (currentWord.length * 15));
    } else {
      setFeedbackType('wrong');
      // Find first wrong letter
      for (let i = 0; i < typed.length; i++) {
        if (typed[i] !== currentWord[i]?.toLowerCase()) {
          setWrongLetterIndex(i);
          break;
        }
      }
      if (typed.length < currentWord.length && wrongLetterIndex === null) {
        setWrongLetterIndex(typed.length);
      }
    }

    // Move to next round after feedback
    setTimeout(() => {
      if (round + 1 >= TOTAL_ROUNDS) {
        setGameOver(true);
      } else {
        setRound(prev => prev + 1);
      }
    }, 2000);
  }, [phase, typedLetters, currentWord, round, wrongLetterIndex]);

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
        gameType: 'spelling-bee',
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-amber-50 to-orange-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="text-6xl"
        >
          🐝
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 font-body">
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
          Spelling Bee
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
            className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((round) / TOTAL_ROUNDS) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Game Area */}
      <div className="flex flex-col items-center px-4 pt-6">
        {/* Flash Phase: Show the word */}
        <AnimatePresence mode="wait">
          {phase === 'flash' && (
            <motion.div
              key={`flash-${round}`}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center mb-8"
            >
              <span className="text-6xl mb-4">{currentEmoji}</span>
              <span className="text-5xl font-display font-bold text-gray-800 tracking-wider">
                {currentWord.toUpperCase()}
              </span>
              <span className="text-sm text-gray-400 mt-3 font-medium">
                Remember this word!
              </span>
              {/* Countdown bar */}
              <motion.div
                className="h-1 bg-amber-400 rounded-full mt-4"
                initial={{ width: 200 }}
                animate={{ width: 0 }}
                transition={{ duration: FLASH_DURATION / 1000, ease: 'linear' }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spell Phase & Feedback Phase */}
        {(phase === 'spell' || phase === 'feedback') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center w-full"
          >
            {/* Emoji hint */}
            <span className="text-5xl mb-3">{currentEmoji}</span>

            {/* Sentence with blank */}
            <p className="text-gray-600 text-center text-lg mb-6 font-medium px-4">
              {currentSentence.split('___').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="inline-block w-20 border-b-2 border-dashed border-gray-400 mx-1" />
                  )}
                </span>
              ))}
            </p>

            {/* Letter Slots */}
            <div className="flex gap-2 mb-6">
              {currentWord.split('').map((correctLetter, i) => {
                const typed = typedLetters[i];
                const isWrong = phase === 'feedback' && feedbackType === 'wrong' && wrongLetterIndex !== null && i === wrongLetterIndex;
                const isCorrectFeedback = phase === 'feedback' && feedbackType === 'correct';
                const hasLetter = typed !== undefined;

                return (
                  <motion.div
                    key={`slot-${round}-${i}`}
                    className={`w-[44px] h-[52px] rounded-xl border-2 flex items-center justify-center text-2xl font-bold font-display transition-colors ${
                      isCorrectFeedback
                        ? 'bg-green-100 border-green-400 text-green-700'
                        : isWrong
                          ? 'bg-red-100 border-red-400 text-red-700'
                          : hasLetter
                            ? 'bg-white border-candy-blue text-gray-800 shadow-game'
                            : 'border-dashed border-gray-300 bg-gray-50'
                    }`}
                    animate={isWrong ? { x: [0, -4, 4, -4, 4, 0] } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    {typed?.toUpperCase() || ''}
                  </motion.div>
                );
              })}
            </div>

            {/* Feedback Messages */}
            <AnimatePresence>
              {phase === 'feedback' && feedbackType === 'correct' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="mb-4"
                >
                  <div className="flex items-center gap-2 bg-green-100 px-6 py-3 rounded-2xl">
                    <span className="text-3xl">⭐</span>
                    <span className="text-green-700 font-display font-bold text-xl">Perfect!</span>
                    <span className="text-3xl">⭐</span>
                  </div>
                </motion.div>
              )}

              {phase === 'feedback' && feedbackType === 'wrong' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-4 text-center"
                >
                  <p className="text-red-500 font-display font-bold mb-1">Almost!</p>
                  <p className="text-gray-600 text-sm">
                    The word is:{' '}
                    <span className="font-bold text-gray-800">
                      {currentWord.split('').map((letter, i) => {
                        const typed = typedLetters[i];
                        const isWrongChar = typed !== undefined && typed.toLowerCase() !== letter.toLowerCase();
                        return (
                          <span
                            key={i}
                            className={isWrongChar ? 'text-red-500 underline' : 'text-green-600'}
                          >
                            {letter.toUpperCase()}
                          </span>
                        );
                      })}
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* On-Screen Keyboard */}
            {phase === 'spell' && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="w-full max-w-lg mt-2"
              >
                {KEYBOARD_ROWS.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center gap-1.5 mb-1.5">
                    {rowIndex === 2 && (
                      <motion.button
                        onClick={handleBackspace}
                        className="w-14 h-12 rounded-xl bg-gray-300 text-gray-700 font-bold text-sm flex items-center justify-center shadow-game active:scale-95"
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M6.707 4.879A3 3 0 018.828 4H15a3 3 0 013 3v6a3 3 0 01-3 3H8.828a3 3 0 01-2.12-.879l-4.415-4.414a1 1 0 010-1.414l4.414-4.414zm4 2.414a1 1 0 00-1.414 1.414L10.586 10l-1.293 1.293a1 1 0 101.414 1.414L12 11.414l1.293 1.293a1 1 0 001.414-1.414L13.414 10l1.293-1.293a1 1 0 00-1.414-1.414L12 8.586l-1.293-1.293z" clipRule="evenodd" />
                        </svg>
                      </motion.button>
                    )}
                    {row.map((letter, i) => {
                      const colorIndex = (rowIndex * 10 + i) % KEY_COLORS.length;
                      return (
                        <motion.button
                          key={letter}
                          onClick={() => handleKeyPress(letter)}
                          disabled={typedLetters.length >= currentWord.length}
                          className={`w-[36px] h-12 sm:w-[42px] rounded-xl text-white font-display font-bold text-lg shadow-game active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${KEY_COLORS[colorIndex]}`}
                          whileTap={{ scale: 0.9 }}
                        >
                          {letter}
                        </motion.button>
                      );
                    })}
                    {rowIndex === 2 && (
                      <motion.button
                        onClick={handleSubmit}
                        disabled={typedLetters.length === 0}
                        className="w-14 h-12 rounded-xl bg-green-500 text-white font-bold text-xs flex items-center justify-center shadow-game active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        whileTap={{ scale: 0.9 }}
                      >
                        GO
                      </motion.button>
                    )}
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
