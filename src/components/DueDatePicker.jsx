import React, { useState } from 'react';
import { Calendar, Clock, AlertCircle } from 'lucide-react';

const DueDatePicker = ({ dueDate, onDateChange, onTimeChange, onReminderChange, reminder }) => {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(dueDate ? dueDate.split('T')[0] : '');
  const [selectedTime, setSelectedTime] = useState(dueDate ? dueDate.split('T')[1]?.substring(0, 5) : '');
  const [selectedReminder, setSelectedReminder] = useState(reminder || 'none');

  const handleDateChange = (e) => {
    const date = e.target.value;
    setSelectedDate(date);
    if (date && selectedTime) {
      onDateChange(`${date}T${selectedTime}:00`);
    } else if (date) {
      onDateChange(`${date}T23:59:00`);
    } else {
      onDateChange('');
    }
  };

  const handleTimeChange = (e) => {
    const time = e.target.value;
    setSelectedTime(time);
    if (selectedDate && time) {
      onDateChange(`${selectedDate}T${time}:00`);
    }
  };

  const handleReminderChange = (e) => {
    const reminderValue = e.target.value;
    setSelectedReminder(reminderValue);
    onReminderChange(reminderValue);
  };

  const getDueDateStatus = () => {
    if (!dueDate) return null;
    
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'overdue';
    if (diffDays === 0) return 'today';
    if (diffDays === 1) return 'tomorrow';
    if (diffDays <= 3) return 'soon';
    return 'future';
  };

  const status = getDueDateStatus();
  const statusColors = {
    overdue: '#f44336',
    today: '#ff9800',
    tomorrow: '#ffc107',
    soon: '#4caf50',
    future: '#2196f3'
  };

  const formatDueDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays === -1) return 'Yesterday';
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays <= 7) return `In ${diffDays} days`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="due-date-picker">
      <button
        type="button"
        onClick={() => setShowPicker(!showPicker)}
        className={`due-date-btn ${status ? `status-${status}` : ''}`}
        style={{ borderColor: status ? statusColors[status] : undefined }}
      >
        <Calendar size={16} />
        {dueDate ? formatDueDate(dueDate) : 'Set due date'}
        {status === 'overdue' && <AlertCircle size={14} />}
      </button>

      {showPicker && (
        <div className="due-date-panel">
          <div className="date-time-inputs">
            <div className="input-group">
              <label>
                <Calendar size={14} />
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={handleDateChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div className="input-group">
              <label>
                <Clock size={14} />
                Time
              </label>
              <input
                type="time"
                value={selectedTime}
                onChange={handleTimeChange}
              />
            </div>
          </div>

          <div className="reminder-options">
            <label>
              <AlertCircle size={14} />
              Reminder
            </label>
            <select value={selectedReminder} onChange={handleReminderChange}>
              <option value="none">No reminder</option>
              <option value="5min">5 minutes before</option>
              <option value="15min">15 minutes before</option>
              <option value="30min">30 minutes before</option>
              <option value="1hour">1 hour before</option>
              <option value="1day">1 day before</option>
            </select>
          </div>

          <div className="due-date-actions">
            <button
              type="button"
              onClick={() => {
                setSelectedDate('');
                setSelectedTime('');
                setSelectedReminder('none');
                onDateChange('');
                onReminderChange('none');
                setShowPicker(false);
              }}
              className="clear-due-date"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setShowPicker(false)}
              className="save-due-date"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DueDatePicker;





