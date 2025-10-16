import React, { useState } from 'react';
import { useTasks } from '../contexts/TaskContext';
import TaskItem from './TaskItem';
import TaskFilters from './TaskFilters';
import BulkOperations from './BulkOperations';
import AdvancedSorting from './AdvancedSorting';
import Notifications from './Notifications';
import { CheckCircle, Circle, BarChart3 } from 'lucide-react';

const TaskList = () => {
  const { 
    tasks, 
    allTasks, 
    searchTerm, 
    filterType, 
    setSearchTerm, 
    setFilterType, 
    clearCompleted, 
    isLoading,
    deleteTask,
    toggleTask,
    editTask
  } = useTasks();
  
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [sortBy, setSortBy] = useState('created-desc');
  const [groupBy, setGroupBy] = useState('none');

  if (isLoading) {
    return (
      <div className="empty-state">
        <p>Loading tasks...</p>
      </div>
    );
  }

  const completedTasks = allTasks.filter(task => task.completed);
  const activeTasks = allTasks.filter(task => !task.completed);
  const totalTasks = allTasks.length;

  const getTaskStats = () => {
    const completed = completedTasks.length;
    const active = activeTasks.length;
    const completionRate = totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;
    
    return { completed, active, total: totalTasks, completionRate };
  };

  const stats = getTaskStats();

  const handleBulkAction = (action, value, taskIds) => {
    switch (action) {
      case 'complete':
        taskIds.forEach(id => toggleTask(id));
        break;
      case 'delete':
        taskIds.forEach(id => deleteTask(id));
        break;
      case 'category':
        taskIds.forEach(id => {
          const task = allTasks.find(t => t.id === id);
          if (task) editTask(id, task.text, value, task.priority, task.dueDate, task.reminder);
        });
        break;
      case 'priority':
        taskIds.forEach(id => {
          const task = allTasks.find(t => t.id === id);
          if (task) editTask(id, task.text, task.category, value, task.dueDate, task.reminder);
        });
        break;
      case 'dueDate':
        const dueDate = calculateDueDate(value);
        taskIds.forEach(id => {
          const task = allTasks.find(t => t.id === id);
          if (task) editTask(id, task.text, task.category, task.priority, dueDate, task.reminder);
        });
        break;
      case 'duplicate':
        taskIds.forEach(id => {
          const task = allTasks.find(t => t.id === id);
          if (task) {
            // This would need to be implemented in the context
            console.log('Duplicate task:', task);
          }
        });
        break;
    }
    setSelectedTasks([]);
  };

  const calculateDueDate = (value) => {
    const now = new Date();
    switch (value) {
      case 'today':
        return now.toISOString();
      case 'tomorrow':
        now.setDate(now.getDate() + 1);
        return now.toISOString();
      case 'week':
        now.setDate(now.getDate() + 7);
        return now.toISOString();
      case 'month':
        now.setMonth(now.getMonth() + 1);
        return now.toISOString();
      default:
        return '';
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(allTasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'tasks-export.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const importedTasks = JSON.parse(e.target.result);
            console.log('Imported tasks:', importedTasks);
            // This would need to be implemented in the context
          } catch (error) {
            console.error('Error importing tasks:', error);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  if (tasks.length === 0 && !searchTerm && filterType === 'all') {
    return (
      <div className="empty-state">
        <Circle size={48} style={{ margin: '0 auto 20px', color: '#ccc' }} />
        <h3>No tasks yet</h3>
        <p>Add your first task above to get started!</p>
      </div>
    );
  }

  if (tasks.length === 0 && (searchTerm || filterType !== 'all')) {
    return (
      <div className="empty-state">
        <Circle size={48} style={{ margin: '0 auto 20px', color: '#ccc' }} />
        <h3>No tasks found</h3>
        <p>
          {searchTerm 
            ? `No tasks match "${searchTerm}"` 
            : `No ${filterType} tasks found`
          }
        </p>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <TaskFilters
        onFilterChange={setFilterType}
        onSearchChange={setSearchTerm}
        searchTerm={searchTerm}
        filterType={filterType}
      />
      
      <BulkOperations
        tasks={tasks}
        selectedTasks={selectedTasks}
        onSelectionChange={setSelectedTasks}
        onBulkAction={handleBulkAction}
        onExport={handleExport}
        onImport={handleImport}
      />

      <AdvancedSorting
        tasks={tasks}
        onSortChange={setSortBy}
        onGroupChange={setGroupBy}
        currentSort={sortBy}
        currentGroup={groupBy}
      />

      <Notifications
        tasks={allTasks}
        onNotificationDismiss={(notificationId) => {
          console.log('Notification dismissed:', notificationId);
        }}
      />

      {totalTasks > 0 && (
        <div className="task-stats">
          <div className="stat-item">
            <BarChart3 size={16} />
            <span>Total: {stats.total}</span>
          </div>
          <div className="stat-item">
            <Circle size={16} />
            <span>Active: {stats.active}</span>
          </div>
          <div className="stat-item">
            <CheckCircle size={16} />
            <span>Completed: {stats.completed}</span>
          </div>
          <div className="stat-item">
            <span>Progress: {stats.completionRate}%</span>
          </div>
        </div>
      )}

      <div className="task-list">
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>

      {completedTasks.length > 0 && filterType !== 'active' && (
        <div className="completed-section">
          <div className="completed-header">
            <h4>
              <CheckCircle size={16} />
              Completed Tasks ({completedTasks.length})
            </h4>
            <button onClick={clearCompleted} className="clear-completed-btn">
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;
