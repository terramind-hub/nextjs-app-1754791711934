'use client';

import { useContext } from 'react';
import { AuthContext } from '@/components/AuthProvider';
import type { User } from '@/types/auth';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  
  if (!context) {
    // Return safe defaults when context is unavailable
    return {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: async () => {
        throw new Error('AuthProvider not found');
      },
      register: async () => {
        throw new Error('AuthProvider not found');
      },
      logout: () => {
        console.warn('AuthProvider not found');
      }
    };
  }
  
  return context;
}