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

type RhymePair = [string, string];

// -------------------------
// Rhyming pairs by level
// -------------------------

const LEVEL_1_3_PAIRS: RhymePair[] = [
  ['cat', 'hat'],
  ['dog', 'log'],
  ['sun', 'fun'],
  ['bed', 'red'],
  ['pig', 'big'],
  ['cup', 'up'],
  ['hen', 'ten'],
  ['bug', 'rug'],
  ['pot', 'hot'],
  ['sit', 'bit'],
];

const LEVEL_4_6_PAIRS: RhymePair[] = [
  ['cake', 'lake'],
  ['train', 'rain'],
  ['sleep', 'deep'],
  ['night', 'light'],
  ['boat', 'coat'],
  ['ring', 'sing'],
  ['ball', 'tall'],
  ['jump', 'bump'],
  ['dark', 'park'],
  ['moon', 'soon'],
];

const LEVEL_7_9_PAIRS: RhymePair[] = [
  ['dream', 'stream'],
  ['fight', 'bright'],
  ['found', 'ground'],
  ['stone', 'phone'],
  ['cloud', 'loud'],
  ['space', 'place'],
  ['flower', 'power'],
  ['sweet', 'street'],
];

const LEVEL_10_PLUS_PAIRS: RhymePair[] = [
  ['treasure', 'measure'],
  ['motion', 'ocean'],
  ['nation', 'station'],
  ['single', 'mingle'],
  ['fumble', 'humble'],
  ['letter', 'better'],
];

function getPairsForLevel(level: number): RhymePair[] {
  if (level <= 3) return LEVEL_1_3_PAIRS;
  if (level <= 6) return LEVEL_4_6_PAIRS;
  if (level <= 9) return LEVEL_7_9_PAIRS;
  return LEVEL_10_PLUS_PAIRS;
}

interface CardState {
  word: string;
  pairId: number;
  matched: boolean;
}

const PAIRS_PER_ROUND = 4;
const TOTAL_ROUNDS = 3;

