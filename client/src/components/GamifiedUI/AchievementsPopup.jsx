import React from 'react';
import { useApp } from '../../context/AppContext';
import './AchievementsPopup.css';

const AchievementsPopup = ({ isOpen, onClose }) => {
  const { stats } = useApp();
  
  const allAchievements = [
    { id: 'quick-starter', name: 'Quick Starter', description: 'Complete 5 tasks', reward: 100, icon: '🚀' },
    { id: 'no-procrastination', name: 'No Procrastination', description: '3-day streak', reward: 150, icon: '⚡' },
    { id: 'week-warrior', name: 'Week Warrior', description: '7-day streak', reward: 300, icon: '🏆' },
    { id: 'boss-slayer', name: 'Boss Slayer', description: 'Complete 3 boss tasks', reward: 500, icon: '👾' },
    { id: 'combo-master', name: 'Combo Master', description: '5 tasks in 10 minutes', reward: 200, icon: '🔥' },
    { id: 'early-bird', name: 'Early Bird', description: 'Complete task before 9 AM', reward: 100, icon: '🌅' }
  ];
  
  const isUnlocked = (achievementId) => {
    return stats.achievements.some(a => a.id === achievementId);
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="achievements-overlay" onClick={onClose}>
      <div className="achievements-modal" onClick={e => e.stopPropagation()}>
        <div className="achievements-header">
          <h2 className="pixel-text">🏆 ACHIEVEMENTS</h2>
          <button className="close-achievements" onClick={onClose}>✕</button>
        </div>
        
        <div className="achievements-grid">
          {allAchievements.map(achievement => (
            <div key={achievement.id} className={`achievement-card ${isUnlocked(achievement.id) ? 'unlocked' : 'locked'}`}>
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-info">
                <div className="achievement-name">{achievement.name}</div>
                <div className="achievement-desc">{achievement.description}</div>
                <div className="achievement-reward">+{achievement.reward} coins</div>
              </div>
              {isUnlocked(achievement.id) && (
                <div className="achievement-badge">✓</div>
              )}
            </div>
          ))}
        </div>
        
        <div className="achievements-stats">
          <div className="stat">
            Unlocked: {stats.achievements.length}/{allAchievements.length}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(stats.achievements.length / allAchievements.length) * 100}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsPopup;