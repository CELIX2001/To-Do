import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  Trash2, 
  Archive, 
  Tag, 
  Flag, 
  Calendar,
  Download,
  Upload,
  MoreHorizontal
} from 'lucide-react';

const BulkOperations = ({ 
  tasks, 
  selectedTasks, 
  onSelectionChange, 
  onBulkAction,
  onExport,
  onImport 
}) => {
  const [showBulkMenu, setShowBulkMenu] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [showPriorityMenu, setShowPriorityMenu] = useState(false);
  const [showDueDateMenu, setShowDueDateMenu] = useState(false);

  const isAllSelected = tasks.length > 0 && selectedTasks.length === tasks.length;
  const isPartiallySelected = selectedTasks.length > 0 && selectedTasks.length < tasks.length;

  const handleSelectAll = () => {
    if (isAllSelected) {
      onSelectionChange([]);
    } else {
      onSelectionChange(tasks.map(task => task.id));
    }
  };

  const handleBulkAction = (action, value = null) => {
    onBulkAction(action, value, selectedTasks);
    setShowBulkMenu(false);
    setShowCategoryMenu(false);
    setShowPriorityMenu(false);
    setShowDueDateMenu(false);
  };

  const categories = ['Work', 'Personal', 'Shopping', 'Health', 'Learning', 'Travel', 'Quick'];
  const priorities = [
    { value: 'low', label: 'Low Priority', color: '#4caf50' },
    { value: 'medium', label: 'Medium Priority', color: '#ff9800' },
    { value: 'high', label: 'High Priority', color: '#f44336' }
  ];

  if (tasks.length === 0) return null;

  return (
    <div className="bulk-operations">
      <div className="bulk-controls">
        <div className="selection-controls">
          <button
            onClick={handleSelectAll}
            className={`select-all-btn ${isAllSelected ? 'all-selected' : isPartiallySelected ? 'partial-selected' : ''}`}
            title={isAllSelected ? 'Deselect All' : 'Select All'}
          >
            {isAllSelected ? <CheckSquare size={16} /> : <Square size={16} />}
            {isAllSelected ? 'All' : isPartiallySelected ? `${selectedTasks.length}` : 'All'}
          </button>
          
          {selectedTasks.length > 0 && (
            <span className="selected-count">
              {selectedTasks.length} selected
            </span>
          )}
        </div>

        {selectedTasks.length > 0 && (
          <div className="bulk-actions">
            <button
              onClick={() => handleBulkAction('complete')}
              className="bulk-action-btn complete"
              title="Mark as Complete"
            >
              <CheckSquare size={16} />
            </button>
            
            <button
              onClick={() => handleBulkAction('delete')}
              className="bulk-action-btn delete"
              title="Delete Selected"
            >
              <Trash2 size={16} />
            </button>
            
            <button
              onClick={() => handleBulkAction('archive')}
              className="bulk-action-btn archive"
              title="Archive Selected"
            >
              <Archive size={16} />
            </button>

            <div className="dropdown-menu">
              <button
                onClick={() => setShowBulkMenu(!showBulkMenu)}
                className="bulk-menu-btn"
                title="More Actions"
              >
                <MoreHorizontal size={16} />
              </button>

              {showBulkMenu && (
                <div className="bulk-menu">
                  <div className="menu-section">
                    <button
                      onClick={() => setShowCategoryMenu(!showCategoryMenu)}
                      className="menu-item"
                    >
                      <Tag size={16} />
                      Set Category
                    </button>
                    {showCategoryMenu && (
                      <div className="submenu">
                        {categories.map(category => (
                          <button
                            key={category}
                            onClick={() => handleBulkAction('category', category)}
                            className="submenu-item"
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="menu-section">
                    <button
                      onClick={() => setShowPriorityMenu(!showPriorityMenu)}
                      className="menu-item"
                    >
                      <Flag size={16} />
                      Set Priority
                    </button>
                    {showPriorityMenu && (
                      <div className="submenu">
                        {priorities.map(priority => (
                          <button
                            key={priority.value}
                            onClick={() => handleBulkAction('priority', priority.value)}
                            className="submenu-item"
                            style={{ color: priority.color }}
                          >
                            {priority.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="menu-section">
                    <button
                      onClick={() => setShowDueDateMenu(!showDueDateMenu)}
                      className="menu-item"
                    >
                      <Calendar size={16} />
                      Set Due Date
                    </button>
                    {showDueDateMenu && (
                      <div className="submenu">
                        <button
                          onClick={() => handleBulkAction('dueDate', 'today')}
                          className="submenu-item"
                        >
                          Today
                        </button>
                        <button
                          onClick={() => handleBulkAction('dueDate', 'tomorrow')}
                          className="submenu-item"
                        >
                          Tomorrow
                        </button>
                        <button
                          onClick={() => handleBulkAction('dueDate', 'week')}
                          className="submenu-item"
                        >
                          This Week
                        </button>
                        <button
                          onClick={() => handleBulkAction('dueDate', 'month')}
                          className="submenu-item"
                        >
                          This Month
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="menu-divider" />
                  
                  <div className="menu-section">
                    <button
                      onClick={() => handleBulkAction('duplicate')}
                      className="menu-item"
                    >
                      <Square size={16} />
                      Duplicate
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="import-export">
          <button
            onClick={onExport}
            className="action-btn export"
            title="Export Tasks"
          >
            <Download size={16} />
          </button>
          <button
            onClick={onImport}
            className="action-btn import"
            title="Import Tasks"
          >
            <Upload size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkOperations;





