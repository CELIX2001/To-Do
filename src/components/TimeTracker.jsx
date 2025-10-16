import React, { useState, useEffect } from 'react';
import { Play, Pause, Square, Clock, BarChart3 } from 'lucide-react';

const TimeTracker = ({ taskId, onTimeUpdate }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [sessionStart, setSessionStart] = useState(null);
  const [totalTime, setTotalTime] = useState(0);
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    // Load saved time data
    const savedData = localStorage.getItem(`time_${taskId}`);
    if (savedData) {
      const { totalTime: savedTotal, sessions: savedSessions } = JSON.parse(savedData);
      setTotalTime(savedTotal || 0);
      setSessions(savedSessions || []);
    }
  }, [taskId]);

  useEffect(() => {
    let interval;
    if (isRunning && sessionStart) {
      interval = setInterval(() => {
        const now = Date.now();
        const sessionElapsed = Math.floor((now - sessionStart) / 1000);
        setElapsedTime(sessionElapsed);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, sessionStart]);

  const startTimer = () => {
    setIsRunning(true);
    setSessionStart(Date.now());
    setElapsedTime(0);
  };

  const pauseTimer = () => {
    if (isRunning) {
      const sessionTime = elapsedTime;
      const newTotal = totalTime + sessionTime;
      const newSession = {
        id: Date.now(),
        duration: sessionTime,
        startTime: new Date(sessionStart).toISOString(),
        endTime: new Date().toISOString()
      };
      
      setTotalTime(newTotal);
      setSessions([...sessions, newSession]);
      setIsRunning(false);
      setSessionStart(null);
      setElapsedTime(0);
      
      // Save to localStorage
      const timeData = { totalTime: newTotal, sessions: [...sessions, newSession] };
      localStorage.setItem(`time_${taskId}`, JSON.stringify(timeData));
      onTimeUpdate?.(newTotal, [...sessions, newSession]);
    }
  };

  const stopTimer = () => {
    if (isRunning) {
      pauseTimer();
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setElapsedTime(0);
    setSessionStart(null);
    setTotalTime(0);
    setSessions([]);
    localStorage.removeItem(`time_${taskId}`);
    onTimeUpdate?.(0, []);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getTotalDisplayTime = () => {
    const currentSessionTime = isRunning ? elapsedTime : 0;
    return totalTime + currentSessionTime;
  };

  const getTodayTime = () => {
    const today = new Date().toDateString();
    return sessions
      .filter(session => new Date(session.startTime).toDateString() === today)
      .reduce((total, session) => total + session.duration, 0);
  };

  const getThisWeekTime = () => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return sessions
      .filter(session => new Date(session.startTime) >= weekAgo)
      .reduce((total, session) => total + session.duration, 0);
  };

  return (
    <div className="time-tracker">
      <div className="timer-display">
        <Clock size={20} />
        <span className="current-time">
          {formatTime(getTotalDisplayTime())}
        </span>
        {isRunning && (
          <div className="session-time">
            +{formatTime(elapsedTime)}
          </div>
        )}
      </div>

      <div className="timer-controls">
        {!isRunning ? (
          <button onClick={startTimer} className="start-btn">
            <Play size={16} />
            Start
          </button>
        ) : (
          <button onClick={pauseTimer} className="pause-btn">
            <Pause size={16} />
            Pause
          </button>
        )}
        
        <button onClick={stopTimer} className="stop-btn" disabled={!isRunning}>
          <Square size={16} />
          Stop
        </button>
      </div>

      <div className="time-stats">
        <div className="stat-item">
          <BarChart3 size={14} />
          <span>Today: {formatTime(getTodayTime())}</span>
        </div>
        <div className="stat-item">
          <BarChart3 size={14} />
          <span>This week: {formatTime(getThisWeekTime())}</span>
        </div>
        <div className="stat-item">
          <BarChart3 size={14} />
          <span>Sessions: {sessions.length}</span>
        </div>
      </div>

      {sessions.length > 0 && (
        <div className="recent-sessions">
          <h4>Recent Sessions</h4>
          <div className="sessions-list">
            {sessions.slice(-3).reverse().map(session => (
              <div key={session.id} className="session-item">
                <span className="session-duration">
                  {formatTime(session.duration)}
                </span>
                <span className="session-date">
                  {new Date(session.startTime).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {totalTime > 0 && (
        <button onClick={resetTimer} className="reset-timer">
          Reset Timer
        </button>
      )}
    </div>
  );
};

export default TimeTracker;





