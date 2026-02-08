'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AvatarDisplay from '@/components/ui/AvatarDisplay';
import type { Player } from '@/types';

interface WelcomeScreenProps {
  onPlayerCreated: (player: Player) => void;
}

const AVATARS = [
  { id: 'explorer', label: 'Explorer', emoji: '\uD83E\uDDD1\u200D\uD83D\uDE80' },
  { id: 'wizard', label: 'Wizard', emoji: '\uD83E\uDDD9' },
  { id: 'knight', label: 'Knight', emoji: '\uD83E\uDD3A' },
  { id: 'dragon', label: 'Dragon', emoji: '\uD83D\uDC09' },
  { id: 'unicorn', label: 'Unicorn', emoji: '\uD83E\uDD84' },
  { id: 'astronaut', label: 'Astronaut', emoji: '\uD83D\uDE80' },
  { id: 'scientist', label: 'Scientist', emoji: '\uD83E\uDDEC' },
  { id: 'artist', label: 'Artist', emoji: '\uD83C\uDFA8' },
  { id: 'ninja', label: 'Ninja', emoji: '\uD83E\uDD77' },
  { id: 'superhero', label: 'Superhero', emoji: '\uD83E\uDDB8' },
  { id: 'fairy', label: 'Fairy', emoji: '\uD83E\uDDDA' },
  { id: 'pirate', label: 'Pirate', emoji: '\uD83C\uDFF4\u200D\u2620\uFE0F' },
];

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFD93D',
  '#A78BFA', '#F472B6', '#6BCB77', '#FFA06B',
];

