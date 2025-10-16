import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Square,
  RotateCcw,
  Settings,
  CheckCircle,
  AlertCircle,
  Clock,
  Zap
} from 'lucide-react';

const VoiceCommands = ({ onTaskCreate, onCommandExecute }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastCommand, setLastCommand] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [voiceSettings, setVoiceSettings] = useState({
    language: 'en-US',
    continuous: true,
    interimResults: true,
    maxAlternatives: 1
  });
  const [isMuted, setIsMuted] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [synthesis, setSynthesis] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const recognitionRef = useRef(null);
  const synthesisRef = useRef(null);

  // Voice command patterns and their actions
  const voiceCommands = {
    // Task creation commands
    'create task': (text) => createTaskFromVoice(text),
    'add task': (text) => createTaskFromVoice(text),
    'new task': (text) => createTaskFromVoice(text),
    'remind me to': (text) => createTaskFromVoice(text, 'reminder'),
    'schedule': (text) => createTaskFromVoice(text, 'scheduled'),
    
    // Priority commands
    'urgent task': (text) => createTaskFromVoice(text, 'urgent'),
    'high priority': (text) => createTaskFromVoice(text, 'high'),
    'important': (text) => createTaskFromVoice(text, 'high'),
    
    // Category commands
    'work task': (text) => createTaskFromVoice(text, 'work'),
    'personal task': (text) => createTaskFromVoice(text, 'personal'),
    'meeting': (text) => createTaskFromVoice(text, 'meeting'),
    'call': (text) => createTaskFromVoice(text, 'call'),
    'email': (text) => createTaskFromVoice(text, 'email'),
    
    // Time-based commands
    'today': (text) => createTaskFromVoice(text, 'today'),
    'tomorrow': (text) => createTaskFromVoice(text, 'tomorrow'),
    'this week': (text) => createTaskFromVoice(text, 'this week'),
    'next week': (text) => createTaskFromVoice(text, 'next week'),
    
    // Quick actions
    'what are my tasks': () => speakResponse('Here are your current tasks...'),
    'how many tasks': () => speakResponse('You have several tasks pending...'),
    'what\'s next': () => speakResponse('Your next priority task is...'),
    'clear completed': () => executeCommand('clearCompleted'),
    'show analytics': () => executeCommand('showAnalytics'),
    'open calendar': () => executeCommand('openCalendar'),
    'switch to dark mode': () => executeCommand('toggleTheme'),
    'help': () => speakResponse('Available voice commands: create task, add task, urgent task, work task, personal task, today, tomorrow, what are my tasks, and more.'),
    
    // Navigation commands
    'go to tasks': () => executeCommand('navigate', 'tasks'),
    'go to projects': () => executeCommand('navigate', 'projects'),
    'go to team': () => executeCommand('navigate', 'team'),
    'go to analytics': () => executeCommand('navigate', 'analytics'),
    'go to calendar': () => executeCommand('navigate', 'calendar')
  };

  useEffect(() => {
    // Check for speech recognition support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = voiceSettings.continuous;
      recognition.interimResults = voiceSettings.interimResults;
      recognition.lang = voiceSettings.language;
      recognition.maxAlternatives = voiceSettings.maxAlternatives;

      recognition.onstart = () => {
        setIsListening(true);
        setIsProcessing(false);
      };

      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(finalTranscript || interimTranscript);
        
        if (finalTranscript) {
          processVoiceCommand(finalTranscript);
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setIsProcessing(false);
        
        let errorMessage = 'Speech recognition error occurred';
        switch (event.error) {
          case 'no-speech':
            errorMessage = 'No speech detected. Please try again.';
            break;
          case 'audio-capture':
            errorMessage = 'No microphone found. Please check your microphone.';
            break;
          case 'not-allowed':
            errorMessage = 'Microphone access denied. Please allow microphone access.';
            break;
          case 'network':
            errorMessage = 'Network error occurred. Please check your connection.';
            break;
        }
        
        speakResponse(errorMessage);
      };

      recognition.onend = () => {
        setIsListening(false);
        setIsProcessing(false);
      };

      setRecognition(recognition);
      setIsSupported(true);
    }

    // Check for speech synthesis support
    if ('speechSynthesis' in window) {
      setSynthesis(window.speechSynthesis);
    }

    return () => {
      if (recognition) {
        recognition.stop();
      }
    };
  }, [voiceSettings]);

  const startListening = () => {
    if (recognition && !isListening) {
      setTranscript('');
      recognition.start();
    }
  };

  const stopListening = () => {
    if (recognition && isListening) {
      recognition.stop();
    }
  };

  const processVoiceCommand = (command) => {
    setIsProcessing(true);
    const lowerCommand = command.toLowerCase().trim();
    
    // Find matching command pattern
    const matchedCommand = Object.keys(voiceCommands).find(pattern => 
      lowerCommand.includes(pattern)
    );

    if (matchedCommand) {
      const action = voiceCommands[matchedCommand];
      const remainingText = lowerCommand.replace(matchedCommand, '').trim();
      
      try {
        action(remainingText);
        setLastCommand(command);
        addToHistory(command, 'success');
        speakResponse('Command executed successfully');
      } catch (error) {
        console.error('Command execution error:', error);
        addToHistory(command, 'error');
        speakResponse('Sorry, I couldn\'t execute that command');
      }
    } else {
      // Try to create a general task
      createTaskFromVoice(command);
      addToHistory(command, 'task');
    }
    
    setIsProcessing(false);
  };

  const createTaskFromVoice = (text, context = '') => {
    if (!text.trim()) return;

    const task = {
      id: Date.now().toString(),
      text: text.trim(),
      description: `Created via voice command${context ? ` (${context})` : ''}`,
      priority: context === 'urgent' || context === 'high' ? 'high' : 
                context === 'low' ? 'low' : 'medium',
      category: context === 'work' ? 'work' :
                context === 'personal' ? 'personal' :
                context === 'meeting' ? 'meeting' :
                context === 'call' ? 'communication' :
                context === 'email' ? 'communication' : 'general',
      dueDate: context === 'today' ? new Date().toISOString().split('T')[0] :
               context === 'tomorrow' ? new Date(Date.now() + 86400000).toISOString().split('T')[0] :
               context === 'this week' ? new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0] :
               context === 'next week' ? new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0] : null,
      createdAt: new Date().toISOString(),
      completed: false,
      voiceCreated: true
    };

    onTaskCreate?.(task);
    speakResponse(`Task "${text}" has been created`);
  };

  const executeCommand = (command, param = null) => {
    onCommandExecute?.(command, param);
  };

  const speakResponse = (text) => {
    if (synthesis && !isMuted) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      
      synthesis.speak(utterance);
    }
  };

  const addToHistory = (command, status) => {
    const historyItem = {
      id: Date.now().toString(),
      command,
      status,
      timestamp: new Date().toISOString()
    };
    
    setCommandHistory(prev => [historyItem, ...prev.slice(0, 9)]); // Keep last 10
  };

  const clearHistory = () => {
    setCommandHistory([]);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <CheckCircle size={16} className="text-green-500" />;
      case 'error': return <AlertCircle size={16} className="text-red-500" />;
      case 'task': return <Zap size={16} className="text-blue-500" />;
      default: return <Clock size={16} className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return '#10b981';
      case 'error': return '#ef4444';
      case 'task': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  if (!isSupported) {
    return (
      <div className="voice-commands">
        <div className="voice-unsupported">
          <MicOff size={48} className="unsupported-icon" />
          <h3>Voice Commands Not Supported</h3>
          <p>Your browser doesn't support speech recognition. Please use Chrome, Edge, or Safari.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="voice-commands">
      <div className="voice-header">
        <div className="header-left">
          <div className="voice-icon">
            <Mic size={24} />
            <div className={`pulse-ring ${isListening ? 'active' : ''}`}></div>
          </div>
          <div>
            <h3>Voice Commands</h3>
            <p>Control your tasks with voice commands</p>
          </div>
        </div>
        <div className="header-right">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`mute-btn ${isMuted ? 'muted' : ''}`}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="settings-btn"
            title="Voice Settings"
          >
            <Settings size={16} />
          </button>
        </div>
      </div>

      <div className="voice-controls">
        <div className="main-controls">
          <button
            onClick={isListening ? stopListening : startListening}
            disabled={isProcessing}
            className={`voice-btn ${isListening ? 'listening' : ''} ${isProcessing ? 'processing' : ''}`}
          >
            {isProcessing ? (
              <div className="processing-spinner">
                <RotateCcw size={24} />
              </div>
            ) : isListening ? (
              <MicOff size={24} />
            ) : (
              <Mic size={24} />
            )}
          </button>
          <div className="voice-status">
            {isListening && (
              <div className="listening-indicator">
                <div className="sound-wave">
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
                <span>Listening...</span>
              </div>
            )}
            {isProcessing && (
              <div className="processing-indicator">
                <Clock size={16} />
                <span>Processing command...</span>
              </div>
            )}
            {isSpeaking && (
              <div className="speaking-indicator">
                <Volume2 size={16} />
                <span>Speaking...</span>
              </div>
            )}
          </div>
        </div>

        {transcript && (
          <div className="transcript-display">
            <div className="transcript-header">
              <span>You said:</span>
            </div>
            <div className="transcript-text">
              "{transcript}"
            </div>
          </div>
        )}

        {lastCommand && (
          <div className="last-command">
            <div className="command-header">
              <CheckCircle size={16} className="text-green-500" />
              <span>Last command executed:</span>
            </div>
            <div className="command-text">
              "{lastCommand}"
            </div>
          </div>
        )}
      </div>

      {showSettings && (
        <div className="voice-settings">
          <h4>Voice Settings</h4>
          <div className="settings-grid">
            <div className="setting-item">
              <label>Language</label>
              <select
                value={voiceSettings.language}
                onChange={(e) => setVoiceSettings({...voiceSettings, language: e.target.value})}
              >
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="es-ES">Spanish</option>
                <option value="fr-FR">French</option>
                <option value="de-DE">German</option>
              </select>
            </div>
            <div className="setting-item">
              <label>Continuous Listening</label>
              <input
                type="checkbox"
                checked={voiceSettings.continuous}
                onChange={(e) => setVoiceSettings({...voiceSettings, continuous: e.target.checked})}
              />
            </div>
          </div>
        </div>
      )}

      <div className="command-examples">
        <h4>Try saying:</h4>
        <div className="examples-grid">
          <div className="example-category">
            <h5>Create Tasks</h5>
            <ul>
              <li>"Create task buy groceries"</li>
              <li>"Add urgent task call client"</li>
              <li>"New work task finish report"</li>
              <li>"Remind me to check email"</li>
            </ul>
          </div>
          <div className="example-category">
            <h5>Quick Actions</h5>
            <ul>
              <li>"What are my tasks"</li>
              <li>"Show analytics"</li>
              <li>"Open calendar"</li>
              <li>"Clear completed"</li>
            </ul>
          </div>
          <div className="example-category">
            <h5>Navigation</h5>
            <ul>
              <li>"Go to projects"</li>
              <li>"Go to team"</li>
              <li>"Go to analytics"</li>
              <li>"Switch to dark mode"</li>
            </ul>
          </div>
        </div>
      </div>

      {commandHistory.length > 0 && (
        <div className="command-history">
          <div className="history-header">
            <h4>Recent Commands</h4>
            <button onClick={clearHistory} className="clear-history-btn">
              Clear History
            </button>
          </div>
          <div className="history-list">
            {commandHistory.map(item => (
              <div key={item.id} className="history-item">
                <div className="history-icon">
                  {getStatusIcon(item.status)}
                </div>
                <div className="history-content">
                  <div className="history-command">"{item.command}"</div>
                  <div className="history-time">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </div>
                </div>
                <div 
                  className="history-status"
                  style={{ backgroundColor: getStatusColor(item.status) }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceCommands;




