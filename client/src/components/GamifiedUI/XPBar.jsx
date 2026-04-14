import React from 'react';
import { useApp } from '../../context/AppContext';
import './XPBar.css';

const XPBar = () => {
  const { stats } = useApp();
  
  const currentLevelXP = (stats.level - 1) * 200;
  const nextLevelXP = stats.level * 200;
  const xpForCurrentLevel = stats.xp - currentLevelXP;
  const percentage = (xpForCurrentLevel / 200) * 100;
  
  return (
    <div className="xp-bar-container">
      <div className="xp-header">
        <span className="xp-label pixel-text">XP: {stats.xp}/{nextLevelXP}</span>
        <span className="level-label pixel-text">Level {stats.level}</span>
      </div>
      <div className="xp-bar">
        <div className="xp-fill" style={{ width: `${percentage}%` }}>
          <div className="xp-glint"></div>
        </div>
      </div>
      <div className="xp-next-reward">
        Next level: {nextLevelXP - stats.xp} XP needed
      </div>
    </div>
  );
};

export default XPBar;