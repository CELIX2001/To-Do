import React, { useState } from 'react';
import { useTasks } from '../contexts/TaskContext';
import DueDatePicker from './DueDatePicker';
import Subtasks from './Subtasks';
import TimeTracker from './TimeTracker';
import TaskSharing from './TaskSharing';
import FileAttachments from './FileAttachments';
import { Edit2, Trash2, Check, X, Tag, Flag, Calendar, Clock, ChevronDown, ChevronRight, Share2, Paperclip } from 'lucide-react';

const TaskItem = ({ task }) => {
  const { editTask, deleteTask, toggleTask, updateSubtasks, updateTimeSpent } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editCategory, setEditCategory] = useState(task.category || '');
  const [editPriority, setEditPriority] = useState(task.priority || 'medium');
  const [editDueDate, setEditDueDate] = useState(task.dueDate || '');
  const [editReminder, setEditReminder] = useState(task.reminder || 'none');
  const [attachments, setAttachments] = useState(task.attachments || []);

  const handleShare = (taskId, shareLink) => {
    // Update task with sharing info
    editTask(taskId, task.text, task.category, task.priority, task.dueDate, task.reminder);
    console.log('Task shared:', shareLink);
  };

  const handleUnshare = (taskId) => {
    // Remove sharing info
    console.log('Task unshared:', taskId);
  };

  const handleAttachmentsChange = (newAttachments) => {
    setAttachments(newAttachments);
    // Update task with new attachments
    editTask(task.id, task.text, task.category, task.priority, task.dueDate, task.reminder, task.subtasks, task.timeSpent, newAttachments);
  };

  const priorityColors = {
    low: '#4caf50',
    medium: '#ff9800',
    high: '#f44336'
  };

  const priorityLabels = {
    low: 'Low',
    medium: 'Medium',
    high: 'High'
  };

  const handleEdit = () => {
    if (editText.trim() && editText !== task.text) {
      editTask(task.id, editText, editCategory, editPriority, editDueDate, editReminder);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setEditCategory(task.category || '');
    setEditPriority(task.priority || 'medium');
    setEditDueDate(task.dueDate || '');
    setEditReminder(task.reminder || 'none');
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''} priority-${task.priority || 'medium'}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="task-checkbox"
      />
      
      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            autoFocus
            maxLength={200}
            className="edit-text-input"
          />
          <div className="edit-meta">
            <input
              type="text"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              placeholder="Category (optional)"
              maxLength={30}
              className="edit-category-input"
            />
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className="edit-priority-select"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
          <DueDatePicker
            dueDate={editDueDate}
            onDateChange={setEditDueDate}
            onReminderChange={setEditReminder}
            reminder={editReminder}
          />
          <div className="edit-actions">
            <button onClick={handleEdit} title="Save">
              <Check size={16} />
            </button>
            <button onClick={handleCancel} className="cancel-btn" title="Cancel">
              <X size={16} />
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-content">
            <div className="task-header">
              <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                {task.text}
              </span>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="expand-btn"
                title={isExpanded ? 'Collapse' : 'Expand'}
              >
                {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
            </div>
            
            <div className="task-meta">
              {task.category && (
                <span className="task-category">
                  <Tag size={14} />
                  {task.category}
                </span>
              )}
              <span 
                className="task-priority"
                style={{ color: priorityColors[task.priority || 'medium'] }}
              >
                <Flag size={14} />
                {priorityLabels[task.priority || 'medium']}
              </span>
              {task.dueDate && (
                <span className="task-due-date">
                  <Calendar size={14} />
                  {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
              {task.timeSpent > 0 && (
                <span className="task-time">
                  <Clock size={14} />
                  {Math.floor(task.timeSpent / 3600)}h {Math.floor((task.timeSpent % 3600) / 60)}m
                </span>
              )}
            </div>

            {isExpanded && (
              <div className="task-details">
                <Subtasks
                  subtasks={task.subtasks || []}
                  onSubtasksChange={(subtasks) => updateSubtasks(task.id, subtasks)}
                  taskId={task.id}
                />
                <TimeTracker
                  taskId={task.id}
                  onTimeUpdate={(timeSpent, sessions) => updateTimeSpent(task.id, timeSpent)}
                />
                <FileAttachments
                  taskId={task.id}
                  attachments={attachments}
                  onAttachmentsChange={handleAttachmentsChange}
                />
              </div>
            )}
          </div>
          
          <div className="task-actions">
            <TaskSharing 
              task={task}
              onShare={handleShare}
              onUnshare={handleUnshare}
            />
            <button
              onClick={() => setIsEditing(true)}
              className="edit-btn"
              title="Edit task"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="delete-btn"
              title="Delete task"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskItem;