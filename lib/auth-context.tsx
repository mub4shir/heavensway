'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export interface DemoUser {
  email?: string | null;
  user_metadata?: {
    name?: string;
    role?: string;
  } | null;
}

interface AuthContextType {
  user: DemoUser | null;
  session: null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const STORAGE_KEY = 'heavensway_user';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, _password: string) => {
    // Simple dev login
    const mockUser: DemoUser = {
      email,
      user_metadata: {
        name: email.split('@')[0],
        role: email === 'admin@heavensway.com' ? 'admin' : 'user'
      }
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    setUser(mockUser);

    return { error: null };
  };

  const signUp = async (email: string, _password: string, name: string) => {
    const mockUser: DemoUser = {
      email,
      user_metadata: {
        name,
        role: 'user'
      }
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    setUser(mockUser);

    return { error: null };
  };

  const signOut = async () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    session: null,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}