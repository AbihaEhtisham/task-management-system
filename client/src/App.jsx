import React, { useState, useEffect } from 'react';
import ProfessionalUI from './components/ProfessionalUI/ProfessionalUI';
import GamifiedUI from './components/GamifiedUI/GamifiedUI';
import ToggleSwitch from './components/Common/ToggleSwitch';
import MoodSelector from './components/Common/MoodSelector';
import { AppProvider } from './context/AppContext';
import './App.css';

function App() {
  const [isGamified, setIsGamified] = useState(() => {
    // Auto theme detection: Night mode (6 PM - 6 AM) = Gamified
    const hour = new Date().getHours();
    const savedMode = localStorage.getItem('uiMode');
    if (savedMode) return savedMode === 'gamified';
    return hour >= 18 || hour < 6;
  });

  const [mood, setMood] = useState('neutral');

  useEffect(() => {
    localStorage.setItem('uiMode', isGamified ? 'gamified' : 'professional');
  }, [isGamified]);

  useEffect(() => {
    // Override mode based on mood
    if (mood === 'lazy') setIsGamified(true);
    if (mood === 'focused') setIsGamified(false);
  }, [mood]);

  return (
    <AppProvider>
      <div className={`app ${isGamified ? 'gamified-mode' : 'professional-mode'}`}>
        <div className="mode-controls">
          <MoodSelector mood={mood} setMood={setMood} />
          <ToggleSwitch isGamified={isGamified} setIsGamified={setIsGamified} />
        </div>
        
        {isGamified ? <GamifiedUI /> : <ProfessionalUI />}
      </div>
    </AppProvider>
  );
}

export default App;