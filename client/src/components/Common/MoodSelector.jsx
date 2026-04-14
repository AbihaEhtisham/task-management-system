import React from 'react';
import './MoodSelector.css';

const MoodSelector = ({ mood, setMood }) => {
  const moods = [
    { emoji: '😴', name: 'lazy', label: 'Lazy Mode' },
    { emoji: '💼', name: 'focused', label: 'Focused Mode' },
    { emoji: '😊', name: 'neutral', label: 'Auto Mode' }
  ];

  return (
    <div className="mood-selector">
      {moods.map(m => (
        <button
          key={m.name}
          className={`mood-btn ${mood === m.name ? 'active' : ''}`}
          onClick={() => setMood(m.name)}
          title={m.label}
        >
          <span className="mood-emoji">{m.emoji}</span>
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;