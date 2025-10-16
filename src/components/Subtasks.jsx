import React, { useState } from 'react';
import { Plus, Check, X, ChevronDown, ChevronRight } from 'lucide-react';

const Subtasks = ({ subtasks = [], onSubtasksChange, taskId }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [newSubtask, setNewSubtask] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const addSubtask = () => {
    if (newSubtask.trim()) {
      const subtask = {
        id: Date.now().toString(),
        text: newSubtask.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      onSubtasksChange([...subtasks, subtask]);
      setNewSubtask('');
      setIsAdding(false);
    }
  };

  const toggleSubtask = (subtaskId) => {
    const updated = subtasks.map(subtask =>
      subtask.id === subtaskId
        ? { ...subtask, completed: !subtask.completed }
        : subtask
    );
    onSubtasksChange(updated);
  };

  const deleteSubtask = (subtaskId) => {
    const updated = subtasks.filter(subtask => subtask.id !== subtaskId);
    onSubtasksChange(updated);
  };

  const editSubtask = (subtaskId, newText) => {
    if (newText.trim()) {
      const updated = subtasks.map(subtask =>
        subtask.id === subtaskId
          ? { ...subtask, text: newText.trim() }
          : subtask
      );
      onSubtasksChange(updated);
    }
  };

  const completedCount = subtasks.filter(s => s.completed).length;
  const totalCount = subtasks.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  if (totalCount === 0 && !isAdding) {
    return (
      <div className="subtasks-container">
        <button
          onClick={() => setIsAdding(true)}
          className="add-subtasks-btn"
        >
          <Plus size={14} />
          Add subtasks
        </button>
      </div>
    );
  }

  return (
    <div className="subtasks-container">
      <div className="subtasks-header" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="subtasks-title">
          {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <span>Subtasks ({completedCount}/{totalCount})</span>
        </div>
        <div className="subtasks-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="progress-text">{progress}%</span>
        </div>
      </div>

      {isExpanded && (
        <div className="subtasks-list">
          {subtasks.map(subtask => (
            <SubtaskItem
              key={subtask.id}
              subtask={subtask}
              onToggle={toggleSubtask}
              onDelete={deleteSubtask}
              onEdit={editSubtask}
            />
          ))}
          
          {isAdding && (
            <div className="add-subtask-form">
              <input
                type="text"
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
                placeholder="Add subtask..."
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addSubtask();
                  if (e.key === 'Escape') {
                    setIsAdding(false);
                    setNewSubtask('');
                  }
                }}
              />
              <div className="subtask-actions">
                <button onClick={addSubtask} className="save-subtask">
                  <Check size={14} />
                </button>
                <button 
                  onClick={() => {
                    setIsAdding(false);
                    setNewSubtask('');
                  }} 
                  className="cancel-subtask"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          )}
          
          {!isAdding && (
            <button
              onClick={() => setIsAdding(true)}
              className="add-more-subtasks"
            >
              <Plus size={14} />
              Add more
            </button>
          )}
        </div>
      )}
    </div>
  );
};

const SubtaskItem = ({ subtask, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(subtask.text);

  const handleEdit = () => {
    if (editText.trim() && editText !== subtask.text) {
      onEdit(subtask.id, editText);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleEdit();
    if (e.key === 'Escape') {
      setEditText(subtask.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={`subtask-item ${subtask.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={subtask.completed}
        onChange={() => onToggle(subtask.id)}
        className="subtask-checkbox"
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleEdit}
          className="subtask-edit-input"
          autoFocus
        />
      ) : (
        <span 
          className="subtask-text"
          onDoubleClick={() => setIsEditing(true)}
        >
          {subtask.text}
        </span>
      )}
      
      <div className="subtask-actions">
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="edit-subtask"
            title="Edit subtask"
          >
            ✏️
          </button>
        )}
        <button
          onClick={() => onDelete(subtask.id)}
          className="delete-subtask"
          title="Delete subtask"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  );
};

export default Subtasks;
