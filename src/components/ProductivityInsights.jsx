import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Zap, 
  Brain, 
  Award,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Star,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Rocket,
  Flame,
  Trophy,
  Crown
} from 'lucide-react';

const ProductivityInsights = ({ tasks = [], projects = [] }) => {
  const [insights, setInsights] = useState([]);
  const [productivityScore, setProductivityScore] = useState(0);
  const [weeklyTrend, setWeeklyTrend] = useState([]);
  const [peakHours, setPeakHours] = useState([]);
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    calculateInsights();
  }, [tasks, projects]);

  const calculateInsights = () => {
    const now = new Date();
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    // Calculate productivity score
    const completedTasks = tasks.filter(task => task.completed);
    const totalTasks = tasks.length;
    const completionRate = totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0;
    
    // Calculate efficiency (tasks per hour)
    const totalTimeSpent = tasks.reduce((total, task) => total + (task.timeSpent || 0), 0);
    const efficiency = totalTimeSpent > 0 ? (completedTasks.length / (totalTimeSpent / 60)) * 60 : 0;
    
    // Calculate focus score (high priority completion rate)
    const highPriorityTasks = tasks.filter(task => task.priority === 'high');
    const completedHighPriority = highPriorityTasks.filter(task => task.completed);
    const focusScore = highPriorityTasks.length > 0 ? (completedHighPriority.length / highPriorityTasks.length) * 100 : 100;
    
    // Calculate consistency (daily task completion)
    const dailyCompletions = {};
    completedTasks.forEach(task => {
      const date = new Date(task.completedAt || task.createdAt).toDateString();
      dailyCompletions[date] = (dailyCompletions[date] || 0) + 1;
    });
    const consistency = Object.keys(dailyCompletions).length / 7 * 100;
    
    const score = Math.round((completionRate * 0.3 + efficiency * 0.2 + focusScore * 0.3 + consistency * 0.2));
    setProductivityScore(score);

    // Generate insights
    const newInsights = [];
    
    if (completionRate >= 80) {
      newInsights.push({
        type: 'excellent',
        icon: <Trophy size={24} />,
        title: 'Outstanding Completion Rate!',
        message: `You've completed ${completionRate.toFixed(1)}% of your tasks. Keep up the excellent work!`,
        tip: 'Consider taking on more challenging projects to push your boundaries.',
        color: '#10b981'
      });
    } else if (completionRate >= 60) {
      newInsights.push({
        type: 'good',
        icon: <CheckCircle size={24} />,
        title: 'Good Progress!',
        message: `You've completed ${completionRate.toFixed(1)}% of your tasks. You're on the right track!`,
        tip: 'Try breaking down larger tasks into smaller, manageable chunks.',
        color: '#3b82f6'
      });
    } else {
      newInsights.push({
        type: 'improvement',
        icon: <Target size={24} />,
        title: 'Room for Improvement',
        message: `You've completed ${completionRate.toFixed(1)}% of your tasks. Let's boost that number!`,
        tip: 'Focus on completing one task at a time and avoid multitasking.',
        color: '#f59e0b'
      });
    }

    if (focusScore >= 80) {
      newInsights.push({
        type: 'excellent',
        icon: <Crown size={24} />,
        title: 'Excellent Focus!',
        message: 'You\'re prioritizing high-impact tasks perfectly!',
        tip: 'Your focus on important tasks is paying off. Keep it up!',
        color: '#8b5cf6'
      });
    } else if (focusScore < 50) {
      newInsights.push({
        type: 'improvement',
        icon: <Lightbulb size={24} />,
        title: 'Focus on Priorities',
        message: 'Try focusing more on high-priority tasks.',
        tip: 'Use the Eisenhower Matrix to categorize your tasks by urgency and importance.',
        color: '#ef4444'
      });
    }

    if (efficiency > 2) {
      newInsights.push({
        type: 'excellent',
        icon: <Zap size={24} />,
        title: 'Highly Efficient!',
        message: `You're completing ${efficiency.toFixed(1)} tasks per hour on average.`,
        tip: 'Your efficiency is outstanding! Consider mentoring others.',
        color: '#f59e0b'
      });
    } else if (efficiency < 1) {
      newInsights.push({
        type: 'improvement',
        icon: <Clock size={24} />,
        title: 'Speed Up Your Workflow',
        message: 'Consider using time-blocking techniques to improve efficiency.',
        tip: 'Try the Pomodoro Technique: 25 minutes of focused work, 5-minute break.',
        color: '#ef4444'
      });
    }

    if (consistency >= 80) {
      newInsights.push({
        type: 'excellent',
        icon: <Flame size={24} />,
        title: 'Consistent Performer!',
        message: 'You\'ve been productive every day this week!',
        tip: 'Your consistency is building great habits. Keep the momentum going!',
        color: '#10b981'
      });
    } else if (consistency < 40) {
      newInsights.push({
        type: 'improvement',
        icon: <Calendar size={24} />,
        title: 'Build Daily Habits',
        message: 'Try to complete at least one task every day.',
        tip: 'Start with small, achievable daily goals to build momentum.',
        color: '#f59e0b'
      });
    }

    // Check for streaks
    const streak = calculateStreak();
    if (streak >= 7) {
      newInsights.push({
        type: 'achievement',
        icon: <Award size={24} />,
        title: 'Amazing Streak!',
        message: `You've been productive for ${streak} days in a row!`,
        tip: 'This is an incredible achievement! You\'re building unstoppable momentum.',
        color: '#8b5cf6'
      });
    }

    setInsights(newInsights);

    // Calculate weekly trend
    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayTasks = tasks.filter(task => {
        const taskDate = new Date(task.createdAt);
        return taskDate.toDateString() === date.toDateString();
      });
      const completedDayTasks = dayTasks.filter(task => task.completed);
      
      weeklyData.push({
        day: date.toLocaleDateString('en', { weekday: 'short' }),
        completed: completedDayTasks.length,
        total: dayTasks.length,
        efficiency: dayTasks.length > 0 ? (completedDayTasks.length / dayTasks.length) * 100 : 0
      });
    }
    setWeeklyTrend(weeklyData);

    // Calculate peak hours
    const hourData = Array(24).fill(0);
    completedTasks.forEach(task => {
      const hour = new Date(task.completedAt || task.createdAt).getHours();
      hourData[hour]++;
    });
    
    const topHours = hourData
      .map((count, hour) => ({ hour, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)
      .filter(item => item.count > 0);
    
    setPeakHours(topHours);

    // Generate achievements
    const newAchievements = [];
    
    if (completedTasks.length >= 10) {
      newAchievements.push({
        id: 'task-master',
        title: 'Task Master',
        description: 'Completed 10+ tasks',
        icon: <Star size={20} />,
        unlocked: true,
        color: '#f59e0b'
      });
    }
    
    if (streak >= 3) {
      newAchievements.push({
        id: 'streak-starter',
        title: 'Streak Starter',
        description: '3+ day productivity streak',
        icon: <Flame size={20} />,
        unlocked: true,
        color: '#ef4444'
      });
    }
    
    if (completionRate >= 90) {
      newAchievements.push({
        id: 'perfectionist',
        title: 'Perfectionist',
        description: '90%+ completion rate',
        icon: <Trophy size={20} />,
        unlocked: true,
        color: '#10b981'
      });
    }
    
    if (efficiency >= 3) {
      newAchievements.push({
        id: 'speed-demon',
        title: 'Speed Demon',
        description: '3+ tasks per hour',
        icon: <Zap size={20} />,
        unlocked: true,
        color: '#8b5cf6'
      });
    }

    setAchievements(newAchievements);
  };

  const calculateStreak = () => {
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

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#3b82f6';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <div className="productivity-insights">
      <div className="insights-header">
        <div className="header-content">
          <div className="header-icon">
            <Brain size={32} />
            <div className="icon-glow"></div>
          </div>
          <div className="header-text">
            <h2>Productivity Insights</h2>
            <p>AI-powered analysis of your work patterns and performance</p>
          </div>
        </div>
        <div className="productivity-score">
          <div className="score-circle" style={{ '--score': productivityScore, '--color': getScoreColor(productivityScore) }}>
            <div className="score-value">{productivityScore}</div>
            <div className="score-label">Score</div>
          </div>
          <div className="score-info">
            <div className="score-title">{getScoreLabel(productivityScore)}</div>
            <div className="score-description">Overall Performance</div>
          </div>
        </div>
      </div>

      <div className="insights-content">
        {/* Key Insights */}
        <div className="insights-section">
          <h3>Key Insights</h3>
          <div className="insights-grid">
            {insights.map((insight, index) => (
              <div key={index} className={`insight-card ${insight.type}`} style={{ borderLeftColor: insight.color }}>
                <div className="insight-icon" style={{ color: insight.color }}>
                  {insight.icon}
                </div>
                <div className="insight-content">
                  <h4>{insight.title}</h4>
                  <p>{insight.message}</p>
                  <div className="insight-tip">
                    <Lightbulb size={16} />
                    <span>{insight.tip}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Trend */}
        <div className="insights-section">
          <h3>Weekly Performance</h3>
          <div className="trend-chart">
            <div className="chart-header">
              <div className="chart-title">Task Completion Trend</div>
              <div className="chart-legend">
                <div className="legend-item">
                  <div className="legend-color completed"></div>
                  <span>Completed</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color total"></div>
                  <span>Total</span>
                </div>
              </div>
            </div>
            <div className="chart-bars">
              {weeklyTrend.map((day, index) => (
                <div key={index} className="chart-bar">
                  <div className="bar-container">
                    <div 
                      className="bar completed" 
                      style={{ height: `${Math.max(day.completed * 10, 4)}px` }}
                    ></div>
                    <div 
                      className="bar total" 
                      style={{ height: `${Math.max(day.total * 10, 4)}px` }}
                    ></div>
                  </div>
                  <div className="bar-label">{day.day}</div>
                  <div className="bar-value">{day.completed}/{day.total}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Peak Hours */}
        {peakHours.length > 0 && (
          <div className="insights-section">
            <h3>Peak Productivity Hours</h3>
            <div className="peak-hours">
              {peakHours.map((peak, index) => (
                <div key={index} className="peak-hour">
                  <div className="peak-rank">#{index + 1}</div>
                  <div className="peak-time">
                    {peak.hour === 0 ? '12 AM' : 
                     peak.hour < 12 ? `${peak.hour} AM` :
                     peak.hour === 12 ? '12 PM' : `${peak.hour - 12} PM`}
                  </div>
                  <div className="peak-count">{peak.count} tasks</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="insights-section">
            <h3>Achievements</h3>
            <div className="achievements-grid">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="achievement-card" style={{ borderColor: achievement.color }}>
                  <div className="achievement-icon" style={{ color: achievement.color }}>
                    {achievement.icon}
                  </div>
                  <div className="achievement-content">
                    <h4>{achievement.title}</h4>
                    <p>{achievement.description}</p>
                  </div>
                  <div className="achievement-badge">
                    <CheckCircle size={16} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        <div className="insights-section">
          <h3>Personalized Recommendations</h3>
          <div className="recommendations">
            <div className="recommendation-card">
              <div className="recommendation-icon">
                <Rocket size={24} />
              </div>
              <div className="recommendation-content">
                <h4>Optimize Your Peak Hours</h4>
                <p>
                  {peakHours.length > 0 
                    ? `Schedule your most important tasks during ${peakHours[0].hour === 0 ? '12 AM' : peakHours[0].hour < 12 ? `${peakHours[0].hour} AM` : peakHours[0].hour === 12 ? '12 PM' : `${peakHours[0].hour - 12} PM`} when you're most productive.`
                    : 'Track your task completion times to identify your most productive hours.'
                  }
                </p>
              </div>
            </div>
            
            <div className="recommendation-card">
              <div className="recommendation-icon">
                <Target size={24} />
              </div>
              <div className="recommendation-content">
                <h4>Focus on High-Impact Tasks</h4>
                <p>
                  {productivityScore >= 80 
                    ? 'You\'re doing great with prioritization! Consider taking on more challenging projects.'
                    : 'Try using the Eisenhower Matrix to better prioritize your tasks by urgency and importance.'
                  }
                </p>
              </div>
            </div>
            
            <div className="recommendation-card">
              <div className="recommendation-icon">
                <Clock size={24} />
              </div>
              <div className="recommendation-content">
                <h4>Build Consistent Habits</h4>
                <p>
                  {calculateStreak() >= 3 
                    ? 'Your consistency is excellent! Keep up the daily momentum.'
                    : 'Try to complete at least one task every day to build productive habits.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductivityInsights;




