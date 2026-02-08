// Avatar Customization for Reading Adventure
// Base characters, unlockable accessories, and color themes

export interface AvatarCharacter {
  id: string;
  name: string;
  description: string;
  icon: string;
  skinTone: string;
  defaultOutfit: string;
  unlockRequirement: 'default' | { type: string; target: number };
}

export interface AvatarAccessory {
  id: string;
  name: string;
  description: string;
  icon: string;
  slot: 'hat' | 'glasses' | 'pet' | 'badge' | 'background' | 'effect';
  unlockRequirement: { type: string; target: number };
}

export interface ColorTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  unlockRequirement: 'default' | { type: string; target: number };
}

// --- BASE CHARACTERS ---

export const avatarCharacters: AvatarCharacter[] = [
  {
    id: 'luna',
    name: 'Luna',
    description: 'A curious girl who loves exploring the stars',
    icon: '\uD83D\uDC69\u200D\uD83D\uDE80',
    skinTone: '#F5D6BA',
    defaultOutfit: 'space-suit',
    unlockRequirement: 'default',
  },
  {
    id: 'kai',
    name: 'Kai',
    description: 'A brave boy who dreams of ocean adventures',
    icon: '\uD83E\uDDD1\u200D\uD83C\uDF3E',
    skinTone: '#8D5524',
    defaultOutfit: 'explorer-vest',
    unlockRequirement: 'default',
  },
  {
    id: 'mia',
    name: 'Mia',
    description: 'A creative artist who paints with words',
    icon: '\uD83D\uDC69\u200D\uD83C\uDFA8',
    skinTone: '#FFDBAC',
    defaultOutfit: 'artist-smock',
    unlockRequirement: 'default',
  },
  {
    id: 'omar',
    name: 'Omar',
    description: 'A friendly scientist who loves experiments',
    icon: '\uD83D\uDC68\u200D\uD83D\uDD2C',
    skinTone: '#C68642',
    defaultOutfit: 'lab-coat',
    unlockRequirement: 'default',
  },
  {
    id: 'sakura',
    name: 'Sakura',
    description: 'A determined athlete who never gives up',
    icon: '\uD83E\uDDD1\u200D\uD83C\uDFBE',
    skinTone: '#F1C27D',
    defaultOutfit: 'sports-jersey',
    unlockRequirement: 'default',
  },
  {
    id: 'aiden',
    name: 'Aiden',
    description: 'A quiet thinker who loves solving puzzles',
    icon: '\uD83E\uDDD1\u200D\uD83D\uDCBB',
    skinTone: '#E0AC69',
    defaultOutfit: 'hoodie',
    unlockRequirement: 'default',
  },
  {
    id: 'zara',
    name: 'Zara',
    description: 'A musical soul who hears rhythm in everything',
    icon: '\uD83D\uDC69\u200D\uD83C\uDFA4',
    skinTone: '#6F4E37',
    defaultOutfit: 'music-tee',
    unlockRequirement: 'default',
  },
  {
    id: 'felix',
    name: 'Felix',
    description: 'A nature lover who talks to animals',
    icon: '\uD83E\uDDD1\u200D\uD83C\uDF3E',
    skinTone: '#FFDBB4',
    defaultOutfit: 'ranger-outfit',
    unlockRequirement: 'default',
  },
  {
    id: 'robot-buddy',
    name: 'Robo',
    description: 'A friendly robot learning to read alongside you',
    icon: '\uD83E\uDD16',
    skinTone: '#C0C0C0',
    defaultOutfit: 'default-chassis',
    unlockRequirement: { type: 'reading_level', target: 5 },
  },
  {
    id: 'dragon-friend',
    name: 'Spark',
    description: 'A baby dragon who breathes letters instead of fire',
    icon: '\uD83D\uDC09',
    skinTone: '#7CFC00',
    defaultOutfit: 'dragon-scales',
    unlockRequirement: { type: 'reading_level', target: 10 },
  },
];

// --- UNLOCKABLE ACCESSORIES ---

