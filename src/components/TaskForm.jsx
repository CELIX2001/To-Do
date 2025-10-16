import React, { useState } from 'react';
import { useTasks } from '../contexts/TaskContext';
import DueDatePicker from './DueDatePicker';
import TaskTemplates from './TaskTemplates';
import RecurringTasks from './RecurringTasks';
import { Plus, Tag, Flag, Zap, Repeat } from 'lucide-react';

const TaskForm = () => {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [reminder, setReminder] = useState('none');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { addTask } = useTasks();

  const handleTemplateSelect = (templateTasks) => {
    templateTasks.forEach((templateTask, index) => {
      setTimeout(() => {
        addTask(templateTask.text, templateTask.category, templateTask.priority);
      }, index * 100); // Stagger the creation for better UX
    });
  };

  const handleRecurringTaskCreate = (task) => {
    addTask(task.text, task.category, task.priority, task.dueDate, task.reminder);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTask(text, category, priority, dueDate, reminder);
      setText('');
      setCategory('');
      setPriority('medium');
      setDueDate('');
      setReminder('none');
      setShowAdvanced(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="task-form-main">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          maxLength={200}
          className="task-input"
        />
        <button type="submit" className="add-task-btn">
          <Plus size={20} />
          Add Task
        </button>
      </div>
      
      <div className="task-form-advanced">
        <div className="quick-actions">
          <TaskTemplates onTemplateSelect={handleTemplateSelect} />
          <RecurringTasks onRecurringTaskCreate={handleRecurringTaskCreate} />
        </div>
        
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="advanced-toggle"
        >
          <Flag size={16} />
          Advanced Options
        </button>
        
        {showAdvanced && (
          <div className="advanced-options">
            <div className="form-group">
              <label>
                <Tag size={16} />
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g., Work, Personal, Shopping"
                maxLength={30}
                className="category-input"
              />
            </div>
            
            <div className="form-group">
              <label>
                <Flag size={16} />
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="priority-select"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>

            <DueDatePicker
              dueDate={dueDate}
              onDateChange={setDueDate}
              onReminderChange={setReminder}
              reminder={reminder}
            />
          </div>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
