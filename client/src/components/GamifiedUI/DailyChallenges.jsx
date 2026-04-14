import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import './DailyChallenges.css';

const DailyChallenges = () => {
  const { tasks, stats } = useApp();
  const [challenges, setChallenges] = useState([]);
  const [completedChallenges, setCompletedChallenges] = useState({});

  useEffect(() => {
    // Load or generate daily challenges
    const today = new Date().toDateString();
    const saved = localStorage.getItem(`challenges_${today}`);
    
    if (saved) {
      setChallenges(JSON.parse(saved));
    } else {
      const newChallenges = [
        { id: 1, name: "Complete 3 tasks today", requirement: 3, reward: 50, type: "count" },
        { id: 2, name: "Complete a task before deadline", requirement: 1, reward: 30, type: "deadline" },
        { id: 3, name: "Complete a boss task", requirement: 1, reward: 100, type: "boss" }
      ];
      setChallenges(newChallenges);
      localStorage.setItem(`challenges_${today}`, JSON.stringify(newChallenges));
    }
  }, []);

  useEffect(() => {
    // Check challenge progress
    const todayCompleted = tasks.filter(t => {
      const completedToday = t.completed && new Date(t.completedAt).toDateString() === new Date().toDateString();
      return completedToday;
    }).length;
    
    const newCompleted = {};
    challenges.forEach(challenge => {
      if (challenge.id === 1 && todayCompleted >= challenge.requirement) {
        newCompleted[challenge.id] = true;
      }
      if (challenge.id === 2 && stats.stats.tasksCompleted > 0) {
        newCompleted[challenge.id] = true;
      }
      if (challenge.id === 3 && stats.stats.bossTasksSlain > 0) {
        newCompleted[challenge.id] = true;
      }
    });
    
    setCompletedChallenges(newCompleted);
  }, [tasks, stats, challenges]);

  const claimReward = (challengeId) => {
    // Claim reward logic
    toast.success(`🎉 Challenge completed! +${challenges.find(c => c.id === challengeId).reward} coins!`);
  };

  return (
    <div className="daily-challenges">
      <h3 className="pixel-text">📋 Daily Challenges</h3>
      <div className="challenges-grid">
        {challenges.map(challenge => (
          <div key={challenge.id} className={`challenge-card ${completedChallenges[challenge.id] ? 'completed' : ''}`}>
            <div className="challenge-icon">🎯</div>
            <div className="challenge-info">
              <div className="challenge-name">{challenge.name}</div>
              <div className="challenge-reward">Reward: {challenge.reward} coins</div>
            </div>
            {completedChallenges[challenge.id] && (
              <button className="claim-btn pixel-btn" onClick={() => claimReward(challenge.id)}>
                CLAIM →
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyChallenges;