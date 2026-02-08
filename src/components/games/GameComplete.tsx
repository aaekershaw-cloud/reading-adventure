'use client';

import { motion } from 'framer-motion';
import type { GameType } from '@/types';
import StarRating from '@/components/ui/StarRating';
import { getFeedbackMessage } from '@/lib/gameEngine';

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

interface GameCompleteProps {
  result: GameResult;
  onPlayAgain: () => void;
  onBackToHub: () => void;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.25,
      type: 'spring' as const,
      stiffness: 200,
      damping: 25,
    },
  }),
};

export default function GameComplete({ result, onPlayAgain, onBackToHub }: GameCompleteProps) {
  const starCount = result.accuracy >= 0.9 ? 3 : result.accuracy >= 0.7 ? 2 : 1;
  const feedback = getFeedbackMessage(result.accuracy, 0);

  const feedbackTextClass: Record<string, string> = {
    amazing: 'bg-gradient-to-r from-candy-red via-candy-yellow to-candy-purple bg-clip-text text-transparent',
    great: 'text-candy-yellow',
    good: 'text-candy-blue',
    encourage: 'text-candy-green',
  };

  const stats = [
    { label: 'Score', value: result.score.toLocaleString(), icon: '\uD83C\uDFC6' },
    { label: 'Accuracy', value: `${Math.round(result.accuracy * 100)}%`, icon: '\uD83C\uDFAF' },
    { label: 'Words', value: `${result.wordsCorrect}/${result.wordsAttempted}`, icon: '\u2705' },
    { label: 'Time', value: formatTime(result.timeSpent), icon: '\u23F1\uFE0F' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Star Rating */}
        <motion.div
          className="flex justify-center mb-6"
          custom={0}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <StarRating rating={starCount} size="lg" animated />
        </motion.div>

        {/* Feedback Message */}
        <motion.div
          className="text-center mb-8"
          custom={1}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            className="text-6xl block mb-3"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            {feedback.emoji}
          </motion.span>
          <h2 className={`font-display text-2xl font-bold ${feedbackTextClass[feedback.type]}`}>
            {feedback.message}
          </h2>
          {feedback.type === 'amazing' && (
            <motion.div
              className="flex justify-center gap-1 mt-2"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-xl animate-sparkle" style={{ animationDelay: `${i * 0.2}s` }}>
                  {'\u2728'}
                </span>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-2 gap-3 mb-6"
          custom={2}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl shadow-card p-4 text-center"
            >
              <span className="text-2xl block mb-1">{stat.icon}</span>
              <p className="font-display font-bold text-xl text-gray-800">{stat.value}</p>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* XP Earned */}
        <motion.div
          className="text-center mb-8"
          custom={3}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            className="font-display text-3xl font-bold text-candy-yellow"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            +{result.xpEarned} XP!
          </motion.p>
          {result.leveledUp && (
            <motion.div
              className="mt-3"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: 'spring', stiffness: 300 }}
            >
              <motion.p
                className="font-display text-2xl font-bold bg-gradient-to-r from-candy-yellow via-candy-orange to-candy-red bg-clip-text text-transparent"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
              >
                LEVEL UP!
              </motion.p>
              <motion.p
                className="font-display text-lg font-bold text-candy-purple mt-1"
                animate={{
                  textShadow: [
                    '0 0 8px rgba(167, 139, 250, 0.3)',
                    '0 0 20px rgba(167, 139, 250, 0.6)',
                    '0 0 8px rgba(167, 139, 250, 0.3)',
                  ],
                }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                Level {result.newLevel}!
              </motion.p>
              <div className="flex justify-center gap-1 mt-2">
                {[...Array(6)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="text-lg"
                    initial={{ y: 0, opacity: 1 }}
                    animate={{ y: -60, opacity: 0, rotate: Math.random() * 360 }}
                    transition={{
                      delay: 1.2 + i * 0.1,
                      duration: 1,
                      ease: 'easeOut',
                    }}
                  >
                    {['\uD83C\uDF89', '\uD83C\uDF8A', '\u2B50', '\uD83C\uDF1F', '\uD83D\uDCAB', '\uD83C\uDF86'][i]}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col gap-3"
          custom={4}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <button
            onClick={onPlayAgain}
            className="w-full py-4 rounded-2xl font-display font-bold text-lg text-white bg-gradient-to-r from-candy-green to-candy-teal shadow-game hover:shadow-game-hover hover:brightness-105 transition-all active:scale-[0.98]"
          >
            Play Again
          </button>
          <button
            onClick={onBackToHub}
            className="w-full py-4 rounded-2xl font-display font-bold text-lg text-candy-blue border-2 border-candy-blue bg-white hover:bg-candy-blue/5 transition-all active:scale-[0.98]"
          >
            Back to Hub
          </button>
        </motion.div>
      </div>
    </div>
  );
}
