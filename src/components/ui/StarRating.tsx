'use client';

import { motion } from 'framer-motion';

interface StarRatingProps {
  rating: number; // 0-3
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export default function StarRating({ rating, size = 'md', animated = true }: StarRatingProps) {
  const sizes = { sm: 'text-xl', md: 'text-3xl', lg: 'text-5xl' };

  return (
    <div className={`flex gap-1 ${sizes[size]}`}>
      {[1, 2, 3].map((star) => (
        <motion.span
          key={star}
          initial={animated ? { scale: 0, rotate: -180 } : {}}
          animate={
            animated
              ? {
                  scale: star <= rating ? 1 : 0.7,
                  rotate: 0,
                  opacity: star <= rating ? 1 : 0.3,
                }
              : {}
          }
          transition={{
            delay: star * 0.2,
            type: 'spring',
            stiffness: 200,
          }}
        >
          {star <= rating ? '\u2B50' : '\u2606'}
        </motion.span>
      ))}
    </div>
  );
}
