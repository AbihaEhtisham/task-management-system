import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import PixelAvatar from './PixelAvatar';
import XPBar from './XPBar';
import AlarmClock from './AlarmClock';
import ComboMeter from './ComboMeter';
import DailyChallenges from './DailyChallenges';
import PowerUpShop from './PowerUpShop';
import AchievementsPopup from './AchievementsPopup';
import AddTaskModal from '../Common/AddTaskModal';
import ConfettiEffect from '../Common/ConfettiEffect';
import './GamifiedUI.css';

const GamifiedUI = () => {
  const { tasks, stats, comboActive } = useApp();
  const [showConfetti, setShowConfetti] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);

  useEffect(() => {
    // Check for new achievements and show confetti
    const newAchievement = localStorage.getItem('newAchievement');
    if (newAchievement) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      localStorage.removeItem('newAchievement');
    }
  }, [stats.achievements]);

  const urgentTasks = tasks.filter(t => {
    if (t.completed) return false;
    const hoursLeft = (new Date(t.dueDate) - new Date()) / (1000 * 60 * 60);
    return hoursLeft <= 24 && hoursLeft > 0;
  });

  const activeTasks = tasks.filter(t => !t.completed);
  const completionRate = tasks.length === 0 ? 0 : (tasks.filter(t => t.completed).length / tasks.length) * 100;

  return (
    <div className="gamified-ui">
      {showConfetti && <ConfettiEffect />}
      
      <div className="gamified-container">
        {/* Header with stats */}
        <div className="gamified-header">
          <div className="header-left">
            <PixelAvatar />
            <div className="stats-panel">
              <XPBar />
              <div className="coin-display">
                <span className="coin-icon">🪙</span>
                <span className="coin-amount">{stats.coins}</span>
              </div>
            </div>
          </div>
          
          <div className="header-right">
            <div className="streak-display">
              🔥 {stats.streak} day streak
            </div>
            <button className="shop-btn" onClick={() => setShowShop(true)}>
              🛒 Shop
            </button>
            <button className="achievements-btn" onClick={() => setShowAchievements(true)}>
              🏆
            </button>
          </div>
        </div>

        {/* Combo Meter */}
        {comboActive && <ComboMeter />}

        {/* Alarm Clock for urgent tasks */}
        {urgentTasks.length > 0 && <AlarmClock tasks={urgentTasks} />}

        {/* Daily Challenges */}
        <DailyChallenges />

        {/* Task Management Section */}
        <div className="tasks-container">
          <div className="tasks-header">
            <h2 className="pixel-text">Active Quests</h2>
            <div className="completion-badge">
              {Math.round(completionRate)}% Complete
            </div>
          </div>

          <div className="task-grid">
            {activeTasks.map(task => (
              <GamifiedTaskCard key={task._id} task={task} />
            ))}
            {activeTasks.length === 0 && (
              <div className="empty-quests pixel-text">
                ✨ No active quests! Add a new one above ✨
              </div>
            )}
          </div>

          <button className="add-quest-btn pixel-btn" onClick={() => setIsAddModalOpen(true)}>
            + ADD NEW QUEST
          </button>
        </div>
      </div>

      <AddTaskModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} isGamified />
      <PowerUpShop isOpen={showShop} onClose={() => setShowShop(false)} />
      <AchievementsPopup isOpen={showAchievements} onClose={() => setShowAchievements(false)} />
    </div>
  );
};

// Gamified Task Card Component
const GamifiedTaskCard = ({ task }) => {
  const { updateTask, deleteTask } = useApp();
  const [isShaking, setIsShaking] = useState(false);

  const handleComplete = () => {
    updateTask(task._id, { completed: true });
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const hoursLeft = (new Date(task.dueDate) - new Date()) / (1000 * 60 * 60);
  const isUrgent = hoursLeft <= 24 && hoursLeft > 0;
  const isOverdue = hoursLeft < 0;

  const getPriorityIcon = () => {
    switch(task.priority) {
      case 'High': return '⚡';
      case 'Medium': return '🟡';
      case 'Low': return '🟢';
      default: return '📌';
    }
  };

  return (
    <div className={`task-card ${task.isBoss ? 'boss-task' : ''} ${isUrgent ? 'urgent' : ''} ${isOverdue ? 'overdue' : ''} ${isShaking ? 'shake' : ''}`}>
      <div className="task-card-header">
        <div className="task-icon">
          {task.isBoss ? '👾' : getPriorityIcon()}
        </div>
        <div className="task-title pixel-text">{task.title}</div>
        <button className="delete-quest-btn" onClick={() => deleteTask(task._id)}>🗑️</button>
      </div>
      
      {task.description && <div className="task-description">{task.description}</div>}
      
      <div className="task-card-footer">
        <div className="task-rewards">
          <span>⭐ +{task.xpReward} XP</span>
          <span>🪙 +{task.coinReward}</span>
        </div>
        <div className="task-deadline">
          📅 {new Date(task.dueDate).toLocaleDateString()}
          {isUrgent && <span className="urgent-badge">⏰ URGENT!</span>}
        </div>
        <button className="complete-quest-btn pixel-btn" onClick={handleComplete}>
          COMPLETE QUEST →
        </button>
      </div>
    </div>
  );
};

export default GamifiedUI;