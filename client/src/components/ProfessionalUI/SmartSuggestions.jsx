import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import './SmartSuggestions.css';

const SmartSuggestions = () => {
  const { tasks, stats } = useApp();
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const newSuggestions = [];
    
    // Check for overdue tasks
    const overdueCount = tasks.filter(t => new Date(t.dueDate) < new Date() && !t.completed).length;
    if (overdueCount > 0) {
      newSuggestions.push(`⚠️ You have ${overdueCount} overdue task${overdueCount > 1 ? 's' : ''}`);
    }
    
    // Best time suggestion
    const hour = new Date().getHours();
    if (hour >= 20 || hour < 6) {
      newSuggestions.push('🌙 You usually complete tasks at night. Great focus time!');
    } else if (hour >= 6 && hour < 12) {
      newSuggestions.push('☀️ Morning person? Studies show you\'re most productive now!');
    }
    
    // Streak encouragement
    if (stats.streak > 0) {
      newSuggestions.push(`🔥 On a ${stats.streak}-day streak! Keep it going!`);
    }
    
    // Missed deadlines
    const missedDeadlines = tasks.filter(t => t.completed && new Date(t.completedAt) > new Date(t.dueDate)).length;
    if (missedDeadlines > 2) {
      newSuggestions.push('📊 You missed 2+ deadlines this week. Try setting earlier reminders.');
    }
    
    setSuggestions(newSuggestions.slice(0, 3));
  }, [tasks, stats]);

  if (suggestions.length === 0) return null;

  return (
    <div className="smart-suggestions">
      <h4>💡 Insights</h4>
      {suggestions.map((suggestion, index) => (
        <div key={index} className="suggestion-item">
          {suggestion}
        </div>
      ))}
    </div>
  );
};

export default SmartSuggestions;