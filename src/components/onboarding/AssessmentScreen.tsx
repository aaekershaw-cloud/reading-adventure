'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Player } from '@/types';

interface AssessmentScreenProps {
  player: Player;
  onComplete: (startingLevel: number) => void;
}

// ============================================================
// Assessment Data
// ============================================================

interface Question {
  prompt: string;
  options: string[];
  correctIndex: number;
}

interface SightWordQuestion extends Question {
  flashWord: string;
}

interface PassageQuestion {
  passage: string;
  questions: Question[];
}

// Stage 1: Letter Recognition
const LETTER_QUESTIONS: Question[] = [
  { prompt: 'Which word starts with the letter B?', options: ['Ball', 'Cat', 'Dog', 'Fish'], correctIndex: 0 },
  { prompt: 'Which word starts with the letter M?', options: ['Run', 'Milk', 'Sun', 'Pen'], correctIndex: 1 },
  { prompt: 'Which word starts with the letter S?', options: ['Kite', 'Tree', 'Star', 'Lamp'], correctIndex: 2 },
  { prompt: 'Which word starts with the letter T?', options: ['Frog', 'Bear', 'Moon', 'Tiger'], correctIndex: 3 },
  { prompt: 'Which word starts with the letter R?', options: ['Rainbow', 'Goat', 'Hat', 'Nest'], correctIndex: 0 },
];

// Stage 2: Phonics
const PHONICS_QUESTIONS: Question[] = [
  { prompt: 'Which word rhymes with "cat"?', options: ['Dog', 'Hat', 'Cup', 'Bed'], correctIndex: 1 },
  { prompt: 'Which word rhymes with "big"?', options: ['Pig', 'Box', 'Sun', 'Red'], correctIndex: 0 },
  { prompt: 'Which word rhymes with "hop"?', options: ['Run', 'Sit', 'Top', 'Wet'], correctIndex: 2 },
  { prompt: 'What sound does "sh" make in "ship"?', options: ['/s/', '/sh/', '/ch/', '/th/'], correctIndex: 1 },
  { prompt: 'Which word has the same beginning sound as "tree"?', options: ['Boat', 'Car', 'Truck', 'Moon'], correctIndex: 2 },
];

// Stage 3: Sight Words
const SIGHT_WORD_QUESTIONS: SightWordQuestion[] = [
  { flashWord: 'the', prompt: 'Which word did you just see?', options: ['he', 'the', 'she', 'we'], correctIndex: 1 },
  { flashWord: 'and', prompt: 'Which word did you just see?', options: ['end', 'ant', 'and', 'add'], correctIndex: 2 },
  { flashWord: 'is', prompt: 'Which word did you just see?', options: ['it', 'in', 'if', 'is'], correctIndex: 3 },
  { flashWord: 'was', prompt: 'Which word did you just see?', options: ['was', 'saw', 'has', 'as'], correctIndex: 0 },
  { flashWord: 'they', prompt: 'Which word did you just see?', options: ['then', 'them', 'they', 'there'], correctIndex: 2 },
  { flashWord: 'said', prompt: 'Which word did you just see?', options: ['sad', 'said', 'sand', 'side'], correctIndex: 1 },
  { flashWord: 'because', prompt: 'Which word did you just see?', options: ['became', 'before', 'because', 'beside'], correctIndex: 2 },
  { flashWord: 'important', prompt: 'Which word did you just see?', options: ['important', 'impossible', 'impatient', 'improve'], correctIndex: 0 },
];

