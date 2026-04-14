import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import axios from 'axios';

export const useGamification = () => {
  const { stats, buyPowerUp, usePowerUp } = useApp();
  const [comboTimer, setComboTimer] = useState(null);
  const [showLevelUp, setShowLevelUp] = useState(false);
  
  const checkLevelUp = useCallback((newXP, oldLevel) => {
    const newLevel = Math.floor(newXP / 200) + 1;
    if (newLevel > oldLevel) {
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
      return true;
    }
    return false;
  }, []);
  
  const calculateCombo = useCallback(async () => {
    const lastTaskTime = localStorage.getItem('lastTaskTime');
    const now = Date.now();
    
    if (lastTaskTime && (now - parseInt(lastTaskTime)) < 600000) {
      const comboCount = parseInt(localStorage.getItem('comboCount') || '0') + 1;
      localStorage.setItem('comboCount', comboCount);
      
      if (comboCount >= 3) {
        localStorage.setItem('comboActive', 'true');
        setTimeout(() => {
          localStorage.setItem('comboActive', 'false');
          localStorage.setItem('comboCount', '0');
        }, 600000);
        return true;
      }
    } else {
      localStorage.setItem('comboCount', '1');
    }
    
    localStorage.setItem('lastTaskTime', now.toString());
    return false;
  }, []);
  
  const addXP = useCallback(async (amount) => {
    try {
      const response = await axios.post('/api/stats/add-xp', { xpAmount: amount });
      const leveledUp = checkLevelUp(response.data.stats.xp, stats.level);
      return { ...response.data, leveledUp };
    } catch (error) {
      console.error('Error adding XP:', error);
      throw error;
    }
  }, [stats.level, checkLevelUp]);
  
  return {
    stats,
    comboActive: localStorage.getItem('comboActive') === 'true',
    comboCount: parseInt(localStorage.getItem('comboCount') || '0'),
    showLevelUp,
    calculateCombo,
    addXP,
    buyPowerUp,
    usePowerUp
  };
};