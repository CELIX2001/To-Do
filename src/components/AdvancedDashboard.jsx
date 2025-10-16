import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  Target, 
  Zap, 
  Clock,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  PieChart,
  Activity,
  Star,
  Award,
  Rocket,
  Brain,
  Sparkles
} from 'lucide-react';

const AdvancedDashboard = ({ tasks = [], projects = [], teamMembers = [] }) => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('productivity');
  const [animatedStats, setAnimatedStats] = useState({});

  // Calculate advanced metrics
  const calculateMetrics = () => {
    const now = new Date();
    const timeRanges = {
      '7d': 7,
      '30d': 30,
      '90d': 90,
      '1y': 365
    };
    
    const days = timeRanges[timeRange] || 7;
    const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
    
    const recentTasks = tasks.filter(task => 
      new Date(task.createdAt) >= startDate
    );
    
    const completedTasks = recentTasks.filter(task => task.completed);
    const overdueTasks = recentTasks.filter(task => 
      task.dueDate && new Date(task.dueDate) < now && !task.completed
    );
    
    const totalTimeSpent = recentTasks.reduce((total, task) => 
      total + (task.timeSpent || 0), 0
    );
    
    const productivityScore = recentTasks.length > 0 
      ? Math.round((completedTasks.length / recentTasks.length) * 100)
      : 0;
    
    const completionRate = recentTasks.length > 0
      ? Math.round((completedTasks.length / recentTasks.length) * 100)
      : 0;
    
    const averageTaskTime = completedTasks.length > 0
      ? Math.round(totalTimeSpent / completedTasks.length)
      : 0;
    
    const streakDays = calculateStreak(recentTasks);
    const focusScore = calculateFocusScore(recentTasks);
    const efficiencyRating = calculateEfficiencyRating(recentTasks);
    
    return {
      totalTasks: recentTasks.length,
      completedTasks: completedTasks.length,
      overdueTasks: overdueTasks.length,
      productivityScore,
      completionRate,
      averageTaskTime,
      streakDays,
      focusScore,
      efficiencyRating,
      totalTimeSpent
    };
  };

  const calculateStreak = (tasks) => {
    // Calculate consecutive days with completed tasks
    const completedDates = tasks
      .filter(task => task.completed)
      .map(task => new Date(task.createdAt).toDateString())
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

  const calculateFocusScore = (tasks) => {
    // Calculate focus based on task completion patterns
    const completedTasks = tasks.filter(task => task.completed);
    const highPriorityCompleted = completedTasks.filter(task => task.priority === 'high').length;
    const totalHighPriority = tasks.filter(task => task.priority === 'high').length;
    
    if (totalHighPriority === 0) return 75; // Default score
    
    return Math.round((highPriorityCompleted / totalHighPriority) * 100);
  };

  const calculateEfficiencyRating = (tasks) => {
    // Calculate efficiency based on time spent vs tasks completed
    const completedTasks = tasks.filter(task => task.completed);
    const totalTime = tasks.reduce((sum, task) => sum + (task.timeSpent || 0), 0);
    const avgTimePerTask = completedTasks.length > 0 ? totalTime / completedTasks.length : 0;
    
    // Efficiency is higher when tasks are completed quickly
    if (avgTimePerTask === 0) return 85;
    if (avgTimePerTask < 30) return 95;
    if (avgTimePerTask < 60) return 85;
    if (avgTimePerTask < 120) return 75;
    return 60;
  };

  const metrics = calculateMetrics();

  // Animate stats on load
  useEffect(() => {
    const animateValue = (key, targetValue, duration = 1000) => {
      let start = 0;
      const increment = targetValue / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= targetValue) {
          setAnimatedStats(prev => ({ ...prev, [key]: targetValue }));
          clearInterval(timer);
        } else {
          setAnimatedStats(prev => ({ ...prev, [key]: Math.floor(start) }));
        }
      }, 16);
    };

    Object.keys(metrics).forEach(key => {
      if (typeof metrics[key] === 'number') {
        animateValue(key, metrics[key]);
      }
    });
  }, [timeRange, tasks]);

  const getPerformanceColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 75) return '#f59e0b';
    if (score >= 60) return '#ef4444';
    return '#6b7280';
  };

  const getPerformanceLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Needs Improvement';
  };

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  const metricOptions = [
    { value: 'productivity', label: 'Productivity', icon: <TrendingUp size={16} /> },
    { value: 'completion', label: 'Completion Rate', icon: <CheckCircle size={16} /> },
    { value: 'efficiency', label: 'Efficiency', icon: <Zap size={16} /> },
    { value: 'focus', label: 'Focus Score', icon: <Target size={16} /> }
  ];

  return (
    <div className="advanced-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-icon">
            <BarChart3 size={32} />
            <div className="icon-glow"></div>
          </div>
          <div className="header-text">
            <h2>Advanced Analytics Dashboard</h2>
            <p>Comprehensive insights into your productivity and performance</p>
          </div>
        </div>
        <div className="header-controls">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="time-range-select"
          >
            {timeRangeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Key Performance Indicators */}
        <div className="kpi-section">
          <h3>Key Performance Indicators</h3>
          <div className="kpi-grid">
            <div className="kpi-card productivity">
              <div className="kpi-icon">
                <TrendingUp size={24} />
              </div>
              <div className="kpi-content">
                <div className="kpi-value">
                  {animatedStats.productivityScore || 0}%
                </div>
                <div className="kpi-label">Productivity Score</div>
                <div className="kpi-trend">
                  <span className={`trend-indicator ${metrics.productivityScore >= 75 ? 'positive' : 'negative'}`}>
                    {metrics.productivityScore >= 75 ? '↗' : '↘'}
                  </span>
                  <span className="trend-text">
                    {getPerformanceLabel(metrics.productivityScore)}
                  </span>
                </div>
              </div>
            </div>

            <div className="kpi-card completion">
              <div className="kpi-icon">
                <CheckCircle size={24} />
              </div>
              <div className="kpi-content">
                <div className="kpi-value">
                  {animatedStats.completionRate || 0}%
                </div>
                <div className="kpi-label">Completion Rate</div>
                <div className="kpi-trend">
                  <span className={`trend-indicator ${metrics.completionRate >= 80 ? 'positive' : 'negative'}`}>
                    {metrics.completionRate >= 80 ? '↗' : '↘'}
                  </span>
                  <span className="trend-text">
                    {metrics.completionRate >= 80 ? 'On Track' : 'Behind'}
                  </span>
                </div>
              </div>
            </div>

            <div className="kpi-card efficiency">
              <div className="kpi-icon">
                <Zap size={24} />
              </div>
              <div className="kpi-content">
                <div className="kpi-value">
                  {animatedStats.efficiencyRating || 0}%
                </div>
                <div className="kpi-label">Efficiency Rating</div>
                <div className="kpi-trend">
                  <span className={`trend-indicator ${metrics.efficiencyRating >= 80 ? 'positive' : 'negative'}`}>
                    {metrics.efficiencyRating >= 80 ? '↗' : '↘'}
                  </span>
                  <span className="trend-text">
                    {metrics.efficiencyRating >= 80 ? 'Efficient' : 'Slow'}
                  </span>
                </div>
              </div>
            </div>

            <div className="kpi-card focus">
              <div className="kpi-icon">
                <Target size={24} />
              </div>
              <div className="kpi-content">
                <div className="kpi-value">
                  {animatedStats.focusScore || 0}%
                </div>
                <div className="kpi-label">Focus Score</div>
                <div className="kpi-trend">
                  <span className={`trend-indicator ${metrics.focusScore >= 80 ? 'positive' : 'negative'}`}>
                    {metrics.focusScore >= 80 ? '↗' : '↘'}
                  </span>
                  <span className="trend-text">
                    {metrics.focusScore >= 80 ? 'Focused' : 'Distracted'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Task Statistics */}
        <div className="stats-section">
          <h3>Task Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon">
                  <Activity size={20} />
                </div>
                <div className="stat-title">Total Tasks</div>
              </div>
              <div className="stat-value">{animatedStats.totalTasks || 0}</div>
              <div className="stat-description">Tasks created in selected period</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon">
                  <CheckCircle size={20} />
                </div>
                <div className="stat-title">Completed</div>
              </div>
              <div className="stat-value">{animatedStats.completedTasks || 0}</div>
              <div className="stat-description">Tasks successfully completed</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon">
                  <AlertTriangle size={20} />
                </div>
                <div className="stat-title">Overdue</div>
              </div>
              <div className="stat-value">{animatedStats.overdueTasks || 0}</div>
              <div className="stat-description">Tasks past due date</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon">
                  <Clock size={20} />
                </div>
                <div className="stat-title">Avg. Time</div>
              </div>
              <div className="stat-value">{animatedStats.averageTaskTime || 0}m</div>
              <div className="stat-description">Average time per task</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon">
                  <Star size={20} />
                </div>
                <div className="stat-title">Streak</div>
              </div>
              <div className="stat-value">{animatedStats.streakDays || 0} days</div>
              <div className="stat-description">Consecutive productive days</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon">
                  <Award size={20} />
                </div>
                <div className="stat-title">Total Time</div>
              </div>
              <div className="stat-value">{Math.floor((animatedStats.totalTimeSpent || 0) / 60)}h</div>
              <div className="stat-description">Total time invested</div>
            </div>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="insights-section">
          <h3>Performance Insights</h3>
          <div className="insights-grid">
            <div className="insight-card">
              <div className="insight-icon">
                <Brain size={24} />
              </div>
              <div className="insight-content">
                <h4>AI-Powered Recommendations</h4>
                <p>
                  {metrics.productivityScore >= 80 
                    ? "You're performing excellently! Consider taking on more challenging tasks."
                    : metrics.productivityScore >= 60
                    ? "Good progress! Try breaking down larger tasks into smaller ones."
                    : "Focus on completing one task at a time to build momentum."
                  }
                </p>
              </div>
            </div>

            <div className="insight-card">
              <div className="insight-icon">
                <Rocket size={24} />
              </div>
              <div className="insight-content">
                <h4>Efficiency Tips</h4>
                <p>
                  {metrics.efficiencyRating >= 80
                    ? "Your efficiency is outstanding! Keep up the great work."
                    : metrics.efficiencyRating >= 60
                    ? "Try using time-blocking techniques to improve focus."
                    : "Consider using the Pomodoro technique to boost productivity."
                  }
                </p>
              </div>
            </div>

            <div className="insight-card">
              <div className="insight-icon">
                <Sparkles size={24} />
              </div>
              <div className="insight-content">
                <h4>Focus Optimization</h4>
                <p>
                  {metrics.focusScore >= 80
                    ? "Excellent focus! You're prioritizing high-impact tasks well."
                    : metrics.focusScore >= 60
                    ? "Good focus! Try eliminating distractions during work sessions."
                    : "Consider using focus apps or techniques to improve concentration."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="actions-section">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-btn primary">
              <Target size={20} />
              <span>Set New Goals</span>
            </button>
            <button className="action-btn secondary">
              <Calendar size={20} />
              <span>Schedule Focus Time</span>
            </button>
            <button className="action-btn tertiary">
              <BarChart3 size={20} />
              <span>View Detailed Reports</span>
            </button>
            <button className="action-btn quaternary">
              <Users size={20} />
              <span>Share Progress</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedDashboard;




