import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/database';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const db = getDb();
  const player = db.prepare('SELECT * FROM players WHERE id = ?').get(params.id);
  if (!player) {
    return NextResponse.json({ error: 'Player not found' }, { status: 404 });
  }

  const achievements = db.prepare(
    'SELECT * FROM player_achievements WHERE player_id = ?'
  ).all(params.id);

  const streak = db.prepare(
    'SELECT * FROM daily_streaks WHERE player_id = ? ORDER BY date DESC LIMIT 30'
  ).all(params.id);

  const recentSessions = db.prepare(
    'SELECT * FROM game_sessions WHERE player_id = ? ORDER BY timestamp DESC LIMIT 20'
  ).all(params.id);

  const wordMastery = db.prepare(
    `SELECT mastery_level, COUNT(*) as count FROM word_mastery
     WHERE player_id = ? GROUP BY mastery_level`
  ).all(params.id);

  return NextResponse.json({
    player,
    achievements,
    streak,
    recentSessions,
    wordMastery,
  });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const db = getDb();
  const body = await request.json();
  const updates: string[] = [];
  const values: (string | number)[] = [];

  for (const [key, value] of Object.entries(body)) {
    const dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
    updates.push(`${dbKey} = ?`);
    values.push(value as string | number);
  }

  if (updates.length > 0) {
    values.push(Number(params.id));
    db.prepare(`UPDATE players SET ${updates.join(', ')} WHERE id = ?`).run(...values);
  }

  const player = db.prepare('SELECT * FROM players WHERE id = ?').get(params.id);
  return NextResponse.json({ player });
}
