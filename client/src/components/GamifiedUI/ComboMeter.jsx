import React, { useState, useEffect } from 'react';
import './ComboMeter.css';

const ComboMeter = () => {
  const [comboCount, setComboCount] = useState(0);

  useEffect(() => {
    // Get combo count from localStorage or context
    const stored = localStorage.getItem('comboCount');
    if (stored) setComboCount(parseInt(stored));
    
    const interval = setInterval(() => {
      const stored = localStorage.getItem('comboCount');
      if (stored) setComboCount(parseInt(stored));
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="combo-meter">
      <div className="combo-flames">
        🔥🔥🔥
      </div>
      <div className="combo-text">
        <span className="combo-multiplier">x{Math.min(comboCount, 5)}</span>
        <span className="combo-label">COMBO ACTIVE!</span>
      </div>
      <div className="combo-timer">
        ⏱️ 2x XP & Coins
      </div>
    </div>
  );
};

export default ComboMeter;