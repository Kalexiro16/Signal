import { createContext, useState, useEffect, useContext } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      if (savedUser) return JSON.parse(savedUser);
      const savedId = localStorage.getItem('userId');
      if (savedId) return { id: Number(savedId), username: 'User' };
    } catch (e) {}
    return null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      const userId = localStorage.getItem('userId');
      if (userId && (!user || !user.username || user.username === 'User')) {
        fetch(`http://localhost:5289/users/${userId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
          .then(res => res.ok ? res.json() : null)
          .then(userData => {
            if (userData) {
              setUser(userData);
              localStorage.setItem('user', JSON.stringify(userData));
            }
          })
          .catch(e => console.error('Silent user update error', e));
      }
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      localStorage.removeItem('user');
    }
  }, [token]);

  const login = async (credentials) => {
    try {
      const response = await authApi.post('/auth/login', credentials);
      const tokenToStore = response.data.accessToken || response.data.AccessToken || response.data.token;
      const userObj = response.data.user || response.data.User || { id: response.data.userId, email: credentials.email };
      
      setToken(tokenToStore);
      setUser(userObj);
      localStorage.setItem('token', tokenToStore);
      localStorage.setItem('user', JSON.stringify(userObj));
      if (userObj.id || userObj.Id) {
        localStorage.setItem('userId', userObj.id || userObj.Id);
      }
      return { success: true };
    } catch (error) {
      console.error("Login Error:", error.response || error);
      let errMsg = 'Login failed';
      if (error.response?.data) {
        if (typeof error.response.data === 'string') {
          if (error.response.data.includes('<html') || error.response.data.includes('<!DOCTYPE')) {
            errMsg = 'Internal Server Error (500) - Check backend logs.';
          } else {
            errMsg = error.response.data;
          }
        } else if (error.response.data.errors) {
          const firstErrorKey = Object.keys(error.response.data.errors)[0];
          errMsg = error.response.data.errors[firstErrorKey][0];
        } else if (error.response.data.message) {
          errMsg = error.response.data.message;
        } else if (error.response.data.title) {
          errMsg = error.response.data.title;
        }
      } else if (error.message) {
        errMsg = error.message;
      }
      return { success: false, error: errMsg };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authApi.post('/auth/register', userData);
      return { success: true };
    } catch (error) {
      console.error("Register Error:", error.response || error);
      let errMsg = 'Registration failed';
      if (error.response?.data) {
        if (typeof error.response.data === 'string') {
          if (error.response.data.includes('<html') || error.response.data.includes('<!DOCTYPE')) {
            errMsg = 'Internal Server Error (500) - Check backend logs.';
          } else {
            errMsg = error.response.data;
          }
        } else if (error.response.data.errors) {
          const firstErrorKey = Object.keys(error.response.data.errors)[0];
          errMsg = error.response.data.errors[firstErrorKey][0];
        } else if (error.response.data.message) {
          errMsg = error.response.data.message;
        } else if (error.response.data.title) {
          errMsg = error.response.data.title;
        }
      } else if (error.message) {
        errMsg = error.message;
      }
      return { success: false, error: errMsg };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, setUser, token, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
