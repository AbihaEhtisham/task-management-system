import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList = ({ tasks }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-emoji">📝</div>
        <p>No tasks yet. Click "Add Task" to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem key={task._id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;