export default function RhymeTime({ level, onComplete, onBack }: GameProps) {
  const startTime = useMemo(() => Date.now(), []);

  // Pre-select pairs for all rounds
  const allRoundPairs = useMemo(() => {
    const pool = getPairsForLevel(level);
    const shuffled = shuffleArray(pool);
    // Need PAIRS_PER_ROUND * TOTAL_ROUNDS pairs; wrap around if needed
    const selected: RhymePair[] = [];
    for (let i = 0; i < PAIRS_PER_ROUND * TOTAL_ROUNDS; i++) {
      selected.push(shuffled[i % shuffled.length]);
    }
    return selected;
  }, [level]);

  const [round, setRound] = useState(0);
  const [cards, setCards] = useState<CardState[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [matchResult, setMatchResult] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalAttempted, setTotalAttempted] = useState(0);
  const [pairsMatched, setPairsMatched] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // Initialize cards for current round
  const initRound = useCallback(
    (roundIndex: number) => {
      const startIdx = roundIndex * PAIRS_PER_ROUND;
      const roundPairs = allRoundPairs.slice(startIdx, startIdx + PAIRS_PER_ROUND);
      const newCards: CardState[] = [];
      roundPairs.forEach(([a, b], pairIdx) => {
        newCards.push({ word: a, pairId: pairIdx, matched: false });
        newCards.push({ word: b, pairId: pairIdx, matched: false });
      });
      setCards(shuffleArray(newCards));
      setSelectedCards([]);
      setMatchResult(null);
      setPairsMatched(0);
    },
    [allRoundPairs]
  );

  // Init first round
  useEffect(() => {
    initRound(0);
  }, [initRound]);

  const handleCardTap = useCallback(
    (cardIndex: number) => {
      if (matchResult !== null) return; // animating
      if (cards[cardIndex].matched) return;
      if (selectedCards.includes(cardIndex)) {
        // Deselect
        setSelectedCards((prev) => prev.filter((i) => i !== cardIndex));
        return;
      }
      if (selectedCards.length >= 2) return;

      const newSelected = [...selectedCards, cardIndex];
      setSelectedCards(newSelected);

      if (newSelected.length === 2) {
        const [first, second] = newSelected;
        setTotalAttempted((prev) => prev + 1);

        if (cards[first].pairId === cards[second].pairId) {
          // Match!
          setMatchResult('correct');
          setScore((prev) => prev + 15);
          setTotalCorrect((prev) => prev + 1);

          setTimeout(() => {
            setCards((prev) =>
              prev.map((c, i) =>
                i === first || i === second ? { ...c, matched: true } : c
              )
            );
            setSelectedCards([]);
            setMatchResult(null);
            setPairsMatched((prev) => prev + 1);
          }, 800);
        } else {
          // No match
          setMatchResult('wrong');

          setTimeout(() => {
            setSelectedCards([]);
            setMatchResult(null);
          }, 800);
        }
      }
    },
    [selectedCards, cards, matchResult]
  );

  // Check if round is complete
  useEffect(() => {
    if (pairsMatched === PAIRS_PER_ROUND && !showCelebration) {
      setShowCelebration(true);

      setTimeout(() => {
        setShowCelebration(false);
        const nextRound = round + 1;
        if (nextRound < TOTAL_ROUNDS) {
          setRound(nextRound);
          initRound(nextRound);
        } else {
          setIsComplete(true);
        }
      }, 1500);
    }
  }, [pairsMatched, round, initRound, showCelebration]);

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
        gameType: 'rhyme-time',
        timeSpent,
      });
    }
  }, [isComplete, score, totalCorrect, totalAttempted, level, onComplete, startTime]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-fuchsia-50 flex flex-col">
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
        <h1 className="text-xl font-display font-bold text-purple-800">Rhyme Time</h1>
        <div className="flex items-center gap-1 bg-purple-100 px-3 py-1.5 rounded-full">
          <span className="text-purple-600 font-bold">{score}</span>
          <span className="text-purple-400 text-sm">pts</span>
        </div>
      </div>

      {/* Progress */}
      <div className="px-4 py-2">
        <div className="h-2 bg-purple-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            animate={{
              width: `${((round * PAIRS_PER_ROUND + pairsMatched) / (TOTAL_ROUNDS * PAIRS_PER_ROUND)) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-xs text-purple-600 mt-1 text-center">
          Round {round + 1} of {TOTAL_ROUNDS} &middot; {pairsMatched}/{PAIRS_PER_ROUND} pairs found
        </p>
      </div>

      {/* Instructions */}
      <div className="px-4 pt-2 pb-1">
        <p className="text-center text-purple-700 font-body font-semibold">
          Tap two words that rhyme!
        </p>
      </div>

      {/* Card grid */}
      <div className="flex-1 px-4 pb-6 flex flex-col items-center justify-center">
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute z-20 bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-game"
            >
              <p className="text-3xl font-display font-bold text-purple-700 text-center">
                All pairs found!
              </p>
              <div className="flex justify-center gap-2 mt-2 text-3xl">
                {['⭐', '🌟', '✨', '⭐', '🌟'].map((star, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {star}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-4 gap-3 w-full max-w-lg">
          <AnimatePresence>
            {cards.map((card, index) => {
              if (card.matched) {
                return (
                  <motion.div
                    key={`${round}-${index}`}
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="h-20"
                  />
                );
              }

              const isSelected = selectedCards.includes(index);
              const isMatchCorrect =
                matchResult === 'correct' && selectedCards.includes(index);
              const isMatchWrong =
                matchResult === 'wrong' && selectedCards.includes(index);

              return (
                <motion.button
                  key={`${round}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: isMatchWrong ? [0, -4, 4, -4, 4, 0] : 0,
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCardTap(index)}
                  className={`h-20 rounded-2xl font-display font-bold text-xl shadow-card transition-all
                    ${
                      isMatchCorrect
                        ? 'bg-green-200 border-2 border-green-400 text-green-800'
                        : isMatchWrong
                        ? 'bg-red-100 border-2 border-red-400 text-red-800'
                        : isSelected
                        ? 'bg-blue-50 border-2 border-primary-400 ring-2 ring-primary-400 text-primary-700 shadow-glow'
                        : 'bg-white border-2 border-gray-200 text-gray-800 hover:shadow-card-hover'
                    }
                  `}
                >
                  {card.word}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Matched pairs display */}
        {pairsMatched > 0 && (
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {cards
              .filter((c) => c.matched)
              .reduce<{ word1: string; word2: string }[]>((acc, c) => {
                const existing = acc.find(
                  (p) => cards.findIndex((x) => x.word === p.word1 && x.pairId === c.pairId) >= 0
                );
                if (!existing) {
                  const pair = cards.filter((x) => x.pairId === c.pairId && x.matched);
                  if (pair.length === 2 && !acc.some((p) => p.word1 === pair[0].word)) {
                    acc.push({ word1: pair[0].word, word2: pair[1].word });
                  }
                }
                return acc;
              }, [])
              .map((pair, i) => (
                <div
                  key={i}
                  className="bg-green-50 border border-green-200 rounded-full px-3 py-1 text-sm font-body font-semibold text-green-700"
                >
                  {pair.word1} &amp; {pair.word2}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
