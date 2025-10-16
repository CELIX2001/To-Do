import React, { useState, useEffect, useRef } from 'react';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Activity, 
  Calendar, 
  Clock,
  Target,
  Users,
  Download,
  RefreshCw,
  Settings,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2
} from 'lucide-react';

const DataVisualization = ({ tasks, projects = [], teamMembers = [] }) => {
  const [selectedChart, setSelectedChart] = useState('productivity');
  const [timeRange, setTimeRange] = useState('30d');
  const [chartType, setChartType] = useState('line');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [chartData, setChartData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const chartRef = useRef(null);

  const chartTypes = [
    { value: 'line', label: 'Line Chart', icon: <TrendingUp size={16} /> },
    { value: 'bar', label: 'Bar Chart', icon: <BarChart3 size={16} /> },
    { value: 'pie', label: 'Pie Chart', icon: <PieChart size={16} /> },
    { value: 'area', label: 'Area Chart', icon: <Activity size={16} /> }
  ];

  const timeRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' },
    { value: 'all', label: 'All time' }
  ];

  const chartOptions = [
    { value: 'productivity', label: 'Productivity Trends', icon: <TrendingUp size={16} /> },
    { value: 'completion', label: 'Completion Rates', icon: <Target size={16} /> },
    { value: 'time', label: 'Time Distribution', icon: <Clock size={16} /> },
    { value: 'categories', label: 'Task Categories', icon: <PieChart size={16} /> },
    { value: 'priorities', label: 'Priority Distribution', icon: <BarChart3 size={16} /> },
    { value: 'team', label: 'Team Performance', icon: <Users size={16} /> },
    { value: 'projects', label: 'Project Progress', icon: <Calendar size={16} /> }
  ];

  // Generate sample data for visualization
  const generateChartData = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const data = {
        productivity: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [{
            label: 'Productivity Score',
            data: [75, 82, 78, 89],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4
          }]
        },
        completion: {
          labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          datasets: [{
            label: 'Tasks Completed',
            data: [12, 19, 15, 22, 18],
            backgroundColor: [
              '#ef4444',
              '#f59e0b',
              '#10b981',
              '#3b82f6',
              '#8b5cf6'
            ]
          }]
        },
        time: {
          labels: ['Work', 'Personal', 'Learning', 'Health', 'Other'],
          datasets: [{
            label: 'Time Spent (hours)',
            data: [32, 18, 12, 8, 6],
            backgroundColor: [
              '#3b82f6',
              '#10b981',
              '#f59e0b',
              '#ef4444',
              '#8b5cf6'
            ]
          }]
        },
        categories: {
          labels: ['Work', 'Personal', 'Learning', 'Health', 'Finance', 'Other'],
          datasets: [{
            data: [35, 25, 15, 10, 8, 7],
            backgroundColor: [
              '#3b82f6',
              '#10b981',
              '#f59e0b',
              '#ef4444',
              '#8b5cf6',
              '#6b7280'
            ]
          }]
        },
        priorities: {
          labels: ['High', 'Medium', 'Low'],
          datasets: [{
            label: 'Number of Tasks',
            data: [15, 28, 12],
            backgroundColor: ['#ef4444', '#f59e0b', '#10b981']
          }]
        },
        team: {
          labels: teamMembers.length > 0 ? teamMembers.map(m => m.name) : ['John', 'Jane', 'Mike', 'Sarah'],
          datasets: [{
            label: 'Tasks Completed',
            data: teamMembers.length > 0 ? teamMembers.map(() => Math.floor(Math.random() * 20) + 5) : [18, 22, 15, 19],
            backgroundColor: '#3b82f6'
          }]
        },
        projects: {
          labels: projects.length > 0 ? projects.map(p => p.name) : ['Project A', 'Project B', 'Project C'],
          datasets: [{
            label: 'Progress %',
            data: projects.length > 0 ? projects.map(p => Math.floor(Math.random() * 100)) : [75, 60, 90],
            backgroundColor: '#10b981'
          }]
        }
      };
      
      setChartData(data);
      setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    generateChartData();
  }, [tasks, projects, teamMembers, timeRange]);

  const renderChart = () => {
    if (isLoading) {
      return (
        <div className="chart-loading">
          <div className="loading-spinner">
            <RefreshCw size={32} className="spinning" />
          </div>
          <p>Generating chart data...</p>
        </div>
      );
    }

    const data = chartData[selectedChart];
    if (!data) return null;

    // Simple SVG-based chart rendering
    const maxValue = Math.max(...data.datasets[0].data);
    const chartWidth = 400;
    const chartHeight = 300;
    const padding = 40;

    if (chartType === 'line') {
      return (
        <svg width={chartWidth} height={chartHeight} className="chart-svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={data.datasets[0].borderColor} stopOpacity="0.3"/>
              <stop offset="100%" stopColor={data.datasets[0].borderColor} stopOpacity="0"/>
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
            <line
              key={i}
              x1={padding}
              y1={padding + ratio * (chartHeight - 2 * padding)}
              x2={chartWidth - padding}
              y2={padding + ratio * (chartHeight - 2 * padding)}
              stroke="#e5e7eb"
              strokeWidth="1"
            />
          ))}
          
          {/* Line path */}
          <path
            d={`M ${padding} ${chartHeight - padding - (data.datasets[0].data[0] / maxValue) * (chartHeight - 2 * padding)} ${data.datasets[0].data.map((value, i) => {
              const x = padding + (i / (data.labels.length - 1)) * (chartWidth - 2 * padding);
              const y = chartHeight - padding - (value / maxValue) * (chartHeight - 2 * padding);
              return `L ${x} ${y}`;
            }).join(' ')}`}
            stroke={data.datasets[0].borderColor}
            strokeWidth="3"
            fill="none"
          />
          
          {/* Area under line */}
          <path
            d={`M ${padding} ${chartHeight - padding} ${padding} ${chartHeight - padding - (data.datasets[0].data[0] / maxValue) * (chartHeight - 2 * padding)} ${data.datasets[0].data.map((value, i) => {
              const x = padding + (i / (data.labels.length - 1)) * (chartWidth - 2 * padding);
              const y = chartHeight - padding - (value / maxValue) * (chartHeight - 2 * padding);
              return `L ${x} ${y}`;
            }).join(' ')} L ${chartWidth - padding} ${chartHeight - padding} Z`}
            fill="url(#lineGradient)"
          />
          
          {/* Data points */}
          {data.datasets[0].data.map((value, i) => {
            const x = padding + (i / (data.labels.length - 1)) * (chartWidth - 2 * padding);
            const y = chartHeight - padding - (value / maxValue) * (chartHeight - 2 * padding);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="6"
                fill={data.datasets[0].borderColor}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          
          {/* Labels */}
          {data.labels.map((label, i) => {
            const x = padding + (i / (data.labels.length - 1)) * (chartWidth - 2 * padding);
            return (
              <text
                key={i}
                x={x}
                y={chartHeight - 10}
                textAnchor="middle"
                className="chart-label"
              >
                {label}
              </text>
            );
          })}
        </svg>
      );
    }

    if (chartType === 'bar') {
      return (
        <svg width={chartWidth} height={chartHeight} className="chart-svg">
          {data.datasets[0].data.map((value, i) => {
            const barWidth = (chartWidth - 2 * padding) / data.labels.length * 0.6;
            const barHeight = (value / maxValue) * (chartHeight - 2 * padding);
            const x = padding + (i / data.labels.length) * (chartWidth - 2 * padding) + barWidth * 0.2;
            const y = chartHeight - padding - barHeight;
            
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill={data.datasets[0].backgroundColor[i] || data.datasets[0].backgroundColor}
                  rx="4"
                />
                <text
                  x={x + barWidth / 2}
                  y={y - 5}
                  textAnchor="middle"
                  className="chart-value"
                >
                  {value}
                </text>
                <text
                  x={x + barWidth / 2}
                  y={chartHeight - 10}
                  textAnchor="middle"
                  className="chart-label"
                >
                  {data.labels[i]}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (chartType === 'pie') {
      const centerX = chartWidth / 2;
      const centerY = chartHeight / 2;
      const radius = Math.min(chartWidth, chartHeight) / 2 - padding;
      let currentAngle = 0;
      
      return (
        <svg width={chartWidth} height={chartHeight} className="chart-svg">
          {data.datasets[0].data.map((value, i) => {
            const percentage = value / data.datasets[0].data.reduce((a, b) => a + b, 0);
            const angle = percentage * 2 * Math.PI;
            const endAngle = currentAngle + angle;
            
            const x1 = centerX + radius * Math.cos(currentAngle);
            const y1 = centerY + radius * Math.sin(currentAngle);
            const x2 = centerX + radius * Math.cos(endAngle);
            const y2 = centerY + radius * Math.sin(endAngle);
            
            const largeArcFlag = angle > Math.PI ? 1 : 0;
            
            const pathData = [
              `M ${centerX} ${centerY}`,
              `L ${x1} ${y1}`,
              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              'Z'
            ].join(' ');
            
            const labelAngle = currentAngle + angle / 2;
            const labelX = centerX + (radius + 20) * Math.cos(labelAngle);
            const labelY = centerY + (radius + 20) * Math.sin(labelAngle);
            
            currentAngle = endAngle;
            
            return (
              <g key={i}>
                <path
                  d={pathData}
                  fill={data.datasets[0].backgroundColor[i]}
                  stroke="white"
                  strokeWidth="2"
                />
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  className="chart-label"
                >
                  {data.labels[i]} ({Math.round(percentage * 100)}%)
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    return null;
  };

  const exportChart = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;
    
    // Simple export - in a real app, you'd use a proper charting library
    const link = document.createElement('a');
    link.download = `chart-${selectedChart}-${new Date().toISOString().split('T')[0]}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className={`data-visualization ${isFullscreen ? 'fullscreen' : ''}`}>
      <div className="viz-header">
        <div className="header-left">
          <h3>Data Visualization</h3>
          <p>Interactive charts and analytics</p>
        </div>
        <div className="header-right">
          <div className="viz-controls">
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
            <button onClick={generateChartData} className="refresh-btn">
              <RefreshCw size={16} />
            </button>
            <button onClick={exportChart} className="export-btn">
              <Download size={16} />
            </button>
            <button 
              onClick={() => setIsFullscreen(!isFullscreen)} 
              className="fullscreen-btn"
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
        </div>
      </div>

      <div className="viz-content">
        <div className="chart-selector">
          <div className="chart-options">
            {chartOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setSelectedChart(option.value)}
                className={`chart-option ${selectedChart === option.value ? 'active' : ''}`}
              >
                {option.icon}
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h4>{chartOptions.find(c => c.value === selectedChart)?.label}</h4>
            <div className="chart-type-selector">
              {chartTypes.map(type => (
                <button
                  key={type.value}
                  onClick={() => setChartType(type.value)}
                  className={`type-btn ${chartType === type.value ? 'active' : ''}`}
                >
                  {type.icon}
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="chart-display">
            {renderChart()}
          </div>

          <div className="chart-legend">
            {chartData[selectedChart]?.labels?.map((label, i) => (
              <div key={i} className="legend-item">
                <div 
                  className="legend-color"
                  style={{ 
                    backgroundColor: chartData[selectedChart].datasets[0].backgroundColor[i] || 
                                   chartData[selectedChart].datasets[0].backgroundColor 
                  }}
                />
                <span>{label}</span>
                <span className="legend-value">
                  {chartData[selectedChart]?.datasets[0]?.data[i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-insights">
          <h4>Key Insights</h4>
          <div className="insights-grid">
            <div className="insight-card">
              <div className="insight-icon">
                <TrendingUp size={20} />
              </div>
              <div className="insight-content">
                <h5>Productivity Trend</h5>
                <p>Your productivity has increased by 15% this month</p>
              </div>
            </div>
            <div className="insight-card">
              <div className="insight-icon">
                <Target size={20} />
              </div>
              <div className="insight-content">
                <h5>Completion Rate</h5>
                <p>You're completing 78% of your planned tasks</p>
              </div>
            </div>
            <div className="insight-card">
              <div className="insight-icon">
                <Clock size={20} />
              </div>
              <div className="insight-content">
                <h5>Time Management</h5>
                <p>Most productive hours: 10 AM - 2 PM</p>
              </div>
            </div>
            <div className="insight-card">
              <div className="insight-icon">
                <Users size={20} />
              </div>
              <div className="insight-content">
                <h5>Team Performance</h5>
                <p>Team collaboration is up 25% this week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataVisualization;




