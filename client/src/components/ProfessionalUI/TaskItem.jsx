import React from 'react';
import { useApp } from '../../context/AppContext';
import './TaskItem.css';

const TaskItem = ({ task }) => {
  const { updateTask, deleteTask } = useApp();

  const handleToggleComplete = () => {
    updateTask(task._id, { completed: !task.completed });
  };

  const getPriorityColor = () => {
    switch(task.priority) {
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getCategoryIcon = () => {
    switch(task.category) {
      case 'Work': return '💼';
      case 'Study': return '📚';
      case 'Personal': return '🏠';
      default: return '📌';
    }
  };

  const isOverdue = new Date(task.dueDate) < new Date() && !task.completed;

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-checkbox" onClick={handleToggleComplete}>
        {task.completed ? '✓' : '○'}
      </div>
      
      <div className="task-content">
        <div className="task-title">{task.title}</div>
        {task.description && <div className="task-description">{task.description}</div>}
        
        <div className="task-meta">
          <span className="task-category">
            {getCategoryIcon()} {task.category}
          </span>
          <span className="task-priority" style={{ background: getPriorityColor() }}>
            {task.priority}
          </span>
          <span className="task-date">
            📅 {new Date(task.dueDate).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      <button className="delete-task" onClick={() => deleteTask(task._id)}>🗑️</button>
    </div>
  );
};

export default TaskItem;