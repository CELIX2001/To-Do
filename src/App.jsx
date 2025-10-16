import React, { useRef, useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';
import { ThemeProvider } from './contexts/ThemeContext';
import AuthSection from './components/AuthSection';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ProductivityDashboard from './components/ProductivityDashboard';
import ProjectManagement from './components/ProjectManagement';
import TeamCollaboration from './components/TeamCollaboration';
import AdvancedAnalytics from './components/AdvancedAnalytics';
import CalendarIntegration from './components/CalendarIntegration';
import AITaskSuggestions from './components/AITaskSuggestions';
import VoiceCommands from './components/VoiceCommands';
import DataVisualization from './components/DataVisualization';
import RealTimeCollaboration from './components/RealTimeCollaboration';
import AdvancedDashboard from './components/AdvancedDashboard';
import SmartNotifications from './components/SmartNotifications';
import WorkspaceCustomization from './components/WorkspaceCustomization';
import ProductivityInsights from './components/ProductivityInsights';
import FocusMode from './components/FocusMode';
import HabitTracker from './components/HabitTracker';
import ViralLanding from './components/ViralLanding';
import ViralDashboard from './components/ViralDashboard';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import ThemeToggle from './components/ThemeToggle';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';
import { 
  CheckSquare, 
  Menu, 
  X, 
  BarChart3, 
  Users, 
  Calendar, 
  FolderOpen, 
  Brain, 
  Mic, 
  Activity, 
  Zap,
  Home,
  LayoutDashboard,
  Bell,
  Palette,
  Target,
  Clock,
  TrendingUp,
  Search,
  Settings,
  User,
  LogOut,
  Sun,
  Moon,
  Command,
  ChevronLeft,
  ChevronRight,
  Plus,
  Star,
  Award,
  Trophy,
  Sparkles
} from 'lucide-react';

// Main App Content Component
function AppContent() {
  const searchInputRef = useRef(null);
  const taskInputRef = useRef(null);
  const { user, logout } = useAuth();
  const [currentView, setCurrentView] = useState('viral-landing');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [projects, setProjects] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [notifications] = useState([
    { id: 1, title: 'New task assigned', time: '2 minutes ago', type: 'info', unread: true },
    { id: 2, title: 'Project deadline approaching', time: '1 hour ago', type: 'warning', unread: true },
    { id: 3, title: 'Focus session completed', time: '3 hours ago', type: 'success', unread: false },
    { id: 4, title: 'Team member joined', time: '5 hours ago', type: 'info', unread: false }
  ]);

  const stats = {
    tasks: 12,
    projects: 5,
    completed: 8,
    focusTime: '2h 30m',
    streak: 7,
    productivity: 85,
    efficiency: 92
  };

  const keyboardCallbacks = {
    focusSearch: () => {
      const searchInput = document.querySelector('.search-input');
      if (searchInput) {
        searchInput.focus();
      }
    },
    addNewTask: () => {
      const taskInput = document.querySelector('.task-input');
      if (taskInput) {
        taskInput.focus();
      }
    },
    clearSearch: () => {
      setSearchTerm('');
    },
    showHelp: () => {
      const helpBtn = document.querySelector('.keyboard-shortcuts-btn');
      if (helpBtn) {
        helpBtn.click();
      }
    }
  };

  useKeyboardShortcuts(keyboardCallbacks);

  // Register service worker for PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('Service Worker registered successfully:', registration);
        })
        .catch((error) => {
          console.log('Service Worker registration failed:', error);
        });
    }
  }, []);

  const navigationItems = [
    { 
      id: 'viral-landing', 
      label: 'Home', 
      icon: <Home size={20} />, 
      component: 'ViralLanding',
      badge: null,
      section: 'main'
    },
    { 
      id: 'viral-dashboard', 
      label: 'Dashboard', 
      icon: <LayoutDashboard size={20} />, 
      component: 'ViralDashboard',
      badge: null,
      section: 'main'
    },
    { 
      id: 'tasks', 
      label: 'Tasks', 
      icon: <CheckSquare size={20} />, 
      component: 'TaskList',
      badge: stats.tasks,
      section: 'productivity'
    },
    { 
      id: 'advanced-dashboard', 
      label: 'Analytics', 
      icon: <BarChart3 size={20} />, 
      component: 'AdvancedDashboard',
      badge: null,
      section: 'analytics'
    },
    { 
      id: 'productivity-insights', 
      label: 'Insights', 
      icon: <Brain size={20} />, 
      component: 'ProductivityInsights',
      badge: null,
      section: 'analytics'
    },
    { 
      id: 'focus-mode', 
      label: 'Focus Mode', 
      icon: <Target size={20} />, 
      component: 'FocusMode',
      badge: null,
      section: 'productivity'
    },
    { 
      id: 'habit-tracker', 
      label: 'Habits', 
      icon: <TrendingUp size={20} />, 
      component: 'HabitTracker',
      badge: stats.streak,
      section: 'productivity'
    },
    { 
      id: 'projects', 
      label: 'Projects', 
      icon: <FolderOpen size={20} />, 
      component: 'ProjectManagement',
      badge: stats.projects,
      section: 'management'
    },
    { 
      id: 'notifications', 
      label: 'Notifications', 
      icon: <Bell size={20} />, 
      component: 'SmartNotifications',
      badge: notifications.filter(n => n.unread).length,
      section: 'management'
    },
    { 
      id: 'customization', 
      label: 'Workspace', 
      icon: <Palette size={20} />, 
      component: 'WorkspaceCustomization',
      badge: null,
      section: 'settings'
    },
    { 
      id: 'team', 
      label: 'Team', 
      icon: <Users size={20} />, 
      component: 'TeamCollaboration',
      badge: teamMembers.length,
      section: 'collaboration'
    },
    { 
      id: 'analytics', 
      label: 'Reports', 
      icon: <BarChart3 size={20} />, 
      component: 'AdvancedAnalytics',
      badge: null,
      section: 'analytics'
    },
    { 
      id: 'calendar', 
      label: 'Calendar', 
      icon: <Calendar size={20} />, 
      component: 'CalendarIntegration',
      badge: null,
      section: 'management'
    },
    { 
      id: 'ai', 
      label: 'AI Assistant', 
      icon: <Sparkles size={20} />, 
      component: 'AITaskSuggestions',
      badge: null,
      section: 'ai'
    },
    { 
      id: 'voice', 
      label: 'Voice Commands', 
      icon: <Mic size={20} />, 
      component: 'VoiceCommands',
      badge: null,
      section: 'ai'
    },
    { 
      id: 'visualization', 
      label: 'Data Viz', 
      icon: <Activity size={20} />, 
      component: 'DataVisualization',
      badge: null,
      section: 'analytics'
    },
    { 
      id: 'collaboration', 
      label: 'Live Collab', 
      icon: <Zap size={20} />, 
      component: 'RealTimeCollaboration',
      badge: null,
      section: 'collaboration'
    }
  ];

  const renderCurrentView = () => {
    // Check if user is authenticated (including guest users)
    const isAuthenticated = user && (user.id === 'guest' || user.id);
    
    if (!isAuthenticated) {
      return <AuthSection />;
    }
    
    switch (currentView) {
      case 'viral-landing':
        return <ViralLanding />;
      case 'viral-dashboard':
        return <ViralDashboard />;
      case 'advanced-dashboard':
        return <AdvancedDashboard 
          tasks={[]} 
          projects={projects} 
          teamMembers={teamMembers} 
        />;
      case 'notifications':
        return <SmartNotifications 
          tasks={[]} 
          projects={projects} 
        />;
      case 'productivity-insights':
        return <ProductivityInsights 
          tasks={[]} 
          projects={projects} 
        />;
      case 'focus-mode':
        return <FocusMode 
          onTaskComplete={(session) => console.log('Session completed:', session)}
          onSessionEnd={(session) => console.log('Session ended:', session)}
        />;
      case 'habit-tracker':
        return <HabitTracker 
          onHabitComplete={(habit) => console.log('Habit completed:', habit)}
          onStreakUpdate={(streak) => console.log('Streak updated:', streak)}
        />;
      case 'customization':
        return <WorkspaceCustomization 
          onThemeChange={(customization) => console.log('Theme changed:', customization)}
          onLayoutChange={(layout) => console.log('Layout changed:', layout)}
        />;
      case 'projects':
        return <ProjectManagement 
          tasks={[]} 
          onProjectCreate={(project) => setProjects([...projects, project])}
          onProjectUpdate={(id, updates) => {
            setProjects(projects.map(p => p.id === id ? {...p, ...updates} : p));
          }}
          onProjectDelete={(id) => setProjects(projects.filter(p => p.id !== id))}
        />;
      case 'team':
        return <TeamCollaboration 
          currentUser={user}
          onUserInvite={(user) => setTeamMembers([...teamMembers, user])}
          onUserUpdate={(id, updates) => {
            setTeamMembers(teamMembers.map(m => m.id === id ? {...m, ...updates} : m));
          }}
          onUserRemove={(id) => setTeamMembers(teamMembers.filter(m => m.id !== id))}
        />;
      case 'analytics':
        return <AdvancedAnalytics 
          tasks={[]} 
          projects={projects} 
          teamMembers={teamMembers} 
        />;
      case 'calendar':
        return <CalendarIntegration 
          tasks={[]}
          onEventCreate={(event) => console.log('Event created:', event)}
          onEventUpdate={(id, updates) => console.log('Event updated:', id, updates)}
          onEventDelete={(id) => console.log('Event deleted:', id)}
          onTaskSchedule={(taskId, date, time) => console.log('Task scheduled:', taskId, date, time)}
        />;
      case 'ai':
        return <AITaskSuggestions 
          tasks={[]}
          onTaskCreate={(task) => console.log('AI task created:', task)}
          onSuggestionAccept={(suggestion) => console.log('Suggestion accepted:', suggestion)}
        />;
      case 'voice':
        return <VoiceCommands 
          onTaskCreate={(task) => console.log('Voice task created:', task)}
          onCommandExecute={(command, param) => console.log('Voice command:', command, param)}
        />;
      case 'visualization':
        return <DataVisualization 
          tasks={[]}
          projects={projects}
          teamMembers={teamMembers}
        />;
      case 'collaboration':
        return <RealTimeCollaboration 
          currentUser={user}
          onUserJoin={(user) => console.log('User joined:', user)}
          onUserLeave={(userId) => console.log('User left:', userId)}
          onMessageSend={(message) => console.log('Message sent:', message)}
          onScreenShare={(isSharing) => console.log('Screen sharing:', isSharing)}
          onCallStart={(type) => console.log('Call started:', type)}
        />;
      default:
        return (
          <>
            <TaskForm />
            <TaskList />
            <ProductivityDashboard />
            <AITaskSuggestions 
              tasks={[]}
              onTaskCreate={(task) => console.log('AI task created:', task)}
              onSuggestionAccept={(suggestion) => console.log('Suggestion accepted:', suggestion)}
            />
            <VoiceCommands 
              onTaskCreate={(task) => console.log('Voice task created:', task)}
              onCommandExecute={(command, param) => console.log('Voice command:', command, param)}
            />
          </>
        );
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    // Implement search functionality
  };

  const handleLogout = () => {
    logout();
  };

  const handleThemeToggle = () => {
    // Implement theme toggle
  };

  const getViewTitle = () => {
    const item = navigationItems.find(item => item.id === currentView);
    return item?.label || 'Dashboard';
  };

  const getViewSubtitle = () => {
    const subtitles = {
      'viral-landing': 'Welcome to the future of productivity',
      'viral-dashboard': 'Your command center for success',
      'tasks': 'Manage your daily tasks and priorities',
      'advanced-dashboard': 'Comprehensive analytics and insights',
      'productivity-insights': 'AI-powered productivity analysis',
      'focus-mode': 'Deep work sessions with Pomodoro technique',
      'habit-tracker': 'Build and track productive habits',
      'projects': 'Advanced project management and planning',
      'notifications': 'Smart notifications and reminders',
      'customization': 'Customize your workspace and preferences',
      'team': 'Collaborate with your team members',
      'analytics': 'Detailed reports and analytics',
      'calendar': 'Calendar integration and scheduling',
      'ai': 'AI-powered task suggestions and automation',
      'voice': 'Voice commands and speech-to-text',
      'visualization': 'Interactive data visualization',
      'collaboration': 'Real-time collaboration features'
    };
    return subtitles[currentView] || 'Professional productivity management';
  };

  const groupedNavigation = navigationItems.reduce((acc, item) => {
    if (!acc[item.section]) {
      acc[item.section] = [];
    }
    acc[item.section].push(item);
    return acc;
  }, {});

  const sectionLabels = {
    main: 'Main',
    productivity: 'Productivity',
    analytics: 'Analytics',
    management: 'Management',
    collaboration: 'Collaboration',
    ai: 'AI Features',
    settings: 'Settings'
  };

  return (
    <div className="app-container">
      {/* Professional Header */}
      <header className="professional-header">
        <div className="header-container">
          <div className="header-left">
            <button 
              className="header-btn mobile-menu-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu size={20} />
            </button>
            
            <div className="header-brand">
              <div className="brand-icon">
                <Zap size={24} />
              </div>
              <div className="brand-text">
                <h1>ProductivityPro</h1>
                <p className="brand-subtitle">Next-Gen Task Management</p>
              </div>
            </div>
          </div>

          <div className="header-center">
            <div className="search-container">
              <Search className="search-icon" size={20} />
              <input
                ref={searchInputRef}
                type="text"
                className="search-input"
                placeholder="Search tasks, projects, or anything..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
              />
              <div className="search-shortcut">
                <Command size={12} />
                <span>K</span>
              </div>
            </div>
          </div>

          <div className="header-right">
            <button className="header-btn" title="Notifications">
              <Bell size={20} />
              {notifications.filter(n => n.unread).length > 0 && (
                <span className="notification-badge">
                  {notifications.filter(n => n.unread).length}
                </span>
              )}
            </button>
            
            <button className="header-btn" title="Settings">
              <Settings size={20} />
            </button>
            
            <button className="header-btn" onClick={handleThemeToggle} title="Toggle Theme">
              <Sun size={20} />
            </button>
            
            <div className="user-menu">
              <button className="header-btn user-avatar-btn">
                <div className="user-avatar">
                  <User size={20} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="app-layout">
        {/* Professional Sidebar */}
        <aside className={`professional-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-content">
            {/* User Section */}
            <div className="sidebar-user">
              <div className="user-avatar">
                <div className="avatar-circle">
                  {user?.username?.charAt(0).toUpperCase() || 'G'}
                </div>
                <div className="user-status"></div>
              </div>
              <div className="user-details">
                <h4>{user?.username || 'Guest User'}</h4>
                <p>Productivity Master</p>
              </div>
              <button 
                className="sidebar-toggle"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              </button>
            </div>

            {/* Navigation */}
            <nav className="sidebar-navigation">
              {Object.entries(groupedNavigation).map(([section, items]) => (
                <div key={section} className="nav-section">
                  <button className="section-header">
                    <div className="section-icon">
                      {section === 'main' && <Home size={16} />}
                      {section === 'productivity' && <Target size={16} />}
                      {section === 'analytics' && <BarChart3 size={16} />}
                      {section === 'management' && <FolderOpen size={16} />}
                      {section === 'collaboration' && <Users size={16} />}
                      {section === 'ai' && <Sparkles size={16} />}
                      {section === 'settings' && <Settings size={16} />}
                    </div>
                    <span className="section-title">{sectionLabels[section]}</span>
                    <ChevronRight className="chevron" size={16} />
                  </button>
                  
                  <div className="section-items">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentView(item.id);
                          setSidebarOpen(false);
                        }}
                      >
                        <div className="nav-item-icon">
                          {item.icon}
                        </div>
                        <span className="nav-item-label">{item.label}</span>
                        {item.badge && item.badge > 0 && (
                          <span className="nav-item-badge">{item.badge}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="page-header">
            <div className="header-content">
              <div className="header-left">
                <div className="page-title-section">
                  <h1 className="page-title">{getViewTitle()}</h1>
                  <p className="page-subtitle">{getViewSubtitle()}</p>
                </div>
              </div>
              
              <div className="header-right">
                <div className="header-stats">
                  <div className="stat-item">
                    <span className="stat-value">{stats.tasks}</span>
                    <span className="stat-label">Tasks</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{stats.projects}</span>
                    <span className="stat-label">Projects</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{stats.completed}</span>
                    <span className="stat-label">Completed</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{stats.productivity}%</span>
                    <span className="stat-label">Productivity</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="content-wrapper">
            {renderCurrentView()}
          </div>
        </main>
      </div>

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcuts />
    </div>
  );
}

// Main App Component
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TaskProvider>
          <AppContent />
        </TaskProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;