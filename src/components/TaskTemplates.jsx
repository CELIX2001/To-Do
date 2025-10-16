import React, { useState } from 'react';
import { Zap, Plus, Clock, Briefcase, Home, ShoppingCart, Heart, BookOpen, Dumbbell, Plane } from 'lucide-react';

const TaskTemplates = ({ onTemplateSelect }) => {
  const [showTemplates, setShowTemplates] = useState(false);

  const templates = [
    {
      id: 'work-meeting',
      name: 'Work Meeting',
      icon: <Briefcase size={16} />,
      tasks: [
        { text: 'Prepare agenda', category: 'Work', priority: 'high' },
        { text: 'Review materials', category: 'Work', priority: 'medium' },
        { text: 'Send calendar invite', category: 'Work', priority: 'high' },
        { text: 'Follow up with action items', category: 'Work', priority: 'medium' }
      ]
    },
    {
      id: 'home-cleaning',
      name: 'Home Cleaning',
      icon: <Home size={16} />,
      tasks: [
        { text: 'Vacuum living room', category: 'Home', priority: 'medium' },
        { text: 'Clean bathroom', category: 'Home', priority: 'high' },
        { text: 'Do laundry', category: 'Home', priority: 'medium' },
        { text: 'Organize kitchen', category: 'Home', priority: 'low' }
      ]
    },
    {
      id: 'grocery-shopping',
      name: 'Grocery Shopping',
      icon: <ShoppingCart size={16} />,
      tasks: [
        { text: 'Make shopping list', category: 'Shopping', priority: 'high' },
        { text: 'Buy vegetables', category: 'Shopping', priority: 'high' },
        { text: 'Get dairy products', category: 'Shopping', priority: 'medium' },
        { text: 'Pick up household items', category: 'Shopping', priority: 'low' }
      ]
    },
    {
      id: 'health-workout',
      name: 'Health & Workout',
      icon: <Dumbbell size={16} />,
      tasks: [
        { text: 'Morning workout', category: 'Health', priority: 'high' },
        { text: 'Drink 8 glasses of water', category: 'Health', priority: 'medium' },
        { text: 'Take vitamins', category: 'Health', priority: 'high' },
        { text: 'Track calories', category: 'Health', priority: 'medium' }
      ]
    },
    {
      id: 'learning-study',
      name: 'Learning & Study',
      icon: <BookOpen size={16} />,
      tasks: [
        { text: 'Read for 30 minutes', category: 'Learning', priority: 'medium' },
        { text: 'Complete online course', category: 'Learning', priority: 'high' },
        { text: 'Take notes', category: 'Learning', priority: 'medium' },
        { text: 'Practice exercises', category: 'Learning', priority: 'high' }
      ]
    },
    {
      id: 'travel-planning',
      name: 'Travel Planning',
      icon: <Plane size={16} />,
      tasks: [
        { text: 'Book flights', category: 'Travel', priority: 'high' },
        { text: 'Reserve accommodation', category: 'Travel', priority: 'high' },
        { text: 'Plan itinerary', category: 'Travel', priority: 'medium' },
        { text: 'Pack essentials', category: 'Travel', priority: 'medium' }
      ]
    },
    {
      id: 'personal-care',
      name: 'Personal Care',
      icon: <Heart size={16} />,
      tasks: [
        { text: 'Schedule doctor appointment', category: 'Personal', priority: 'high' },
        { text: 'Meditation session', category: 'Personal', priority: 'medium' },
        { text: 'Call family', category: 'Personal', priority: 'medium' },
        { text: 'Self-care time', category: 'Personal', priority: 'low' }
      ]
    },
    {
      id: 'quick-tasks',
      name: 'Quick Tasks',
      icon: <Zap size={16} />,
      tasks: [
        { text: 'Check email', category: 'Quick', priority: 'high' },
        { text: 'Update calendar', category: 'Quick', priority: 'medium' },
        { text: 'Review to-do list', category: 'Quick', priority: 'low' },
        { text: 'Organize workspace', category: 'Quick', priority: 'low' }
      ]
    }
  ];

  const handleTemplateSelect = (template) => {
    onTemplateSelect(template.tasks);
    setShowTemplates(false);
  };

  return (
    <div className="task-templates">
      <button
        onClick={() => setShowTemplates(!showTemplates)}
        className="templates-toggle"
        title="Task Templates"
      >
        <Zap size={16} />
        Templates
      </button>

      {showTemplates && (
        <div className="templates-panel">
          <div className="templates-header">
            <h4>Quick Task Templates</h4>
            <button
              onClick={() => setShowTemplates(false)}
              className="close-templates"
            >
              ×
            </button>
          </div>
          
          <div className="templates-grid">
            {templates.map(template => (
              <div
                key={template.id}
                className="template-card"
                onClick={() => handleTemplateSelect(template)}
              >
                <div className="template-icon">
                  {template.icon}
                </div>
                <div className="template-info">
                  <h5>{template.name}</h5>
                  <span className="template-count">
                    {template.tasks.length} tasks
                  </span>
                </div>
                <div className="template-preview">
                  {template.tasks.slice(0, 2).map((task, index) => (
                    <div key={index} className="preview-task">
                      • {task.text}
                    </div>
                  ))}
                  {template.tasks.length > 2 && (
                    <div className="preview-more">
                      +{template.tasks.length - 2} more...
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskTemplates;





