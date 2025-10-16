import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing user in localStorage (including guest users)
    const savedUser = localStorage.getItem('todoUser');
    const guestUser = localStorage.getItem('guestUser');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else if (guestUser) {
      setUser(JSON.parse(guestUser));
    }
    setIsLoading(false);
  }, []);

  const signup = (username, email, password) => {
    // Simple validation
    if (!username || !email || !password) {
      throw new Error('All fields are required');
    }

    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('todoUsers') || '[]');
    const userExists = existingUsers.find(u => u.email === email);
    
    if (userExists) {
      throw new Error('User already exists with this email');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password, // In a real app, this would be hashed
      createdAt: new Date().toISOString()
    };

    // Save user
    existingUsers.push(newUser);
    localStorage.setItem('todoUsers', JSON.stringify(existingUsers));
    localStorage.setItem('todoUser', JSON.stringify(newUser));
    setUser(newUser);

    return newUser;
  };

  const login = (email, password) => {
    const existingUsers = JSON.parse(localStorage.getItem('todoUsers') || '[]');
    const user = existingUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    localStorage.setItem('todoUser', JSON.stringify(user));
    setUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('todoUser');
    localStorage.removeItem('guestUser');
    setUser(null);
  };

  const value = {
    user,
    signup,
    login,
    logout,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


