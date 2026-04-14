import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import axios from 'axios';

export const useStreak = () => {
  const { stats, refreshData } = useApp();
  const [streakMessage, setStreakMessage] = useState('');
  
  const checkStreak = async () => {
    const lastTaskDate = localStorage.getItem('lastTaskDate');
    const today = new Date().toDateString();
    
    if (lastTaskDate === today) {
      // Already updated today
      return;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (lastTaskDate === yesterday.toDateString()) {
      // Streak continues
      const newStreak = (stats.streak || 0) + 1;
      await updateStreak(newStreak);
      
      if (newStreak % 7 === 0) {
        setStreakMessage(`🎉 ${newStreak} DAY STREAK! +50 BONUS COINS! 🎉`);
        await addBonusCoins(50);
        setTimeout(() => setStreakMessage(''), 5000);
      }
    } else if (lastTaskDate !== today) {
      // Streak broken
      await updateStreak(0);
      setStreakMessage('💔 Streak broken! Start a new one today! 💔');
      setTimeout(() => setStreakMessage(''), 5000);
    }
    
    localStorage.setItem('lastTaskDate', today);
  };
  
  const updateStreak = async (newStreak) => {
    try {
      await axios.put('/api/stats', { streak: newStreak });
      await refreshData();
    } catch (error) {
      console.error('Error updating streak:', error);
    }
  };
  
  const addBonusCoins = async (coins) => {
    try {
      const newCoins = (stats.coins || 0) + coins;
      await axios.put('/api/stats', { coins: newCoins });
      await refreshData();
    } catch (error) {
      console.error('Error adding bonus coins:', error);
    }
  };
  
  useEffect(() => {
    if (stats.stats?.tasksCompleted > 0) {
      checkStreak();
    }
  }, [stats.stats?.tasksCompleted]);
  
  return {
    streak: stats.streak || 0,
    streakMessage,
    bestStreak: stats.stats?.bestStreak || 0
  };
};