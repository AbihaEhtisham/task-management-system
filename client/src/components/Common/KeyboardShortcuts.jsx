import React, { useEffect } from 'react';
import './KeyboardShortcuts.css';

const KeyboardShortcuts = ({ onAddTask, onToggleMode, onDeleteLastTask }) => {
  
  useEffect(() => {
    const handleKeyPress = (e) => {
      // 'a' key to add task
      if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        if (onAddTask) onAddTask();
      }
      
      // 'd' key to delete last task
      if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        if (onDeleteLastTask) onDeleteLastTask();
      }
      
      // 't' key to toggle mode
      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        if (onToggleMode) onToggleMode();
      }
      
      // '?' key to show shortcuts
      if (e.key === '?') {
        e.preventDefault();
        showShortcuts();
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onAddTask, onToggleMode, onDeleteLastTask]);
  
  const showShortcuts = () => {
    alert('Keyboard Shortcuts:\n\nA - Add new task\nD - Delete last task\nT - Toggle mode\n? - Show this menu');
  };
  
  return (
    <div className="keyboard-shortcuts">
      <div className="shortcuts-toggle" onClick={showShortcuts} title="Keyboard Shortcuts">
        ⌨️ ?
      </div>
      <div className="shortcuts-list">
        <div className="shortcut-item">
          <kbd>A</kbd> <span>Add Task</span>
        </div>
        <div className="shortcut-item">
          <kbd>D</kbd> <span>Delete Last</span>
        </div>
        <div className="shortcut-item">
          <kbd>T</kbd> <span>Toggle Mode</span>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcuts;