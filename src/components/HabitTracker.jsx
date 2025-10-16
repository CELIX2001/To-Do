import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Check, 
  X, 
  Calendar, 
  Target, 
  Flame, 
  Award,
  TrendingUp,
  BarChart3,
  Settings,
  Edit3,
  Trash2,
  Star,
  Clock,
  Zap,
  Heart,
  Brain,
  Dumbbell,
  BookOpen,
  Coffee,
  Moon,
  Sun
} from 'lucide-react';

const HabitTracker = ({ onHabitComplete, onStreakUpdate }) => {
  const [habits, setHabits] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('calendar'); // calendar, list, stats

  const habitCategories = {
    health: { icon: <Heart size={20} />, color: '#ef4444', name: 'Health' },
    productivity: { icon: <Target size={20} />, color: '#3b82f6', name: 'Productivity' },
    learning: { icon: <BookOpen size={20} />, color: '#10b981', name: 'Learning' },
    fitness: { icon: <Dumbbell size={20} />, color: '#f59e0b', name: 'Fitness' },
    mindfulness: { icon: <Brain size={20} />, color: '#8b5cf6', name: 'Mindfulness' },
    lifestyle: { icon: <Coffee size={20} />, color: '#6b7280', name: 'Lifestyle' }
  };

  const predefinedHabits = [
    { name: 'Drink 8 glasses of water', category: 'health', frequency: 'daily' },
    { name: 'Exercise for 30 minutes', category: 'fitness', frequency: 'daily' },
    { name: 'Read for 30 minutes', category: 'learning', frequency: 'daily' },
    { name: 'Meditate for 10 minutes', category: 'mindfulness', frequency: 'daily' },
    { name: 'Write in journal', category: 'mindfulness', frequency: 'daily' },
    { name: 'Complete daily tasks', category: 'productivity', frequency: 'daily' },
    { name: 'Go to bed before 11 PM', category: 'lifestyle', frequency: 'daily' },
    { name: 'Take a walk outside', category: 'health', frequency: 'daily' },
    { name: 'Practice a skill', category: 'learning', frequency: 'daily' },
    { name: 'Eat 5 servings of vegetables', category: 'health', frequency: 'daily' }
  ];

  useEffect(() => {
    // Load habits from localStorage
    const savedHabits = localStorage.getItem('habits');
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
  }, []);

  useEffect(() => {
    // Save habits to localStorage
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = (habitData) => {
    const newHabit = {
      id: Date.now().toString(),
      name: habitData.name,
      category: habitData.category,
      frequency: habitData.frequency || 'daily',
      target: habitData.target || 1,
      unit: habitData.unit || 'times',
      color: habitData.color || habitCategories[habitData.category]?.color || '#3b82f6',
      createdAt: new Date().toISOString(),
      completions: [],
      streak: 0,
      bestStreak: 0
    };
    
    setHabits([...habits, newHabit]);
    setShowAddForm(false);
  };

  const updateHabit = (id, updates) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, ...updates } : habit
    ));
    setEditingHabit(null);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const toggleHabitCompletion = (habitId, date) => {
    const dateStr = date.toISOString().split('T')[0];
    const habit = habits.find(h => h.id === habitId);
    
    if (!habit) return;

    const isCompleted = habit.completions.includes(dateStr);
    let newCompletions;
    
    if (isCompleted) {
      newCompletions = habit.completions.filter(d => d !== dateStr);
    } else {
      newCompletions = [...habit.completions, dateStr];
    }

    const updatedHabit = {
      ...habit,
      completions: newCompletions,
      streak: calculateStreak(newCompletions),
      bestStreak: Math.max(habit.bestStreak, calculateStreak(newCompletions))
    };

    setHabits(habits.map(h => h.id === habitId ? updatedHabit : h));

    if (onHabitComplete) {
      onHabitComplete({
        habitId,
        date: dateStr,
        completed: !isCompleted,
        streak: updatedHabit.streak
      });
    }

    if (onStreakUpdate) {
      onStreakUpdate(updatedHabit.streak);
    }
  };

  const calculateStreak = (completions) => {
    if (completions.length === 0) return 0;
    
    const sortedDates = completions
      .map(date => new Date(date))
      .sort((a, b) => b - a);
    
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 365; i++) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const hasCompletion = completions.includes(dateStr);
      
      if (hasCompletion) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    
    return streak;
  };

  const getHabitCompletionForDate = (habit, date) => {
    const dateStr = date.toISOString().split('T')[0];
    return habit.completions.includes(dateStr);
  };

  const getHabitStats = (habit) => {
    const totalDays = Math.ceil((new Date() - new Date(habit.createdAt)) / (1000 * 60 * 60 * 24));
    const completionRate = totalDays > 0 ? (habit.completions.length / totalDays) * 100 : 0;
    
    return {
      totalDays,
      completionRate: Math.round(completionRate),
      currentStreak: habit.streak,
      bestStreak: habit.bestStreak
    };
  };

  const getCalendarDays = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const currentDate = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return days;
  };

  const getTotalStreak = () => {
    return habits.reduce((total, habit) => total + habit.streak, 0);
  };

  const getCompletionRate = () => {
    if (habits.length === 0) return 0;
    const totalStats = habits.map(habit => getHabitStats(habit));
    const avgCompletion = totalStats.reduce((sum, stats) => sum + stats.completionRate, 0) / totalStats.length;
    return Math.round(avgCompletion);
  };

  return (
    <div className="habit-tracker">
      <div className="tracker-header">
        <div className="header-content">
          <div className="header-icon">
            <Target size={32} />
            <div className="icon-glow"></div>
          </div>
          <div className="header-text">
            <h2>Habit Tracker</h2>
            <p>Build better habits, one day at a time</p>
          </div>
        </div>
        <div className="header-controls">
          <div className="view-controls">
            <button
              onClick={() => setViewMode('calendar')}
              className={`view-btn ${viewMode === 'calendar' ? 'active' : ''}`}
            >
              <Calendar size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            >
              <BarChart3 size={16} />
            </button>
            <button
              onClick={() => setViewMode('stats')}
              className={`view-btn ${viewMode === 'stats' ? 'active' : ''}`}
            >
              <TrendingUp size={16} />
            </button>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="add-habit-btn"
          >
            <Plus size={20} />
            Add Habit
          </button>
        </div>
      </div>

      <div className="tracker-content">
        {/* Stats Overview */}
        <div className="stats-overview">
          <div className="stat-card">
            <div className="stat-icon">
              <Flame size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{getTotalStreak()}</div>
              <div className="stat-label">Total Streak Days</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Target size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{habits.length}</div>
              <div className="stat-label">Active Habits</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <TrendingUp size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{getCompletionRate()}%</div>
              <div className="stat-label">Completion Rate</div>
            </div>
          </div>
        </div>

        {/* Calendar View */}
        {viewMode === 'calendar' && (
          <div className="calendar-view">
            <div className="calendar-header">
              <button
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))}
                className="nav-btn"
              >
                ←
              </button>
              <h3>{selectedDate.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</h3>
              <button
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))}
                className="nav-btn"
              >
                →
              </button>
            </div>
            
            <div className="calendar-grid">
              <div className="calendar-weekdays">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="weekday">{day}</div>
                ))}
              </div>
              
              <div className="calendar-days">
                {getCalendarDays().map((day, index) => {
                  const isCurrentMonth = day.getMonth() === selectedDate.getMonth();
                  const isToday = day.toDateString() === new Date().toDateString();
                  
                  return (
                    <div
                      key={index}
                      className={`calendar-day ${isCurrentMonth ? 'current-month' : ''} ${isToday ? 'today' : ''}`}
                    >
                      <div className="day-number">{day.getDate()}</div>
                      <div className="day-habits">
                        {habits.map(habit => {
                          const isCompleted = getHabitCompletionForDate(habit, day);
                          return (
                            <button
                              key={habit.id}
                              onClick={() => toggleHabitCompletion(habit.id, day)}
                              className={`habit-dot ${isCompleted ? 'completed' : ''}`}
                              style={{ backgroundColor: habit.color }}
                              title={habit.name}
                            >
                              {isCompleted ? <Check size={12} /> : null}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="list-view">
            <div className="habits-list">
              {habits.map(habit => {
                const stats = getHabitStats(habit);
                return (
                  <div key={habit.id} className="habit-item">
                    <div className="habit-main">
                      <div className="habit-info">
                        <div className="habit-category">
                          {habitCategories[habit.category]?.icon}
                          <span>{habitCategories[habit.category]?.name}</span>
                        </div>
                        <h4 className="habit-name">{habit.name}</h4>
                        <div className="habit-meta">
                          <span className="habit-frequency">{habit.frequency}</span>
                          <span className="habit-target">{habit.target} {habit.unit}</span>
                        </div>
                      </div>
                      <div className="habit-actions">
                        <button
                          onClick={() => setEditingHabit(habit)}
                          className="action-btn edit"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => deleteHabit(habit.id)}
                          className="action-btn delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="habit-stats">
                      <div className="stat-item">
                        <Flame size={16} />
                        <span>{stats.currentStreak} day streak</span>
                      </div>
                      <div className="stat-item">
                        <Award size={16} />
                        <span>Best: {stats.bestStreak} days</span>
                      </div>
                      <div className="stat-item">
                        <TrendingUp size={16} />
                        <span>{stats.completionRate}% completion</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Stats View */}
        {viewMode === 'stats' && (
          <div className="stats-view">
            <div className="habits-stats">
              {habits.map(habit => {
                const stats = getHabitStats(habit);
                return (
                  <div key={habit.id} className="habit-stat-card">
                    <div className="stat-header">
                      <div className="habit-icon" style={{ backgroundColor: habit.color }}>
                        {habitCategories[habit.category]?.icon}
                      </div>
                      <div className="habit-details">
                        <h4>{habit.name}</h4>
                        <p>{habitCategories[habit.category]?.name}</p>
                      </div>
                    </div>
                    
                    <div className="stat-metrics">
                      <div className="metric">
                        <div className="metric-value">{stats.currentStreak}</div>
                        <div className="metric-label">Current Streak</div>
                      </div>
                      <div className="metric">
                        <div className="metric-value">{stats.bestStreak}</div>
                        <div className="metric-label">Best Streak</div>
                      </div>
                      <div className="metric">
                        <div className="metric-value">{stats.completionRate}%</div>
                        <div className="metric-label">Completion Rate</div>
                      </div>
                    </div>
                    
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${stats.completionRate}%`,
                          backgroundColor: habit.color 
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Add Habit Form */}
        {showAddForm && (
          <div className="add-habit-form">
            <div className="form-header">
              <h3>Add New Habit</h3>
              <button onClick={() => setShowAddForm(false)} className="close-btn">
                <X size={20} />
              </button>
            </div>
            
            <div className="form-content">
              <div className="form-group">
                <label>Habit Name</label>
                <input
                  type="text"
                  placeholder="e.g., Drink 8 glasses of water"
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label>Category</label>
                <select className="form-select">
                  {Object.entries(habitCategories).map(([key, category]) => (
                    <option key={key} value={key}>
                      {category.icon} {category.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Frequency</label>
                <select className="form-select">
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Target</label>
                <div className="target-inputs">
                  <input
                    type="number"
                    min="1"
                    defaultValue="1"
                    className="form-input"
                  />
                  <select className="form-select">
                    <option value="times">times</option>
                    <option value="minutes">minutes</option>
                    <option value="hours">hours</option>
                    <option value="glasses">glasses</option>
                    <option value="pages">pages</option>
                  </select>
                </div>
              </div>
              
              <div className="form-actions">
                <button onClick={() => setShowAddForm(false)} className="btn secondary">
                  Cancel
                </button>
                <button onClick={() => addHabit({ name: 'New Habit', category: 'health' })} className="btn primary">
                  Add Habit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HabitTracker;




