export const ACHIEVEMENTS = {
  QUICK_STARTER: {
    id: 'quick-starter',
    name: 'Quick Starter',
    description: 'Complete 5 tasks',
    requirement: 5,
    reward: 100,
    icon: '🚀'
  },
  NO_PROCRASTINATION: {
    id: 'no-procrastination',
    name: 'No Procrastination',
    description: 'Maintain a 3-day streak',
    requirement: 3,
    reward: 150,
    icon: '⚡'
  },
  WEEK_WARRIOR: {
    id: 'week-warrior',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    requirement: 7,
    reward: 300,
    icon: '🏆'
  },
  BOSS_SLAYER: {
    id: 'boss-slayer',
    name: 'Boss Slayer',
    description: 'Complete 3 boss tasks',
    requirement: 3,
    reward: 500,
    icon: '👾'
  },
  COMBO_MASTER: {
    id: 'combo-master',
    name: 'Combo Master',
    description: 'Complete 5 tasks within 10 minutes',
    requirement: 5,
    reward: 200,
    icon: '🔥'
  },
  EARLY_BIRD: {
    id: 'early-bird',
    name: 'Early Bird',
    description: 'Complete a task before 9 AM',
    requirement: 1,
    reward: 100,
    icon: '🌅'
  }
};

export const checkAchievement = (achievementId, userStats) => {
  const achievement = ACHIEVEMENTS[achievementId.toUpperCase()];
  if (!achievement) return false;
  
  switch(achievementId) {
    case 'quick-starter':
      return userStats.stats?.tasksCompleted >= achievement.requirement;
    case 'no-procrastination':
      return userStats.streak >= achievement.requirement;
    case 'week-warrior':
      return userStats.streak >= achievement.requirement;
    case 'boss-slayer':
      return userStats.stats?.bossTasksSlain >= achievement.requirement;
    case 'combo-master':
      return userStats.comboCount >= achievement.requirement;
    case 'early-bird':
      const hour = new Date().getHours();
      return hour < 9;
    default:
      return false;
  }
};