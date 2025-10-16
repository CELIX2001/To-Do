import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Star,
  Zap,
  Target,
  Calendar,
  Users,
  X,
  Settings,
  Volume2,
  VolumeX,
  Eye,
  EyeOff
} from 'lucide-react';

const SmartNotifications = ({ tasks = [], projects = [] }) => {
  const [notifications, setNotifications] = useState([]);
  const [isEnabled, setIsEnabled] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    overdue: true,
    dueSoon: true,
    dueToday: true,
    completion: true,
    achievements: true,
    reminders: true,
    teamUpdates: true,
    productivity: true
  });

  // Generate smart notifications based on task data
  useEffect(() => {
    const generateNotifications = () => {
      const now = new Date();
      const newNotifications = [];

      // Overdue tasks
      const overdueTasks = tasks.filter(task => 
        task.dueDate && 
        new Date(task.dueDate) < now && 
        !task.completed
      );

      if (overdueTasks.length > 0 && notificationSettings.overdue) {
        newNotifications.push({
          id: 'overdue-tasks',
          type: 'overdue',
          title: 'Overdue Tasks Alert',
          message: `You have ${overdueTasks.length} overdue task${overdueTasks.length > 1 ? 's' : ''}`,
          priority: 'high',
          timestamp: now.toISOString(),
          action: 'view-overdue',
          icon: <AlertTriangle size={20} />,
          color: '#ef4444'
        });
      }

      // Tasks due today
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      const tasksDueToday = tasks.filter(task => 
        task.dueDate && 
        new Date(task.dueDate) <= today && 
        new Date(task.dueDate) >= new Date(today.getFullYear(), today.getMonth(), today.getDate()) &&
        !task.completed
      );

      if (tasksDueToday.length > 0 && notificationSettings.dueToday) {
        newNotifications.push({
          id: 'due-today',
          type: 'due-today',
          title: 'Tasks Due Today',
          message: `${tasksDueToday.length} task${tasksDueToday.length > 1 ? 's' : ''} due today`,
          priority: 'medium',
          timestamp: now.toISOString(),
          action: 'view-today',
          icon: <Calendar size={20} />,
          color: '#f59e0b'
        });
      }

      // Tasks due soon (next 3 days)
      const threeDaysFromNow = new Date();
      threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);
      const tasksDueSoon = tasks.filter(task => 
        task.dueDate && 
        new Date(task.dueDate) > today &&
        new Date(task.dueDate) <= threeDaysFromNow &&
        !task.completed
      );

      if (tasksDueSoon.length > 0 && notificationSettings.dueSoon) {
        newNotifications.push({
          id: 'due-soon',
          type: 'due-soon',
          title: 'Tasks Due Soon',
          message: `${tasksDueSoon.length} task${tasksDueSoon.length > 1 ? 's' : ''} due in the next 3 days`,
          priority: 'low',
          timestamp: now.toISOString(),
          action: 'view-upcoming',
          icon: <Clock size={20} />,
          color: '#3b82f6'
        });
      }

      // Completion achievements
      const completedToday = tasks.filter(task => 
        task.completed && 
        new Date(task.completedAt || task.createdAt).toDateString() === now.toDateString()
      );

      if (completedToday.length > 0 && notificationSettings.completion) {
        newNotifications.push({
          id: 'completion-achievement',
          type: 'achievement',
          title: 'Great Job!',
          message: `You completed ${completedToday.length} task${completedToday.length > 1 ? 's' : ''} today`,
          priority: 'low',
          timestamp: now.toISOString(),
          action: 'view-completed',
          icon: <CheckCircle size={20} />,
          color: '#10b981'
        });
      }

      // Productivity insights
      const productivityScore = calculateProductivityScore();
      if (productivityScore >= 80 && notificationSettings.productivity) {
        newNotifications.push({
          id: 'productivity-high',
          type: 'insight',
          title: 'Excellent Productivity!',
          message: `Your productivity score is ${productivityScore}% - keep it up!`,
          priority: 'low',
          timestamp: now.toISOString(),
          action: 'view-analytics',
          icon: <Star size={20} />,
          color: '#8b5cf6'
        });
      } else if (productivityScore < 50 && notificationSettings.productivity) {
        newNotifications.push({
          id: 'productivity-low',
          type: 'insight',
          title: 'Boost Your Productivity',
          message: `Your productivity score is ${productivityScore}% - try breaking tasks into smaller chunks`,
          priority: 'medium',
          timestamp: now.toISOString(),
          action: 'view-tips',
          icon: <Target size={20} />,
          color: '#f59e0b'
        });
      }

      // Streak achievements
      const streakDays = calculateStreakDays();
      if (streakDays >= 7 && notificationSettings.achievements) {
        newNotifications.push({
          id: 'streak-achievement',
          type: 'achievement',
          title: 'Amazing Streak!',
          message: `You've been productive for ${streakDays} days in a row!`,
          priority: 'low',
          timestamp: now.toISOString(),
          action: 'view-streak',
          icon: <Zap size={20} />,
          color: '#f59e0b'
        });
      }

      setNotifications(newNotifications);
    };

    if (isEnabled) {
      generateNotifications();
    }
  }, [tasks, projects, notificationSettings, isEnabled]);

  const calculateProductivityScore = () => {
    const completedTasks = tasks.filter(task => task.completed);
    const totalTasks = tasks.length;
    
    if (totalTasks === 0) return 0;
    
    const completionRate = (completedTasks.length / totalTasks) * 100;
    const overdueTasks = tasks.filter(task => 
      task.dueDate && new Date(task.dueDate) < new Date() && !task.completed
    );
    
    const overduePenalty = (overdueTasks.length / totalTasks) * 20;
    
    return Math.max(0, Math.round(completionRate - overduePenalty));
  };

  const calculateStreakDays = () => {
    const completedDates = tasks
      .filter(task => task.completed)
      .map(task => new Date(task.completedAt || task.createdAt).toDateString())
      .sort((a, b) => new Date(b) - new Date(a));
    
    let streak = 0;
    let currentDate = new Date();
    
    for (let i = 0; i < 30; i++) {
      const dateStr = currentDate.toDateString();
      if (completedDates.includes(dateStr)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    
    return streak;
  };

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const handleNotificationAction = (action) => {
    // Handle different notification actions
    switch (action) {
      case 'view-overdue':
        console.log('Viewing overdue tasks');
        break;
      case 'view-today':
        console.log('Viewing today\'s tasks');
        break;
      case 'view-upcoming':
        console.log('Viewing upcoming tasks');
        break;
      case 'view-completed':
        console.log('Viewing completed tasks');
        break;
      case 'view-analytics':
        console.log('Viewing analytics');
        break;
      case 'view-tips':
        console.log('Viewing productivity tips');
        break;
      case 'view-streak':
        console.log('Viewing streak details');
        break;
      default:
        break;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return <AlertTriangle size={12} />;
      case 'medium': return <Clock size={12} />;
      case 'low': return <CheckCircle size={12} />;
      default: return <Bell size={12} />;
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now - time;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  return (
    <div className="smart-notifications">
      <div className="notifications-header">
        <div className="header-left">
          <div className="header-icon">
            <Bell size={24} />
            <div className="notification-badge">
              {notifications.length}
            </div>
          </div>
          <div className="header-content">
            <h3>Smart Notifications</h3>
            <p>AI-powered insights and reminders</p>
          </div>
        </div>
        <div className="header-controls">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`control-btn ${isMuted ? 'muted' : ''}`}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="control-btn"
            title="Settings"
          >
            <Settings size={16} />
          </button>
          <button
            onClick={() => setIsEnabled(!isEnabled)}
            className={`control-btn ${isEnabled ? 'enabled' : 'disabled'}`}
            title={isEnabled ? 'Disable' : 'Enable'}
          >
            {isEnabled ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        </div>
      </div>

      {showSettings && (
        <div className="notification-settings">
          <h4>Notification Preferences</h4>
          <div className="settings-grid">
            {Object.entries(notificationSettings).map(([key, value]) => (
              <label key={key} className="setting-item">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setNotificationSettings(prev => ({
                    ...prev,
                    [key]: e.target.checked
                  }))}
                />
                <span className="setting-label">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="notifications-content">
        {!isEnabled ? (
          <div className="notifications-disabled">
            <Bell size={48} className="disabled-icon" />
            <h4>Notifications Disabled</h4>
            <p>Enable notifications to receive smart insights and reminders</p>
            <button
              onClick={() => setIsEnabled(true)}
              className="enable-btn"
            >
              Enable Notifications
            </button>
          </div>
        ) : notifications.length === 0 ? (
          <div className="no-notifications">
            <CheckCircle size={48} className="no-notifications-icon" />
            <h4>All Caught Up!</h4>
            <p>No new notifications at the moment</p>
          </div>
        ) : (
          <div className="notifications-list">
            {notifications.map(notification => (
              <div
                key={notification.id}
                className={`notification-item ${notification.priority}`}
                style={{ borderLeftColor: notification.color }}
              >
                <div className="notification-icon" style={{ color: notification.color }}>
                  {notification.icon}
                </div>
                <div className="notification-content">
                  <div className="notification-header">
                    <h4 className="notification-title">{notification.title}</h4>
                    <div className="notification-meta">
                      <span className="priority-badge" style={{ color: getPriorityColor(notification.priority) }}>
                        {getPriorityIcon(notification.priority)}
                        {notification.priority}
                      </span>
                      <span className="notification-time">
                        {formatTime(notification.timestamp)}
                      </span>
                    </div>
                  </div>
                  <p className="notification-message">{notification.message}</p>
                  <div className="notification-actions">
                    <button
                      onClick={() => handleNotificationAction(notification.action)}
                      className="action-btn"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => dismissNotification(notification.id)}
                      className="dismiss-btn"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartNotifications;




