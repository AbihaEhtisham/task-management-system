import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import TaskList from './TaskList';
import ProgressRing from './ProgressRing';
import SmartSuggestions from './SmartSuggestions';
import AddTaskModal from '../Common/AddTaskModal';
import './ProfessionalUI.css';

const ProfessionalUI = () => {
  const { tasks } = useApp();
  const [filter, setFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const percentage = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.completed;
    if (filter === 'active') return !task.completed;
    if (filter === 'today') {
      const today = new Date().toDateString();
      return new Date(task.dueDate).toDateString() === today;
    }
    return true;
  });

  return (
    <div className="professional-ui">
      <div className="professional-container">
        <header className="professional-header">
          <h1>TaskFlow</h1>
          <p className="date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </header>

        <div className="professional-main">
          <div className="sidebar">
            <ProgressRing percentage={percentage} />
            <div className="stats-summary">
              <div className="stat">
                <span className="stat-value">{completedCount}</span>
                <span className="stat-label">Completed</span>
              </div>
              <div className="stat">
                <span className="stat-value">{totalCount - completedCount}</span>
                <span className="stat-label">Remaining</span>
              </div>
            </div>
            <SmartSuggestions />
          </div>

          <div className="tasks-section">
            <div className="tasks-header">
              <div className="filters">
                {['all', 'active', 'completed', 'today'].map(f => (
                  <button
                    key={f}
                    className={`filter-btn ${filter === f ? 'active' : ''}`}
                    onClick={() => setFilter(f)}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
              <button className="add-task-btn" onClick={() => setIsAddModalOpen(true)}>
                + Add Task
              </button>
            </div>

            <TaskList tasks={filteredTasks} />
          </div>
        </div>

        <footer className="professional-footer">
          <span>{completedCount} of {totalCount} tasks completed</span>
        </footer>
      </div>

      <AddTaskModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
};

export default ProfessionalUI;