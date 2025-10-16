import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  X, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Calendar,
  Settings,
  Volume2,
  VolumeX
} from 'lucide-react';

const Notifications = ({ tasks, onNotificationDismiss }) => {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    dueDateReminders: true,
    overdueAlerts: true,
    completionCelebrations: true,
    soundEnabled: true,
    desktopNotifications: true
  });

  useEffect(() => {
    checkForNotifications();
    const interval = setInterval(checkForNotifications, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [tasks]);

  const checkForNotifications = () => {
    const newNotifications = [];
    const now = new Date();

    tasks.forEach(task => {
      if (task.dueDate && !task.completed) {
        const dueDate = new Date(task.dueDate);
        const timeDiff = dueDate - now;
        const hoursUntilDue = timeDiff / (1000 * 60 * 60);

        // Overdue tasks
        if (timeDiff < 0 && notificationSettings.overdueAlerts) {
          const overdueHours = Math.abs(hoursUntilDue);
          if (overdueHours <= 24) { // Only show if overdue by less than 24 hours
            newNotifications.push({
              id: `overdue-${task.id}`,
              type: 'overdue',
              title: 'Task Overdue',
              message: `"${task.text}" was due ${Math.floor(overdueHours)} hours ago`,
              taskId: task.id,
              priority: 'high',
              timestamp: now
            });
          }
        }
        // Due soon (within 1 hour)
        else if (hoursUntilDue <= 1 && hoursUntilDue > 0 && notificationSettings.dueDateReminders) {
          newNotifications.push({
            id: `due-soon-${task.id}`,
            type: 'due-soon',
            title: 'Task Due Soon',
            message: `"${task.text}" is due in ${Math.floor(hoursUntilDue * 60)} minutes`,
            taskId: task.id,
            priority: 'medium',
            timestamp: now
          });
        }
        // Due today
        else if (hoursUntilDue <= 24 && hoursUntilDue > 0 && notificationSettings.dueDateReminders) {
          const isNewDay = !notifications.some(n => n.id === `due-today-${task.id}`);
          if (isNewDay) {
            newNotifications.push({
              id: `due-today-${task.id}`,
              type: 'due-today',
              title: 'Task Due Today',
              message: `"${task.text}" is due today`,
              taskId: task.id,
              priority: 'medium',
              timestamp: now
            });
          }
        }
      }

      // Completion celebrations
      if (task.completed && notificationSettings.completionCelebrations) {
        const completedRecently = now - new Date(task.completedAt || task.updatedAt) < 300000; // 5 minutes
        if (completedRecently) {
          newNotifications.push({
            id: `completed-${task.id}`,
            type: 'completed',
            title: 'Task Completed!',
            message: `Great job completing "${task.text}"!`,
            taskId: task.id,
            priority: 'low',
            timestamp: now
          });
        }
      }
    });

    // Remove old notifications (older than 1 hour)
    const filteredNotifications = newNotifications.filter(notification => {
      const notificationAge = now - notification.timestamp;
      return notificationAge < 3600000; // 1 hour
    });

    setNotifications(prev => {
      const existingIds = prev.map(n => n.id);
      const newOnes = filteredNotifications.filter(n => !existingIds.includes(n.id));
      return [...prev, ...newOnes].slice(-10); // Keep only last 10 notifications
    });

    // Show desktop notification if enabled
    if (notificationSettings.desktopNotifications && newNotifications.length > 0) {
      newNotifications.forEach(notification => {
        if (Notification.permission === 'granted') {
          new Notification(notification.title, {
            body: notification.message,
            icon: '/favicon.ico',
            tag: notification.id
          });
        }
      });
    }
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setNotificationSettings(prev => ({ ...prev, desktopNotifications: true }));
      }
    }
  };

  const dismissNotification = (notificationId) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
    onNotificationDismiss?.(notificationId);
  };

  const dismissAllNotifications = () => {
    setNotifications([]);
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'overdue':
        return <AlertCircle size={16} className="text-red-500" />;
      case 'due-soon':
        return <Clock size={16} className="text-orange-500" />;
      case 'due-today':
        return <Calendar size={16} className="text-blue-500" />;
      case 'completed':
        return <CheckCircle size={16} className="text-green-500" />;
      default:
        return <Bell size={16} />;
    }
  };

  const getNotificationClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'notification-high';
      case 'medium':
        return 'notification-medium';
      case 'low':
        return 'notification-low';
      default:
        return '';
    }
  };

  return (
    <div className="notifications-container">
      <button
        onClick={() => setShowNotifications(!showNotifications)}
        className="notifications-toggle"
        title="Notifications"
      >
        <Bell size={16} />
        {notifications.length > 0 && (
          <span className="notification-badge">{notifications.length}</span>
        )}
      </button>

      {showNotifications && (
        <div className="notifications-panel">
          <div className="notifications-header">
            <h4>Notifications</h4>
            <div className="header-actions">
              <button
                onClick={() => setNotificationSettings(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
                className="sound-toggle"
                title={notificationSettings.soundEnabled ? 'Mute' : 'Unmute'}
              >
                {notificationSettings.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
              <button
                onClick={dismissAllNotifications}
                className="dismiss-all"
                title="Dismiss All"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="notifications-list">
            {notifications.length === 0 ? (
              <div className="no-notifications">
                <Bell size={32} className="text-gray-400" />
                <p>No notifications</p>
                <p className="text-sm text-gray-500">You're all caught up!</p>
              </div>
            ) : (
              notifications.map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item ${getNotificationClass(notification.priority)}`}
                >
                  <div className="notification-icon">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="notification-content">
                    <h5>{notification.title}</h5>
                    <p>{notification.message}</p>
                    <span className="notification-time">
                      {new Date(notification.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <button
                    onClick={() => dismissNotification(notification.id)}
                    className="dismiss-notification"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="notifications-footer">
            <button
              onClick={requestNotificationPermission}
              className="enable-desktop-notifications"
            >
              <Settings size={16} />
              Enable Desktop Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;





