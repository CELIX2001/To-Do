import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  Moon, 
  Sun, 
  Menu, 
  X,
  ChevronDown,
  LogOut,
  UserCircle,
  Shield,
  HelpCircle
} from 'lucide-react';

const ProfessionalHeader = ({ 
  currentView, 
  onViewChange, 
  user, 
  onLogout, 
  onThemeToggle, 
  isDarkMode,
  notifications = [],
  onSearch,
  searchTerm,
  onSearchChange
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const viewTitles = {
    'tasks': 'Task Management',
    'advanced-dashboard': 'Analytics Dashboard',
    'productivity-insights': 'Productivity Insights',
    'focus-mode': 'Focus Mode',
    'habit-tracker': 'Habit Tracker',
    'projects': 'Project Management',
    'notifications': 'Smart Notifications',
    'customization': 'Workspace Settings',
    'team': 'Team Collaboration',
    'analytics': 'Advanced Reports',
    'calendar': 'Calendar Integration',
    'ai': 'AI Assistant',
    'voice': 'Voice Commands',
    'visualization': 'Data Visualization',
    'collaboration': 'Live Collaboration'
  };

  const getBreadcrumbs = () => {
    const breadcrumbs = ['Dashboard'];
    if (currentView && currentView !== 'tasks') {
      breadcrumbs.push(viewTitles[currentView] || 'Page');
    }
    return breadcrumbs;
  };

  return (
    <header className="professional-header">
      <div className="header-container">
        {/* Left Section */}
        <div className="header-left">
          <button 
            className="mobile-menu-btn"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="header-brand">
            <div className="brand-icon">
              <div className="icon-circle">
                <Shield size={20} />
              </div>
            </div>
            <div className="brand-text">
              <h1>ProductivityHub</h1>
              <span className="brand-subtitle">Professional Task Management</span>
            </div>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="header-center">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search tasks, projects, or anything..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
            <div className="search-shortcut">⌘K</div>
          </div>
        </div>

        {/* Right Section */}
        <div className="header-right">
          {/* Theme Toggle */}
          <button 
            className="header-btn theme-toggle"
            onClick={onThemeToggle}
            title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Notifications */}
          <div className="notifications-container">
            <button 
              className="header-btn notifications-btn"
              onClick={() => setShowNotifications(!showNotifications)}
              title="Notifications"
            >
              <Bell size={20} />
              {notifications.length > 0 && (
                <span className="notification-badge">{notifications.length}</span>
              )}
            </button>
            
            {showNotifications && (
              <div className="notifications-dropdown">
                <div className="dropdown-header">
                  <h3>Notifications</h3>
                  <button className="mark-all-read">Mark all read</button>
                </div>
                <div className="notifications-list">
                  {notifications.length > 0 ? (
                    notifications.slice(0, 5).map((notification, index) => (
                      <div key={index} className="notification-item">
                        <div className="notification-icon">
                          <Bell size={16} />
                        </div>
                        <div className="notification-content">
                          <p className="notification-title">{notification.title}</p>
                          <p className="notification-time">{notification.time}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="no-notifications">
                      <Bell size={32} />
                      <p>No new notifications</p>
                    </div>
                  )}
                </div>
                <div className="dropdown-footer">
                  <button className="view-all-btn">View all notifications</button>
                </div>
              </div>
            )}
          </div>

          {/* Settings */}
          <button 
            className="header-btn settings-btn"
            title="Settings"
          >
            <Settings size={20} />
          </button>

          {/* User Menu */}
          <div className="user-menu-container">
            <button 
              className="user-menu-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <div className="user-avatar">
                <UserCircle size={24} />
              </div>
              <div className="user-info">
                <span className="user-name">{user?.username || 'Guest User'}</span>
                <span className="user-role">Productivity Manager</span>
              </div>
              <ChevronDown size={16} className="chevron" />
            </button>

            {showUserMenu && (
              <div className="user-dropdown">
                <div className="dropdown-header">
                  <div className="user-profile">
                    <div className="profile-avatar">
                      <UserCircle size={32} />
                    </div>
                    <div className="profile-info">
                      <h4>{user?.username || 'Guest User'}</h4>
                      <p>{user?.email || 'guest@productivityhub.com'}</p>
                    </div>
                  </div>
                </div>
                
                <div className="dropdown-menu">
                  <button className="menu-item">
                    <User size={16} />
                    <span>Profile Settings</span>
                  </button>
                  <button className="menu-item">
                    <Shield size={16} />
                    <span>Account Security</span>
                  </button>
                  <button className="menu-item">
                    <HelpCircle size={16} />
                    <span>Help & Support</span>
                  </button>
                  <div className="menu-divider"></div>
                  <button className="menu-item logout" onClick={onLogout}>
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <div className="breadcrumbs-container">
          {getBreadcrumbs().map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="breadcrumb-separator">/</span>}
              <span className={`breadcrumb-item ${index === getBreadcrumbs().length - 1 ? 'active' : ''}`}>
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu">
            <div className="mobile-menu-header">
              <h3>Navigation</h3>
              <button 
                className="close-mobile-menu"
                onClick={() => setShowMobileMenu(false)}
              >
                <X size={24} />
              </button>
            </div>
            <div className="mobile-menu-content">
              {/* Mobile navigation items would go here */}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default ProfessionalHeader;




