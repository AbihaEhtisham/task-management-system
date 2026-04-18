import React, { useState, useEffect } from 'react';
import ProfessionalUI from './components/ProfessionalUI/ProfessionalUI';
import GamifiedUI from './components/GamifiedUI/GamifiedUI';
import ToggleSwitch from './components/Common/ToggleSwitch';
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

  useEffect(() => {
    localStorage.setItem('uiMode', isGamified ? 'gamified' : 'professional');
  }, [isGamified]);

  return (
    <AppProvider>
      <div className={`app ${isGamified ? 'gamified-mode' : 'professional-mode'}`}>
        <header className="shared-header">
           <h1>TaskFlow</h1>
           <div className="mode-controls">
             <ToggleSwitch isGamified={isGamified} setIsGamified={setIsGamified} />
           </div>
        </header>
        {isGamified ? <GamifiedUI /> : <ProfessionalUI />}
      </div>
    </AppProvider>
  );
}

export default App;