export const avatarAccessories: AvatarAccessory[] = [
  // HATS
  {
    id: 'hat-baseball',
    name: 'Baseball Cap',
    description: 'A classic baseball cap',
    icon: '\uD83E\uDDE2',
    slot: 'hat',
    unlockRequirement: { type: 'words_read', target: 50 },
  },
  {
    id: 'hat-wizard',
    name: 'Wizard Hat',
    description: 'A magical wizard hat for word wizards',
    icon: '\uD83E\uDDD9',
    slot: 'hat',
    unlockRequirement: { type: 'words_read', target: 500 },
  },
  {
    id: 'hat-crown',
    name: 'Royal Crown',
    description: 'A crown fit for a reading royalty',
    icon: '\uD83D\uDC51',
    slot: 'hat',
    unlockRequirement: { type: 'reading_level', target: 15 },
  },
  {
    id: 'hat-astronaut',
    name: 'Space Helmet',
    description: 'An astronaut helmet for space explorers',
    icon: '\uD83D\uDC68\u200D\uD83D\uDE80',
    slot: 'hat',
    unlockRequirement: { type: 'stories_completed', target: 25 },
  },
  {
    id: 'hat-pirate',
    name: 'Pirate Hat',
    description: 'Arr! A pirate hat for word treasure hunters',
    icon: '\uD83C\uDFF4\u200D\u2620\uFE0F',
    slot: 'hat',
    unlockRequirement: { type: 'vocabulary_mastered', target: 50 },
  },
  {
    id: 'hat-detective',
    name: 'Detective Hat',
    description: 'A detective hat for word sleuths',
    icon: '\uD83D\uDD75\uFE0F',
    slot: 'hat',
    unlockRequirement: { type: 'comprehension_correct', target: 30 },
  },
  {
    id: 'hat-party',
    name: 'Party Hat',
    description: 'A fun party hat to celebrate achievements',
    icon: '\uD83E\uDD73',
    slot: 'hat',
    unlockRequirement: { type: 'achievements_earned', target: 10 },
  },
  {
    id: 'hat-chef',
    name: 'Chef Hat',
    description: 'A chef hat for cooking up great sentences',
    icon: '\uD83D\uDC68\u200D\uD83C\uDF73',
    slot: 'hat',
    unlockRequirement: { type: 'sentences_completed', target: 50 },
  },

  // GLASSES
  {
    id: 'glasses-reading',
    name: 'Reading Glasses',
    description: 'Smart-looking reading glasses',
    icon: '\uD83D\uDC53',
    slot: 'glasses',
    unlockRequirement: { type: 'words_read', target: 100 },
  },
  {
    id: 'glasses-sunglasses',
    name: 'Cool Sunglasses',
    description: 'Super cool sunglasses',
    icon: '\uD83D\uDE0E',
    slot: 'glasses',
    unlockRequirement: { type: 'daily_streak', target: 7 },
  },
  {
    id: 'glasses-star',
    name: 'Star Glasses',
    description: 'Star-shaped glasses for superstars',
    icon: '\u2B50',
    slot: 'glasses',
    unlockRequirement: { type: 'perfect_rounds', target: 10 },
  },
  {
    id: 'glasses-heart',
    name: 'Heart Glasses',
    description: 'Heart-shaped glasses for book lovers',
    icon: '\u2764\uFE0F',
    slot: 'glasses',
    unlockRequirement: { type: 'stories_completed', target: 15 },
  },
  {
    id: 'glasses-monocle',
    name: 'Monocle',
    description: 'A distinguished monocle for scholarly readers',
    icon: '\uD83E\uDDD0',
    slot: 'glasses',
    unlockRequirement: { type: 'vocabulary_mastered', target: 100 },
  },

  // PETS
  {
    id: 'pet-cat',
    name: 'Reading Cat',
    description: 'A cuddly cat who purrs when you read',
    icon: '\uD83D\uDC31',
    slot: 'pet',
    unlockRequirement: { type: 'daily_streak', target: 3 },
  },
  {
    id: 'pet-dog',
    name: 'Book Dog',
    description: 'A loyal dog who fetches words for you',
    icon: '\uD83D\uDC36',
    slot: 'pet',
    unlockRequirement: { type: 'words_read', target: 200 },
  },
  {
    id: 'pet-owl',
    name: 'Wise Owl',
    description: 'A wise owl who helps with tricky words',
    icon: '\uD83E\uDD89',
    slot: 'pet',
    unlockRequirement: { type: 'reading_level', target: 8 },
  },
  {
    id: 'pet-bunny',
    name: 'Speedy Bunny',
    description: 'A fast bunny who cheers you on',
    icon: '\uD83D\uDC30',
    slot: 'pet',
    unlockRequirement: { type: 'words_per_minute', target: 100 },
  },
  {
    id: 'pet-parrot',
    name: 'Talking Parrot',
    description: 'A parrot who repeats words with you',
    icon: '\uD83E\uDD9C',
    slot: 'pet',
    unlockRequirement: { type: 'phonics_pattern_mastered', target: 10 },
  },
  {
    id: 'pet-dragon',
    name: 'Mini Dragon',
    description: 'A tiny dragon companion',
    icon: '\uD83D\uDC32',
    slot: 'pet',
    unlockRequirement: { type: 'reading_level', target: 15 },
  },
  {
    id: 'pet-unicorn',
    name: 'Magic Unicorn',
    description: 'A magical unicorn that sparkles as you read',
    icon: '\uD83E\uDD84',
    slot: 'pet',
    unlockRequirement: { type: 'stories_completed', target: 50 },
  },
  {
    id: 'pet-penguin',
    name: 'Penguin Pal',
    description: 'A penguin who waddles along beside you',
    icon: '\uD83D\uDC27',
    slot: 'pet',
    unlockRequirement: { type: 'daily_streak', target: 14 },
  },

  // BADGES
  {
    id: 'badge-star',
    name: 'Gold Star',
    description: 'A shiny gold star badge',
    icon: '\u2B50',
    slot: 'badge',
    unlockRequirement: { type: 'perfect_rounds', target: 5 },
  },
  {
    id: 'badge-lightning',
    name: 'Lightning Badge',
    description: 'A lightning bolt for speed readers',
    icon: '\u26A1',
    slot: 'badge',
    unlockRequirement: { type: 'words_per_minute', target: 150 },
  },
  {
    id: 'badge-heart',
    name: 'Heart Badge',
    description: 'A heart badge for loving readers',
    icon: '\u2764\uFE0F',
    slot: 'badge',
    unlockRequirement: { type: 'daily_streak', target: 30 },
  },
  {
    id: 'badge-diamond',
    name: 'Diamond Badge',
    description: 'A rare diamond badge for elite readers',
    icon: '\uD83D\uDC8E',
    slot: 'badge',
    unlockRequirement: { type: 'achievements_earned', target: 25 },
  },

  // BACKGROUNDS
  {
    id: 'bg-forest',
    name: 'Enchanted Forest',
    description: 'A magical forest background',
    icon: '\uD83C\uDF33',
    slot: 'background',
    unlockRequirement: { type: 'stories_completed', target: 5 },
  },
  {
    id: 'bg-space',
    name: 'Outer Space',
    description: 'A starry space background',
    icon: '\uD83C\uDF0C',
    slot: 'background',
    unlockRequirement: { type: 'reading_level', target: 7 },
  },
  {
    id: 'bg-ocean',
    name: 'Deep Ocean',
    description: 'An underwater ocean scene',
    icon: '\uD83C\uDF0A',
    slot: 'background',
    unlockRequirement: { type: 'words_read', target: 1000 },
  },
  {
    id: 'bg-castle',
    name: 'Royal Castle',
    description: 'A majestic castle scene',
    icon: '\uD83C\uDFF0',
    slot: 'background',
    unlockRequirement: { type: 'reading_level', target: 12 },
  },
  {
    id: 'bg-volcano',
    name: 'Volcano Island',
    description: 'An exciting volcanic island',
    icon: '\uD83C\uDF0B',
    slot: 'background',
    unlockRequirement: { type: 'daily_streak', target: 60 },
  },
  {
    id: 'bg-rainbow',
    name: 'Rainbow Land',
    description: 'A colorful rainbow background',
    icon: '\uD83C\uDF08',
    slot: 'background',
    unlockRequirement: { type: 'achievements_earned', target: 15 },
  },

  // EFFECTS
  {
    id: 'effect-sparkle',
    name: 'Sparkle Trail',
    description: 'Leaves sparkles wherever you go',
    icon: '\u2728',
    slot: 'effect',
    unlockRequirement: { type: 'perfect_rounds', target: 20 },
  },
  {
    id: 'effect-confetti',
    name: 'Confetti Burst',
    description: 'Confetti appears when you get answers right',
    icon: '\uD83C\uDF89',
    slot: 'effect',
    unlockRequirement: { type: 'words_read', target: 2000 },
  },
  {
    id: 'effect-rainbow',
    name: 'Rainbow Glow',
    description: 'A rainbow aura around your character',
    icon: '\uD83C\uDF08',
    slot: 'effect',
    unlockRequirement: { type: 'reading_level', target: 18 },
  },
  {
    id: 'effect-stars',
    name: 'Star Shower',
    description: 'Stars rain down when you complete activities',
    icon: '\uD83C\uDF1F',
    slot: 'effect',
    unlockRequirement: { type: 'stories_completed', target: 75 },
  },
];

// --- COLOR THEMES ---

export const colorThemes: ColorTheme[] = [
  {
    id: 'theme-sky',
    name: 'Sky Blue',
    primary: '#4FC3F7',
    secondary: '#81D4FA',
    accent: '#FFD54F',
    background: '#E3F2FD',
    unlockRequirement: 'default',
  },
  {
    id: 'theme-forest',
    name: 'Forest Green',
    primary: '#66BB6A',
    secondary: '#A5D6A7',
    accent: '#FFF176',
    background: '#E8F5E9',
    unlockRequirement: 'default',
  },
  {
    id: 'theme-sunset',
    name: 'Sunset Orange',
    primary: '#FF7043',
    secondary: '#FFAB91',
    accent: '#FFE082',
    background: '#FBE9E7',
    unlockRequirement: { type: 'daily_streak', target: 5 },
  },
  {
    id: 'theme-lavender',
    name: 'Lavender Dream',
    primary: '#AB47BC',
    secondary: '#CE93D8',
    accent: '#F48FB1',
    background: '#F3E5F5',
    unlockRequirement: { type: 'reading_level', target: 3 },
  },
  {
    id: 'theme-ocean',
    name: 'Deep Ocean',
    primary: '#0288D1',
    secondary: '#4FC3F7',
    accent: '#00E5FF',
    background: '#E0F7FA',
    unlockRequirement: { type: 'words_read', target: 300 },
  },
  {
    id: 'theme-candy',
    name: 'Candy Pop',
    primary: '#EC407A',
    secondary: '#F48FB1',
    accent: '#7C4DFF',
    background: '#FCE4EC',
    unlockRequirement: { type: 'stories_completed', target: 10 },
  },
  {
    id: 'theme-jungle',
    name: 'Jungle Vibe',
    primary: '#2E7D32',
    secondary: '#81C784',
    accent: '#FFCA28',
    background: '#E8F5E9',
    unlockRequirement: { type: 'reading_level', target: 8 },
  },
  {
    id: 'theme-galaxy',
    name: 'Galaxy',
    primary: '#311B92',
    secondary: '#7C4DFF',
    accent: '#E040FB',
    background: '#EDE7F6',
    unlockRequirement: { type: 'reading_level', target: 12 },
  },
  {
    id: 'theme-fire',
    name: 'Dragon Fire',
    primary: '#D32F2F',
    secondary: '#FF5722',
    accent: '#FFD600',
    background: '#FFEBEE',
    unlockRequirement: { type: 'daily_streak', target: 30 },
  },
  {
    id: 'theme-gold',
    name: 'Golden Reader',
    primary: '#F9A825',
    secondary: '#FFD54F',
    accent: '#FF6F00',
    background: '#FFFDE7',
    unlockRequirement: { type: 'reading_level', target: 20 },
  },
];

export function getUnlockedCharacters(stats: { readingLevel: number }): AvatarCharacter[] {
  return avatarCharacters.filter(c => {
    if (c.unlockRequirement === 'default') return true;
    if (c.unlockRequirement.type === 'reading_level') {
      return stats.readingLevel >= c.unlockRequirement.target;
    }
    return false;
  });
}

export function getAccessoriesBySlot(slot: AvatarAccessory['slot']): AvatarAccessory[] {
  return avatarAccessories.filter(a => a.slot === slot);
}
