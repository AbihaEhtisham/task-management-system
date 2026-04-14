const mongoose = require('mongoose');

const userStatsSchema = new mongoose.Schema({
  userId: {
    type: String,
    default: 'default-user',
    unique: true
  },
  xp: {
    type: Number,
    default: 0
  },
  level: {
    type: Number,
    default: 1
  },
  coins: {
    type: Number,
    default: 0
  },
  streak: {
    type: Number,
    default: 0
  },
  lastTaskDate: {
    type: Date
  },
  achievements: [{
    id: String,
    name: String,
    unlockedAt: Date
  }],
  powerUps: {
    type: Map,
    of: Number,
    default: {
      '2x XP': 0,
      'Freeze Streak': 0,
      'Time Warp': 0,
      'Instant Complete': 0
    }
  },
  comboCount: {
    type: Number,
    default: 0
  },
  lastComboTime: {
    type: Date
  },
  dailyChallenges: {
    type: Map,
    of: Boolean,
    default: {}
  },
  stats: {
    tasksCompleted: { type: Number, default: 0 },
    bossTasksSlain: { type: Number, default: 0 },
    bestStreak: { type: Number, default: 0 },
    totalCoinsEarned: { type: Number, default: 0 },
    totalXPEarned: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('UserStats', userStatsSchema);