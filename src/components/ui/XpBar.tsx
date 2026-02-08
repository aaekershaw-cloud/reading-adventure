'use client';

import { motion } from 'framer-motion';
import { getXpProgress, getXpForNextLevel } from '@/lib/gameEngine';

interface XpBarProps {
  totalXp: number;
  level: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function XpBar({ totalXp, level, showLabel = true, size = 'md' }: XpBarProps) {
  const progress = getXpProgress(totalXp, level);
  const nextLevelXp = getXpForNextLevel(level);

  const heights = { sm: 'h-2', md: 'h-4', lg: 'h-6' };
  const textSize = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' };

  return (
    <div className="w-full">
      {showLabel && (
        <div className={`flex justify-between mb-1 ${textSize[size]} font-semibold text-gray-600`}>
          <span>Level {level}</span>
          <span>{totalXp} / {nextLevelXp} XP</span>
        </div>
      )}
      <div className={`${heights[size]} rounded-full bg-gray-200 overflow-hidden relative`}>
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-candy-yellow via-candy-orange to-candy-red"
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        {size === 'lg' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-white drop-shadow">
              {Math.round(progress * 100)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
