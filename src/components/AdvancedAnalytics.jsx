import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Clock, 
  Target, 
  Award,
  Download,
  Filter,
  RefreshCw,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const AdvancedAnalytics = ({ tasks, projects = [], teamMembers = [] }) => {
  const [timeRange, setTimeRange] = useState('30d'); // 7d, 30d, 90d, 1y, all
  const [selectedMetrics, setSelectedMetrics] = useState(['productivity', 'completion', 'time']);
  const [chartType, setChartType] = useState('line'); // line, bar, pie, area
  const [showDetails, setShowDetails] = useState(false);
  const [expandedSections, setExpandedSections] = useState(new Set(['overview', 'productivity', 'time']));

  const timeRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' },
    { value: 'all', label: 'All time' }
  ];

  const metrics = [
    { key: 'productivity', label: 'Productivity Score', icon: <TrendingUp size={16} /> },
    { key: 'completion', label: 'Completion Rate', icon: <Target size={16} /> },
    { key: 'time', label: 'Time Tracking', icon: <Clock size={16} /> },
    { key: 'efficiency', label: 'Efficiency', icon: <Award size={16} /> },
    { key: 'workload', label: 'Workload', icon: <BarChart3 size={16} /> }
  ];

  const chartTypes = [
    { value: 'line', label: 'Line Chart' },
    { value: 'bar', label: 'Bar Chart' },
    { value: 'pie', label: 'Pie Chart' },
    { value: 'area', label: 'Area Chart' }
  ];

  const getFilteredTasks = () => {
    const now = new Date();
    const filterDate = new Date();
    
    switch (timeRange) {
      case '7d':
        filterDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        filterDate.setDate(now.getDate() - 30);
        break;
      case '90d':
        filterDate.setDate(now.getDate() - 90);
        break;
      case '1y':
        filterDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        return tasks;
    }
    
    return tasks.filter(task => new Date(task.createdAt) >= filterDate);
  };

  const calculateProductivityScore = () => {
    const filteredTasks = getFilteredTasks();
    if (filteredTasks.length === 0) return 0;
    
    const completedTasks = filteredTasks.filter(task => task.completed).length;
    const totalTasks = filteredTasks.length;
    const completionRate = (completedTasks / totalTasks) * 100;
    
    // Factor in time spent and efficiency
    const totalTimeSpent = filteredTasks.reduce((sum, task) => sum + (task.timeSpent || 0), 0);
    const avgTimePerTask = totalTimeSpent / totalTasks;
    const timeEfficiency = Math.max(0, 100 - (avgTimePerTask / 3600) * 10); // Penalize long tasks
    
    return Math.round((completionRate + timeEfficiency) / 2);
  };

  const calculateCompletionRate = () => {
    const filteredTasks = getFilteredTasks();
    if (filteredTasks.length === 0) return 0;
    
    const completedTasks = filteredTasks.filter(task => task.completed).length;
    return Math.round((completedTasks / filteredTasks.length) * 100);
  };

  const calculateTimeAnalytics = () => {
    const filteredTasks = getFilteredTasks();
    const totalTimeSpent = filteredTasks.reduce((sum, task) => sum + (task.timeSpent || 0), 0);
    const avgTimePerTask = totalTimeSpent / filteredTasks.length;
    const mostProductiveHour = getMostProductiveHour();
    const timeDistribution = getTimeDistribution();
    
    return {
      totalTime: totalTimeSpent,
      avgTimePerTask,
      mostProductiveHour,
      timeDistribution
    };
  };

  const getMostProductiveHour = () => {
    // Simulate productivity by hour (in real app, this would be based on actual data)
    const hours = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      productivity: Math.random() * 100
    }));
    
    return hours.reduce((max, hour) => hour.productivity > max.productivity ? hour : max);
  };

  const getTimeDistribution = () => {
    const filteredTasks = getFilteredTasks();
    const distribution = {
      work: 0,
      personal: 0,
      learning: 0,
      other: 0
    };
    
    filteredTasks.forEach(task => {
      const category = task.category?.toLowerCase() || 'other';
      const timeSpent = task.timeSpent || 0;
      
      if (category.includes('work')) distribution.work += timeSpent;
      else if (category.includes('personal')) distribution.personal += timeSpent;
      else if (category.includes('learning')) distribution.learning += timeSpent;
      else distribution.other += timeSpent;
    });
    
    return distribution;
  };

  const getEfficiencyMetrics = () => {
    const filteredTasks = getFilteredTasks();
    const completedTasks = filteredTasks.filter(task => task.completed);
    
    const avgCompletionTime = completedTasks.reduce((sum, task) => {
      const created = new Date(task.createdAt);
      const completed = new Date(task.completedAt || task.updatedAt);
      return sum + (completed - created);
    }, 0) / completedTasks.length;
    
    const priorityDistribution = {
      high: filteredTasks.filter(task => task.priority === 'high').length,
      medium: filteredTasks.filter(task => task.priority === 'medium').length,
      low: filteredTasks.filter(task => task.priority === 'low').length
    };
    
    return {
      avgCompletionTime,
      priorityDistribution,
      taskVelocity: completedTasks.length / (timeRange === 'all' ? 365 : parseInt(timeRange.replace('d', '')))
    };
  };

  const getWorkloadAnalysis = () => {
    const filteredTasks = getFilteredTasks();
    const now = new Date();
    
    const overdueTasks = filteredTasks.filter(task => 
      task.dueDate && new Date(task.dueDate) < now && !task.completed
    ).length;
    
    const dueToday = filteredTasks.filter(task => {
      if (!task.dueDate || task.completed) return false;
      const dueDate = new Date(task.dueDate);
      const today = new Date();
      return dueDate.toDateString() === today.toDateString();
    }).length;
    
    const dueThisWeek = filteredTasks.filter(task => {
      if (!task.dueDate || task.completed) return false;
      const dueDate = new Date(task.dueDate);
      const weekFromNow = new Date();
      weekFromNow.setDate(weekFromNow.getDate() + 7);
      return dueDate <= weekFromNow;
    }).length;
    
    return {
      overdueTasks,
      dueToday,
      dueThisWeek,
      totalActive: filteredTasks.filter(task => !task.completed).length
    };
  };

  const generateReport = () => {
    const report = {
      timeRange,
      generatedAt: new Date().toISOString(),
      metrics: {
        productivity: calculateProductivityScore(),
        completion: calculateCompletionRate(),
        time: calculateTimeAnalytics(),
        efficiency: getEfficiencyMetrics(),
        workload: getWorkloadAnalysis()
      },
      tasks: getFilteredTasks(),
      projects,
      teamMembers
    };
    
    const dataStr = JSON.stringify(report, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analytics-report-${timeRange}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleSection = (section) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const productivityScore = calculateProductivityScore();
  const completionRate = calculateCompletionRate();
  const timeAnalytics = calculateTimeAnalytics();
  const efficiencyMetrics = getEfficiencyMetrics();
  const workloadAnalysis = getWorkloadAnalysis();

  return (
    <div className="advanced-analytics">
      <div className="analytics-header">
        <div className="header-left">
          <h3>Advanced Analytics</h3>
          <p>Comprehensive insights into your productivity and performance</p>
        </div>
        <div className="header-right">
          <div className="controls">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="time-range-select"
            >
              {timeRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
            <button onClick={generateReport} className="export-btn">
              <Download size={16} />
              Export Report
            </button>
            <button onClick={() => setShowDetails(!showDetails)} className="details-btn">
              {showDetails ? <EyeOff size={16} /> : <Eye size={16} />}
              {showDetails ? 'Hide' : 'Show'} Details
            </button>
          </div>
        </div>
      </div>

      <div className="metrics-overview">
        <div className="metric-card primary">
          <div className="metric-icon">
            <TrendingUp size={24} />
          </div>
          <div className="metric-content">
            <h4>Productivity Score</h4>
            <div className="metric-value">{productivityScore}</div>
            <div className="metric-progress">
              <div 
                className="progress-bar"
                style={{ width: `${productivityScore}%` }}
              />
            </div>
            <p className="metric-description">
              {productivityScore >= 80 ? 'Excellent' : 
               productivityScore >= 60 ? 'Good' : 
               productivityScore >= 40 ? 'Fair' : 'Needs Improvement'}
            </p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <Target size={24} />
          </div>
          <div className="metric-content">
            <h4>Completion Rate</h4>
            <div className="metric-value">{completionRate}%</div>
            <p className="metric-description">
              {getFilteredTasks().length} tasks in {timeRange}
            </p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <Clock size={24} />
          </div>
          <div className="metric-content">
            <h4>Time Spent</h4>
            <div className="metric-value">
              {Math.round(timeAnalytics.totalTime / 3600)}h
            </div>
            <p className="metric-description">
              {Math.round(timeAnalytics.avgTimePerTask / 60)}m avg per task
            </p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <Award size={24} />
          </div>
          <div className="metric-content">
            <h4>Efficiency</h4>
            <div className="metric-value">
              {Math.round(efficiencyMetrics.taskVelocity * 7)}/week
            </div>
            <p className="metric-description">
              Task completion velocity
            </p>
          </div>
        </div>
      </div>

      <div className="analytics-sections">
        <div className="section">
          <div 
            className="section-header"
            onClick={() => toggleSection('productivity')}
          >
            <h4>Productivity Trends</h4>
            {expandedSections.has('productivity') ? 
              <ChevronUp size={20} /> : <ChevronDown size={20} />
            }
          </div>
          {expandedSections.has('productivity') && (
            <div className="section-content">
              <div className="chart-placeholder">
                <BarChart3 size={48} />
                <p>Productivity trend chart would be displayed here</p>
                <p className="chart-note">
                  Most productive hour: {timeAnalytics.mostProductiveHour.hour}:00
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="section">
          <div 
            className="section-header"
            onClick={() => toggleSection('time')}
          >
            <h4>Time Analysis</h4>
            {expandedSections.has('time') ? 
              <ChevronUp size={20} /> : <ChevronDown size={20} />
            }
          </div>
          {expandedSections.has('time') && (
            <div className="section-content">
              <div className="time-distribution">
                <h5>Time Distribution by Category</h5>
                <div className="distribution-chart">
                  {Object.entries(timeAnalytics.timeDistribution).map(([category, time]) => (
                    <div key={category} className="distribution-item">
                      <div className="category-label">
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </div>
                      <div className="time-bar">
                        <div 
                          className="time-fill"
                          style={{ 
                            width: `${(time / timeAnalytics.totalTime) * 100}%`,
                            backgroundColor: `hsl(${Math.random() * 360}, 70%, 50%)`
                          }}
                        />
                      </div>
                      <div className="time-value">
                        {Math.round(time / 3600)}h
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="section">
          <div 
            className="section-header"
            onClick={() => toggleSection('workload')}
          >
            <h4>Workload Analysis</h4>
            {expandedSections.has('workload') ? 
              <ChevronUp size={20} /> : <ChevronDown size={20} />
            }
          </div>
          {expandedSections.has('workload') && (
            <div className="section-content">
              <div className="workload-grid">
                <div className="workload-item overdue">
                  <div className="workload-value">{workloadAnalysis.overdueTasks}</div>
                  <div className="workload-label">Overdue Tasks</div>
                </div>
                <div className="workload-item due-today">
                  <div className="workload-value">{workloadAnalysis.dueToday}</div>
                  <div className="workload-label">Due Today</div>
                </div>
                <div className="workload-item due-week">
                  <div className="workload-value">{workloadAnalysis.dueThisWeek}</div>
                  <div className="workload-label">Due This Week</div>
                </div>
                <div className="workload-item active">
                  <div className="workload-value">{workloadAnalysis.totalActive}</div>
                  <div className="workload-label">Active Tasks</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="section">
          <div 
            className="section-header"
            onClick={() => toggleSection('efficiency')}
          >
            <h4>Efficiency Metrics</h4>
            {expandedSections.has('efficiency') ? 
              <ChevronUp size={20} /> : <ChevronDown size={20} />
            }
          </div>
          {expandedSections.has('efficiency') && (
            <div className="section-content">
              <div className="efficiency-metrics">
                <div className="efficiency-item">
                  <h5>Priority Distribution</h5>
                  <div className="priority-chart">
                    {Object.entries(efficiencyMetrics.priorityDistribution).map(([priority, count]) => (
                      <div key={priority} className="priority-item">
                        <span className="priority-label">
                          {priority.charAt(0).toUpperCase() + priority.slice(1)}
                        </span>
                        <div className="priority-bar">
                          <div 
                            className="priority-fill"
                            style={{ 
                              width: `${(count / getFilteredTasks().length) * 100}%`,
                              backgroundColor: priority === 'high' ? '#ef4444' : 
                                            priority === 'medium' ? '#f59e0b' : '#10b981'
                            }}
                          />
                        </div>
                        <span className="priority-count">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvancedAnalytics;




