import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/database';

// Get words for a game session based on player level and game type
export async function GET(request: NextRequest) {
  const db = getDb();
  const { searchParams } = new URL(request.url);
  const playerId = searchParams.get('playerId');
  const level = parseInt(searchParams.get('level') || '1');
  const count = parseInt(searchParams.get('count') || '10');
  const gameType = searchParams.get('gameType');

  // Get words due for review (spaced repetition)
  let reviewWords: { word: string }[] = [];
  if (playerId) {
    reviewWords = db.prepare(`
      SELECT word FROM word_mastery
      WHERE player_id = ? AND next_review <= datetime('now') AND mastery_level != 'mastered'
      ORDER BY next_review ASC
      LIMIT ?
    `).all(playerId, Math.ceil(count * 0.3)) as { word: string }[];
  }

  return NextResponse.json({
    reviewWords: reviewWords.map(w => w.word),
    level,
    count,
    gameType,
  });
}
