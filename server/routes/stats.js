const express = require('express');
const router = express.Router();
const UserStats = require('../models/UserStats');

// Get user stats
router.get('/', async (req, res) => {
  try {
    let stats = await UserStats.findOne({ userId: 'default-user' });
    if (!stats) {
      stats = await UserStats.create({ userId: 'default-user' });
    }
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user stats
router.put('/', async (req, res) => {
  try {
    const stats = await UserStats.findOneAndUpdate(
      { userId: 'default-user' },
      req.body,
      { new: true, upsert: true }
    );
    res.json(stats);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Add XP and handle level up
router.post('/add-xp', async (req, res) => {
  try {
    const { xpAmount, coinAmount } = req.body;
    let stats = await UserStats.findOne({ userId: 'default-user' });
    if (!stats) stats = await UserStats.create({ userId: 'default-user' });
    
    stats.xp += xpAmount;
    stats.coins += coinAmount;
    stats.stats.totalXPEarned += xpAmount;
    stats.stats.totalCoinsEarned += coinAmount;
    
    // Level up logic (200 XP per level)
    const newLevel = Math.floor(stats.xp / 200) + 1;
    let leveledUp = false;
    if (newLevel > stats.level) {
      leveledUp = true;
      stats.level = newLevel;
    }
    
    await stats.save();
    res.json({ stats, leveledUp });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;