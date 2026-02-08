'use client';

import { motion } from 'framer-motion';
import type { Player, GameType } from '@/types';
import { WORLDS } from '@/types';
import AvatarDisplay from '@/components/ui/AvatarDisplay';
import XpBar from '@/components/ui/XpBar';

interface GameHubProps {
  player: Player;
  onStartGame: (gameType: GameType) => void;
  onSwitchPlayer: () => void;
}

const GAMES: {
  gameType: GameType;
  title: string;
  icon: string;
  description: string;
  gradient: string;
}[] = [
  {
    gameType: 'word-builder',
    title: 'Word Builder',
    icon: '\uD83D\uDD24',
    description: 'Build words letter by letter!',
    gradient: 'from-candy-red to-candy-orange',
  },
  {
    gameType: 'sight-word-ninja',
    title: 'Sight Word Ninja',
    icon: '\u2694\uFE0F',
    description: 'Spot words at lightning speed!',
    gradient: 'from-candy-teal to-candy-blue',
  },
  {
    gameType: 'spelling-bee',
    title: 'Spelling Bee',
    icon: '\uD83D\uDC1D',
    description: 'Spell your way to the top!',
    gradient: 'from-candy-yellow to-candy-orange',
  },
  {
    gameType: 'story-quest',
    title: 'Story Quest',
    icon: '\uD83D\uDCD6',
    description: 'Read amazing stories!',
    gradient: 'from-candy-green to-candy-teal',
  },
  {
    gameType: 'rhyme-time',
    title: 'Rhyme Time',
    icon: '\uD83C\uDFB5',
    description: 'Match words that rhyme!',
    gradient: 'from-candy-purple to-candy-pink',
  },
  {
    gameType: 'sentence-builder',
    title: 'Sentence Builder',
    icon: '\uD83D\uDCDD',
    description: 'Build perfect sentences!',
    gradient: 'from-candy-blue to-candy-purple',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 200, damping: 20 },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function GameHub({ player, onStartGame, onSwitchPlayer }: GameHubProps) {
  const currentWorld = WORLDS.find(
    (w) => w.levels.includes(player.readingLevel)
  ) || WORLDS[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50 pb-8">
      {/* Top Bar */}
      <motion.div
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3"
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AvatarDisplay avatar={player.avatar} color={player.avatarColor} size="sm" />
            <div>
              <p className="font-display font-bold text-gray-800 leading-tight">{player.name}</p>
              <p className="text-xs text-gray-500">Level {player.readingLevel}</p>
            </div>
          </div>

          <div className="flex-1 max-w-[200px]">
            <XpBar totalXp={player.totalXp} level={player.readingLevel} size="sm" showLabel={false} />
          </div>

          <button
            onClick={onSwitchPlayer}
            className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
            aria-label="Settings"
          >
            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto px-4 mt-6">
        {/* Welcome Banner */}
        <motion.div
          className="bg-gradient-to-r from-candy-blue to-candy-purple rounded-3xl p-6 mb-8 text-white relative overflow-hidden"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className="absolute -right-4 -top-4 text-7xl opacity-20 animate-float select-none">
            {currentWorld.icon}
          </div>
          <div className="relative z-[1]">
            <h1 className="font-display text-2xl font-bold mb-1">
              Welcome back, {player.name}!
            </h1>
            <p className="text-white/80 text-sm mb-3">
              Ready for another reading adventure? Let&apos;s go!
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1 text-sm font-semibold">
                <span className="text-lg">{'\uD83D\uDD25'}</span> Day 1
              </div>
              <div className="animate-float text-3xl select-none">{'\uD83D\uDCD5'}</div>
            </div>
          </div>
        </motion.div>

        {/* Game Grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {GAMES.map((game) => (
            <motion.button
              key={game.gameType}
              variants={cardVariants}
              whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.97 }}
              className={`bg-gradient-to-br ${game.gradient} rounded-3xl shadow-game hover:shadow-game-hover p-5 min-h-[160px] flex flex-col items-center justify-center text-center transition-shadow relative overflow-hidden group`}
              onClick={() => onStartGame(game.gameType)}
            >
              {/* Decorative shimmer */}
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 rounded-3xl" />

              <motion.span
                className="text-5xl mb-2 block relative z-[1]"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              >
                {game.icon}
              </motion.span>
              <span className="text-xl font-bold text-white font-display relative z-[1]">
                {game.title}
              </span>
              <span className="text-sm text-white/80 mt-1 relative z-[1]">
                {game.description}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Bottom Section - Reading Level & World */}
        <motion.div
          className="bg-white rounded-3xl shadow-card p-5 flex items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0"
            style={{ backgroundColor: `${currentWorld.color}20` }}
          >
            {currentWorld.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-bold text-gray-800">
              {currentWorld.name}
            </p>
            <p className="text-sm text-gray-500 truncate">{currentWorld.description}</p>
            <div className="mt-2">
              <XpBar totalXp={player.totalXp} level={player.readingLevel} size="sm" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
