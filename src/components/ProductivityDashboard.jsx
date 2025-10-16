import React, { useState, useEffect } from 'react';
import { useTasks } from '../contexts/TaskContext';
import { BarChart3, TrendingUp, Clock, Target, Award, Calendar } from 'lucide-react';

const ProductivityDashboard = () => {
  const { allTasks, getTimeData } = useTasks();
  const tasks = allTasks;
  const timeData = getTimeData();
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    calculateAnalytics();
  }, [tasks, timeData, selectedPeriod]);

  const calculateAnalytics = () => {
    const now = new Date();
    const periodStart = getPeriodStart(selectedPeriod, now);
    
    const periodTasks = tasks.filter(task => 
      new Date(task.createdAt) >= periodStart
    );
    
    const completedTasks = periodTasks.filter(task => task.completed);
    const activeTasks = periodTasks.filter(task => !task.completed);
    
    // Calculate completion rate
    const completionRate = periodTasks.length > 0 
      ? Math.round((completedTasks.length / periodTasks.length) * 100) 
      : 0;
    
    // Calculate average completion time
    const avgCompletionTime = calculateAverageCompletionTime(completedTasks);
    
    // Calculate productivity score
    const productivityScore = calculateProductivityScore(periodTasks, completedTasks);
    
    // Calculate category breakdown
    const categoryBreakdown = calculateCategoryBreakdown(periodTasks);
    
    // Calculate priority distribution
    const priorityDistribution = calculatePriorityDistribution(periodTasks);
    
    // Calculate time tracking data
    const timeStats = calculateTimeStats(timeData, periodStart);
    
    setAnalytics({
      totalTasks: periodTasks.length,
      completedTasks: completedTasks.length,
      activeTasks: activeTasks.length,
      completionRate,
      avgCompletionTime,
      productivityScore,
      categoryBreakdown,
      priorityDistribution,
      timeStats
    });
  };

  const getPeriodStart = (period, now) => {
    const start = new Date(now);
    switch (period) {
      case 'day':
        start.setHours(0, 0, 0, 0);
        break;
      case 'week':
        start.setDate(start.getDate() - 7);
        break;
      case 'month':
        start.setMonth(start.getMonth() - 1);
        break;
      default:
        start.setDate(start.getDate() - 7);
    }
    return start;
  };

  const calculateAverageCompletionTime = (completedTasks) => {
    if (completedTasks.length === 0) return 0;
    
    const times = completedTasks.map(task => {
      const created = new Date(task.createdAt);
      const completed = task.completedAt ? new Date(task.completedAt) : new Date();
      return Math.floor((completed - created) / (1000 * 60 * 60 * 24)); // days
    });
    
    return Math.round(times.reduce((a, b) => a + b, 0) / times.length);
  };

  const calculateProductivityScore = (allTasks, completedTasks) => {
    if (allTasks.length === 0) return 0;
    
    const completionWeight = 0.4;
    const priorityWeight = 0.3;
    const timeWeight = 0.3;
    
    const completionScore = (completedTasks.length / allTasks.length) * 100;
    
    const priorityScore = completedTasks.reduce((score, task) => {
      const priorityMultiplier = { high: 3, medium: 2, low: 1 };
      return score + (priorityMultiplier[task.priority] || 1);
    }, 0) / Math.max(completedTasks.length, 1) * 33.33;
    
    const timeScore = Math.min(100, Math.max(0, 100 - analytics.avgCompletionTime * 5));
    
    return Math.round(
      completionScore * completionWeight + 
      priorityScore * priorityWeight + 
      timeScore * timeWeight
    );
  };

  const calculateCategoryBreakdown = (tasks) => {
    const categories = {};
    tasks.forEach(task => {
      const category = task.category || 'Uncategorized';
      categories[category] = (categories[category] || 0) + 1;
    });
    return categories;
  };

  const calculatePriorityDistribution = (tasks) => {
    const priorities = { high: 0, medium: 0, low: 0 };
    tasks.forEach(task => {
      const priority = task.priority || 'medium';
      priorities[priority]++;
    });
    return priorities;
  };

  const calculateTimeStats = (timeData, periodStart) => {
    if (!timeData || !timeData.sessions) return { totalTime: 0, avgSession: 0, sessions: 0 };
    
    const periodSessions = timeData.sessions.filter(session => 
      new Date(session.startTime) >= periodStart
    );
    
    const totalTime = periodSessions.reduce((total, session) => total + session.duration, 0);
    const avgSession = periodSessions.length > 0 
      ? Math.round(totalTime / periodSessions.length) 
      : 0;
    
    return {
      totalTime,
      avgSession,
      sessions: periodSessions.length
    };
  };

  const getProductivityLevel = (score) => {
    if (score >= 80) return { level: 'Excellent', color: '#4caf50' };
    if (score >= 60) return { level: 'Good', color: '#8bc34a' };
    if (score >= 40) return { level: 'Fair', color: '#ff9800' };
    return { level: 'Needs Improvement', color: '#f44336' };
  };

  const productivityLevel = getProductivityLevel(analytics.productivityScore || 0);

  // Don't show dashboard if no tasks
  if (!tasks || tasks.length === 0) {
    return null;
  }

  return (
    <div className="productivity-dashboard">
      <div className="dashboard-header">
        <h3>
          <BarChart3 size={20} />
          Productivity Analytics
        </h3>
        <select 
          value={selectedPeriod} 
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="period-selector"
        >
          <option value="day">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      <div className="analytics-grid">
        <div className="metric-card">
          <div className="metric-icon">
            <Target size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{analytics.completionRate || 0}%</div>
            <div className="metric-label">Completion Rate</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <Award size={24} />
          </div>
          <div className="metric-content">
            <div 
              className="metric-value"
              style={{ color: productivityLevel.color }}
            >
              {analytics.productivityScore || 0}
            </div>
            <div className="metric-label">
              Productivity Score
              <span className="productivity-level">
                ({productivityLevel.level})
              </span>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <Clock size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-value">
              {Math.floor((analytics.timeStats?.totalTime || 0) / 3600)}h
            </div>
            <div className="metric-label">Time Tracked</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <TrendingUp size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{analytics.completedTasks || 0}</div>
            <div className="metric-label">Tasks Completed</div>
          </div>
        </div>
      </div>

      <div className="analytics-charts">
        <div className="chart-section">
          <h4>Category Distribution</h4>
          <div className="category-chart">
            {Object.entries(analytics.categoryBreakdown || {}).map(([category, count]) => (
              <div key={category} className="category-item">
                <div className="category-bar">
                  <div 
                    className="category-fill"
                    style={{ 
                      width: `${(count / analytics.totalTasks) * 100}%`,
                      backgroundColor: getCategoryColor(category)
                    }}
                  />
                </div>
                <span className="category-label">{category}</span>
                <span className="category-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-section">
          <h4>Priority Distribution</h4>
          <div className="priority-chart">
            {Object.entries(analytics.priorityDistribution || {}).map(([priority, count]) => (
              <div key={priority} className="priority-item">
                <div 
                  className="priority-dot"
                  style={{ backgroundColor: getPriorityColor(priority) }}
                />
                <span className="priority-label">
                  {priority.charAt(0).toUpperCase() + priority.slice(1)} Priority
                </span>
                <span className="priority-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const getCategoryColor = (category) => {
  const colors = {
    'Work': '#2196f3',
    'Personal': '#4caf50',
    'Shopping': '#ff9800',
    'Health': '#f44336',
    'Learning': '#9c27b0',
    'Uncategorized': '#607d8b'
  };
  return colors[category] || '#607d8b';
};

const getPriorityColor = (priority) => {
  const colors = {
    'high': '#f44336',
    'medium': '#ff9800',
    'low': '#4caf50'
  };
  return colors[priority] || '#ff9800';
};

export default ProductivityDashboard;
