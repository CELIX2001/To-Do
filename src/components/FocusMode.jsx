import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  Clock, 
  Target, 
  Zap, 
  Brain, 
  Music,
  Volume2,
  VolumeX,
  Settings,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  Coffee,
  Moon,
  Sun,
  Headphones,
  Focus,
  Timer
} from 'lucide-react';

const FocusMode = ({ onTaskComplete, onSessionEnd }) => {
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [sessionType, setSessionType] = useState('pomodoro'); // pomodoro, short-break, long-break
  const [completedSessions, setCompletedSessions] = useState(0);
  const [currentTask, setCurrentTask] = useState('');
  const [backgroundSound, setBackgroundSound] = useState('none');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [focusLevel, setFocusLevel] = useState(1);
  const [motivationalQuotes, setMotivationalQuotes] = useState([]);
  const [currentQuote, setCurrentQuote] = useState(0);
  
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  const sessionTypes = {
    pomodoro: { duration: 25 * 60, label: 'Focus Session', color: '#ef4444' },
    'short-break': { duration: 5 * 60, label: 'Short Break', color: '#10b981' },
    'long-break': { duration: 15 * 60, label: 'Long Break', color: '#3b82f6' }
  };

  const backgroundSounds = {
    none: { label: 'None', icon: <VolumeX size={16} /> },
    rain: { label: 'Rain', icon: <Volume2 size={16} /> },
    forest: { label: 'Forest', icon: <Volume2 size={16} /> },
    cafe: { label: 'Cafe', icon: <Coffee size={16} /> },
    ocean: { label: 'Ocean', icon: <Volume2 size={16} /> },
    white: { label: 'White Noise', icon: <Headphones size={16} /> }
  };

  const quotes = [
    "The way to get started is to quit talking and begin doing. - Walt Disney",
    "Don't be afraid to give up the good to go for the great. - John D. Rockefeller",
    "Innovation distinguishes between a leader and a follower. - Steve Jobs",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Life is what happens to you while you're busy making other plans. - John Lennon",
    "The way to get started is to quit talking and begin doing. - Walt Disney",
    "Your time is limited, don't waste it living someone else's life. - Steve Jobs",
    "If you really look closely, most overnight successes took a long time. - Steve Jobs"
  ];

  useEffect(() => {
    if (isActive && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, isPaused]);

  useEffect(() => {
    // Rotate quotes every 30 seconds
    const quoteInterval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 30000);

    return () => clearInterval(quoteInterval);
  }, []);

  const handleSessionComplete = () => {
    setIsActive(false);
    setIsPaused(false);
    
    if (sessionType === 'pomodoro') {
      setCompletedSessions(prev => prev + 1);
      
      // Auto-start break after pomodoro
      if (completedSessions + 1 % 4 === 0) {
        setSessionType('long-break');
      } else {
        setSessionType('short-break');
      }
      setTimeLeft(sessionTypes[sessionType].duration);
      
      if (onTaskComplete) {
        onTaskComplete({
          type: 'pomodoro',
          duration: sessionTypes.pomodoro.duration,
          task: currentTask
        });
      }
    } else {
      // Break completed, start next pomodoro
      setSessionType('pomodoro');
      setTimeLeft(sessionTypes.pomodoro.duration);
    }

    // Play completion sound
    if (soundEnabled) {
      playSound('complete');
    }
  };

  const startSession = () => {
    setIsActive(true);
    setIsPaused(false);
    if (soundEnabled) {
      playSound('start');
    }
  };

  const pauseSession = () => {
    setIsPaused(!isPaused);
  };

  const stopSession = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(sessionTypes[sessionType].duration);
    
    if (onSessionEnd) {
      onSessionEnd({
        type: sessionType,
        duration: sessionTypes[sessionType].duration - timeLeft,
        task: currentTask
      });
    }
  };

  const resetSession = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(sessionTypes[sessionType].duration);
  };

  const changeSessionType = (type) => {
    setSessionType(type);
    setTimeLeft(sessionTypes[type].duration);
    setIsActive(false);
    setIsPaused(false);
  };

  const playSound = (type) => {
    // In a real app, you would play actual audio files
    console.log(`Playing ${type} sound`);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    const total = sessionTypes[sessionType].duration;
    return ((total - timeLeft) / total) * 100;
  };

  const getFocusLevelColor = () => {
    const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#8b5cf6'];
    return colors[focusLevel - 1] || colors[0];
  };

  const getFocusLevelLabel = () => {
    const labels = ['Low', 'Medium', 'High', 'Very High', 'Maximum'];
    return labels[focusLevel - 1] || labels[0];
  };

  return (
    <div className="focus-mode">
      <div className="focus-header">
        <div className="header-content">
          <div className="header-icon">
            <Focus size={32} />
            <div className="icon-glow"></div>
          </div>
          <div className="header-text">
            <h2>Focus Mode</h2>
            <p>Deep work sessions with Pomodoro technique</p>
          </div>
        </div>
        <div className="header-controls">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="control-btn"
            title="Settings"
          >
            <Settings size={20} />
          </button>
        </div>
      </div>

      <div className="focus-content">
        {/* Timer Display */}
        <div className="timer-section">
          <div className="timer-container">
            <div className="timer-circle" style={{ '--progress': getProgressPercentage(), '--color': sessionTypes[sessionType].color }}>
              <div className="timer-time">{formatTime(timeLeft)}</div>
              <div className="timer-label">{sessionTypes[sessionType].label}</div>
            </div>
          </div>
          
          <div className="timer-controls">
            {!isActive ? (
              <button onClick={startSession} className="control-btn primary">
                <Play size={20} />
                Start
              </button>
            ) : (
              <>
                <button onClick={pauseSession} className="control-btn secondary">
                  {isPaused ? <Play size={20} /> : <Pause size={20} />}
                  {isPaused ? 'Resume' : 'Pause'}
                </button>
                <button onClick={stopSession} className="control-btn danger">
                  <Square size={20} />
                  Stop
                </button>
              </>
            )}
            <button onClick={resetSession} className="control-btn tertiary">
              <RotateCcw size={20} />
              Reset
            </button>
          </div>
        </div>

        {/* Session Type Selector */}
        <div className="session-types">
          {Object.entries(sessionTypes).map(([type, config]) => (
            <button
              key={type}
              onClick={() => changeSessionType(type)}
              className={`session-btn ${sessionType === type ? 'active' : ''}`}
              style={{ '--color': config.color }}
            >
              <div className="session-icon">
                {type === 'pomodoro' ? <Target size={20} /> :
                 type === 'short-break' ? <Coffee size={20} /> :
                 <Moon size={20} />}
              </div>
              <div className="session-info">
                <div className="session-name">{config.label}</div>
                <div className="session-duration">{formatTime(config.duration)}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Current Task */}
        <div className="current-task">
          <label htmlFor="task-input">Current Task</label>
          <input
            id="task-input"
            type="text"
            value={currentTask}
            onChange={(e) => setCurrentTask(e.target.value)}
            placeholder="What are you working on?"
            className="task-input"
          />
        </div>

        {/* Focus Level */}
        <div className="focus-level">
          <label>Focus Level</label>
          <div className="focus-slider">
            <input
              type="range"
              min="1"
              max="5"
              value={focusLevel}
              onChange={(e) => setFocusLevel(parseInt(e.target.value))}
              className="slider"
            />
            <div className="focus-labels">
              <span>Low</span>
              <span className="current-level" style={{ color: getFocusLevelColor() }}>
                {getFocusLevelLabel()}
              </span>
              <span>Maximum</span>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="focus-stats">
          <div className="stat-item">
            <div className="stat-icon">
              <CheckCircle size={20} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{completedSessions}</div>
              <div className="stat-label">Sessions Completed</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <Clock size={20} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{Math.floor(completedSessions * 25 / 60)}h {completedSessions * 25 % 60}m</div>
              <div className="stat-label">Total Focus Time</div>
            </div>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="motivational-quote">
          <div className="quote-icon">
            <Brain size={24} />
          </div>
          <div className="quote-text">
            "{quotes[currentQuote]}"
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="settings-panel">
            <h3>Focus Settings</h3>
            
            <div className="setting-group">
              <label>Background Sound</label>
              <div className="sound-options">
                {Object.entries(backgroundSounds).map(([key, sound]) => (
                  <button
                    key={key}
                    onClick={() => setBackgroundSound(key)}
                    className={`sound-btn ${backgroundSound === key ? 'active' : ''}`}
                  >
                    {sound.icon}
                    {sound.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-group">
              <label className="setting-toggle">
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                />
                <span className="toggle-slider"></span>
                Enable Sounds
              </label>
            </div>

            <div className="setting-group">
              <label>Session Durations (minutes)</label>
              <div className="duration-inputs">
                <div className="duration-input">
                  <label>Focus</label>
                  <input type="number" min="5" max="60" defaultValue="25" />
                </div>
                <div className="duration-input">
                  <label>Short Break</label>
                  <input type="number" min="1" max="30" defaultValue="5" />
                </div>
                <div className="duration-input">
                  <label>Long Break</label>
                  <input type="number" min="5" max="60" defaultValue="15" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FocusMode;




