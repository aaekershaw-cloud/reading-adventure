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

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  type: 'literal' | 'inferential';
}

interface StoryData {
  title: string;
  text: string;
  questions: Question[];
}

// ---------------------
// Passage data by level
// ---------------------

const EASY_PASSAGES: StoryData[] = [
  {
    title: 'Max the Dog',
    text: 'Max is a big brown dog. He loves to play in the park. Max can run very fast!',
    questions: [
      {
        question: 'What color is Max?',
        options: ['Brown', 'White', 'Black', 'Red'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'Where does Max play?',
        options: ['The park', 'The house', 'School', 'The store'],
        correctIndex: 0,
        type: 'literal',
      },
    ],
  },
  {
    title: 'The Red Ball',
    text: 'Lily has a red ball. She throws it up high. The ball comes back down.',
    questions: [
      {
        question: 'What does Lily have?',
        options: ['A ball', 'A cat', 'A book', 'A hat'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'What color is the ball?',
        options: ['Red', 'Blue', 'Green', 'Yellow'],
        correctIndex: 0,
        type: 'literal',
      },
    ],
  },
  {
    title: 'My Pet Cat',
    text: 'Sam has a small black cat. The cat likes to nap on the bed. Sam pets the cat every day.',
    questions: [
      {
        question: 'What pet does Sam have?',
        options: ['A cat', 'A dog', 'A bird', 'A fish'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'Where does the cat like to nap?',
        options: ['On the bed', 'On the floor', 'In a box', 'On a chair'],
        correctIndex: 0,
        type: 'literal',
      },
    ],
  },
];

const MEDIUM_PASSAGES: StoryData[] = [
  {
    title: 'The Lost Kitten',
    text: 'One rainy day, Emma found a small kitten under a bush. The kitten was wet and cold. Emma picked it up gently and took it home. She gave it warm milk and a soft blanket. The kitten purred happily. Emma named it Sunny because it made her day bright.',
    questions: [
      {
        question: 'How was the weather?',
        options: ['Rainy', 'Sunny', 'Snowy', 'Windy'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'Why did Emma name the kitten Sunny?',
        options: [
          'It made her day bright',
          'It was yellow',
          'It liked the sun',
          'She found it on Sunday',
        ],
        correctIndex: 0,
        type: 'inferential',
      },
      {
        question: 'How did the kitten feel at the end?',
        options: ['Happy', 'Sad', 'Scared', 'Angry'],
        correctIndex: 0,
        type: 'inferential',
      },
    ],
  },
  {
    title: 'The Magic Garden',
    text: 'Leo planted a tiny seed in his backyard. Every morning he watered it and talked to it. After two weeks, a bright green sprout appeared. Leo was so excited he ran inside to tell his mom. By summer, the plant had grown taller than Leo! It had big red flowers that butterflies loved to visit.',
    questions: [
      {
        question: 'What did Leo plant?',
        options: ['A seed', 'A tree', 'A flower', 'Grass'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'How long before the sprout appeared?',
        options: ['Two weeks', 'One day', 'A month', 'One year'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'How did Leo feel when the sprout appeared?',
        options: ['Excited', 'Bored', 'Sad', 'Scared'],
        correctIndex: 0,
        type: 'inferential',
      },
    ],
  },
  {
    title: 'The Bake Sale',
    text: 'Mia and her dad made cookies for the school bake sale. They mixed flour, sugar, butter, and chocolate chips together. The kitchen smelled wonderful! At school, Mia sold every single cookie. Her teacher said they were the best cookies she ever tasted. Mia smiled proudly.',
    questions: [
      {
        question: 'What did Mia make?',
        options: ['Cookies', 'Cake', 'Bread', 'Pizza'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'Who helped Mia bake?',
        options: ['Her dad', 'Her mom', 'Her friend', 'Her teacher'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'How did Mia feel at the end?',
        options: ['Proud', 'Tired', 'Sad', 'Hungry'],
        correctIndex: 0,
        type: 'inferential',
      },
    ],
  },
];

const HARD_PASSAGES: StoryData[] = [
  {
    title: 'The Science Fair',
    text: 'Jake had been working on his science project for three weeks. He built a model volcano that could actually erupt with baking soda and vinegar. On the day of the science fair, Jake was nervous. His hands were shaking as he set up his display. When it was his turn, he pressed the button and the volcano erupted perfectly! The judges smiled and wrote notes on their clipboards. Jake couldn\'t stop grinning as he walked back to his seat.',
    questions: [
      {
        question: 'What did Jake build?',
        options: ['A volcano', 'A rocket', 'A robot', 'A bridge'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'How did Jake feel before his presentation?',
        options: ['Nervous', 'Excited', 'Bored', 'Angry'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'What can you infer about how Jake did?',
        options: [
          'He did well',
          'He failed',
          'He forgot his project',
          "He didn't finish",
        ],
        correctIndex: 0,
        type: 'inferential',
      },
    ],
  },
  {
    title: 'The Mystery of the Missing Lunch',
    text: "When Ava opened her lunchbox at noon, it was completely empty. She was sure she had packed a sandwich, an apple, and a juice box that morning. She looked around the classroom and noticed her friend Ben was eating a sandwich that looked exactly like hers. Ben saw her staring and turned red. \"I'm sorry, Ava,\" he whispered. \"I grabbed the wrong lunchbox this morning. They look the same.\" Ava laughed and they decided to share what was left.",
    questions: [
      {
        question: 'What happened to Ava\'s lunch?',
        options: [
          'Ben took the wrong lunchbox',
          'She forgot to pack it',
          'Someone stole it',
          'She left it at home',
        ],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'How did Ben feel when Ava noticed?',
        options: ['Embarrassed', 'Angry', 'Happy', 'Confused'],
        correctIndex: 0,
        type: 'inferential',
      },
      {
        question: 'What does this tell us about Ava?',
        options: [
          'She is forgiving and kind',
          'She gets angry easily',
          'She never packs lunch',
          'She does not like Ben',
        ],
        correctIndex: 0,
        type: 'inferential',
      },
    ],
  },
  {
    title: 'The Talent Show',
    text: "Sophie practiced her piano piece every day after school for a month. Her fingers ached but she kept going because she wanted to perform at the talent show. On the big night, the auditorium was packed with parents and students. Sophie's heart was pounding as she walked to the piano. She took a deep breath, placed her fingers on the keys, and began to play. The music flowed beautifully. When she finished, there was a moment of silence, then the entire audience burst into applause. Sophie's eyes filled with happy tears.",
    questions: [
      {
        question: 'How long did Sophie practice?',
        options: ['A month', 'A week', 'A year', 'Two days'],
        correctIndex: 0,
        type: 'literal',
      },
      {
        question: 'Why did Sophie keep practicing even when her fingers hurt?',
        options: [
          'She wanted to perform well',
          'Her parents made her',
          'She had nothing else to do',
          'Her teacher required it',
        ],
        correctIndex: 0,
        type: 'inferential',
      },
      {
        question: 'What does the audience\'s reaction tell us about her performance?',
        options: [
          'It was excellent',
          'It was average',
          'She made mistakes',
          'They felt sorry for her',
        ],
        correctIndex: 0,
        type: 'inferential',
      },
    ],
  },
];

function getPassagesForLevel(level: number): StoryData[] {
  if (level <= 5) return EASY_PASSAGES;
  if (level <= 10) return MEDIUM_PASSAGES;
  return HARD_PASSAGES;
}

// Shuffle the answer options and update correctIndex accordingly
function shuffleOptions(q: Question): Question {
  const indexed = q.options.map((opt, i) => ({ opt, wasCorrect: i === q.correctIndex }));
  const shuffled = shuffleArray(indexed);
  const newCorrectIndex = shuffled.findIndex((s) => s.wasCorrect);
  return {
    ...q,
    options: shuffled.map((s) => s.opt),
    correctIndex: newCorrectIndex,
  };
}

const TOTAL_ROUNDS = 3; // 3 passages per session (each with 2-3 questions = ~8 questions total)

export default function StoryQuest({ level, onComplete, onBack }: GameProps) {
  const startTime = useMemo(() => Date.now(), []);

  // Build the list of passages for this session
  const passages = useMemo(() => {
    const pool = getPassagesForLevel(level);
    const shuffled = shuffleArray(pool);
    return shuffled.slice(0, TOTAL_ROUNDS).map((p) => ({
      ...p,
      questions: p.questions.map(shuffleOptions),
    }));
  }, [level]);

  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<'reading' | 'question' | 'feedback' | 'complete'>('reading');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalAttempted, setTotalAttempted] = useState(0);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  const currentPassage = passages[round];
  const currentQuestion = currentPassage?.questions[questionIndex];

  const handleReadyForQuestions = useCallback(() => {
    setPhase('question');
    setQuestionIndex(0);
  }, []);

  const handleAnswer = useCallback(
    (answerIndex: number) => {
      if (selectedAnswer !== null) return; // prevent double-tap
      setSelectedAnswer(answerIndex);

      const correct = answerIndex === currentQuestion.correctIndex;
      setIsCorrect(correct);
      setTotalAttempted((prev) => prev + 1);

      if (correct) {
        setScore((prev) => prev + 10);
        setTotalCorrect((prev) => prev + 1);
        // Generate sparkles
        const newSparkles = Array.from({ length: 6 }, (_, i) => ({
          id: Date.now() + i,
          x: Math.random() * 200 - 100,
          y: Math.random() * -150 - 50,
        }));
        setSparkles(newSparkles);
      }

      setPhase('feedback');

      // Auto-advance after feedback
      setTimeout(() => {
        setSparkles([]);
        setSelectedAnswer(null);

        const nextQIndex = questionIndex + 1;
        if (nextQIndex < currentPassage.questions.length) {
          setQuestionIndex(nextQIndex);
          setPhase('question');
        } else {
          const nextRound = round + 1;
          if (nextRound < passages.length) {
            setRound(nextRound);
            setQuestionIndex(0);
            setPhase('reading');
          } else {
            setPhase('complete');
          }
        }
      }, 1500);
    },
    [selectedAnswer, currentQuestion, questionIndex, currentPassage, round, passages.length]
  );

  // Complete the game
  useEffect(() => {
    if (phase === 'complete') {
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
        gameType: 'story-quest',
        timeSpent,
      });
    }
  }, [phase, score, totalCorrect, totalAttempted, level, onComplete, startTime]);

  if (!currentPassage) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 flex flex-col">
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
        <h1 className="text-xl font-display font-bold text-amber-800">Story Quest</h1>
        <div className="flex items-center gap-1 bg-amber-100 px-3 py-1.5 rounded-full">
          <span className="text-amber-600 font-bold">{score}</span>
          <span className="text-amber-400 text-sm">pts</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 py-2">
        <div className="h-2 bg-amber-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"
            initial={{ width: 0 }}
            animate={{
              width: `${((round * (currentPassage.questions.length) + questionIndex) / passages.reduce((sum, p) => sum + p.questions.length, 0)) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-xs text-amber-600 mt-1 text-center">
          Story {round + 1} of {passages.length}
        </p>
      </div>

      {/* Main content */}
      <div className="flex-1 px-4 pb-6 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {/* Reading phase */}
          {phase === 'reading' && (
            <motion.div
              key={`story-${round}`}
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-lg"
            >
              <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-6 shadow-game relative">
                {/* Book decorations */}
                <div className="absolute top-0 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-amber-300 to-transparent rounded-full" />

                <h2 className="text-2xl font-display font-bold text-amber-900 text-center mb-4">
                  {currentPassage.title}
                </h2>

                <div className="bg-white rounded-2xl p-5 shadow-card mb-6">
                  <p className="text-xl leading-relaxed text-gray-800 font-body">
                    {currentPassage.text}
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleReadyForQuestions}
                  className="w-full py-4 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xl font-display font-bold rounded-2xl shadow-game hover:shadow-game-hover transition-shadow"
                >
                  I&apos;m Ready for Questions!
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Question phase */}
          {(phase === 'question' || phase === 'feedback') && currentQuestion && (
            <motion.div
              key={`question-${round}-${questionIndex}`}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-lg relative"
            >
              {/* Sparkles */}
              <AnimatePresence>
                {sparkles.map((s) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 1, scale: 1, x: '50%', y: 0 }}
                    animate={{ opacity: 0, scale: 0, x: `calc(50% + ${s.x}px)`, y: s.y }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute top-1/2 left-1/2 text-2xl pointer-events-none z-10"
                  >
                    {['✨', '⭐', '🌟'][Math.floor(Math.random() * 3)]}
                  </motion.div>
                ))}
              </AnimatePresence>

              <div className="bg-white rounded-3xl p-6 shadow-game">
                <p className="text-xs text-amber-500 font-bold uppercase tracking-wide mb-2">
                  Question {questionIndex + 1} of {currentPassage.questions.length}
                </p>
                <h3 className="text-xl font-display font-bold text-gray-800 mb-6">
                  {currentQuestion.question}
                </h3>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, i) => {
                    let bg = 'bg-gray-50 hover:bg-blue-50 border-gray-200';
                    let textColor = 'text-gray-700';

                    if (phase === 'feedback') {
                      if (i === currentQuestion.correctIndex) {
                        bg = 'bg-green-100 border-green-400';
                        textColor = 'text-green-800';
                      } else if (i === selectedAnswer && !isCorrect) {
                        bg = 'bg-red-100 border-red-400';
                        textColor = 'text-red-800';
                      } else {
                        bg = 'bg-gray-50 border-gray-200 opacity-50';
                      }
                    }

                    return (
                      <motion.button
                        key={i}
                        whileHover={phase === 'question' ? { scale: 1.02 } : {}}
                        whileTap={phase === 'question' ? { scale: 0.98 } : {}}
                        animate={
                          phase === 'feedback' && i === selectedAnswer && !isCorrect
                            ? { x: [0, -5, 5, -5, 5, 0] }
                            : {}
                        }
                        onClick={() => handleAnswer(i)}
                        disabled={phase === 'feedback'}
                        className={`w-full p-4 rounded-2xl border-2 text-left text-lg font-body font-semibold transition-colors ${bg} ${textColor}`}
                      >
                        <span className="inline-flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-white border-2 border-current flex items-center justify-center text-sm font-bold shrink-0">
                            {String.fromCharCode(65 + i)}
                          </span>
                          {option}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Feedback message */}
                <AnimatePresence>
                  {phase === 'feedback' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`mt-4 p-3 rounded-xl text-center font-display font-bold text-lg ${
                        isCorrect
                          ? 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {isCorrect ? 'Correct! Great reading!' : 'Not quite. Keep trying!'}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
