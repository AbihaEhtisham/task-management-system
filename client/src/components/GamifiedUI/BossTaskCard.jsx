import React from 'react';
import { useApp } from '../../context/AppContext';
import './BossTaskCard.css';

const BossTaskCard = ({ task, onComplete }) => {
  const { updateTask } = useApp();
  
  const handleDefeatBoss = () => {
    updateTask(task._id, { completed: true });
    if (onComplete) onComplete();
  };
  
  return (
    <div className="boss-task-card">
      <div className="boss-header">
        <div className="boss-icon">👾 BOSS BATTLE 👾</div>
        <div className="boss-health">
          <div className="health-bar">
            <div className="health-fill" style={{ width: '100%' }}></div>
          </div>
          <span>HP: 100%</span>
        </div>
      </div>
      
      <div className="boss-content">
        <div className="boss-title pixel-text">{task.title}</div>
        <div className="boss-description">{task.description}</div>
        <div className="boss-rewards">
          <span>⭐ 3x XP: {task.xpReward * 3}</span>
          <span>🪙 3x Coins: {task.coinReward * 3}</span>
          <span>🏆 Bonus: +50 coins</span>
        </div>
      </div>
      
      <div className="boss-actions">
        <button className="defeat-btn pixel-btn" onClick={handleDefeatBoss}>
          ⚔️ DEFEAT BOSS ⚔️
        </button>
      </div>
      
      <div className="boss-animation">
        <div className="fire-effect">🔥🔥🔥</div>
      </div>
    </div>
  );
};

export default BossTaskCard;