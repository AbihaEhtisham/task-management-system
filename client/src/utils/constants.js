export const LEVELS = {
  1: { name: 'Egg', emoji: '🐣', xpNeeded: 0 },
  2: { name: 'Chick', emoji: '🐥', xpNeeded: 200 },
  3: { name: 'Cat', emoji: '🐱', xpNeeded: 400 },
  4: { name: 'Dog', emoji: '🐶', xpNeeded: 600 },
  5: { name: 'Fox', emoji: '🦊', xpNeeded: 800 },
  6: { name: 'Dragon', emoji: '🐉', xpNeeded: 1000 },
  7: { name: 'Wizard', emoji: '🧙', xpNeeded: 1200 },
  8: { name: 'Knight', emoji: '⚔️', xpNeeded: 1400 },
  9: { name: 'King', emoji: '👑', xpNeeded: 1600 },
  10: { name: 'Task Master', emoji: '🌟', xpNeeded: 1800 }
};

export const PRIORITY_REWARDS = {
  Low: { xp: 10, coins: 10 },
  Medium: { xp: 20, coins: 20 },
  High: { xp: 50, coins: 50 }
};

export const POWERUPS = {
  DOUBLE_XP: { name: '2x XP', cost: 200, duration: 1 },
  FREEZE_STREAK: { name: 'Freeze Streak', cost: 150, duration: 86400000 },
  TIME_WARP: { name: 'Time Warp', cost: 300, duration: 86400000 },
  INSTANT_COMPLETE: { name: 'Instant Complete', cost: 500, duration: 1 }
};

export const XP_PER_LEVEL = 200;
export const MAX_LEVEL = 10;
export const COMBO_TIMEOUT = 600000; // 10 minutes
export const STREAK_BONUS_INTERVAL = 7; // days