// Stage 4: Reading Comprehension
const PASSAGES: PassageQuestion[] = [
  {
    passage: 'The cat sat on the mat. The cat is big. The cat is orange.',
    questions: [
      { prompt: 'Where did the cat sit?', options: ['On the bed', 'On the mat', 'On the chair', 'On the floor'], correctIndex: 1 },
      { prompt: 'What color is the cat?', options: ['Black', 'White', 'Orange', 'Brown'], correctIndex: 2 },
    ],
  },
  {
    passage: 'Sam went to the park. He played on the swings. Then he had ice cream. It was a fun day!',
    questions: [
      { prompt: 'Where did Sam go?', options: ['The store', 'The park', 'School', 'The zoo'], correctIndex: 1 },
      { prompt: 'What did Sam do after the swings?', options: ['Went home', 'Played tag', 'Had ice cream', 'Took a nap'], correctIndex: 2 },
    ],
  },
  {
    passage: 'Luna loved to read books before bed. Every night, she would pick a new story from her shelf. Her favorite book was about a brave little mouse who sailed across the ocean. Luna wished she could go on adventures like that too.',
    questions: [
      { prompt: 'When does Luna like to read?', options: ['In the morning', 'At lunch', 'Before bed', 'After school'], correctIndex: 2 },
      { prompt: 'Why do you think Luna liked the mouse book?', options: ['It was short', 'She likes mice', 'It was about adventure', 'It had pictures'], correctIndex: 2 },
    ],
  },
];

// Stage 5: Vocabulary
const VOCABULARY_QUESTIONS: Question[] = [
  { prompt: 'What does "happy" mean?', options: ['Feeling sad', 'Feeling glad', 'Feeling tired', 'Feeling mad'], correctIndex: 1 },
  { prompt: 'What does "enormous" mean?', options: ['Very tiny', 'Very fast', 'Very big', 'Very old'], correctIndex: 2 },
  { prompt: 'What does "vanish" mean?', options: ['To appear', 'To disappear', 'To grow', 'To shine'], correctIndex: 1 },
  { prompt: 'What does "determined" mean?', options: ['Confused', 'Tired', 'Not giving up', 'Being quiet'], correctIndex: 2 },
];

// ============================================================
// Stage configuration
// ============================================================

interface Stage {
  id: number;
  name: string;
  emoji: string;
  color: string;
  skill: string;
  gradeEquivalent: number;
}

const STAGES: Stage[] = [
  { id: 1, name: 'Letter Fun', emoji: '\uD83D\uDD24', color: '#FF6B6B', skill: 'letter-recognition', gradeEquivalent: 1 },
  { id: 2, name: 'Sound Safari', emoji: '\uD83D\uDD0A', color: '#4ECDC4', skill: 'phonics', gradeEquivalent: 3 },
  { id: 3, name: 'Word Flash', emoji: '\u26A1', color: '#45B7D1', skill: 'sight-words', gradeEquivalent: 4 },
  { id: 4, name: 'Story Time', emoji: '\uD83D\uDCD6', color: '#FFD93D', skill: 'comprehension', gradeEquivalent: 6 },
  { id: 5, name: 'Word Power', emoji: '\uD83D\uDCAA', color: '#A78BFA', skill: 'vocabulary', gradeEquivalent: 7 },
];

// ============================================================
// Helper to flatten all questions into a linear list
// ============================================================

interface FlatQuestion {
  stageIndex: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  passage?: string;
  flashWord?: string;
}

function buildQuestionList(): FlatQuestion[] {
  const questions: FlatQuestion[] = [];

  // Stage 1: Letter recognition
  for (const q of LETTER_QUESTIONS) {
    questions.push({ stageIndex: 0, prompt: q.prompt, options: q.options, correctIndex: q.correctIndex });
  }
  // Stage 2: Phonics
  for (const q of PHONICS_QUESTIONS) {
    questions.push({ stageIndex: 1, prompt: q.prompt, options: q.options, correctIndex: q.correctIndex });
  }
  // Stage 3: Sight words
  for (const q of SIGHT_WORD_QUESTIONS) {
    questions.push({ stageIndex: 2, prompt: q.prompt, options: q.options, correctIndex: q.correctIndex, flashWord: q.flashWord });
  }
  // Stage 4: Reading passages
  for (const p of PASSAGES) {
    for (const q of p.questions) {
      questions.push({ stageIndex: 3, prompt: q.prompt, options: q.options, correctIndex: q.correctIndex, passage: p.passage });
    }
  }
  // Stage 5: Vocabulary
  for (const q of VOCABULARY_QUESTIONS) {
    questions.push({ stageIndex: 4, prompt: q.prompt, options: q.options, correctIndex: q.correctIndex });
  }
  return questions;
}

