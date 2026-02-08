import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/database';

export async function GET() {
  const db = getDb();
  const players = db.prepare('SELECT * FROM players ORDER BY created_at DESC').all();
  return NextResponse.json({ players });
}

export async function POST(request: NextRequest) {
  const db = getDb();
  const body = await request.json();
  const { name, avatar, avatarColor, grade } = body;

  const result = db.prepare(
    'INSERT INTO players (name, avatar, avatar_color, grade) VALUES (?, ?, ?, ?)'
  ).run(name, avatar || 'explorer', avatarColor || '#4ECDC4', grade || 3);

  const player = db.prepare('SELECT * FROM players WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json({ player });
}
