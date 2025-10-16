import React, { useState } from 'react';
import { 
  Repeat, 
  Calendar, 
  Clock, 
  ChevronDown, 
  ChevronRight,
  Plus,
  Edit2,
  Trash2
} from 'lucide-react';

const RecurringTasks = ({ onRecurringTaskCreate }) => {
  const [showRecurringMenu, setShowRecurringMenu] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [recurringTasks, setRecurringTasks] = useState([]);
  const [expandedTask, setExpandedTask] = useState(null);

  const [newRecurringTask, setNewRecurringTask] = useState({
    name: '',
    description: '',
    frequency: 'daily',
    interval: 1,
    daysOfWeek: [],
    dayOfMonth: 1,
    time: '09:00',
    category: '',
    priority: 'medium',
    enabled: true
  });

  const frequencyOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' }
  ];

  const daysOfWeek = [
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' },
    { value: 'saturday', label: 'Saturday' },
    { value: 'sunday', label: 'Sunday' }
  ];

  const handleCreateRecurringTask = () => {
    if (newRecurringTask.name.trim()) {
      const task = {
        id: Date.now().toString(),
        ...newRecurringTask,
        createdAt: new Date().toISOString(),
        nextOccurrence: calculateNextOccurrence(newRecurringTask)
      };
      
      setRecurringTasks([...recurringTasks, task]);
      setNewRecurringTask({
        name: '',
        description: '',
        frequency: 'daily',
        interval: 1,
        daysOfWeek: [],
        dayOfMonth: 1,
        time: '09:00',
        category: '',
        priority: 'medium',
        enabled: true
      });
      setShowCreateForm(false);
    }
  };

  const calculateNextOccurrence = (task) => {
    const now = new Date();
    const time = task.time.split(':');
    const hour = parseInt(time[0]);
    const minute = parseInt(time[1]);

    switch (task.frequency) {
      case 'daily':
        const nextDay = new Date(now);
        nextDay.setDate(now.getDate() + task.interval);
        nextDay.setHours(hour, minute, 0, 0);
        return nextDay.toISOString();

      case 'weekly':
        const nextWeek = new Date(now);
        nextWeek.setDate(now.getDate() + (7 * task.interval));
        nextWeek.setHours(hour, minute, 0, 0);
        return nextWeek.toISOString();

      case 'monthly':
        const nextMonth = new Date(now);
        nextMonth.setMonth(now.getMonth() + task.interval);
        nextMonth.setDate(task.dayOfMonth);
        nextMonth.setHours(hour, minute, 0, 0);
        return nextMonth.toISOString();

      case 'yearly':
        const nextYear = new Date(now);
        nextYear.setFullYear(now.getFullYear() + task.interval);
        nextYear.setMonth(0);
        nextYear.setDate(task.dayOfMonth);
        nextYear.setHours(hour, minute, 0, 0);
        return nextYear.toISOString();

      default:
        return now.toISOString();
    }
  };

  const generateTaskFromRecurring = (recurringTask) => {
    const task = {
      id: Date.now().toString(),
      text: recurringTask.name,
      description: recurringTask.description,
      category: recurringTask.category,
      priority: recurringTask.priority,
      dueDate: recurringTask.nextOccurrence,
      recurring: true,
      recurringId: recurringTask.id,
      createdAt: new Date().toISOString()
    };

    // Update next occurrence
    const updatedRecurringTask = {
      ...recurringTask,
      nextOccurrence: calculateNextOccurrence(recurringTask)
    };

    setRecurringTasks(recurringTasks.map(t => 
      t.id === recurringTask.id ? updatedRecurringTask : t
    ));

    onRecurringTaskCreate(task);
  };

  const toggleRecurringTask = (id) => {
    setRecurringTasks(recurringTasks.map(task =>
      task.id === id ? { ...task, enabled: !task.enabled } : task
    ));
  };

  const deleteRecurringTask = (id) => {
    setRecurringTasks(recurringTasks.filter(task => task.id !== id));
  };

  const formatNextOccurrence = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 7) return `In ${diffDays} days`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="recurring-tasks">
      <button
        onClick={() => setShowRecurringMenu(!showRecurringMenu)}
        className="recurring-toggle"
        title="Recurring Tasks"
      >
        <Repeat size={16} />
        Recurring
        {recurringTasks.length > 0 && (
          <span className="recurring-count">{recurringTasks.length}</span>
        )}
      </button>

      {showRecurringMenu && (
        <div className="recurring-panel">
          <div className="recurring-header">
            <h4>Recurring Tasks</h4>
            <div className="recurring-actions">
              <button
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="create-recurring-btn"
              >
                <Plus size={16} />
                Create
              </button>
              <button
                onClick={() => setShowRecurringMenu(false)}
                className="close-recurring"
              >
                ×
              </button>
            </div>
          </div>

          {showCreateForm && (
            <div className="create-recurring-form">
              <h5>Create Recurring Task</h5>
              
              <div className="form-group">
                <label>Task Name</label>
                <input
                  type="text"
                  value={newRecurringTask.name}
                  onChange={(e) => setNewRecurringTask({...newRecurringTask, name: e.target.value})}
                  placeholder="Enter task name"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newRecurringTask.description}
                  onChange={(e) => setNewRecurringTask({...newRecurringTask, description: e.target.value})}
                  placeholder="Enter task description"
                  rows={2}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Frequency</label>
                  <select
                    value={newRecurringTask.frequency}
                    onChange={(e) => setNewRecurringTask({...newRecurringTask, frequency: e.target.value})}
                  >
                    {frequencyOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Interval</label>
                  <input
                    type="number"
                    min="1"
                    value={newRecurringTask.interval}
                    onChange={(e) => setNewRecurringTask({...newRecurringTask, interval: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              {newRecurringTask.frequency === 'weekly' && (
                <div className="form-group">
                  <label>Days of Week</label>
                  <div className="days-selector">
                    {daysOfWeek.map(day => (
                      <label key={day.value} className="day-checkbox">
                        <input
                          type="checkbox"
                          checked={newRecurringTask.daysOfWeek.includes(day.value)}
                          onChange={(e) => {
                            const days = e.target.checked
                              ? [...newRecurringTask.daysOfWeek, day.value]
                              : newRecurringTask.daysOfWeek.filter(d => d !== day.value);
                            setNewRecurringTask({...newRecurringTask, daysOfWeek: days});
                          }}
                        />
                        {day.label}
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="time"
                    value={newRecurringTask.time}
                    onChange={(e) => setNewRecurringTask({...newRecurringTask, time: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    value={newRecurringTask.category}
                    onChange={(e) => setNewRecurringTask({...newRecurringTask, category: e.target.value})}
                    placeholder="e.g., Work, Personal"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  onClick={handleCreateRecurringTask}
                  className="save-recurring-btn"
                >
                  Create Recurring Task
                </button>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="cancel-recurring-btn"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="recurring-list">
            {recurringTasks.length === 0 ? (
              <div className="empty-recurring">
                <p>No recurring tasks yet</p>
                <p>Create one to get started!</p>
              </div>
            ) : (
              recurringTasks.map(task => (
                <div key={task.id} className="recurring-task-item">
                  <div className="recurring-task-header">
                    <button
                      onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                      className="expand-btn"
                    >
                      {expandedTask === task.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>
                    
                    <div className="task-info">
                      <h6>{task.name}</h6>
                      <div className="task-meta">
                        <span className="frequency">{task.frequency}</span>
                        <span className="next-occurrence">
                          Next: {formatNextOccurrence(task.nextOccurrence)}
                        </span>
                      </div>
                    </div>

                    <div className="task-actions">
                      <button
                        onClick={() => generateTaskFromRecurring(task)}
                        className="generate-btn"
                        title="Generate Task Now"
                      >
                        <Plus size={16} />
                      </button>
                      
                      <button
                        onClick={() => toggleRecurringTask(task.id)}
                        className={`toggle-btn ${task.enabled ? 'enabled' : 'disabled'}`}
                        title={task.enabled ? 'Disable' : 'Enable'}
                      >
                        <Clock size={16} />
                      </button>
                      
                      <button
                        onClick={() => deleteRecurringTask(task.id)}
                        className="delete-btn"
                        title="Delete Recurring Task"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {expandedTask === task.id && (
                    <div className="recurring-task-details">
                      <p>{task.description}</p>
                      <div className="task-settings">
                        <span>Every {task.interval} {task.frequency}</span>
                        <span>At {task.time}</span>
                        {task.category && <span>Category: {task.category}</span>}
                        <span>Priority: {task.priority}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecurringTasks;





