import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import './AlarmClock.css';

const AlarmClock = ({ tasks }) => {
  const [timeLeft, setTimeLeft] = useState({});
  const [isVibrating, setIsVibrating] = useState(true);
  const { updateTask } = useApp();

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = {};
      tasks.forEach(task => {
        const diff = new Date(task.dueDate) - new Date();
        if (diff > 0) {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          newTimeLeft[task._id] = { hours, minutes, seconds };
        }
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [tasks]);

  const handleDefuse = (taskId) => {
    setIsVibrating(false);
    // Add bonus XP for defusing
    updateTask(taskId, { completed: true });
  };

  const mostUrgent = tasks[0];

  return (
    <div className={`alarm-clock-container ${isVibrating ? 'vibrate' : ''}`}>
      <div className="alarm-clock">
        <div className="alarm-icon">⏰</div>
        <div className="alarm-content">
          <div className="alarm-title">URGENT QUEST ALERT!</div>
          <div className="alarm-task">{mostUrgent.title}</div>
          <div className="alarm-timer">
            {timeLeft[mostUrgent._id] && (
              <>
                <span className="timer-unit">{String(timeLeft[mostUrgent._id].hours).padStart(2, '0')}</span>:
                <span className="timer-unit">{String(timeLeft[mostUrgent._id].minutes).padStart(2, '0')}</span>:
                <span className="timer-unit">{String(timeLeft[mostUrgent._id].seconds).padStart(2, '0')}</span>
              </>
            )}
          </div>
          <button className="defuse-btn pixel-btn" onClick={() => handleDefuse(mostUrgent._id)}>
            DEFUSE QUEST (+5 XP)
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlarmClock;