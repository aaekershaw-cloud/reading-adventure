import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'reading-adventure.db');

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initializeDatabase(db);
  }
  return db;
}

function initializeDatabase(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS players (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      avatar TEXT DEFAULT 'explorer',
      avatar_color TEXT DEFAULT '#4ECDC4',
      grade INTEGER DEFAULT 3,
      reading_level INTEGER DEFAULT 1,
      xp INTEGER DEFAULT 0,
      total_xp INTEGER DEFAULT 0,
      current_world INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS assessments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      player_id INTEGER NOT NULL,
      skill TEXT NOT NULL,
      score INTEGER NOT NULL,
      max_score INTEGER NOT NULL,
      level_assigned INTEGER NOT NULL,
      timestamp TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (player_id) REFERENCES players(id)
    );

    CREATE TABLE IF NOT EXISTS game_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      player_id INTEGER NOT NULL,
      game_type TEXT NOT NULL,
      score INTEGER DEFAULT 0,
      accuracy REAL DEFAULT 0,
      time_spent INTEGER DEFAULT 0,
      difficulty_level INTEGER DEFAULT 1,
      words_attempted INTEGER DEFAULT 0,
      words_correct INTEGER DEFAULT 0,
      xp_earned INTEGER DEFAULT 0,
      timestamp TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (player_id) REFERENCES players(id)
    );

    CREATE TABLE IF NOT EXISTS word_mastery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      player_id INTEGER NOT NULL,
      word TEXT NOT NULL,
      times_seen INTEGER DEFAULT 0,
      times_correct INTEGER DEFAULT 0,
      mastery_level TEXT DEFAULT 'new',
      next_review TEXT DEFAULT (datetime('now')),
      last_seen TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (player_id) REFERENCES players(id),
      UNIQUE(player_id, word)
    );

    CREATE TABLE IF NOT EXISTS player_achievements (
      player_id INTEGER NOT NULL,
      achievement_id TEXT NOT NULL,
      unlocked_at TEXT DEFAULT (datetime('now')),
      PRIMARY KEY (player_id, achievement_id),
      FOREIGN KEY (player_id) REFERENCES players(id)
    );

    CREATE TABLE IF NOT EXISTS daily_streaks (
      player_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      games_played INTEGER DEFAULT 0,
      xp_earned INTEGER DEFAULT 0,
      PRIMARY KEY (player_id, date),
      FOREIGN KEY (player_id) REFERENCES players(id)
    );

    CREATE INDEX IF NOT EXISTS idx_game_sessions_player ON game_sessions(player_id);
    CREATE INDEX IF NOT EXISTS idx_word_mastery_player ON word_mastery(player_id);
    CREATE INDEX IF NOT EXISTS idx_word_mastery_review ON word_mastery(player_id, next_review);
    CREATE INDEX IF NOT EXISTS idx_daily_streaks_player ON daily_streaks(player_id);
  `);
}
