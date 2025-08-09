import { createContext, useState, useEffect } from 'react';
import jwtDecode from 'jwt-decode';
import { api } from '../lib/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded = jwtDecode(token);
      setUser({ ...decoded, token });
    }
    setLoading(false)
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('role', response.data.user.role);
      localStorage.setItem('token', response.data.token);
      setUser({ ...response.data.user, token: response.data.token });
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const signup = async (userData) => {
    try {
      const response = await api.post('/api/auth/signup', userData);
      setUser({ ...response.data.user, token: response.data.token });
      alert("Signup Successful");
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ loading, user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};