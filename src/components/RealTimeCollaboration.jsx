import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Eye, 
  MessageSquare, 
  Bell, 
  Video, 
  Phone, 
  Share2,
  Copy,
  Settings,
  Mic,
  MicOff,
  Camera,
  CameraOff,
  MoreHorizontal,
  X,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

const RealTimeCollaboration = ({ 
  currentUser, 
  onUserJoin, 
  onUserLeave, 
  onMessageSend,
  onScreenShare,
  onCallStart 
}) => {
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [showUsers, setShowUsers] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isInCall, setIsInCall] = useState(false);
  const [callType, setCallType] = useState('audio'); // audio, video
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [userPresence, setUserPresence] = useState({});
  const [liveCursors, setLiveCursors] = useState({});
  const [isTyping, setIsTyping] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);

  const messagesEndRef = useRef(null);
  const chatInputRef = useRef(null);
  const videoRef = useRef(null);
  const screenShareRef = useRef(null);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate user presence updates
      const mockUsers = [
        { id: '1', name: 'John Doe', email: 'john@example.com', status: 'online', avatar: 'JD', lastSeen: new Date() },
        { id: '2', name: 'Jane Smith', email: 'jane@example.com', status: 'online', avatar: 'JS', lastSeen: new Date() },
        { id: '3', name: 'Mike Johnson', email: 'mike@example.com', status: 'away', avatar: 'MJ', lastSeen: new Date(Date.now() - 300000) },
        { id: '4', name: 'Sarah Wilson', email: 'sarah@example.com', status: 'busy', avatar: 'SW', lastSeen: new Date(Date.now() - 600000) }
      ];
      
      setOnlineUsers(mockUsers);
      
      // Simulate live cursors
      const cursors = {};
      mockUsers.forEach(user => {
        if (user.status === 'online') {
          cursors[user.id] = {
            x: Math.random() * 800,
            y: Math.random() * 600,
            user: user,
            timestamp: Date.now()
          };
        }
      });
      setLiveCursors(cursors);
      
      // Simulate typing indicators
      const typing = mockUsers.filter(user => Math.random() > 0.8).map(user => user.name);
      setTypingUsers(typing);
      
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Simulate real-time messages
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const mockMessages = [
          "Just finished the project review",
          "Can we schedule a meeting for tomorrow?",
          "The new feature looks great!",
          "I'll update the documentation",
          "Anyone available for a quick call?",
          "Task completed successfully",
          "Need help with the API integration",
          "Great work on the design!"
        ];
        
        const randomUser = onlineUsers[Math.floor(Math.random() * onlineUsers.length)];
        const randomMessage = mockMessages[Math.floor(Math.random() * mockMessages.length)];
        
        if (randomUser && randomUser.id !== currentUser?.id) {
          const message = {
            id: Date.now().toString(),
            userId: randomUser.id,
            userName: randomUser.name,
            userAvatar: randomUser.avatar,
            content: randomMessage,
            timestamp: new Date().toISOString(),
            type: 'text'
          };
          
          setMessages(prev => [...prev, message]);
          addNotification(`${randomUser.name} sent a message`, 'message');
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [onlineUsers, currentUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() && currentUser) {
      const message = {
        id: Date.now().toString(),
        userId: currentUser.id,
        userName: currentUser.name || currentUser.username,
        userAvatar: (currentUser.name || currentUser.username || 'U').charAt(0).toUpperCase(),
        content: newMessage.trim(),
        timestamp: new Date().toISOString(),
        type: 'text'
      };
      
      setMessages(prev => [...prev, message]);
      onMessageSend?.(message);
      setNewMessage('');
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    } else {
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 2000);
    }
  };

  const addNotification = (message, type) => {
    const notification = {
      id: Date.now().toString(),
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    setNotifications(prev => [notification, ...prev.slice(0, 9)]);
  };

  const startScreenShare = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });
      
      if (screenShareRef.current) {
        screenShareRef.current.srcObject = stream;
        setIsScreenSharing(true);
        onScreenShare?.(true);
        addNotification('Screen sharing started', 'screen');
      }
    } catch (error) {
      console.error('Error starting screen share:', error);
      addNotification('Failed to start screen sharing', 'error');
    }
  };

  const stopScreenShare = () => {
    if (screenShareRef.current) {
      const stream = screenShareRef.current.srcObject;
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        screenShareRef.current.srcObject = null;
      }
    }
    setIsScreenSharing(false);
    onScreenShare?.(false);
    addNotification('Screen sharing stopped', 'screen');
  };

  const startCall = (type) => {
    setCallType(type);
    setIsInCall(true);
    onCallStart?.(type);
    addNotification(`${type === 'video' ? 'Video' : 'Audio'} call started`, 'call');
  };

  const endCall = () => {
    setIsInCall(false);
    addNotification('Call ended', 'call');
  };

  const copyInviteLink = () => {
    const inviteLink = `${window.location.origin}?invite=${currentUser?.id}`;
    navigator.clipboard.writeText(inviteLink);
    addNotification('Invite link copied to clipboard', 'success');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return '#10b981';
      case 'away': return '#f59e0b';
      case 'busy': return '#ef4444';
      case 'offline': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online': return <CheckCircle size={12} />;
      case 'away': return <Clock size={12} />;
      case 'busy': return <AlertCircle size={12} />;
      default: return <X size={12} />;
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatRelativeTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now - time;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  return (
    <div className="real-time-collaboration">
      <div className="collab-header">
        <div className="header-left">
          <h3>Real-Time Collaboration</h3>
          <p>Live collaboration with your team</p>
        </div>
        <div className="header-right">
          <div className="collab-controls">
            <button
              onClick={() => setShowUsers(!showUsers)}
              className={`control-btn ${showUsers ? 'active' : ''}`}
              title="Online Users"
            >
              <Users size={16} />
              <span className="user-count">{onlineUsers.length}</span>
            </button>
            <button
              onClick={() => setShowChat(!showChat)}
              className={`control-btn ${showChat ? 'active' : ''}`}
              title="Team Chat"
            >
              <MessageSquare size={16} />
              {messages.length > 0 && (
                <span className="message-count">{messages.length}</span>
              )}
            </button>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`control-btn ${showNotifications ? 'active' : ''}`}
              title="Notifications"
            >
              <Bell size={16} />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="notification-count">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>
            <button
              onClick={isScreenSharing ? stopScreenShare : startScreenShare}
              className={`control-btn ${isScreenSharing ? 'active' : ''}`}
              title={isScreenSharing ? 'Stop Sharing' : 'Share Screen'}
            >
              <Share2 size={16} />
            </button>
            <button
              onClick={() => startCall('audio')}
              className="control-btn"
              title="Start Audio Call"
            >
              <Phone size={16} />
            </button>
            <button
              onClick={() => startCall('video')}
              className="control-btn"
              title="Start Video Call"
            >
              <Video size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="collab-content">
        {/* Live Cursors Overlay */}
        <div className="live-cursors">
          {Object.values(liveCursors).map(cursor => (
            <div
              key={cursor.user.id}
              className="live-cursor"
              style={{
                left: cursor.x,
                top: cursor.y,
                '--cursor-color': getStatusColor(cursor.user.status)
              }}
            >
              <div className="cursor-pointer" />
              <div className="cursor-label">
                {cursor.user.name}
              </div>
            </div>
          ))}
        </div>

        {/* Online Users Panel */}
        {showUsers && (
          <div className="users-panel">
            <div className="panel-header">
              <h4>Online Users ({onlineUsers.length})</h4>
              <button onClick={() => setShowUsers(false)} className="close-btn">
                <X size={16} />
              </button>
            </div>
            <div className="users-list">
              {onlineUsers.map(user => (
                <div key={user.id} className="user-item">
                  <div className="user-avatar">
                    <span>{user.avatar}</span>
                    <div 
                      className="status-indicator"
                      style={{ backgroundColor: getStatusColor(user.status) }}
                    />
                  </div>
                  <div className="user-info">
                    <div className="user-name">{user.name}</div>
                    <div className="user-status">
                      {getStatusIcon(user.status)}
                      <span>{user.status}</span>
                    </div>
                    <div className="last-seen">
                      {formatRelativeTime(user.lastSeen)}
                    </div>
                  </div>
                  <div className="user-actions">
                    <button className="action-btn" title="Send Message">
                      <MessageSquare size={14} />
                    </button>
                    <button className="action-btn" title="Start Call">
                      <Phone size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="panel-footer">
              <button onClick={copyInviteLink} className="invite-btn">
                <Copy size={16} />
                Copy Invite Link
              </button>
            </div>
          </div>
        )}

        {/* Chat Panel */}
        {showChat && (
          <div className="chat-panel">
            <div className="panel-header">
              <h4>Team Chat</h4>
              <button onClick={() => setShowChat(false)} className="close-btn">
                <X size={16} />
              </button>
            </div>
            <div className="chat-messages">
              {messages.map(message => (
                <div key={message.id} className="message-item">
                  <div className="message-avatar">
                    {message.userAvatar}
                  </div>
                  <div className="message-content">
                    <div className="message-header">
                      <span className="message-user">{message.userName}</span>
                      <span className="message-time">{formatTime(message.timestamp)}</span>
                    </div>
                    <div className="message-text">{message.content}</div>
                  </div>
                </div>
              ))}
              {typingUsers.length > 0 && (
                <div className="typing-indicator">
                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span>{typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="chat-input">
              <input
                ref={chatInputRef}
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
              />
              <button onClick={handleSendMessage} className="send-btn">
                Send
              </button>
            </div>
          </div>
        )}

        {/* Notifications Panel */}
        {showNotifications && (
          <div className="notifications-panel">
            <div className="panel-header">
              <h4>Notifications ({notifications.filter(n => !n.read).length})</h4>
              <button onClick={() => setShowNotifications(false)} className="close-btn">
                <X size={16} />
              </button>
            </div>
            <div className="notifications-list">
              {notifications.length === 0 ? (
                <div className="empty-notifications">
                  <Bell size={32} />
                  <p>No notifications</p>
                </div>
              ) : (
                notifications.map(notification => (
                  <div key={notification.id} className="notification-item">
                    <div className="notification-icon">
                      {notification.type === 'message' && <MessageSquare size={16} />}
                      {notification.type === 'call' && <Phone size={16} />}
                      {notification.type === 'screen' && <Share2 size={16} />}
                      {notification.type === 'success' && <CheckCircle size={16} />}
                      {notification.type === 'error' && <AlertCircle size={16} />}
                    </div>
                    <div className="notification-content">
                      <p>{notification.message}</p>
                      <span className="notification-time">
                        {formatRelativeTime(notification.timestamp)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Screen Share Display */}
        {isScreenSharing && (
          <div className="screen-share">
            <div className="screen-share-header">
              <span>Screen Sharing Active</span>
              <button onClick={stopScreenShare} className="stop-share-btn">
                Stop Sharing
              </button>
            </div>
            <video
              ref={screenShareRef}
              autoPlay
              muted
              className="screen-share-video"
            />
          </div>
        )}

        {/* Call Interface */}
        {isInCall && (
          <div className="call-interface">
            <div className="call-header">
              <span>{callType === 'video' ? 'Video' : 'Audio'} Call in Progress</span>
              <button onClick={endCall} className="end-call-btn">
                End Call
              </button>
            </div>
            <div className="call-content">
              {callType === 'video' && (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="call-video"
                />
              )}
              <div className="call-controls">
                <button className="call-control-btn">
                  <Mic size={20} />
                </button>
                <button className="call-control-btn">
                  <Camera size={20} />
                </button>
                <button className="call-control-btn">
                  <Settings size={20} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RealTimeCollaboration;




