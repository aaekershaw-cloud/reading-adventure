import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/database';

export async function POST(request: NextRequest) {
  const db = getDb();
  const body = await request.json();
  const { playerId, results } = body;

  // results is an array of { skill, score, maxScore }
  let totalScore = 0;
  let totalMax = 0;

  const insertAssessment = db.prepare(
    'INSERT INTO assessments (player_id, skill, score, max_score, level_assigned) VALUES (?, ?, ?, ?, ?)'
  );

  for (const result of results) {
    totalScore += result.score;
    totalMax += result.maxScore;

    const percentage = result.score / result.maxScore;
    let levelAssigned = 1;
    if (percentage >= 0.9) levelAssigned = Math.min(result.gradeEquivalent + 4, 20);
    else if (percentage >= 0.7) levelAssigned = Math.min(result.gradeEquivalent + 2, 20);
    else if (percentage >= 0.5) levelAssigned = Math.max(result.gradeEquivalent, 1);
    else levelAssigned = Math.max(result.gradeEquivalent - 2, 1);

    insertAssessment.run(playerId, result.skill, result.score, result.maxScore, levelAssigned);
  }

  // Calculate overall starting level
  const overallPercentage = totalScore / totalMax;
  let startingLevel = 1;
  if (overallPercentage >= 0.9) startingLevel = 12;
  else if (overallPercentage >= 0.8) startingLevel = 10;
  else if (overallPercentage >= 0.7) startingLevel = 8;
  else if (overallPercentage >= 0.6) startingLevel = 6;
  else if (overallPercentage >= 0.5) startingLevel = 4;
  else if (overallPercentage >= 0.3) startingLevel = 2;
  else startingLevel = 1;

  // Update player reading level
  db.prepare('UPDATE players SET reading_level = ? WHERE id = ?').run(startingLevel, playerId);

  return NextResponse.json({
    startingLevel,
    overallPercentage: Math.round(overallPercentage * 100),
    message: getAssessmentMessage(startingLevel),
  });
}

function getAssessmentMessage(level: number): string {
  if (level >= 10) return "Wow, you're an amazing reader! Let's challenge you with some great adventures!";
  if (level >= 7) return "Great job! You're a strong reader. Let's keep building your skills!";
  if (level >= 4) return "Nice work! You know a lot already. Let's learn even more together!";
  return "Welcome, adventurer! You're going to have so much fun learning to read!";
}
