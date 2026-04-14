import React, { useState } from 'react';
import './ToggleSwitch.css';

const ToggleSwitch = ({ isGamified, setIsGamified }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  const handleToggle = () => {
    setIsGlitching(true);
    setTimeout(() => {
      setIsGamified(!isGamified);
      setTimeout(() => setIsGlitching(false), 300);
    }, 200);
  };

  return (
    <div className={`toggle-switch ${isGlitching ? 'glitch' : ''}`} onClick={handleToggle}>
      <div className={`toggle-track ${isGamified ? 'gamified' : 'professional'}`}>
        <div className={`toggle-thumb ${isGamified ? 'right' : 'left'}`}>
          {isGamified ? '🎮' : '💼'}
        </div>
      </div>
      <span className="toggle-label">{isGamified ? 'Gamified Mode' : 'Professional Mode'}</span>
    </div>
  );
};

export default ToggleSwitch;