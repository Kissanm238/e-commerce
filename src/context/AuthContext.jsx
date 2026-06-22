/**
 * SoleStride - Simplified Auth Context (AuthContext.jsx)
 * 
 * What is this?
 * A client-side context that emulates registrations and login sessions
 * using localStorage.
 * 
 * Pre-seeded account:
 * Email: user@solestride.com  |  Password: user123
 */

import { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Ensure mock users data exists in localStorage
    const savedUsers = localStorage.getItem('solestride_users');
    if (!savedUsers) {
      const initialUsers = [
        {
          id: "usr_001",
          name: "John Customer",
          email: "user@solestride.com",
          password: "user123"
        }
      ];
      localStorage.setItem('solestride_users', JSON.stringify(initialUsers));
    }

    // Load active session
    const activeUser = localStorage.getItem('solestride_active_user');
    return activeUser ? JSON.parse(activeUser) : null;
  });

  const [loading, setLoading] = useState(false);


  /**
   * Log in user
   */
  const login = async (email, password) => {
    setLoading(true);
    
    // Minor process delay for realism
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const users = JSON.parse(localStorage.getItem('solestride_users') || '[]');
    const match = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

    if (!match) {
      setLoading(false);
      throw new Error("Invalid email or password.");
    }

    const sessionUser = {
      id: match.id,
      name: match.name,
      email: match.email
    };

    localStorage.setItem('solestride_active_user', JSON.stringify(sessionUser));
    setUser(sessionUser);
    setLoading(false);
    return sessionUser;
  };

  /**
   * Register a new user
   */
  const register = async (name, email, password) => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 300));

    const users = JSON.parse(localStorage.getItem('solestride_users') || '[]');
    
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      setLoading(false);
      throw new Error("An account with this email already exists.");
    }

    const newUser = {
      id: "usr_" + Date.now().toString(36),
      name,
      email: email.toLowerCase(),
      password
    };

    users.push(newUser);
    localStorage.setItem('solestride_users', JSON.stringify(users));

    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    };

    localStorage.setItem('solestride_active_user', JSON.stringify(sessionUser));
    setUser(sessionUser);
    setLoading(false);
    return sessionUser;
  };

  /**
   * Log out user
   */
  const logout = () => {
    localStorage.removeItem('solestride_active_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
