import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

const SmartSuggestions = () => {
  const { tasks, stats } = useApp();
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const newSuggestions = [];
    
    const overdueCount = tasks.filter(t => new Date(t.dueDate) < new Date() && !t.completed).length;
    if (overdueCount > 0) {
      newSuggestions.push(`⚠️ You have ${overdueCount} overdue task${overdueCount > 1 ? 's' : ''}`);
    }
    
    const hour = new Date().getHours();
    if (hour >= 20 || hour < 6) {
      newSuggestions.push('🌙 You usually complete tasks at night. Great focus time!');
    } else if (hour >= 6 && hour < 12) {
      newSuggestions.push('☀️ Morning person? Studies show you\'re most productive now!');
    }
    
    if (stats.streak > 0) {
      newSuggestions.push(`🔥 On a ${stats.streak}-day streak! Keep it going!`);
    }
    
    const missedDeadlines = tasks.filter(t => t.completed && new Date(t.completedAt) > new Date(t.dueDate)).length;
    if (missedDeadlines > 2) {
      newSuggestions.push('📊 You missed 2+ deadlines this week. Try setting earlier reminders.');
    }
    
    setSuggestions(newSuggestions.slice(0, 3));
  }, [tasks, stats]);

  if (suggestions.length === 0) return null;

  return (
    <div style={{
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      borderRadius: '16px',
      padding: '20px',
      marginTop: '20px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    }}>
      <h4 style={{
        fontSize: '14px',
        fontWeight: '600',
        color: '#667eea',
        marginBottom: '15px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        💡 Insights
      </h4>
      {suggestions.map((suggestion, index) => (
        <div key={index} style={{
          padding: '10px',
          marginBottom: '8px',
          background: 'white',
          borderRadius: '8px',
          fontSize: '13px',
          color: '#555',
          borderLeft: '3px solid #667eea',
          transition: 'all 0.2s ease'
        }}>
          {suggestion}
        </div>
      ))}
    </div>
  );
};

export default SmartSuggestions;