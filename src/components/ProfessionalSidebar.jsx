import React, { useState } from 'react';
import { 
  CheckSquare, 
  BarChart3, 
  Brain, 
  Zap, 
  Activity, 
  FolderOpen, 
  Bell, 
  Settings, 
  Users, 
  Calendar, 
  Mic, 
  PieChart, 
  MessageSquare,
  ChevronRight,
  Plus,
  Star,
  Clock,
  Target,
  TrendingUp
} from 'lucide-react';

const ProfessionalSidebar = ({ 
  currentView, 
  onViewChange, 
  isCollapsed, 
  onToggleCollapse,
  user,
  stats = {}
}) => {
  const [expandedSections, setExpandedSections] = useState({
    productivity: true,
    management: true,
    collaboration: false,
    tools: false
  });

  const navigationSections = [
    {
      id: 'productivity',
      title: 'Productivity',
      icon: <Target size={20} />,
      items: [
        { id: 'tasks', label: 'Tasks', icon: <CheckSquare size={18} />, badge: stats.tasks || 0 },
        { id: 'advanced-dashboard', label: 'Analytics', icon: <BarChart3 size={18} />, badge: stats.analytics || 0 },
        { id: 'productivity-insights', label: 'Insights', icon: <Brain size={18} />, badge: stats.insights || 0 },
        { id: 'focus-mode', label: 'Focus Mode', icon: <Zap size={18} />, badge: stats.focus || 0 },
        { id: 'habit-tracker', label: 'Habits', icon: <Activity size={18} />, badge: stats.habits || 0 }
      ]
    },
    {
      id: 'management',
      title: 'Management',
      icon: <FolderOpen size={20} />,
      items: [
        { id: 'projects', label: 'Projects', icon: <FolderOpen size={18} />, badge: stats.projects || 0 },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={18} />, badge: stats.notifications || 0 },
        { id: 'customization', label: 'Workspace', icon: <Settings size={18} /> },
        { id: 'analytics', label: 'Reports', icon: <TrendingUp size={18} /> },
        { id: 'calendar', label: 'Calendar', icon: <Calendar size={18} /> }
      ]
    },
    {
      id: 'collaboration',
      title: 'Collaboration',
      icon: <Users size={20} />,
      items: [
        { id: 'team', label: 'Team', icon: <Users size={18} />, badge: stats.team || 0 },
        { id: 'collaboration', label: 'Live Chat', icon: <MessageSquare size={18} />, badge: stats.chat || 0 }
      ]
    },
    {
      id: 'tools',
      title: 'AI & Tools',
      icon: <Brain size={20} />,
      items: [
        { id: 'ai', label: 'AI Assistant', icon: <Brain size={18} />, badge: stats.ai || 0 },
        { id: 'voice', label: 'Voice Commands', icon: <Mic size={18} /> },
        { id: 'visualization', label: 'Data Viz', icon: <PieChart size={18} /> }
      ]
    }
  ];

  const quickActions = [
    { id: 'new-task', label: 'New Task', icon: <Plus size={16} />, color: '#10b981' },
    { id: 'new-project', label: 'New Project', icon: <Plus size={16} />, color: '#3b82f6' },
    { id: 'focus-session', label: 'Focus Session', icon: <Zap size={16} />, color: '#f59e0b' },
    { id: 'add-habit', label: 'Add Habit', icon: <Activity size={16} />, color: '#8b5cf6' }
  ];

  const recentItems = [
    { id: 'recent-1', label: 'Q4 Planning Project', type: 'project', time: '2 hours ago' },
    { id: 'recent-2', label: 'Design System Update', type: 'task', time: '4 hours ago' },
    { id: 'recent-3', label: 'Team Standup', type: 'meeting', time: '1 day ago' },
    { id: 'recent-4', label: 'Code Review', type: 'task', time: '2 days ago' }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleQuickAction = (actionId) => {
    // Handle quick actions
    console.log('Quick action:', actionId);
  };

  return (
    <aside className={`professional-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-content">
        {/* User Profile Section */}
        <div className="sidebar-user">
          <div className="user-avatar">
            <div className="avatar-circle">
              <span>{user?.username?.charAt(0)?.toUpperCase() || 'G'}</span>
            </div>
            <div className="user-status online"></div>
          </div>
          <div className="user-details">
            <h4>{user?.username || 'Guest User'}</h4>
            <p>Productivity Manager</p>
          </div>
          <button 
            className="collapse-btn"
            onClick={onToggleCollapse}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Quick Actions */}
        {!isCollapsed && (
          <div className="quick-actions">
            <h5>Quick Actions</h5>
            <div className="actions-grid">
              {quickActions.map(action => (
                <button
                  key={action.id}
                  className="quick-action-btn"
                  onClick={() => handleQuickAction(action.id)}
                  style={{ '--action-color': action.color }}
                >
                  <div className="action-icon" style={{ backgroundColor: action.color }}>
                    {action.icon}
                  </div>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Sections */}
        <nav className="sidebar-navigation">
          {navigationSections.map(section => (
            <div key={section.id} className="nav-section">
              <button
                className="section-header"
                onClick={() => toggleSection(section.id)}
              >
                <div className="section-icon">{section.icon}</div>
                {!isCollapsed && (
                  <>
                    <span className="section-title">{section.title}</span>
                    <ChevronRight 
                      size={16} 
                      className={`chevron ${expandedSections[section.id] ? 'expanded' : ''}`}
                    />
                  </>
                )}
              </button>
              
              {(!isCollapsed && expandedSections[section.id]) && (
                <div className="section-items">
                  {section.items.map(item => (
                    <button
                      key={item.id}
                      className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                      onClick={() => onViewChange(item.id)}
                    >
                      <div className="nav-item-icon">{item.icon}</div>
                      <span className="nav-item-label">{item.label}</span>
                      {item.badge && item.badge > 0 && (
                        <span className="nav-item-badge">{item.badge}</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Recent Items */}
        {!isCollapsed && (
          <div className="recent-items">
            <h5>Recent</h5>
            <div className="recent-list">
              {recentItems.map(item => (
                <div key={item.id} className="recent-item">
                  <div className="recent-icon">
                    {item.type === 'project' ? <FolderOpen size={14} /> :
                     item.type === 'task' ? <CheckSquare size={14} /> :
                     <Clock size={14} />}
                  </div>
                  <div className="recent-content">
                    <span className="recent-label">{item.label}</span>
                    <span className="recent-time">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Productivity Stats */}
        {!isCollapsed && (
          <div className="productivity-stats">
            <h5>Today's Progress</h5>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-icon">
                  <CheckSquare size={16} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.completedTasks || 0}</span>
                  <span className="stat-label">Completed</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <Clock size={16} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.focusTime || '0h'}</span>
                  <span className="stat-label">Focus Time</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <Star size={16} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stats.streak || 0}</span>
                  <span className="stat-label">Day Streak</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        {!isCollapsed && (
          <div className="footer-content">
            <div className="footer-stats">
              <div className="footer-stat">
                <span className="stat-number">{stats.totalTasks || 0}</span>
                <span className="stat-label">Total Tasks</span>
              </div>
              <div className="footer-stat">
                <span className="stat-number">{stats.completionRate || 0}%</span>
                <span className="stat-label">Completion</span>
              </div>
            </div>
            <div className="footer-actions">
              <button className="footer-btn" title="Settings">
                <Settings size={16} />
              </button>
              <button className="footer-btn" title="Help">
                <Activity size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default ProfessionalSidebar;




