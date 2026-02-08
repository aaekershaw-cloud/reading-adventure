// Sentence-building exercises for Reading Adventure
// Words are provided scrambled; children must arrange them in the correct order.

export interface SentenceExercise {
  id: string;
  words: string[];
  correctOrder: number[];
  level: number;
  hint?: string;
}

export const sentenceExercises: SentenceExercise[] = [
  // --- LEVEL 1-2: 3-word sentences ---
  { id: 's-001', words: ['run', 'I', 'can'], correctOrder: [1, 0, 2], level: 1, hint: 'Who can do something?' },
  { id: 's-002', words: ['big', 'the', 'dog'], correctOrder: [1, 0, 2], level: 1, hint: 'Describe the animal.' },
  { id: 's-003', words: ['see', 'I', 'you'], correctOrder: [1, 0, 2], level: 1, hint: 'Who sees whom?' },
  { id: 's-004', words: ['is', 'it', 'red'], correctOrder: [1, 0, 2], level: 1, hint: 'What color is it?' },
  { id: 's-005', words: ['go', 'we', 'up'], correctOrder: [1, 0, 2], level: 1, hint: 'Which direction?' },
  { id: 's-006', words: ['am', 'I', 'here'], correctOrder: [1, 0, 2], level: 1, hint: 'Where are you?' },
  { id: 's-007', words: ['cat', 'the', 'sat'], correctOrder: [1, 0, 2], level: 1, hint: 'What did the animal do?' },
  { id: 's-008', words: ['like', 'I', 'it'], correctOrder: [1, 0, 2], level: 1, hint: 'How do you feel about it?' },

  // --- LEVEL 2-3: 3-4 word sentences ---
  { id: 's-009', words: ['my', 'is', 'cat', 'big'], correctOrder: [0, 2, 1, 3], level: 2, hint: 'Describe your pet.' },
  { id: 's-010', words: ['see', 'I', 'a', 'dog'], correctOrder: [1, 0, 2, 3], level: 2, hint: 'What animal do you see?' },
  { id: 's-011', words: ['run', 'the', 'can', 'boy'], correctOrder: [1, 3, 2, 0], level: 2, hint: 'What can someone do?' },
  { id: 's-012', words: ['is', 'she', 'my', 'mom'], correctOrder: [1, 0, 2, 3], level: 2, hint: 'Who is this person?' },
  { id: 's-013', words: ['play', 'we', 'can', 'here'], correctOrder: [1, 2, 0, 3], level: 2, hint: 'Where can we have fun?' },
  { id: 's-014', words: ['go', 'let', 'us', 'up'], correctOrder: [1, 2, 0, 3], level: 2 },
  { id: 's-015', words: ['hat', 'a', 'red', 'is', 'it'], correctOrder: [1, 4, 3, 0, 2], level: 3 },
  { id: 's-016', words: ['like', 'I', 'to', 'run'], correctOrder: [1, 0, 2, 3], level: 3, hint: 'What do you enjoy doing?' },

  // --- LEVEL 3-4: 4-word sentences ---
  { id: 's-017', words: ['the', 'dog', 'ran', 'fast'], correctOrder: [0, 1, 2, 3], level: 3 },
  { id: 's-018', words: ['look', 'at', 'the', 'fish'], correctOrder: [0, 1, 2, 3], level: 3 },
  { id: 's-019', words: ['cat', 'sat', 'on', 'the', 'mat'], correctOrder: [4, 0, 1, 2, 3], level: 3, hint: 'Where did the cat sit?' },
  { id: 's-020', words: ['play', 'we', 'in', 'the', 'park'], correctOrder: [1, 0, 2, 3, 4], level: 3 },
  { id: 's-021', words: ['she', 'has', 'a', 'big', 'hat'], correctOrder: [0, 1, 2, 3, 4], level: 4 },
  { id: 's-022', words: ['the', 'sun', 'is', 'very', 'hot'], correctOrder: [0, 1, 2, 3, 4], level: 4 },
  { id: 's-023', words: ['my', 'friend', 'can', 'jump', 'high'], correctOrder: [0, 1, 2, 3, 4], level: 4, hint: 'What can your friend do?' },
  { id: 's-024', words: ['come', 'and', 'play', 'with', 'me'], correctOrder: [0, 1, 2, 3, 4], level: 4 },

  // --- LEVEL 5-6: 5-6 word sentences ---
  { id: 's-025', words: ['the', 'brown', 'dog', 'likes', 'to', 'run'], correctOrder: [0, 1, 2, 3, 4, 5], level: 5 },
  { id: 's-026', words: ['she', 'went', 'to', 'the', 'big', 'store'], correctOrder: [0, 1, 2, 3, 4, 5], level: 5 },
  { id: 's-027', words: ['can', 'I', 'have', 'some', 'water', 'please'], correctOrder: [1, 0, 2, 3, 4, 5], level: 5 },
  { id: 's-028', words: ['is', 'the', 'bird', 'singing', 'a', 'song'], correctOrder: [1, 2, 0, 3, 4, 5], level: 5 },
  { id: 's-029', words: ['they', 'played', 'games', 'after', 'school', 'today'], correctOrder: [0, 1, 2, 3, 4, 5], level: 5, hint: 'When did they play?' },
  { id: 's-030', words: ['we', 'had', 'fun', 'at', 'the', 'beach'], correctOrder: [0, 1, 2, 3, 4, 5], level: 5 },
  { id: 's-031', words: ['the', 'little', 'frog', 'jumped', 'into', 'the', 'pond'], correctOrder: [0, 1, 2, 3, 4, 5, 6], level: 6 },
  { id: 's-032', words: ['my', 'sister', 'likes', 'to', 'read', 'every', 'night'], correctOrder: [0, 1, 2, 3, 4, 5, 6], level: 6 },
  { id: 's-033', words: ['please', 'help', 'me', 'find', 'my', 'lost', 'cat'], correctOrder: [0, 1, 2, 3, 4, 5, 6], level: 6, hint: 'What are you looking for?' },
  { id: 's-034', words: ['the', 'children', 'ran', 'fast', 'down', 'the', 'hill'], correctOrder: [0, 1, 2, 3, 4, 5, 6], level: 6 },

  // --- LEVEL 7-8: 6-7 word sentences ---
  { id: 's-035', words: ['birds', 'fly', 'south', 'when', 'the', 'weather', 'gets', 'cold'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7], level: 7 },
  { id: 's-036', words: ['the', 'brave', 'knight', 'rode', 'through', 'the', 'dark', 'forest'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7], level: 7, hint: 'Where did the knight go?' },
  { id: 's-037', words: ['she', 'found', 'a', 'shiny', 'coin', 'under', 'the', 'rock'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7], level: 7 },
  { id: 's-038', words: ['they', 'built', 'a', 'tall', 'tower', 'with', 'the', 'blocks'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7], level: 7 },
  { id: 's-039', words: ['the', 'rain', 'made', 'the', 'flowers', 'grow', 'very', 'quickly'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7], level: 8 },
  { id: 's-040', words: ['we', 'watched', 'the', 'sunset', 'from', 'the', 'top', 'of', 'the', 'mountain'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], level: 8 },

  // --- LEVEL 9-10: 7-8 word sentences ---
  { id: 's-041', words: ['the', 'curious', 'fox', 'explored', 'the', 'meadow', 'near', 'the', 'stream'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8], level: 9, hint: 'What animal was exploring?' },
  { id: 's-042', words: ['after', 'dinner', 'we', 'always', 'read', 'stories', 'before', 'bedtime'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7], level: 9 },
  { id: 's-043', words: ['the', 'scientist', 'discovered', 'a', 'new', 'species', 'of', 'butterfly'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7], level: 10 },
  { id: 's-044', words: ['ancient', 'maps', 'can', 'lead', 'explorers', 'to', 'hidden', 'treasure'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7], level: 10 },
  { id: 's-045', words: ['the', 'clever', 'detective', 'solved', 'the', 'mystery', 'in', 'one', 'day'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8], level: 10 },

  // --- LEVEL 11-13: 8-10 word sentences with punctuation ---
  { id: 's-046', words: ['although', 'it', 'was', 'raining,', 'the', 'children', 'still', 'played', 'outside'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8], level: 11, hint: 'What happened despite the rain?' },
  { id: 's-047', words: ['the', 'dragon', 'soared', 'above', 'the', 'clouds,', 'breathing', 'fire', 'and', 'smoke'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], level: 11 },
  { id: 's-048', words: ['she', 'carefully', 'placed', 'the', 'delicate', 'flowers', 'into', 'a', 'beautiful', 'vase'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], level: 12 },
  { id: 's-049', words: ['if', 'you', 'practice', 'every', 'day,', 'you', 'will', 'become', 'an', 'excellent', 'reader'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], level: 12, hint: 'What happens when you practice?' },
  { id: 's-050', words: ['the', 'enormous', 'whale', 'dove', 'deep', 'beneath', 'the', 'sparkling', 'ocean', 'surface'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], level: 12 },
  { id: 's-051', words: ['because', 'the', 'volcano', 'erupted,', 'the', 'villagers', 'had', 'to', 'evacuate', 'immediately'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], level: 13 },
  { id: 's-052', words: ['the', 'astronaut', 'floated', 'weightlessly', 'inside', 'the', 'space', 'station,', 'gazing', 'at', 'Earth'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], level: 13 },

  // --- LEVEL 14-15: Complex sentences with conjunctions ---
  { id: 's-053', words: ['the', 'explorers', 'discovered', 'ancient', 'ruins,', 'and', 'they', 'began', 'to', 'investigate', 'the', 'mysterious', 'symbols'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], level: 14 },
  { id: 's-054', words: ['she', 'wanted', 'to', 'climb', 'the', 'mountain,', 'but', 'the', 'storm', 'forced', 'her', 'to', 'wait'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], level: 14, hint: 'Why did she have to wait?' },
  { id: 's-055', words: ['when', 'the', 'sun', 'finally', 'set,', 'the', 'stars', 'appeared', 'one', 'by', 'one', 'across', 'the', 'sky'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], level: 15 },
  { id: 's-056', words: ['the', 'determined', 'young', 'scientist', 'worked', 'tirelessly,', 'because', 'she', 'believed', 'her', 'invention', 'could', 'change', 'the', 'world'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], level: 15 },

  // --- LEVEL 16-18: Complex sentences with multiple clauses ---
  { id: 's-057', words: ['although', 'the', 'journey', 'was', 'perilous,', 'the', 'brave', 'explorers', 'persevered,', 'knowing', 'that', 'adventure', 'awaited', 'them'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], level: 16 },
  { id: 's-058', words: ['the', 'ancient', 'library', 'contained', 'thousands', 'of', 'scrolls,', 'each', 'holding', 'knowledge', 'from', 'civilizations', 'long', 'forgotten'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], level: 17 },
  { id: 's-059', words: ['while', 'the', 'orchestra', 'played', 'a', 'magnificent', 'symphony,', 'the', 'audience', 'sat', 'in', 'complete,', 'reverent', 'silence'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], level: 18 },

  // --- LEVEL 19-20: Advanced complex sentences ---
  { id: 's-060', words: ['despite', 'the', 'unprecedented', 'challenges', 'they', 'faced,', 'the', 'resilient', 'community', 'rebuilt', 'their', 'village', 'with', 'remarkable', 'determination'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], level: 19 },
  { id: 's-061', words: ['the', 'meticulous', 'archaeologist', 'carefully', 'excavated', 'the', 'site,', 'eventually', 'unearthing', 'artifacts', 'that', 'transformed', 'our', 'understanding', 'of', 'history'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], level: 20 },
];

export function getSentencesByLevel(level: number): SentenceExercise[] {
  return sentenceExercises.filter(s => s.level === level);
}

export function getSentencesByLevelRange(min: number, max: number): SentenceExercise[] {
  return sentenceExercises.filter(s => s.level >= min && s.level <= max);
}
