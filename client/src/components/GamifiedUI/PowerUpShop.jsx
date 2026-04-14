import React from 'react';
import { useApp } from '../../context/AppContext';
import './PowerUpShop.css';

const PowerUpShop = ({ isOpen, onClose }) => {
  const { stats, buyPowerUp } = useApp();
  
  const powerUps = [
    { name: '2x XP', cost: 200, description: 'Double XP for next task', icon: '⚡', emoji: '✨' },
    { name: 'Freeze Streak', cost: 150, description: 'Keep streak alive for 24h', icon: '❄️', emoji: '🧊' },
    { name: 'Time Warp', cost: 300, description: 'Extend deadline by 24h', icon: '⏰', emoji: '🌀' },
    { name: 'Instant Complete', cost: 500, description: 'Complete any task instantly', icon: '🎯', emoji: '⚡' }
  ];
  
  if (!isOpen) return null;
  
  return (
    <div className="shop-overlay" onClick={onClose}>
      <div className="shop-modal" onClick={e => e.stopPropagation()}>
        <div className="shop-header">
          <h2 className="pixel-text">🛒 POWER-UP SHOP</h2>
          <div className="your-coins">
            🪙 {stats.coins} coins
          </div>
          <button className="close-shop" onClick={onClose}>✕</button>
        </div>
        
        <div className="powerups-grid">
          {powerUps.map(powerup => (
            <div key={powerup.name} className="powerup-card">
              <div className="powerup-icon">{powerup.emoji}</div>
              <div className="powerup-info">
                <div className="powerup-name pixel-text">{powerup.name}</div>
                <div className="powerup-desc">{powerup.description}</div>
                <div className="powerup-cost">🪙 {powerup.cost}</div>
              </div>
              <div className="powerup-stock">
                Owned: {stats.powerUps[powerup.name] || 0}
              </div>
              <button 
                className={`buy-btn pixel-btn ${stats.coins < powerup.cost ? 'disabled' : ''}`}
                onClick={() => buyPowerUp(powerup.name, powerup.cost)}
                disabled={stats.coins < powerup.cost}
              >
                BUY
              </button>
            </div>
          ))}
        </div>
        
        <div className="shop-footer">
          <div className="tip pixel-text">💡 TIP: Use power-ups from your inventory!</div>
        </div>
      </div>
    </div>
  );
};

export default PowerUpShop;