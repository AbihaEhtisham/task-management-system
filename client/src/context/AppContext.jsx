import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    xp: 0,
    level: 1,
    coins: 0,
    streak: 0,
    achievements: [],
    powerUps: { '2x XP': 0, 'Freeze Streak': 0, 'Time Warp': 0, 'Instant Complete': 0 },
    comboCount: 0,
    stats: { tasksCompleted: 0, bossTasksSlain: 0, bestStreak: 0 }
  });
  const [loading, setLoading] = useState(true);
  const [comboActive, setComboActive] = useState(false);
  const [comboTimer, setComboTimer] = useState(null);

  // Fetch tasks and stats
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tasksRes, statsRes] = await Promise.all([
        axios.get('/api/tasks'),
        axios.get('/api/stats')
      ]);
      setTasks(tasksRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  // Add new task
  const addTask = async (taskData) => {
    try {
      const response = await axios.post('/api/tasks', taskData);
      setTasks([response.data, ...tasks]);
      toast.success('Task added! 🎯');
      return response.data;
    } catch (error) {
      toast.error('Failed to add task');
      throw error;
    }
  };

  // Update task
  const updateTask = async (id, updates) => {
    try {
      const response = await axios.put(`/api/tasks/${id}`, updates);
      setTasks(tasks.map(task => task._id === id ? response.data : task));
      
      // If task is being completed, handle rewards
      if (updates.completed === true) {
        const task = tasks.find(t => t._id === id);
        if (task && !task.completed) {
          await handleTaskCompletion(task);
        }
      }
      
      return response.data;
    } catch (error) {
      toast.error('Failed to update task');
      throw error;
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
      toast.success('Task deleted');
    } catch (error) {
      toast.error('Failed to delete task');
      throw error;
    }
  };

  // Handle task completion rewards
  const handleTaskCompletion = async (task) => {
    let xpGained = task.xpReward;
    let coinsGained = task.coinReward;
    
    // Apply combo multiplier if active
    if (comboActive) {
      xpGained *= 2;
      coinsGained *= 2;
      toast.success('🔥 COMBO BONUS! 2x XP & Coins!');
      setComboActive(false);
      if (comboTimer) clearTimeout(comboTimer);
    }
    
    // Apply power-up if available
    if (stats.powerUps['2x XP'] > 0) {
      xpGained *= 2;
      await usePowerUp('2x XP');
      toast.success('⚡ 2x XP Power-up activated!');
    }
    
    // Update stats
    try {
      const response = await axios.post('/api/stats/add-xp', {
        xpAmount: xpGained,
        coinAmount: coinsGained
      });
      
      setStats(response.data.stats);
      
      if (response.data.leveledUp) {
        toast.success(`🎉 LEVEL UP! You are now Level ${response.data.stats.level}!`);
      }
      
      // Update combo system
      updateComboSystem();
      
      // Check achievements
      await checkAchievements(response.data.stats);
      
    } catch (error) {
      console.error('Error updating stats:', error);
    }
  };

  // Combo system logic
  const updateComboSystem = () => {
    const now = new Date();
    
    if (stats.lastComboTime && (now - new Date(stats.lastComboTime)) < 600000) { // 10 minutes
      const newComboCount = stats.comboCount + 1;
      setStats(prev => ({ ...prev, comboCount: newComboCount }));
      
      if (newComboCount >= 3 && !comboActive) {
        setComboActive(true);
        toast.success('🔥 COMBO ACTIVATED! Next task gives 2x rewards!');
        
        // Auto-reset combo after 10 minutes if not used
        const timer = setTimeout(() => {
          setComboActive(false);
          setStats(prev => ({ ...prev, comboCount: 0 }));
        }, 600000);
        setComboTimer(timer);
      }
    } else {
      setStats(prev => ({ ...prev, comboCount: 1 }));
    }
    
    setStats(prev => ({ ...prev, lastComboTime: now }));
  };

  // Check and unlock achievements
  const checkAchievements = async (currentStats) => {
    const newAchievements = [];
    
    // Quick Starter
    if (currentStats.stats.tasksCompleted >= 5 && !hasAchievement('quick-starter')) {
      newAchievements.push({ id: 'quick-starter', name: 'Quick Starter', reward: 100 });
    }
    
    // No Procrastination
    if (currentStats.streak >= 3 && !hasAchievement('no-procrastination')) {
      newAchievements.push({ id: 'no-procrastination', name: 'No Procrastination', reward: 150 });
    }
    
    // Week Warrior
    if (currentStats.streak >= 7 && !hasAchievement('week-warrior')) {
      newAchievements.push({ id: 'week-warrior', name: 'Week Warrior', reward: 300 });
    }
    
    // Boss Slayer
    if (currentStats.stats.bossTasksSlain >= 3 && !hasAchievement('boss-slayer')) {
      newAchievements.push({ id: 'boss-slayer', name: 'Boss Slayer', reward: 500 });
    }
    
    // Combo Master
    if (currentStats.comboCount >= 5 && !hasAchievement('combo-master')) {
      newAchievements.push({ id: 'combo-master', name: 'Combo Master', reward: 200 });
    }
    
    for (const achievement of newAchievements) {
      await unlockAchievement(achievement);
    }
  };

  const hasAchievement = (id) => {
    return stats.achievements.some(a => a.id === id);
  };

  const unlockAchievement = async (achievement) => {
    const updatedAchievements = [...stats.achievements, {
      id: achievement.id,
      name: achievement.name,
      unlockedAt: new Date()
    }];
    
    // Add reward
    await axios.post('/api/stats/add-xp', {
      xpAmount: achievement.reward,
      coinAmount: achievement.reward
    });
    
    setStats(prev => ({ ...prev, achievements: updatedAchievements }));
    toast.success(`🏆 Achievement Unlocked: ${achievement.name}! +${achievement.reward} coins!`);
  };

  const usePowerUp = async (powerUpName) => {
    const newPowerUps = { ...stats.powerUps };
    newPowerUps[powerUpName]--;
    setStats(prev => ({ ...prev, powerUps: newPowerUps }));
    
    await axios.put('/api/stats', { powerUps: newPowerUps });
  };

  const buyPowerUp = async (powerUpName, cost) => {
    if (stats.coins >= cost) {
      const newPowerUps = { ...stats.powerUps };
      newPowerUps[powerUpName]++;
      setStats(prev => ({ ...prev, coins: prev.coins - cost, powerUps: newPowerUps }));
      
      await axios.put('/api/stats', { coins: stats.coins - cost, powerUps: newPowerUps });
      toast.success(`Purchased ${powerUpName}!`);
      return true;
    } else {
      toast.error('Not enough coins!');
      return false;
    }
  };

  return (
    <AppContext.Provider value={{
      tasks,
      stats,
      loading,
      comboActive,
      addTask,
      updateTask,
      deleteTask,
      buyPowerUp,
      usePowerUp,
      refreshData: fetchData
    }}>
      {children}
    </AppContext.Provider>
  );
};