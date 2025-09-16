"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';

export type UserRole = 'customer' | 'seller' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (email: string, password: string, name: string, role?: UserRole) => Promise<void>;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo purposes
const DEMO_USERS: Record<string, { password: string; user: User }> = {
  'admin@gearstack.com': {
    password: 'admin123',
    user: {
      id: '1',
      email: 'admin@gearstack.com',
      name: 'Admin User',
      role: 'admin',
      avatar: '/avatars/admin.jpg',
      createdAt: new Date('2024-01-01'),
    },
  },
  'seller@gearstack.com': {
    password: 'seller123',
    user: {
      id: '2',
      email: 'seller@gearstack.com',
      name: 'Seller User',
      role: 'seller',
      avatar: '/avatars/seller.jpg',
      createdAt: new Date('2024-01-15'),
    },
  },
  'customer@gearstack.com': {
    password: 'customer123',
    user: {
      id: '3',
      email: 'customer@gearstack.com',
      name: 'Customer User',
      role: 'customer',
      avatar: '/avatars/customer.jpg',
      createdAt: new Date('2024-02-01'),
    },
  },
  'demo@gearstack.com': {
    password: 'demo123',
    user: {
      id: '4',
      email: 'demo@gearstack.com',
      name: 'Demo User',
      role: 'customer',
      avatar: '/avatars/demo.jpg',
      createdAt: new Date('2024-02-15'),
    },
  },
};

const AUTH_STORAGE_KEY = 'gearstack-auth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
      if (savedAuth) {
        const userData = JSON.parse(savedAuth);
        setUser({
          ...userData,
          createdAt: new Date(userData.createdAt),
        });
      }
    } catch (error) {
      console.error('Error loading auth from localStorage:', error);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save user to localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const demoUser = DEMO_USERS[email.toLowerCase()];
      
      if (!demoUser || demoUser.password !== password) {
        throw new Error('Invalid email or password');
      }

      setUser(demoUser.user);
      
      toast({
        title: "Welcome back!",
        description: `Logged in as ${demoUser.user.role}`,
      });

      // Redirect based on role
      switch (demoUser.user.role) {
        case 'admin':
          router.push('/admin');
          break;
        case 'seller':
          router.push('/seller/dashboard');
          break;
        default:
          router.push('/dashboard');
      }
    } catch (error) {
      toast({
        title: "Login failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string, role: UserRole = 'customer') => {
    setIsLoading(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user already exists
      if (DEMO_USERS[email.toLowerCase()]) {
        throw new Error('User already exists');
      }

      const newUser: User = {
        id: Date.now().toString(),
        email,
        name,
        role,
        createdAt: new Date(),
      };

      setUser(newUser);
      
      toast({
        title: "Account created!",
        description: `Welcome to GearStack, ${name}!`,
      });

      router.push('/dashboard');
    } catch (error) {
      toast({
        title: "Registration failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
    router.push('/');
  };

  const switchRole = (role: UserRole) => {
    if (user) {
      const updatedUser = { ...user, role };
      setUser(updatedUser);
      
      toast({
        title: "Role switched",
        description: `Now viewing as ${role}`,
      });

      // Redirect to appropriate dashboard
      switch (role) {
        case 'admin':
          router.push('/admin');
          break;
        case 'seller':
          router.push('/seller/dashboard');
          break;
        default:
          router.push('/dashboard');
      }
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    register,
    switchRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
