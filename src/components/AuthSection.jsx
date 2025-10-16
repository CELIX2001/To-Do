import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Lock, LogOut } from 'lucide-react';

const AuthSection = () => {
  const { user, signup, login, logout } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await signup(formData.username, formData.email, formData.password);
      }
      setFormData({ username: '', email: '', password: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const handleGuestMode = () => {
    // Set a guest user without going through the auth context
    const guestUser = {
      id: 'guest',
      username: 'Guest User',
      email: 'guest@example.com'
    };
    // Store in localStorage for persistence
    localStorage.setItem('guestUser', JSON.stringify(guestUser));
    // Force a page reload to update the app state
    window.location.reload();
  };

  if (user) {
    return (
      <div className="user-info">
        <div>
          <User size={20} style={{ display: 'inline', marginRight: '8px' }} />
          <span>Welcome, {user.username}!</span>
        </div>
        <div className="user-actions">
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={16} style={{ marginRight: '4px' }} />
            Switch Account
          </button>
          <button onClick={handleGuestMode} className="guest-btn">
            Continue as Guest
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-section">
      <div className="auth-container">
        <h2>Welcome to To-Do Pro</h2>
        <p>Get started immediately or sign up for enhanced features</p>
        
        <div className="auth-options">
          <div className="guest-access">
            <h3>🚀 Start Immediately</h3>
            <p>Use the app right away without any registration</p>
            <button onClick={handleGuestMode} className="guest-btn">
              Continue as Guest
            </button>
          </div>
          
          <div className="divider">
            <span>or</span>
          </div>
          
          <div className="auth-forms">
            <div className="auth-toggle">
              <button
                className={isLogin ? 'active' : ''}
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>
              <button
                className={!isLogin ? 'active' : ''}
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <div>
                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleInputChange}
                  />
                </div>
              )}
              
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>

              {error && (
                <div style={{ color: '#f44336', fontSize: '14px', textAlign: 'center' }}>
                  {error}
                </div>
              )}

              <button type="submit" disabled={isLoading}>
                {isLoading ? 'Please wait...' : (isLogin ? 'Login' : 'Sign Up')}
              </button>
            </form>
          </div>
        </div>
        
        <div className="features-preview">
          <h4>What you can do:</h4>
          <div className="features-grid">
            <div className="feature-item">
              <span className="feature-icon">✅</span>
              <span>Create and manage tasks</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span>View productivity analytics</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📅</span>
              <span>Use calendar integration</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">👥</span>
              <span>Collaborate with team members</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📁</span>
              <span>Organize projects</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📱</span>
              <span>Install as mobile app</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthSection;


