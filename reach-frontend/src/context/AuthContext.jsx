import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize once on mount
  useEffect(() => {
    const token = localStorage.getItem('reach_token');
    const role = localStorage.getItem('user_role');
    const profileCompleted = localStorage.getItem('profile_completed') === 'true';

    if (token && role) {
      setUser({ role, token, profileCompleted });
    }
    setLoading(false);
  }, []);

  const setAuth = useCallback((token, role, profileCompleted = true) => {
    if (token) localStorage.setItem('reach_token', token);
    if (role) localStorage.setItem('user_role', role);
    localStorage.setItem('profile_completed', profileCompleted.toString());
    setUser(token && role ? { token, role, profileCompleted } : null);
  }, []);

  const login = useCallback(async (email, password, role) => {
    try {
      const response = await api.post('/users/login', { email, password, role });
      const { token, role: userRole, profileCompleted } = response.data;
      setAuth(token, userRole, profileCompleted);
      return response.data;
    } catch (error) {
      throw error;
    }
  }, [setAuth]);

  const logout = useCallback(() => {
    localStorage.removeItem('reach_token');
    localStorage.removeItem('user_role');
    setUser(null);
  }, []);

  const register = useCallback(async (userData) => {
    try {
      const response = await api.post('/users/register', userData);
      return response;
    } catch (error) {
      throw error;
    }
  }, []);

  const contextValue = useMemo(() => ({
    user,
    login,
    logout,
    register,
    loading,
    setAuth
  }), [user, login, logout, register, loading, setAuth]);

  return (
    <AuthContext.Provider value={contextValue}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);