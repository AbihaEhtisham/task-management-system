import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import './AddTaskModal.css';

const AddTaskModal = ({ isOpen, onClose, isGamified = false }) => {
  const { addTask } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    category: 'Personal',
    isBoss: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addTask(formData);
    onClose();
    setFormData({ title: '', description: '', dueDate: '', priority: 'Medium', category: 'Personal', isBoss: false });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content ${isGamified ? 'gamified-modal' : ''}`} onClick={e => e.stopPropagation()}>
        <h2>Add New Task</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Task title"
            value={formData.title}
            onChange={e => setFormData({...formData, title: e.target.value})}
            required
          />
          <textarea
            placeholder="Description (optional)"
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
          <input
            type="datetime-local"
            value={formData.dueDate}
            onChange={e => setFormData({...formData, dueDate: e.target.value})}
            required
          />
          <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
            <option>Work</option>
            <option>Study</option>
            <option>Personal</option>
          </select>
          <label>
            <input
              type="checkbox"
              checked={formData.isBoss}
              onChange={e => setFormData({...formData, isBoss: e.target.checked})}
            />
            Mark as Boss Task (3x rewards)
          </label>
          <button type="submit">Add Task</button>
        </form>
        <button className="close-modal" onClick={onClose}>✕</button>
      </div>
    </div>
  );
};

export default AddTaskModal;