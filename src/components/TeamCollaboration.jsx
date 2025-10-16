import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  MessageSquare, 
  Bell, 
  Settings, 
  Crown,
  Shield,
  Eye,
  Edit2,
  Trash2,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';

const TeamCollaboration = ({ 
  currentUser, 
  onUserInvite, 
  onUserUpdate, 
  onUserRemove,
  onMessageSend,
  onNotificationSend 
}) => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const [inviteData, setInviteData] = useState({
    email: '',
    role: 'member', // owner, admin, member, viewer
    permissions: {
      canCreateTasks: true,
      canEditTasks: true,
      canDeleteTasks: false,
      canManageProjects: false,
      canInviteUsers: false,
      canManageSettings: false
    }
  });

  const roles = [
    { value: 'owner', label: 'Owner', icon: <Crown size={16} />, color: '#f59e0b' },
    { value: 'admin', label: 'Admin', icon: <Shield size={16} />, color: '#3b82f6' },
    { value: 'member', label: 'Member', icon: <Users size={16} />, color: '#10b981' },
    { value: 'viewer', label: 'Viewer', icon: <Eye size={16} />, color: '#6b7280' }
  ];

  const permissions = [
    { key: 'canCreateTasks', label: 'Create Tasks' },
    { key: 'canEditTasks', label: 'Edit Tasks' },
    { key: 'canDeleteTasks', label: 'Delete Tasks' },
    { key: 'canManageProjects', label: 'Manage Projects' },
    { key: 'canInviteUsers', label: 'Invite Users' },
    { key: 'canManageSettings', label: 'Manage Settings' }
  ];

  const handleInviteUser = () => {
    if (inviteData.email.trim()) {
      const newMember = {
        id: Date.now().toString(),
        email: inviteData.email,
        name: inviteData.email.split('@')[0],
        role: inviteData.role,
        permissions: inviteData.permissions,
        status: 'pending', // pending, active, inactive
        invitedAt: new Date().toISOString(),
        avatar: `https://ui-avatars.com/api/?name=${inviteData.email.split('@')[0]}&background=random`
      };
      
      setTeamMembers([...teamMembers, newMember]);
      onUserInvite?.(newMember);
      
      // Send notification
      const notification = {
        id: Date.now().toString(),
        type: 'invite',
        title: 'User Invited',
        message: `${inviteData.email} has been invited to the workspace`,
        timestamp: new Date().toISOString(),
        read: false
      };
      setNotifications([...notifications, notification]);
      
      setInviteData({
        email: '',
        role: 'member',
        permissions: {
          canCreateTasks: true,
          canEditTasks: true,
          canDeleteTasks: false,
          canManageProjects: false,
          canInviteUsers: false,
          canManageSettings: false
        }
      });
      setShowInviteForm(false);
    }
  };

  const handleUpdateUser = (userId, updates) => {
    const updatedMembers = teamMembers.map(member =>
      member.id === userId ? { ...member, ...updates } : member
    );
    setTeamMembers(updatedMembers);
    onUserUpdate?.(userId, updates);
  };

  const handleRemoveUser = (userId) => {
    setTeamMembers(teamMembers.filter(member => member.id !== userId));
    onUserRemove?.(userId);
  };

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedMember) {
      const message = {
        id: Date.now().toString(),
        from: currentUser.id,
        to: selectedMember.id,
        content: newMessage,
        timestamp: new Date().toISOString(),
        read: false
      };
      
      setMessages([...messages, message]);
      onMessageSend?.(message);
      setNewMessage('');
    }
  };

  const handleSendNotification = (memberId, type, title, message) => {
    const notification = {
      id: Date.now().toString(),
      type,
      title,
      message,
      memberId,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    setNotifications([...notifications, notification]);
    onNotificationSend?.(notification);
  };

  const getRoleInfo = (role) => {
    return roles.find(r => r.value === role) || roles[2];
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'inactive': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle size={16} />;
      case 'pending': return <Clock size={16} />;
      case 'inactive': return <AlertCircle size={16} />;
      default: return <Info size={16} />;
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="team-collaboration">
      <div className="team-header">
        <div className="header-left">
          <h3>Team Collaboration</h3>
          <p>Manage team members and collaborate on tasks</p>
        </div>
        <div className="header-right">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="notifications-btn"
            title="Notifications"
          >
            <Bell size={16} />
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="notification-badge">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>
          <button
            onClick={() => setShowInviteForm(!showInviteForm)}
            className="invite-btn"
          >
            <UserPlus size={16} />
            Invite Member
          </button>
        </div>
      </div>

      {showInviteForm && (
        <div className="invite-form">
          <h4>Invite Team Member</h4>
          <div className="form-grid">
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={inviteData.email}
                onChange={(e) => setInviteData({...inviteData, email: e.target.value})}
                placeholder="Enter email address"
              />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select
                value={inviteData.role}
                onChange={(e) => setInviteData({...inviteData, role: e.target.value})}
              >
                {roles.map(role => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="permissions-section">
            <label>Permissions</label>
            <div className="permissions-grid">
              {permissions.map(permission => (
                <label key={permission.key} className="permission-item">
                  <input
                    type="checkbox"
                    checked={inviteData.permissions[permission.key]}
                    onChange={(e) => setInviteData({
                      ...inviteData,
                      permissions: {
                        ...inviteData.permissions,
                        [permission.key]: e.target.checked
                      }
                    })}
                  />
                  <span>{permission.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button onClick={handleInviteUser} className="send-invite-btn">
              Send Invitation
            </button>
            <button onClick={() => setShowInviteForm(false)} className="cancel-btn">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="team-members">
        <h4>Team Members ({teamMembers.length})</h4>
        <div className="members-grid">
          {teamMembers.map(member => {
            const roleInfo = getRoleInfo(member.role);
            const memberMessages = messages.filter(m => 
              (m.from === member.id && m.to === currentUser.id) || 
              (m.from === currentUser.id && m.to === member.id)
            );
            const unreadCount = memberMessages.filter(m => 
              m.to === currentUser.id && !m.read
            ).length;

            return (
              <div key={member.id} className="member-card">
                <div className="member-header">
                  <div className="member-avatar">
                    <img src={member.avatar} alt={member.name} />
                    <div 
                      className="status-indicator"
                      style={{ backgroundColor: getStatusColor(member.status) }}
                    />
                  </div>
                  <div className="member-info">
                    <h5>{member.name}</h5>
                    <p>{member.email}</p>
                    <div className="member-meta">
                      <span 
                        className="role-badge"
                        style={{ backgroundColor: roleInfo.color }}
                      >
                        {roleInfo.icon}
                        {roleInfo.label}
                      </span>
                      <span className="status-badge">
                        {getStatusIcon(member.status)}
                        {member.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="member-stats">
                  <div className="stat">
                    <span className="stat-value">{memberMessages.length}</span>
                    <span className="stat-label">Messages</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{unreadCount}</span>
                    <span className="stat-label">Unread</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">
                      {member.status === 'active' ? 'Online' : 'Offline'}
                    </span>
                    <span className="stat-label">Status</span>
                  </div>
                </div>

                <div className="member-actions">
                  <button
                    onClick={() => {
                      setSelectedMember(member);
                      setShowChat(true);
                    }}
                    className="action-btn chat"
                    title="Start Chat"
                  >
                    <MessageSquare size={16} />
                    {unreadCount > 0 && (
                      <span className="unread-badge">{unreadCount}</span>
                    )}
                  </button>
                  <button
                    onClick={() => handleUpdateUser(member.id, { status: 'active' })}
                    className="action-btn edit"
                    title="Edit Member"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => handleRemoveUser(member.id)}
                    className="action-btn delete"
                    title="Remove Member"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showChat && selectedMember && (
        <div className="chat-modal">
          <div className="chat-header">
            <div className="chat-member-info">
              <img src={selectedMember.avatar} alt={selectedMember.name} />
              <div>
                <h5>{selectedMember.name}</h5>
                <p>{selectedMember.email}</p>
              </div>
            </div>
            <button
              onClick={() => setShowChat(false)}
              className="close-chat"
            >
              ×
            </button>
          </div>
          
          <div className="chat-messages">
            {messages
              .filter(m => 
                (m.from === selectedMember.id && m.to === currentUser.id) || 
                (m.from === currentUser.id && m.to === selectedMember.id)
              )
              .map(message => (
                <div
                  key={message.id}
                  className={`message ${message.from === currentUser.id ? 'sent' : 'received'}`}
                >
                  <div className="message-content">
                    <p>{message.content}</p>
                    <span className="message-time">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                </div>
              ))}
          </div>
          
          <div className="chat-input">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button onClick={handleSendMessage} className="send-btn">
              Send
            </button>
          </div>
        </div>
      )}

      {showNotifications && (
        <div className="notifications-panel">
          <div className="notifications-header">
            <h4>Notifications</h4>
            <button
              onClick={() => setShowNotifications(false)}
              className="close-notifications"
            >
              ×
            </button>
          </div>
          <div className="notifications-list">
            {notifications.length === 0 ? (
              <p className="no-notifications">No notifications</p>
            ) : (
              notifications.map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                >
                  <div className="notification-icon">
                    {notification.type === 'invite' && <UserPlus size={16} />}
                    {notification.type === 'message' && <MessageSquare size={16} />}
                    {notification.type === 'task' && <CheckCircle size={16} />}
                  </div>
                  <div className="notification-content">
                    <h6>{notification.title}</h6>
                    <p>{notification.message}</p>
                    <span className="notification-time">
                      {formatTime(notification.timestamp)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamCollaboration;