const GRADES = [
  { value: 0, label: 'K' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4' },
  { value: 5, label: '5' },
  { value: 6, label: '6' },
  { value: 7, label: '7' },
  { value: 8, label: '8' },
];

const FLOATING_ITEMS = [
  { emoji: '\uD83D\uDCDA', x: '10%', delay: 0 },
  { emoji: '\u2B50', x: '80%', delay: 0.5 },
  { emoji: '\uD83D\uDCD6', x: '25%', delay: 1 },
  { emoji: '\u2728', x: '70%', delay: 1.5 },
  { emoji: '\uD83C\uDF1F', x: '45%', delay: 0.8 },
  { emoji: '\uD83D\uDCDD', x: '90%', delay: 1.2 },
  { emoji: '\uD83D\uDCD5', x: '5%', delay: 0.3 },
  { emoji: '\uD83D\uDCA1', x: '60%', delay: 1.8 },
];

type Step = 'splash' | 'name' | 'avatar' | 'grade';

const slideVariants = {
  enter: { x: 300, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -300, opacity: 0 },
};

export default function WelcomeScreen({ onPlayerCreated }: WelcomeScreenProps) {
  const [step, setStep] = useState<Step>('splash');
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('explorer');
  const [avatarColor, setAvatarColor] = useState('#4ECDC4');
  const [grade, setGrade] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!name.trim() || grade === null) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/players', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), avatar, avatarColor, grade }),
      });
      const data = await res.json();
      if (data.player) {
        const p = data.player;
        onPlayerCreated({
          id: p.id,
          name: p.name,
          avatar: p.avatar,
          avatarColor: p.avatar_color || p.avatarColor,
          grade: p.grade,
          readingLevel: p.reading_level || p.readingLevel || 1,
          xp: p.xp || 0,
          totalXp: p.total_xp || p.totalXp || 0,
          currentWorld: p.current_world || p.currentWorld || 1,
          createdAt: p.created_at || p.createdAt,
        });
      }
    } catch (e) {
      console.error('Failed to create player:', e);
    } finally {
      setSubmitting(false);
    }
  }, [name, avatar, avatarColor, grade, onPlayerCreated]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50">
      {/* Floating background decorations */}
      {FLOATING_ITEMS.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl pointer-events-none select-none"
          style={{ left: item.x, top: '-10%' }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [0, 360],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: item.delay,
            ease: 'linear',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="w-full max-w-lg relative z-10">
        <AnimatePresence mode="wait">
          {/* ===== SPLASH STEP ===== */}
          {step === 'splash' && (
            <motion.div
              key="splash"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="flex flex-col items-center text-center"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                className="text-8xl mb-6"
              >
                {'\uD83D\uDCDA'}
              </motion.div>

              <motion.h1
                className="text-5xl md:text-6xl font-display font-bold mb-4"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                <span className="bg-gradient-to-r from-candy-red via-candy-purple to-candy-blue bg-clip-text text-transparent">
                  Reading
                </span>
                <br />
                <span className="bg-gradient-to-r from-candy-teal via-candy-green to-candy-yellow bg-clip-text text-transparent">
                  Adventure
                </span>
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl text-gray-600 font-body mb-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Your Epic Reading Journey Begins!
              </motion.p>

              <motion.div
                className="flex gap-3 text-4xl mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                {['\u2B50', '\uD83D\uDCD6', '\u2728', '\uD83C\uDF1F', '\uD83D\uDCDA'].map((e, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                  >
                    {e}
                  </motion.span>
                ))}
              </motion.div>

              <motion.button
                className="px-10 py-5 bg-gradient-to-r from-candy-teal to-candy-blue text-white text-2xl font-display font-bold rounded-3xl shadow-game hover:shadow-game-hover"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                onClick={() => setStep('name')}
              >
                {'\uD83D\uDE80'} Start Your Adventure!
              </motion.button>
            </motion.div>
          )}

          {/* ===== NAME STEP ===== */}
          {step === 'name' && (
            <motion.div
              key="name"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-card text-center"
            >
              <motion.div
                className="text-6xl mb-4"
                animate={name.length > 0 ? { rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] } : { y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: name.length > 0 ? 0.6 : 2 }}
              >
                {'\uD83E\uDDD9'}
              </motion.div>

              <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">
                What&apos;s your name, adventurer?
              </h2>
              <p className="text-gray-500 font-body mb-8">Every hero needs a name!</p>

              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && name.trim()) setStep('avatar'); }}
                placeholder="Type your name..."
                maxLength={20}
                autoFocus
                className="w-full text-center text-2xl font-display font-bold py-4 px-6 rounded-2xl border-3 border-candy-teal/30 focus:border-candy-teal focus:ring-4 focus:ring-candy-teal/20 outline-none bg-white transition-all placeholder:text-gray-300"
              />

              {name.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-lg text-candy-teal font-body mt-4 mb-4">
                    Nice to meet you, <span className="font-bold">{name.trim()}</span>! {'\u2728'}
                  </p>
                </motion.div>
              )}

              <motion.button
                className="mt-6 px-8 py-4 bg-gradient-to-r from-candy-purple to-candy-pink text-white text-xl font-display font-bold rounded-2xl shadow-game hover:shadow-game-hover disabled:opacity-40 disabled:cursor-not-allowed"
                whileHover={name.trim() ? { scale: 1.05 } : {}}
                whileTap={name.trim() ? { scale: 0.95 } : {}}
                disabled={!name.trim()}
                onClick={() => setStep('avatar')}
              >
                Next {'\u27A1\uFE0F'}
              </motion.button>
            </motion.div>
          )}

          {/* ===== AVATAR STEP ===== */}
          {step === 'avatar' && (
            <motion.div
              key="avatar"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-card text-center"
            >
              <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">
                Choose Your Character!
              </h2>
              <p className="text-gray-500 font-body mb-6">Pick a buddy for your adventure</p>

              {/* Avatar preview */}
              <motion.div
                className="flex justify-center mb-6"
                key={`${avatar}-${avatarColor}`}
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <AvatarDisplay avatar={avatar} color={avatarColor} size="xl" animated />
              </motion.div>

              {/* Avatar grid */}
              <div className="grid grid-cols-4 gap-3 mb-6">
                {AVATARS.map((a) => (
                  <motion.button
                    key={a.id}
                    className={`flex flex-col items-center p-3 rounded-2xl transition-all ${
                      avatar === a.id
                        ? 'bg-candy-teal/20 ring-2 ring-candy-teal'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setAvatar(a.id)}
                  >
                    <span className="text-3xl">{a.emoji}</span>
                    <span className="text-xs font-body mt-1 text-gray-600">{a.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* Color picker */}
              <p className="text-sm font-body text-gray-500 mb-3">Pick a color</p>
              <div className="flex justify-center gap-3 mb-8">
                {COLORS.map((color) => (
                  <motion.button
                    key={color}
                    className={`w-9 h-9 rounded-full transition-all ${
                      avatarColor === color ? 'ring-3 ring-offset-2 ring-gray-400 scale-110' : ''
                    }`}
                    style={{ backgroundColor: color }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setAvatarColor(color)}
                  />
                ))}
              </div>

              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-candy-green to-candy-teal text-white text-xl font-display font-bold rounded-2xl shadow-game hover:shadow-game-hover"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep('grade')}
              >
                Next {'\u27A1\uFE0F'}
              </motion.button>
            </motion.div>
          )}

          {/* ===== GRADE STEP ===== */}
          {step === 'grade' && (
            <motion.div
              key="grade"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-card text-center"
            >
              <motion.div
                className="text-5xl mb-4"
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                {'\uD83C\uDF93'}
              </motion.div>

              <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">
                What grade are you in?
              </h2>
              <p className="text-gray-500 font-body mb-8">This helps us pick the perfect challenges!</p>

              <div className="grid grid-cols-3 gap-3 mb-8">
                {GRADES.map((g) => {
                  const colors = [
                    'from-candy-red to-candy-orange',
                    'from-candy-orange to-candy-yellow',
                    'from-candy-yellow to-candy-green',
                    'from-candy-green to-candy-teal',
                    'from-candy-teal to-candy-blue',
                    'from-candy-blue to-candy-purple',
                    'from-candy-purple to-candy-pink',
                    'from-candy-pink to-candy-red',
                    'from-candy-red to-candy-purple',
                  ];
                  const isSelected = grade === g.value;
                  return (
                    <motion.button
                      key={g.value}
                      className={`py-4 px-3 rounded-2xl font-display font-bold text-xl transition-all ${
                        isSelected
                          ? `bg-gradient-to-r ${colors[g.value]} text-white shadow-game`
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setGrade(g.value)}
                    >
                      {g.value === 0 ? 'K' : `Grade ${g.label}`}
                    </motion.button>
                  );
                })}
              </div>

              {/* Player preview */}
              {grade !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-gradient-to-r from-candy-yellow/20 to-candy-orange/20 rounded-2xl flex items-center justify-center gap-4"
                >
                  <AvatarDisplay avatar={avatar} color={avatarColor} size="md" animated />
                  <div className="text-left">
                    <p className="font-display font-bold text-lg text-gray-800">{name}</p>
                    <p className="text-sm text-gray-500 font-body">
                      {grade === 0 ? 'Kindergarten' : `Grade ${grade}`} Adventurer
                    </p>
                  </div>
                </motion.div>
              )}

              <motion.button
                className="px-10 py-5 bg-gradient-to-r from-candy-yellow to-candy-orange text-white text-2xl font-display font-bold rounded-3xl shadow-game hover:shadow-game-hover disabled:opacity-40 disabled:cursor-not-allowed"
                whileHover={grade !== null ? { scale: 1.05, y: -2 } : {}}
                whileTap={grade !== null ? { scale: 0.95 } : {}}
                disabled={grade === null || submitting}
                onClick={handleSubmit}
              >
                {submitting ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="inline-block"
                  >
                    {'\u2728'}
                  </motion.span>
                ) : (
                  <>Let&apos;s Go! {'\uD83C\uDF1F'}</>
                )}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
