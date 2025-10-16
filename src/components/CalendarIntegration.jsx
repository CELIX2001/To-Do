import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Users, 
  MoreVertical,
  Edit3,
  Trash2,
  CheckCircle,
  AlertCircle,
  Star,
  Filter,
  Search,
  Grid3X3,
  List,
  Calendar as CalendarView
} from 'lucide-react';

const CalendarIntegration = ({ 
  tasks = [], 
  onEventCreate, 
  onEventUpdate, 
  onEventDelete, 
  onTaskSchedule 
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // month, week, agenda
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Team Meeting',
      startTime: '09:00',
      endTime: '10:00',
      date: '2024-01-15',
      color: '#3b82f6',
      isAllDay: false,
      location: 'Conference Room A',
      attendees: ['John Doe', 'Jane Smith'],
      description: 'Weekly team standup meeting'
    },
    {
      id: 2,
      title: 'Project Deadline',
      startTime: '17:00',
      endTime: '17:00',
      date: '2024-01-20',
      color: '#ef4444',
      isAllDay: true,
      location: '',
      attendees: [],
      description: 'Final project submission deadline'
    },
    {
      id: 3,
      title: 'Client Presentation',
      startTime: '14:00',
      endTime: '15:30',
      date: '2024-01-18',
      color: '#10b981',
      isAllDay: false,
      location: 'Main Conference Room',
      attendees: ['Client Team', 'Sales Team'],
      description: 'Present quarterly results to client'
    }
  ]);

  // Get days in month with proper grid layout
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  // Get events for a specific date
  const getEventsForDate = (date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  // Get tasks for a specific date
  const getTasksForDate = (date) => {
    const dateString = date.toISOString().split('T')[0];
    return tasks.filter(task => task.dueDate === dateString);
  };

  // Check if date is today
  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  // Check if date is in the past
  const isPast = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  // Format time
  const formatTime = (time) => {
    return time;
  };

  // Navigate months
  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  // Navigate to today
  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Render month view
  const renderMonthView = () => {
    const days = getDaysInMonth(currentDate);
    const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    return (
      <div className="calendar-month-view">
        <div className="calendar-header">
          <h3 className="calendar-title">{monthName}</h3>
          <div className="calendar-controls">
            <button onClick={() => navigateMonth(-1)} className="nav-btn">
              <ChevronLeft size={20} />
            </button>
            <button onClick={goToToday} className="today-btn">
              Today
            </button>
            <button onClick={() => navigateMonth(1)} className="nav-btn">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        
        <div className="calendar-grid">
          <div className="weekdays">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="weekday">{day}</div>
            ))}
          </div>
          
          <div className="days-grid">
            {days.map((day, index) => {
              if (!day) return <div key={index} className="day empty" />;
              
              const dayEvents = getEventsForDate(day);
              const dayTasks = getTasksForDate(day);
              const isCurrentDay = isToday(day);
              const isPastDay = isPast(day);
              
              return (
                <div 
                  key={day.getTime()} 
                  className={`day ${isCurrentDay ? 'today' : ''} ${isPastDay ? 'past' : ''}`}
                >
                  <div className="day-number">{day.getDate()}</div>
                  
                  <div className="day-events">
                    {dayEvents.slice(0, 3).map(event => (
                      <div 
                        key={event.id}
                        className="event-item"
                        style={{ backgroundColor: event.color }}
                        onClick={() => setSelectedEvent(event)}
                      >
                        <span className="event-time">
                          {event.isAllDay ? 'All Day' : formatTime(event.startTime)}
                        </span>
                        <span className="event-title">{event.title}</span>
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="more-events">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                  
                  <div className="day-tasks">
                    {dayTasks.slice(0, 2).map(task => (
                      <div 
                        key={task.id}
                        className={`task-item ${task.completed ? 'completed' : ''}`}
                        onClick={() => handleScheduleTask(task.id, day.toISOString().split('T')[0], '09:00')}
                      >
                        <span className="task-priority">{task.priority}</span>
                        <span className="task-text">{task.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Render week view
  const renderWeekView = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      weekDays.push(day);
    }
    
    return (
      <div className="calendar-week-view">
        <div className="week-header">
          <h3 className="week-title">
            {startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - 
            {weekDays[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </h3>
          <div className="week-controls">
            <button onClick={() => navigateMonth(-1)} className="nav-btn">
              <ChevronLeft size={20} />
            </button>
            <button onClick={goToToday} className="today-btn">
              Today
            </button>
            <button onClick={() => navigateMonth(1)} className="nav-btn">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        
        <div className="week-grid">
          <div className="time-column">
            {Array.from({ length: 24 }, (_, i) => (
              <div key={i} className="time-slot">
                {i === 0 ? '12 AM' : i < 12 ? `${i} AM` : i === 12 ? '12 PM' : `${i - 12} PM`}
              </div>
            ))}
          </div>
          
          <div className="days-columns">
            {weekDays.map(day => {
              const dayEvents = getEventsForDate(day);
              const isCurrentDay = isToday(day);
              
              return (
                <div key={day.getTime()} className={`day-column ${isCurrentDay ? 'today' : ''}`}>
                  <div className="day-header">
                    <div className="day-name">{day.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                    <div className="day-number">{day.getDate()}</div>
                  </div>
                  
                  <div className="day-events-column">
                    {dayEvents.map(event => (
                      <div 
                        key={event.id}
                        className="week-event"
                        style={{ 
                          backgroundColor: event.color,
                          top: `${(parseInt(event.startTime.split(':')[0]) * 60 + parseInt(event.startTime.split(':')[1])) / 60 * 100}px`,
                          height: `${((parseInt(event.endTime.split(':')[0]) * 60 + parseInt(event.endTime.split(':')[1])) - (parseInt(event.startTime.split(':')[0]) * 60 + parseInt(event.startTime.split(':')[1]))) / 60 * 100}px`
                        }}
                        onClick={() => setSelectedEvent(event)}
                      >
                        <span className="event-title">{event.title}</span>
                        <span className="event-time">{event.startTime}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Render agenda view
  const renderAgendaView = () => {
    const upcomingEvents = events
      .filter(event => new Date(event.date) >= new Date())
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    return (
      <div className="calendar-agenda-view">
        <div className="agenda-header">
          <h3 className="agenda-title">Upcoming Events</h3>
          <div className="agenda-controls">
            <button className="filter-btn">
              <Filter size={16} />
              Filter
            </button>
            <button className="search-btn">
              <Search size={16} />
              Search
            </button>
          </div>
        </div>
        
        <div className="agenda-list">
          {upcomingEvents.map(event => (
            <div key={event.id} className="agenda-item">
              <div className="agenda-date">
                <div className="date-number">{new Date(event.date).getDate()}</div>
                <div className="date-month">{new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}</div>
              </div>
              
              <div className="agenda-content">
                <div className="agenda-title">{event.title}</div>
                <div className="agenda-details">
                  <span className="agenda-time">
                    <Clock size={14} />
                    {event.isAllDay ? 'All Day' : `${event.startTime} - ${event.endTime}`}
                  </span>
                  {event.location && (
                    <span className="agenda-location">
                      <MapPin size={14} />
                      {event.location}
                    </span>
                  )}
                  {event.attendees.length > 0 && (
                    <span className="agenda-attendees">
                      <Users size={14} />
                      {event.attendees.length} attendees
                    </span>
                  )}
                </div>
                {event.description && (
                  <div className="agenda-description">{event.description}</div>
                )}
              </div>
              
              <div className="agenda-actions">
                <button className="action-btn">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Handle task scheduling
  const handleScheduleTask = (taskId, date, time) => {
    if (onTaskSchedule) {
      onTaskSchedule(taskId, date, time);
    }
  };

  return (
    <div className="calendar-integration">
      {/* Header */}
      <div className="calendar-page-header">
        <div className="header-content">
          <div className="header-left">
            <div className="page-title-section">
              <h1 className="page-title">Calendar</h1>
              <p className="page-subtitle">Schedule tasks and manage events</p>
            </div>
          </div>
          
          <div className="header-right">
            <div className="view-controls">
              <button 
                className={`view-btn ${viewMode === 'month' ? 'active' : ''}`}
                onClick={() => setViewMode('month')}
              >
                <Grid3X3 size={16} />
                Month
              </button>
              <button 
                className={`view-btn ${viewMode === 'week' ? 'active' : ''}`}
                onClick={() => setViewMode('week')}
              >
                <List size={16} />
                Week
              </button>
              <button 
                className={`view-btn ${viewMode === 'agenda' ? 'active' : ''}`}
                onClick={() => setViewMode('agenda')}
              >
                <CalendarView size={16} />
                Agenda
              </button>
            </div>
            
            <button className="new-event-btn">
              <Plus size={16} />
              New Event
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="calendar-content">
        {viewMode === 'month' && renderMonthView()}
        {viewMode === 'week' && renderWeekView()}
        {viewMode === 'agenda' && renderAgendaView()}
      </div>

      {/* Event Modal */}
      {selectedEvent && (
        <div className="event-modal-overlay">
          <div className="event-modal">
            <div className="modal-header">
              <h3>{selectedEvent.title}</h3>
              <button 
                className="close-btn"
                onClick={() => setSelectedEvent(null)}
              >
                ×
              </button>
            </div>
            
            <div className="modal-content">
              <div className="event-details">
                <div className="detail-item">
                  <Clock size={16} />
                  <span>
                    {selectedEvent.isAllDay ? 'All Day' : `${selectedEvent.startTime} - ${selectedEvent.endTime}`}
                  </span>
                </div>
                
                {selectedEvent.location && (
                  <div className="detail-item">
                    <MapPin size={16} />
                    <span>{selectedEvent.location}</span>
                  </div>
                )}
                
                {selectedEvent.attendees.length > 0 && (
                  <div className="detail-item">
                    <Users size={16} />
                    <span>{selectedEvent.attendees.join(', ')}</span>
                  </div>
                )}
                
                {selectedEvent.description && (
                  <div className="detail-item">
                    <span>{selectedEvent.description}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="modal-actions">
              <button className="edit-btn">
                <Edit3 size={16} />
                Edit
              </button>
              <button className="delete-btn">
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarIntegration;