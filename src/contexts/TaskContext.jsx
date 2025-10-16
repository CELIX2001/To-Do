import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const { user } = useAuth();

  useEffect(() => {
    loadTasks();
  }, [user]);

  const loadTasks = () => {
    try {
      const storageKey = user ? `tasks_${user.id}` : 'tasks_guest';
      const savedTasks = localStorage.getItem(storageKey);
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveTasks = (newTasks) => {
    try {
      const storageKey = user ? `tasks_${user.id}` : 'tasks_guest';
      localStorage.setItem(storageKey, JSON.stringify(newTasks));
      setTasks(newTasks);
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  };

  const addTask = (text, category = '', priority = 'medium', dueDate = '', reminder = 'none') => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      text: text.trim(),
      category: category.trim(),
      priority: priority,
      dueDate: dueDate,
      reminder: reminder,
      subtasks: [],
      timeSpent: 0,
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
      userId: user?.id || 'guest'
    };

    const updatedTasks = [...tasks, newTask];
    saveTasks(updatedTasks);
  };

  const editTask = (id, newText, newCategory = '', newPriority = 'medium', newDueDate = '', newReminder = 'none') => {
    if (!newText.trim()) return;

    const updatedTasks = tasks.map(task =>
      task.id === id ? { 
        ...task, 
        text: newText.trim(),
        category: newCategory.trim(),
        priority: newPriority,
        dueDate: newDueDate,
        reminder: newReminder
      } : task
    );
    saveTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    saveTasks(updatedTasks);
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { 
        ...task, 
        completed: !task.completed,
        completedAt: !task.completed ? new Date().toISOString() : null
      } : task
    );
    saveTasks(updatedTasks);
  };

  const clearCompleted = () => {
    const updatedTasks = tasks.filter(task => !task.completed);
    saveTasks(updatedTasks);
  };

  const updateSubtasks = (taskId, subtasks) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, subtasks } : task
    );
    saveTasks(updatedTasks);
  };

  const updateTimeSpent = (taskId, timeSpent) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, timeSpent } : task
    );
    saveTasks(updatedTasks);
  };

  const getTimeData = () => {
    const timeData = {};
    tasks.forEach(task => {
      const savedData = localStorage.getItem(`time_${task.id}`);
      if (savedData) {
        timeData[task.id] = JSON.parse(savedData);
      }
    });
    return timeData;
  };

  // Filter and search tasks
  const getFilteredTasks = () => {
    let filtered = tasks;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.category && task.category.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply status filter
    if (filterType === 'active') {
      filtered = filtered.filter(task => !task.completed);
    } else if (filterType === 'completed') {
      filtered = filtered.filter(task => task.completed);
    }

    // Sort by priority and creation date
    return filtered.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const aPriority = priorityOrder[a.priority] || 2;
      const bPriority = priorityOrder[b.priority] || 2;
      
      if (aPriority !== bPriority) {
        return bPriority - aPriority; // High priority first
      }
      
      return new Date(b.createdAt) - new Date(a.createdAt); // Newest first
    });
  };

  const filteredTasks = getFilteredTasks();

  const value = {
    tasks: filteredTasks,
    allTasks: tasks,
    searchTerm,
    filterType,
    setSearchTerm,
    setFilterType,
    addTask,
    editTask,
    deleteTask,
    toggleTask,
    clearCompleted,
    updateSubtasks,
    updateTimeSpent,
    getTimeData,
    isLoading
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
