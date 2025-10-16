import React, { useState } from 'react';
import { 
  ArrowUpDown, 
  Calendar, 
  Flag, 
  Tag, 
  Clock, 
  BarChart3,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const AdvancedSorting = ({ 
  tasks, 
  onSortChange, 
  onGroupChange, 
  currentSort, 
  currentGroup 
}) => {
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showGroupMenu, setShowGroupMenu] = useState(false);

  const sortOptions = [
    { value: 'created-asc', label: 'Created (Oldest First)', icon: <Clock size={16} /> },
    { value: 'created-desc', label: 'Created (Newest First)', icon: <Clock size={16} /> },
    { value: 'due-date-asc', label: 'Due Date (Earliest First)', icon: <Calendar size={16} /> },
    { value: 'due-date-desc', label: 'Due Date (Latest First)', icon: <Calendar size={16} /> },
    { value: 'priority-asc', label: 'Priority (Low to High)', icon: <Flag size={16} /> },
    { value: 'priority-desc', label: 'Priority (High to Low)', icon: <Flag size={16} /> },
    { value: 'alphabetical-asc', label: 'Alphabetical (A-Z)', icon: <ArrowUpDown size={16} /> },
    { value: 'alphabetical-desc', label: 'Alphabetical (Z-A)', icon: <ArrowUpDown size={16} /> },
    { value: 'completion-asc', label: 'Completion (Incomplete First)', icon: <BarChart3 size={16} /> },
    { value: 'completion-desc', label: 'Completion (Complete First)', icon: <BarChart3 size={16} /> }
  ];

  const groupOptions = [
    { value: 'none', label: 'No Grouping', icon: <BarChart3 size={16} /> },
    { value: 'category', label: 'Group by Category', icon: <Tag size={16} /> },
    { value: 'priority', label: 'Group by Priority', icon: <Flag size={16} /> },
    { value: 'due-date', label: 'Group by Due Date', icon: <Calendar size={16} /> },
    { value: 'completion', label: 'Group by Completion', icon: <BarChart3 size={16} /> },
    { value: 'created-date', label: 'Group by Created Date', icon: <Clock size={16} /> }
  ];

  const getCurrentSortLabel = () => {
    const option = sortOptions.find(opt => opt.value === currentSort);
    return option ? option.label : 'Sort by...';
  };

  const getCurrentGroupLabel = () => {
    const option = groupOptions.find(opt => opt.value === currentGroup);
    return option ? option.label : 'Group by...';
  };

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setShowSortMenu(false);
  };

  const handleGroupSelect = (groupValue) => {
    onGroupChange(groupValue);
    setShowGroupMenu(false);
  };

  const getGroupedTasks = () => {
    if (currentGroup === 'none') {
      return { 'All Tasks': tasks };
    }

    const grouped = {};
    
    tasks.forEach(task => {
      let groupKey = 'Uncategorized';
      
      switch (currentGroup) {
        case 'category':
          groupKey = task.category || 'Uncategorized';
          break;
        case 'priority':
          groupKey = task.priority ? `${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority` : 'No Priority';
          break;
        case 'due-date':
          if (task.dueDate) {
            const date = new Date(task.dueDate);
            const today = new Date();
            const diffTime = date - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays < 0) {
              groupKey = 'Overdue';
            } else if (diffDays === 0) {
              groupKey = 'Due Today';
            } else if (diffDays === 1) {
              groupKey = 'Due Tomorrow';
            } else if (diffDays <= 7) {
              groupKey = 'Due This Week';
            } else {
              groupKey = 'Due Later';
            }
          } else {
            groupKey = 'No Due Date';
          }
          break;
        case 'completion':
          groupKey = task.completed ? 'Completed' : 'Active';
          break;
        case 'created-date':
          if (task.createdAt) {
            const date = new Date(task.createdAt);
            const today = new Date();
            const diffTime = today - date;
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays === 0) {
              groupKey = 'Created Today';
            } else if (diffDays === 1) {
              groupKey = 'Created Yesterday';
            } else if (diffDays <= 7) {
              groupKey = 'Created This Week';
            } else if (diffDays <= 30) {
              groupKey = 'Created This Month';
            } else {
              groupKey = 'Created Earlier';
            }
          } else {
            groupKey = 'Unknown Date';
          }
          break;
      }
      
      if (!grouped[groupKey]) {
        grouped[groupKey] = [];
      }
      grouped[groupKey].push(task);
    });

    return grouped;
  };

  const getSortedTasks = (taskList) => {
    const sortedTasks = [...taskList];
    
    switch (currentSort) {
      case 'created-asc':
        return sortedTasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      case 'created-desc':
        return sortedTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case 'due-date-asc':
        return sortedTasks.sort((a, b) => {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
      case 'due-date-desc':
        return sortedTasks.sort((a, b) => {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return -1;
          if (!b.dueDate) return 1;
          return new Date(b.dueDate) - new Date(a.dueDate);
        });
      case 'priority-asc':
        const priorityOrder = { low: 1, medium: 2, high: 3 };
        return sortedTasks.sort((a, b) => {
          const aPriority = priorityOrder[a.priority] || 0;
          const bPriority = priorityOrder[b.priority] || 0;
          return aPriority - bPriority;
        });
      case 'priority-desc':
        const priorityOrderDesc = { high: 1, medium: 2, low: 3 };
        return sortedTasks.sort((a, b) => {
          const aPriority = priorityOrderDesc[a.priority] || 0;
          const bPriority = priorityOrderDesc[b.priority] || 0;
          return aPriority - bPriority;
        });
      case 'alphabetical-asc':
        return sortedTasks.sort((a, b) => a.text.localeCompare(b.text));
      case 'alphabetical-desc':
        return sortedTasks.sort((a, b) => b.text.localeCompare(a.text));
      case 'completion-asc':
        return sortedTasks.sort((a, b) => a.completed - b.completed);
      case 'completion-desc':
        return sortedTasks.sort((a, b) => b.completed - a.completed);
      default:
        return sortedTasks;
    }
  };

  const groupedTasks = getGroupedTasks();

  return (
    <div className="advanced-sorting">
      <div className="sorting-controls">
        <div className="sort-group">
          <div className="dropdown">
            <button
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="sort-btn"
            >
              <ArrowUpDown size={16} />
              {getCurrentSortLabel()}
              {showSortMenu ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            
            {showSortMenu && (
              <div className="sort-menu">
                {sortOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleSortSelect(option.value)}
                    className={`sort-option ${currentSort === option.value ? 'active' : ''}`}
                  >
                    {option.icon}
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="group-controls">
          <div className="dropdown">
            <button
              onClick={() => setShowGroupMenu(!showGroupMenu)}
              className="group-btn"
            >
              <BarChart3 size={16} />
              {getCurrentGroupLabel()}
              {showGroupMenu ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            
            {showGroupMenu && (
              <div className="group-menu">
                {groupOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleGroupSelect(option.value)}
                    className={`group-option ${currentGroup === option.value ? 'active' : ''}`}
                  >
                    {option.icon}
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {currentGroup !== 'none' && (
        <div className="grouped-tasks">
          {Object.entries(groupedTasks).map(([groupName, groupTasks]) => (
            <div key={groupName} className="task-group">
              <div className="group-header">
                <h4>{groupName}</h4>
                <span className="group-count">{groupTasks.length} tasks</span>
              </div>
              <div className="group-tasks">
                {getSortedTasks(groupTasks).map(task => (
                  <div key={task.id} className="group-task-item">
                    <div className="task-content">
                      <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                        {task.text}
                      </span>
                      <div className="task-meta">
                        {task.category && (
                          <span className="task-category">{task.category}</span>
                        )}
                        {task.priority && (
                          <span className={`task-priority ${task.priority}`}>
                            {task.priority}
                          </span>
                        )}
                        {task.dueDate && (
                          <span className="task-due-date">
                            {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="task-status">
                      {task.completed ? (
                        <span className="status-completed">✓</span>
                      ) : (
                        <span className="status-pending">○</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdvancedSorting;





