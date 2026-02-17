import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken') || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);
    localStorage.removeItem('authToken');
  }, []);

  const verifyToken = useCallback(async (tokenToVerify) => {
    const tokenValue = tokenToVerify || localStorage.getItem('authToken');
    if (!tokenValue) return;
    try {
      const response = await fetch('http://localhost:8000/api/auth/verify', {
        headers: {
          'Authorization': `Bearer ${tokenValue}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setToken(tokenValue);
      } else {
        logout();
      }
    } catch (err) {
      console.error('Token verification failed:', err);
      logout();
    }
  }, [logout]);

  // Verify token on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    if (storedToken && !user) {
      verifyToken(storedToken);
    }
  }, [user, verifyToken]);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      console.log('Login response:', data);

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      console.log('Setting token:', data.token);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('authToken', data.token);
      console.log('Token and user set, returning success');
      return { success: true, message: 'Login successful' };
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    user,
    token,
    loading,
    error,
    login,
    logout,
    isAuthenticated: !!token
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
