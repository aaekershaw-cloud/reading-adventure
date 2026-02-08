'use client';

import { motion } from 'framer-motion';

const AVATARS: Record<string, string> = {
  explorer: '\uD83E\uDDD1\u200D\uD83D\uDE80',
  wizard: '\uD83E\uDDD9',
  knight: '\uD83E\uDD3A',
  dragon: '\uD83D\uDC09',
  unicorn: '\uD83E\uDD84',
  astronaut: '\uD83D\uDE80',
  scientist: '\uD83E\uDDEC',
  artist: '\uD83C\uDFA8',
  ninja: '\uD83E\uDD77',
  superhero: '\uD83E\uDDB8',
  fairy: '\uD83E\uDDDA',
  pirate: '\uD83C\uDFF4\u200D\u2620\uFE0F',
};

interface AvatarDisplayProps {
  avatar: string;
  color: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  onClick?: () => void;
  selected?: boolean;
}

export default function AvatarDisplay({
  avatar,
  color,
  size = 'md',
  animated = false,
  onClick,
  selected = false,
}: AvatarDisplayProps) {
  const sizes = {
    sm: 'w-10 h-10 text-xl',
    md: 'w-16 h-16 text-3xl',
    lg: 'w-24 h-24 text-5xl',
    xl: 'w-32 h-32 text-6xl',
  };

  const emoji = AVATARS[avatar] || AVATARS.explorer;

  return (
    <motion.div
      className={`${sizes[size]} rounded-full flex items-center justify-center cursor-pointer
        transition-all duration-200 ${selected ? 'ring-4 ring-primary-400 ring-offset-2' : ''}
        ${onClick ? 'hover:scale-110' : ''}`}
      style={{ backgroundColor: `${color}30`, border: `3px solid ${color}` }}
      onClick={onClick}
      animate={animated ? { y: [0, -5, 0] } : {}}
      transition={animated ? { repeat: Infinity, duration: 2 } : {}}
      whileHover={onClick ? { scale: 1.1 } : {}}
      whileTap={onClick ? { scale: 0.95 } : {}}
    >
      {emoji}
    </motion.div>
  );
}

export { AVATARS };
