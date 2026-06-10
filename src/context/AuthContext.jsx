import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('careerpilot_user') || 'null'));
  const [loading, setLoading] = useState(false);

  const persist = (payload) => {
    localStorage.setItem('careerpilot_token', payload.token);
    localStorage.setItem('careerpilot_user', JSON.stringify(payload.user));
    setUser(payload.user);
  };

  const login = async (form) => {
    const { data } = await api.post('/auth/login', form);
    persist(data);
    toast.success('Welcome back');
  };

  const register = async (form) => {
    const { data } = await api.post('/auth/register', form);
    persist(data);
    toast.success('Account created');
  };

  const logout = () => {
    localStorage.removeItem('careerpilot_token');
    localStorage.removeItem('careerpilot_user');
    setUser(null);
    toast.success('Logged out');
  };

  const refreshProfile = async () => {
    if (!localStorage.getItem('careerpilot_token')) return;
    setLoading(true);
    try {
      const { data } = await api.get('/auth/profile');
      localStorage.setItem('careerpilot_user', JSON.stringify(data.user));
      setUser(data.user);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile().catch(() => logout());
  }, []);

  const value = useMemo(() => ({ user, loading, login, register, logout, setUser, refreshProfile }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