const ALL_QUESTIONS = buildQuestionList();

// ============================================================
// Component
// ============================================================

const ENCOURAGEMENTS = ['Awesome!', 'Amazing!', 'Super!', 'Fantastic!', 'Way to go!', 'Brilliant!'];

export default function AssessmentScreen({ player, onComplete }: AssessmentScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<number[]>([0, 0, 0, 0, 0]); // per stage
  const [maxScores] = useState<number[]>([
    LETTER_QUESTIONS.length,
    PHONICS_QUESTIONS.length,
    SIGHT_WORD_QUESTIONS.length,
    PASSAGES.reduce((sum, p) => sum + p.questions.length, 0),
    VOCABULARY_QUESTIONS.length,
  ]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showTransition, setShowTransition] = useState(false);
  const [prevStage, setPrevStage] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  // Sight word flash state
  const [sightWordPhase, setSightWordPhase] = useState<'flash' | 'question'>('flash');
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentQ = ALL_QUESTIONS[currentIndex];
  const stageIndex = currentQ?.stageIndex ?? 0;
  const stage = STAGES[stageIndex];
  const totalQuestions = ALL_QUESTIONS.length;
  const progressPercent = (currentIndex / totalQuestions) * 100;

  // Handle sight word flash timer
  useEffect(() => {
    if (currentQ?.flashWord && sightWordPhase === 'flash') {
      flashTimerRef.current = setTimeout(() => {
        setSightWordPhase('question');
      }, 2000);
      return () => {
        if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      };
    }
  }, [currentIndex, currentQ?.flashWord, sightWordPhase]);

  const advanceToNext = useCallback(() => {
    const nextIndex = currentIndex + 1;

    if (nextIndex >= totalQuestions) {
      // All done - submit results
      submitResults();
      return;
    }

    const nextStage = ALL_QUESTIONS[nextIndex].stageIndex;
    if (nextStage !== stageIndex) {
      // Show transition between stages
      setPrevStage(stageIndex);
      setShowTransition(true);
    } else {
      setCurrentIndex(nextIndex);
      setFeedback(null);
      setSelectedIndex(null);
      if (ALL_QUESTIONS[nextIndex].flashWord) {
        setSightWordPhase('flash');
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, stageIndex, totalQuestions]);

  const handleAnswer = (optionIndex: number) => {
    if (feedback !== null) return; // prevent double-click
    setSelectedIndex(optionIndex);

    const isCorrect = optionIndex === currentQ.correctIndex;
    if (isCorrect) {
      setScores(prev => {
        const next = [...prev];
        next[stageIndex] += 1;
        return next;
      });
    }
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      advanceToNext();
    }, isCorrect ? 1200 : 2000);
  };

  const handleTransitionContinue = () => {
    setShowTransition(false);
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    setFeedback(null);
    setSelectedIndex(null);
    if (ALL_QUESTIONS[nextIndex]?.flashWord) {
      setSightWordPhase('flash');
    }
  };

  const submitResults = async () => {
    setSubmitting(true);
    try {
      const results = STAGES.map((s, i) => ({
        skill: s.skill,
        score: scores[i],
        maxScore: maxScores[i],
        gradeEquivalent: s.gradeEquivalent,
      }));

      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerId: player.id, results }),
      });
      const data = await res.json();
      onComplete(data.startingLevel);
    } catch (e) {
      console.error('Failed to submit assessment:', e);
      // Fallback: estimate a level
      const totalScore = scores.reduce((a, b) => a + b, 0);
      const totalMax = maxScores.reduce((a, b) => a + b, 0);
      const pct = totalScore / totalMax;
      let fallbackLevel = 1;
      if (pct >= 0.8) fallbackLevel = 10;
      else if (pct >= 0.6) fallbackLevel = 6;
      else if (pct >= 0.4) fallbackLevel = 4;
      else if (pct >= 0.2) fallbackLevel = 2;
      onComplete(fallbackLevel);
    }
  };

  // ====== INTRO SCREEN ======
  if (showIntro) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-card text-center max-w-md w-full"
        >
          <motion.div
            className="text-7xl mb-4"
            animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            {'\uD83C\uDFAE'}
          </motion.div>

          <h2 className="text-3xl font-display font-bold text-gray-800 mb-3">
            Quick Adventure Quiz!
          </h2>
          <p className="text-lg text-gray-500 font-body mb-6">
            Let&apos;s play some fun word games so we can find the perfect level for you, {player.name}!
          </p>

          <div className="flex justify-center gap-2 mb-6">
            {STAGES.map((s) => (
              <motion.div
                key={s.id}
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                style={{ backgroundColor: `${s.color}30`, border: `2px solid ${s.color}` }}
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: s.id * 0.2 }}
              >
                {s.emoji}
              </motion.div>
            ))}
          </div>

          <p className="text-sm text-gray-400 font-body mb-6">
            5 fun challenges - no wrong answers, just do your best!
          </p>

          <motion.button
            className="px-10 py-5 bg-gradient-to-r from-candy-purple to-candy-pink text-white text-2xl font-display font-bold rounded-3xl shadow-game hover:shadow-game-hover"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowIntro(false)}
          >
            I&apos;m Ready! {'\uD83D\uDCAA'}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // ====== SUBMITTING ======
  if (submitting) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-card text-center max-w-md"
        >
          <motion.div
            className="text-7xl mb-4"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          >
            {'\u2728'}
          </motion.div>
          <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">
            Calculating your adventure level...
          </h2>
          <p className="text-gray-500 font-body">You did an amazing job, {player.name}!</p>
        </motion.div>
      </div>
    );
  }

  // ====== STAGE TRANSITION ======
  if (showTransition) {
    const completedStage = STAGES[prevStage];
    const nextStage = STAGES[prevStage + 1];
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-card text-center max-w-md w-full"
        >
          <motion.div
            className="text-6xl mb-2"
            animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            {'\u2B50'}
          </motion.div>

          <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">
            Great job on {completedStage.name}!
          </h2>

          <p className="text-gray-500 font-body mb-2">
            You got {scores[prevStage]} out of {maxScores[prevStage]}!
          </p>

          <div className="w-full bg-gray-100 rounded-full h-3 mb-6">
            <motion.div
              className="h-3 rounded-full"
              style={{ backgroundColor: completedStage.color }}
              initial={{ width: 0 }}
              animate={{ width: `${(scores[prevStage] / maxScores[prevStage]) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>

          {nextStage && (
            <div className="mb-6">
              <p className="text-lg font-body text-gray-600 mb-2">Next up...</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl">{nextStage.emoji}</span>
                <span className="text-xl font-display font-bold" style={{ color: nextStage.color }}>
                  {nextStage.name}
                </span>
              </div>
            </div>
          )}

          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-candy-teal to-candy-blue text-white text-xl font-display font-bold rounded-2xl shadow-game hover:shadow-game-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleTransitionContinue}
          >
            Let&apos;s Go! {'\uD83D\uDE80'}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // ====== MAIN QUESTION SCREEN ======
  const isSightWordFlash = currentQ?.flashWord && sightWordPhase === 'flash';

  return (
    <div className="min-h-screen flex flex-col p-4 bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50">
      {/* Progress bar */}
      <div className="max-w-lg mx-auto w-full mb-4">
        <div className="flex items-center gap-3 mb-2">
          {STAGES.map((s, i) => (
            <div
              key={s.id}
              className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                i < stageIndex
                  ? 'opacity-100'
                  : i === stageIndex
                    ? 'opacity-100'
                    : 'opacity-30'
              }`}
              style={{ backgroundColor: i <= stageIndex ? s.color : '#e5e7eb' }}
            />
          ))}
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-body text-gray-500">
            {stage.emoji} {stage.name}
          </span>
          <span className="text-sm font-body text-gray-400">
            {Math.round(progressPercent)}% complete
          </span>
        </div>
      </div>

      {/* Overall progress bar */}
      <div className="max-w-lg mx-auto w-full mb-6">
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <motion.div
            className="h-2.5 rounded-full bg-gradient-to-r from-candy-teal to-candy-purple"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-lg w-full">
          <AnimatePresence mode="wait">
            {/* Sight word flash overlay */}
            {isSightWordFlash ? (
              <motion.div
                key={`flash-${currentIndex}`}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-card text-center"
              >
                <p className="text-sm font-body text-gray-400 mb-4">Remember this word!</p>
                <motion.p
                  className="text-6xl font-display font-bold"
                  style={{ color: stage.color }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  {currentQ.flashWord}
                </motion.p>
                <div className="mt-6 flex justify-center">
                  <motion.div
                    className="w-16 h-1 rounded-full"
                    style={{ backgroundColor: stage.color }}
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: 2, ease: 'linear' }}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`q-${currentIndex}`}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-card"
              >
                {/* Passage for reading comprehension */}
                {currentQ.passage && (
                  <div className="mb-6 p-4 bg-amber-50 rounded-2xl border-2 border-amber-200">
                    <p className="text-sm font-body text-amber-600 mb-2">{'\uD83D\uDCD6'} Read the story:</p>
                    <p className="text-lg font-body text-gray-800 leading-relaxed">
                      {currentQ.passage}
                    </p>
                  </div>
                )}

                {/* Question */}
                <div className="text-center mb-6">
                  <span className="text-3xl mb-2 inline-block">{stage.emoji}</span>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-gray-800">
                    {currentQ.prompt}
                  </h3>
                </div>

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQ.options.map((option, i) => {
                    let bg = 'bg-white hover:bg-gray-50 border-gray-200';
                    let textColor = 'text-gray-700';

                    if (feedback !== null) {
                      if (i === currentQ.correctIndex) {
                        bg = 'bg-green-100 border-green-400';
                        textColor = 'text-green-800';
                      } else if (i === selectedIndex && feedback === 'incorrect') {
                        bg = 'bg-red-50 border-red-300';
                        textColor = 'text-red-600';
                      } else {
                        bg = 'bg-gray-50 border-gray-200 opacity-50';
                      }
                    }

                    return (
                      <motion.button
                        key={i}
                        className={`p-4 rounded-2xl border-2 font-body text-lg font-semibold text-left transition-all ${bg} ${textColor}`}
                        whileHover={feedback === null ? { scale: 1.03, y: -2 } : {}}
                        whileTap={feedback === null ? { scale: 0.97 } : {}}
                        onClick={() => handleAnswer(i)}
                        disabled={feedback !== null}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                            style={{
                              backgroundColor: feedback === null ? `${stage.color}20` : undefined,
                              color: feedback === null ? stage.color : undefined,
                            }}
                          >
                            {feedback !== null && i === currentQ.correctIndex ? '\u2713' :
                             feedback === 'incorrect' && i === selectedIndex ? '\u2717' :
                             String.fromCharCode(65 + i)}
                          </span>
                          {option}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Feedback overlay */}
                <AnimatePresence>
                  {feedback === 'correct' && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="mt-4 text-center"
                    >
                      <motion.p
                        className="text-2xl font-display font-bold text-green-500"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5 }}
                      >
                        {'\u2B50'} {ENCOURAGEMENTS[currentIndex % ENCOURAGEMENTS.length]} {'\u2B50'}
                      </motion.p>
                      {/* Floating stars */}
                      <div className="flex justify-center gap-2 mt-2">
                        {[0, 1, 2].map(i => (
                          <motion.span
                            key={i}
                            className="text-2xl"
                            initial={{ y: 0, opacity: 1 }}
                            animate={{ y: -30, opacity: 0 }}
                            transition={{ duration: 0.8, delay: i * 0.15 }}
                          >
                            {'\u2B50'}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                  {feedback === 'incorrect' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 text-center"
                    >
                      <p className="text-xl font-display font-bold text-orange-400">
                        Nice try! {'\uD83D\uDCAA'}
                      </p>
                      <p className="text-sm font-body text-gray-500 mt-1">
                        The answer is: <span className="font-bold text-green-600">{currentQ.options[currentQ.correctIndex]}</span>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
