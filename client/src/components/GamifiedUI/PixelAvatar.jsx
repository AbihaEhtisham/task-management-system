import React from 'react';
import { useApp } from '../../context/AppContext';
import './PixelAvatar.css';

const PixelAvatar = () => {
  const { stats } = useApp();
  
  const getAvatarByLevel = () => {
    const level = stats.level;
    if (level === 1) return { emoji: '🐣', name: 'Egg', color: '#fbbf24' };
    if (level === 2) return { emoji: '🐥', name: 'Chick', color: '#fcd34d' };
    if (level === 3) return { emoji: '🐱', name: 'Cat', color: '#f97316' };
    if (level === 4) return { emoji: '🐶', name: 'Dog', color: '#ef4444' };
    if (level === 5) return { emoji: '🦊', name: 'Fox', color: '#f59e0b' };
    if (level === 6) return { emoji: '🐉', name: 'Dragon', color: '#06b6d4' };
    if (level === 7) return { emoji: '🧙', name: 'Wizard', color: '#8b5cf6' };
    if (level === 8) return { emoji: '⚔️', name: 'Knight', color: '#a855f7' };
    if (level === 9) return { emoji: '👑', name: 'King', color: '#fbbf24' };
    return { emoji: '🌟', name: 'Task Master', color: '#f97316' };
  };
  
  const avatar = getAvatarByLevel();
  
  return (
    <div className="pixel-avatar">
      <div className="avatar-pixel" style={{ boxShadow: `0 0 0 4px ${avatar.color}, 0 0 0 8px #fbbf24` }}>
        <div className="avatar-emoji">{avatar.emoji}</div>
        <div className="avatar-level">Lv.{stats.level}</div>
      </div>
      <div className="avatar-name pixel-text">{avatar.name}</div>
    </div>
  );
};

export default PixelAvatar;