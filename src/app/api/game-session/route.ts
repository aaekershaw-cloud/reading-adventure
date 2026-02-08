import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/database';
import { calculateXpEarned, getLevelFromXp } from '@/lib/gameEngine';

export async function POST(request: NextRequest) {
  const db = getDb();
  const body = await request.json();
  const {
    playerId,
    gameType,
    score,
    accuracy,
    timeSpent,
    difficultyLevel,
    wordsAttempted,
    wordsCorrect,
    wordResults,
  } = body;

  // Calculate XP
  const streak = db.prepare(
    `SELECT COUNT(*) as count FROM daily_streaks
     WHERE player_id = ? AND date >= date('now', '-1 day')`
  ).get(playerId) as { count: number };

  const xpEarned = calculateXpEarned(
    wordsCorrect,
    wordsAttempted,
    streak.count,
    difficultyLevel
  );

  // Save game session
  db.prepare(`
    INSERT INTO game_sessions
    (player_id, game_type, score, accuracy, time_spent, difficulty_level, words_attempted, words_correct, xp_earned)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(playerId, gameType, score, accuracy, timeSpent, difficultyLevel, wordsAttempted, wordsCorrect, xpEarned);

  // Update word mastery for each word result
  if (wordResults && Array.isArray(wordResults)) {
    const upsertWord = db.prepare(`
      INSERT INTO word_mastery (player_id, word, times_seen, times_correct, mastery_level, next_review, last_seen)
      VALUES (?, ?, 1, ?, ?, datetime('now', '+' || ? || ' days'), datetime('now'))
      ON CONFLICT(player_id, word) DO UPDATE SET
        times_seen = times_seen + 1,
        times_correct = times_correct + ?,
        mastery_level = ?,
        next_review = datetime('now', '+' || ? || ' days'),
        last_seen = datetime('now')
    `);

    for (const wr of wordResults) {
      const correct = wr.correct ? 1 : 0;
      const masteryLevel = wr.correct
        ? (wr.timesCorrect >= 5 ? 'mastered' : wr.timesCorrect >= 3 ? 'familiar' : 'learning')
        : 'learning';
      const interval = wr.correct ? Math.min(wr.timesCorrect * 2, 30) : 1;
      upsertWord.run(playerId, wr.word, correct, masteryLevel, interval, correct, masteryLevel, interval);
    }
  }

  // Update player XP
  const player = db.prepare('SELECT * FROM players WHERE id = ?').get(playerId) as {
    total_xp: number;
    reading_level: number;
  };
  const newTotalXp = player.total_xp + xpEarned;
  const newLevel = getLevelFromXp(newTotalXp);
  const leveledUp = newLevel > player.reading_level;

  db.prepare(
    'UPDATE players SET xp = xp + ?, total_xp = ?, reading_level = ? WHERE id = ?'
  ).run(xpEarned, newTotalXp, newLevel, playerId);

  // Update daily streak
  const today = new Date().toISOString().split('T')[0];
  db.prepare(`
    INSERT INTO daily_streaks (player_id, date, games_played, xp_earned)
    VALUES (?, ?, 1, ?)
    ON CONFLICT(player_id, date) DO UPDATE SET
      games_played = games_played + 1,
      xp_earned = xp_earned + ?
  `).run(playerId, today, xpEarned, xpEarned);

  return NextResponse.json({
    xpEarned,
    newTotalXp,
    newLevel,
    leveledUp,
  });
}
