'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  is_verified: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (payload: any) => Promise<void>;
  register: (payload: any) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem('socialshield_token');
    const storedUser = localStorage.getItem('socialshield_user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      
      // Verify token with backend in background
      api.getMe()
        .then((res) => {
          const freshUser = {
            id: res.user.sub,
            email: res.user.email,
            name: res.user.name,
            role: res.user.role,
            is_verified: res.user.is_verified || false
          };
          setUser(freshUser);
          localStorage.setItem('socialshield_user', JSON.stringify(freshUser));
        })
        .catch(() => {
          // Token expired or invalid
          logout();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (payload: any) => {
    setLoading(true);
    try {
      const res = await api.login(payload);
      localStorage.setItem('socialshield_token', res.token);
      
      const sessionUser: User = {
        id: res.user.id,
        email: res.user.email,
        name: res.user.name,
        role: res.user.role,
        is_verified: res.user.is_verified
      };
      
      setUser(sessionUser);
      setToken(res.token);
      localStorage.setItem('socialshield_user', JSON.stringify(sessionUser));
      
      router.push('/dashboard');
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: any) => {
    setLoading(true);
    try {
      await api.register(payload);
      router.push('/login?registered=true');
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('socialshield_token');
    localStorage.removeItem('socialshield_user');
    setUser(null);
    setToken(null);
    router.push('/login');
  };

  const refreshUser = async () => {
    try {
      const res = await api.getMe();
      const freshUser = {
        id: res.user.sub,
        email: res.user.email,
        name: res.user.name,
        role: res.user.role,
        is_verified: res.user.is_verified || false
      };
      setUser(freshUser);
      localStorage.setItem('socialshield_user', JSON.stringify(freshUser));
    } catch (err) {
      console.error("Failed to refresh user:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
