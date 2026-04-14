import { useState, useCallback } from 'react';
import axios from 'axios';
import { useApp } from '../context/AppContext';

export const useTasks = () => {
  const { tasks, addTask, updateTask, deleteTask, refreshData } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const createTask = useCallback(async (taskData) => {
    setLoading(true);
    try {
      const result = await addTask(taskData);
      setError(null);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [addTask]);
  
  const completeTask = useCallback(async (taskId) => {
    setLoading(true);
    try {
      const result = await updateTask(taskId, { 
        completed: true,
        completedAt: new Date()
      });
      setError(null);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [updateTask]);
  
  const removeTask = useCallback(async (taskId) => {
    setLoading(true);
    try {
      await deleteTask(taskId);
      setError(null);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [deleteTask]);
  
  return {
    tasks,
    loading,
    error,
    createTask,
    completeTask,
    removeTask,
    refreshTasks: refreshData
  };
};