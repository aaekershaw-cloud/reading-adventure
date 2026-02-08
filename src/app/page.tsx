'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WelcomeScreen from '@/components/onboarding/WelcomeScreen';
import AssessmentScreen from '@/components/onboarding/AssessmentScreen';
import GameHub from '@/components/dashboard/GameHub';
import WordBuilder from '@/components/games/WordBuilder';
import SightWordNinja from '@/components/games/SightWordNinja';
import SpellingBee from '@/components/games/SpellingBee';
import StoryQuest from '@/components/games/StoryQuest';
import RhymeTime from '@/components/games/RhymeTime';
import SentenceBuilder from '@/components/games/SentenceBuilder';
import GameComplete from '@/components/games/GameComplete';
import Confetti from '@/components/ui/Confetti';
import type { Player, GameType } from '@/types';

type Screen =
  | 'welcome'
  | 'assessment'
  | 'hub'
  | 'word-builder'
  | 'sight-word-ninja'
  | 'spelling-bee'
  | 'story-quest'
  | 'rhyme-time'
  | 'sentence-builder'
  | 'game-complete';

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

export default function Home() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [player, setPlayer] = useState<Player | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastGameResult, setLastGameResult] = useState<GameResult | null>(null);
  const [loading, setLoading] = useState(true);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const savedPlayerId = localStorage.getItem('readingAdventurePlayerId');
    if (savedPlayerId) {
      fetchPlayer(savedPlayerId);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchPlayer = async (id: string) => {
    try {
      const res = await fetch(`/api/players/${id}`);
      const data = await res.json();
      if (data.player) {
        setPlayer(camelCasePlayer(data.player));
        setScreen('hub');
      }
    } catch (e) {
      console.error('Failed to fetch player:', e);
    } finally {
      setLoading(false);
    }
  };

  const camelCasePlayer = (p: Record<string, unknown>): Player => ({
    id: p.id as number,
    name: p.name as string,
    avatar: p.avatar as string,
    avatarColor: (p.avatar_color || p.avatarColor) as string,
    grade: p.grade as number,
    readingLevel: (p.reading_level || p.readingLevel) as number,
    xp: p.xp as number,
    totalXp: (p.total_xp || p.totalXp) as number,
    currentWorld: (p.current_world || p.currentWorld) as number,
    createdAt: (p.created_at || p.createdAt) as string,
  });

  const handlePlayerCreated = (newPlayer: Player) => {
    setPlayer(newPlayer);
    localStorage.setItem('readingAdventurePlayerId', String(newPlayer.id));
    setScreen('assessment');
  };

  const handleAssessmentComplete = async (startingLevel: number) => {
    if (player) {
      setPlayer({ ...player, readingLevel: startingLevel });
    }
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
      setScreen('hub');
    }, 2000);
  };

  const handleStartGame = (gameType: GameType) => {
    setScreen(gameType as Screen);
  };

  const handleGameComplete = useCallback(async (result: GameResult) => {
    setLastGameResult(result);

    try {
      const res = await fetch('/api/game-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerId: player?.id,
          gameType: result.gameType,
          score: result.score,
          accuracy: result.accuracy,
          timeSpent: result.timeSpent,
          difficultyLevel: player?.readingLevel || 1,
          wordsAttempted: result.wordsAttempted,
          wordsCorrect: result.wordsCorrect,
        }),
      });
      const data = await res.json();

      if (data.leveledUp) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }

      setLastGameResult(prev => prev ? {
        ...prev,
        xpEarned: data.xpEarned,
        leveledUp: data.leveledUp,
        newLevel: data.newLevel,
      } : null);

      if (player) {
        setPlayer({
          ...player,
          totalXp: data.newTotalXp,
          readingLevel: data.newLevel,
          xp: player.xp + data.xpEarned,
        });
      }
    } catch (e) {
      console.error('Failed to save game session:', e);
    }

    setScreen('game-complete');
  }, [player]);

  const handleBackToHub = () => {
    setScreen('hub');
    setLastGameResult(null);
  };

  const handleSwitchPlayer = () => {
    localStorage.removeItem('readingAdventurePlayerId');
    setPlayer(null);
    setScreen('welcome');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="text-6xl"
        >
          {'\uD83D\uDCDA'}
        </motion.div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Confetti active={showConfetti} />

      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {screen === 'welcome' && (
            <WelcomeScreen onPlayerCreated={handlePlayerCreated} />
          )}

          {screen === 'assessment' && player && (
            <AssessmentScreen
              player={player}
              onComplete={handleAssessmentComplete}
            />
          )}

          {screen === 'hub' && player && (
            <GameHub
              player={player}
              onStartGame={handleStartGame}
              onSwitchPlayer={handleSwitchPlayer}
            />
          )}

          {screen === 'word-builder' && player && (
            <WordBuilder
              level={player.readingLevel}
              onComplete={handleGameComplete}
              onBack={handleBackToHub}
            />
          )}

          {screen === 'sight-word-ninja' && player && (
            <SightWordNinja
              level={player.readingLevel}
              onComplete={handleGameComplete}
              onBack={handleBackToHub}
            />
          )}

          {screen === 'spelling-bee' && player && (
            <SpellingBee
              level={player.readingLevel}
              onComplete={handleGameComplete}
              onBack={handleBackToHub}
            />
          )}

          {screen === 'story-quest' && player && (
            <StoryQuest
              level={player.readingLevel}
              onComplete={handleGameComplete}
              onBack={handleBackToHub}
            />
          )}

          {screen === 'rhyme-time' && player && (
            <RhymeTime
              level={player.readingLevel}
              onComplete={handleGameComplete}
              onBack={handleBackToHub}
            />
          )}

          {screen === 'sentence-builder' && player && (
            <SentenceBuilder
              level={player.readingLevel}
              onComplete={handleGameComplete}
              onBack={handleBackToHub}
            />
          )}

          {screen === 'game-complete' && lastGameResult && (
            <GameComplete
              result={lastGameResult}
              onPlayAgain={() => handleStartGame(lastGameResult.gameType)}
              onBackToHub={handleBackToHub}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
