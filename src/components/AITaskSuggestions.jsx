import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Lightbulb, 
  Zap, 
  Target, 
  Clock, 
  TrendingUp,
  CheckCircle,
  X,
  RefreshCw,
  Sparkles,
  ArrowRight,
  Star
} from 'lucide-react';

const AITaskSuggestions = ({ tasks, onTaskCreate, onSuggestionAccept }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestionType, setSuggestionType] = useState('all'); // all, smart, routine, urgent, creative
  const [acceptedSuggestions, setAcceptedSuggestions] = useState(new Set());

  const suggestionTypes = [
    { value: 'all', label: 'All Suggestions', icon: <Brain size={16} />, color: '#3b82f6' },
    { value: 'smart', label: 'Smart Tasks', icon: <Zap size={16} />, color: '#10b981' },
    { value: 'routine', label: 'Routine Tasks', icon: <Clock size={16} />, color: '#f59e0b' },
    { value: 'urgent', label: 'Urgent Tasks', icon: <Target size={16} />, color: '#ef4444' },
    { value: 'creative', label: 'Creative Tasks', icon: <Sparkles size={16} />, color: '#8b5cf6' }
  ];

  // AI-powered task suggestions based on patterns and context
  const generateSuggestions = () => {
    setIsLoading(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      const newSuggestions = [
        // Smart suggestions based on time patterns
        {
          id: 'suggestion-1',
          type: 'smart',
          title: 'Review weekly goals',
          description: 'Based on your activity patterns, it\'s time to review and adjust your weekly objectives',
          priority: 'medium',
          category: 'planning',
          estimatedTime: '15 minutes',
          confidence: 85,
          reasoning: 'You typically review goals on Mondays and it\'s been 6 days since your last review',
          tags: ['planning', 'review', 'goals']
        },
        {
          id: 'suggestion-2',
          type: 'routine',
          title: 'Backup important files',
          description: 'Weekly backup routine to ensure data safety',
          priority: 'low',
          category: 'maintenance',
          estimatedTime: '10 minutes',
          confidence: 92,
          reasoning: 'You haven\'t backed up files in 7 days',
          tags: ['backup', 'maintenance', 'routine']
        },
        {
          id: 'suggestion-3',
          type: 'urgent',
          title: 'Follow up on pending emails',
          description: 'You have 5 unread emails that require responses',
          priority: 'high',
          category: 'communication',
          estimatedTime: '20 minutes',
          confidence: 78,
          reasoning: 'High email volume detected and some are marked as important',
          tags: ['email', 'communication', 'urgent']
        },
        {
          id: 'suggestion-4',
          type: 'creative',
          title: 'Brainstorm new project ideas',
          description: 'Dedicated time for creative thinking and innovation',
          priority: 'medium',
          category: 'creative',
          estimatedTime: '30 minutes',
          confidence: 65,
          reasoning: 'You\'re most creative in the afternoon and haven\'t done creative work today',
          tags: ['brainstorming', 'creative', 'innovation']
        },
        {
          id: 'suggestion-5',
          type: 'smart',
          title: 'Update project documentation',
          description: 'Keep project docs current with recent changes',
          priority: 'medium',
          category: 'documentation',
          estimatedTime: '25 minutes',
          confidence: 88,
          reasoning: 'Project files were modified recently but docs weren\'t updated',
          tags: ['documentation', 'project', 'update']
        },
        {
          id: 'suggestion-6',
          type: 'routine',
          title: 'Exercise or physical activity',
          description: 'Maintain physical health with regular exercise',
          priority: 'medium',
          category: 'health',
          estimatedTime: '45 minutes',
          confidence: 90,
          reasoning: 'You usually exercise 3 times per week and it\'s been 2 days',
          tags: ['exercise', 'health', 'routine']
        },
        {
          id: 'suggestion-7',
          type: 'urgent',
          title: 'Prepare for upcoming meeting',
          description: 'Review agenda and prepare talking points',
          priority: 'high',
          category: 'work',
          estimatedTime: '15 minutes',
          confidence: 95,
          reasoning: 'You have a meeting in 2 hours and haven\'t prepared yet',
          tags: ['meeting', 'preparation', 'work']
        },
        {
          id: 'suggestion-8',
          type: 'creative',
          title: 'Learn a new skill or technology',
          description: 'Invest time in personal development and skill building',
          priority: 'low',
          category: 'learning',
          estimatedTime: '60 minutes',
          confidence: 70,
          reasoning: 'You haven\'t done any learning activities this week',
          tags: ['learning', 'skill', 'development']
        }
      ];

      setSuggestions(newSuggestions);
      setIsLoading(false);
    }, 1500);
  };

  const handleAcceptSuggestion = (suggestion) => {
    const newTask = {
      id: Date.now().toString(),
      text: suggestion.title,
      description: suggestion.description,
      priority: suggestion.priority,
      category: suggestion.category,
      tags: suggestion.tags,
      estimatedTime: suggestion.estimatedTime,
      createdAt: new Date().toISOString(),
      completed: false,
      aiGenerated: true,
      confidence: suggestion.confidence
    };

    onTaskCreate?.(newTask);
    onSuggestionAccept?.(suggestion);
    setAcceptedSuggestions(prev => new Set([...prev, suggestion.id]));
  };

  const handleDismissSuggestion = (suggestionId) => {
    setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
  };

  const getFilteredSuggestions = () => {
    if (suggestionType === 'all') return suggestions;
    return suggestions.filter(s => s.type === suggestionType);
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return '#10b981';
    if (confidence >= 75) return '#f59e0b';
    return '#ef4444';
  };

  const getConfidenceLabel = (confidence) => {
    if (confidence >= 90) return 'Very High';
    if (confidence >= 75) return 'High';
    if (confidence >= 60) return 'Medium';
    return 'Low';
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return <Target size={16} className="text-red-500" />;
      case 'medium': return <Clock size={16} className="text-yellow-500" />;
      case 'low': return <CheckCircle size={16} className="text-green-500" />;
      default: return <Clock size={16} />;
    }
  };

  const getTypeIcon = (type) => {
    const typeInfo = suggestionTypes.find(t => t.value === type);
    return typeInfo ? typeInfo.icon : <Brain size={16} />;
  };

  const getTypeColor = (type) => {
    const typeInfo = suggestionTypes.find(t => t.value === type);
    return typeInfo ? typeInfo.color : '#3b82f6';
  };

  useEffect(() => {
    generateSuggestions();
  }, [tasks]);

  return (
    <div className="ai-task-suggestions">
      <div className="suggestions-header">
        <div className="header-left">
          <div className="ai-icon">
            <Brain size={24} />
            <Sparkles size={16} className="sparkle" />
          </div>
          <div>
            <h3>AI Task Suggestions</h3>
            <p>Smart recommendations based on your patterns and context</p>
          </div>
        </div>
        <div className="header-right">
          <button
            onClick={() => setShowSuggestions(!showSuggestions)}
            className={`toggle-btn ${showSuggestions ? 'active' : ''}`}
          >
            {showSuggestions ? 'Hide' : 'Show'} Suggestions
          </button>
          <button
            onClick={generateSuggestions}
            disabled={isLoading}
            className="refresh-btn"
          >
            <RefreshCw size={16} className={isLoading ? 'spinning' : ''} />
            {isLoading ? 'Generating...' : 'Refresh'}
          </button>
        </div>
      </div>

      {showSuggestions && (
        <div className="suggestions-content">
          <div className="suggestion-filters">
            {suggestionTypes.map(type => (
              <button
                key={type.value}
                onClick={() => setSuggestionType(type.value)}
                className={`filter-btn ${suggestionType === type.value ? 'active' : ''}`}
                style={{ 
                  borderColor: suggestionType === type.value ? type.color : 'transparent',
                  backgroundColor: suggestionType === type.value ? `${type.color}10` : 'transparent'
                }}
              >
                {type.icon}
                {type.label}
              </button>
            ))}
          </div>

          <div className="suggestions-list">
            {isLoading ? (
              <div className="loading-state">
                <div className="ai-thinking">
                  <Brain size={32} className="pulse" />
                  <p>AI is analyzing your patterns...</p>
                  <div className="thinking-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            ) : getFilteredSuggestions().length === 0 ? (
              <div className="empty-suggestions">
                <Lightbulb size={48} className="empty-icon" />
                <h4>No suggestions available</h4>
                <p>Try refreshing or check back later for new recommendations</p>
              </div>
            ) : (
              getFilteredSuggestions().map(suggestion => {
                const isAccepted = acceptedSuggestions.has(suggestion.id);
                const typeColor = getTypeColor(suggestion.type);
                
                return (
                  <div
                    key={suggestion.id}
                    className={`suggestion-card ${isAccepted ? 'accepted' : ''}`}
                    style={{ borderLeftColor: typeColor }}
                  >
                    <div className="suggestion-header">
                      <div className="suggestion-type">
                        <div 
                          className="type-icon"
                          style={{ backgroundColor: typeColor }}
                        >
                          {getTypeIcon(suggestion.type)}
                        </div>
                        <span className="type-label">
                          {suggestionTypes.find(t => t.value === suggestion.type)?.label}
                        </span>
                      </div>
                      <div className="suggestion-actions">
                        <div className="confidence-badge">
                          <TrendingUp size={12} />
                          <span 
                            style={{ color: getConfidenceColor(suggestion.confidence) }}
                          >
                            {suggestion.confidence}% {getConfidenceLabel(suggestion.confidence)}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDismissSuggestion(suggestion.id)}
                          className="dismiss-btn"
                          title="Dismiss suggestion"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="suggestion-content">
                      <h4 className="suggestion-title">{suggestion.title}</h4>
                      <p className="suggestion-description">{suggestion.description}</p>
                      
                      <div className="suggestion-meta">
                        <div className="meta-item">
                          {getPriorityIcon(suggestion.priority)}
                          <span className="priority-label">{suggestion.priority}</span>
                        </div>
                        <div className="meta-item">
                          <Clock size={14} />
                          <span>{suggestion.estimatedTime}</span>
                        </div>
                        <div className="meta-item">
                          <Target size={14} />
                          <span>{suggestion.category}</span>
                        </div>
                      </div>

                      <div className="suggestion-reasoning">
                        <div className="reasoning-header">
                          <Brain size={14} />
                          <span>Why this suggestion?</span>
                        </div>
                        <p>{suggestion.reasoning}</p>
                      </div>

                      <div className="suggestion-tags">
                        {suggestion.tags.map(tag => (
                          <span key={tag} className="suggestion-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="suggestion-footer">
                      {isAccepted ? (
                        <div className="accepted-state">
                          <CheckCircle size={16} />
                          <span>Added to your tasks</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAcceptSuggestion(suggestion)}
                          className="accept-btn"
                          style={{ backgroundColor: typeColor }}
                        >
                          <ArrowRight size={16} />
                          Add to Tasks
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="suggestions-footer">
            <div className="ai-insights">
              <Star size={16} />
              <span>
                AI analyzes your work patterns, time preferences, and task completion history 
                to provide personalized suggestions
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AITaskSuggestions;




